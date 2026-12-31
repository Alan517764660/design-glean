#!/usr/bin/env python3
"""抓取邮箱里最新一期 DEX 周刊 -> 转成结构化条目，输出到 /tmp/new_issues.json。
用法：DSH_SECRET_IMAP_163_AUTH_CODE=xxx python3 tools/dex_sync.py
之后由 agent 复核 lead/points，再跑 python3 tools/inject_issues.py 注入并重建。
"""
import os, re, sys, json, imaplib, email, datetime
from email.header import decode_header, make_header

sys.path.insert(0, os.path.dirname(__file__))
from scrape_dex import parse  # noqa
from dex_util import clean, short, cat_of, OVERRIDE, by_of  # noqa

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, 'app/src/data.ts')

def existing_ids():
    s = open(DATA).read()
    return set(re.findall(r'id: "dex-(\d+)"', s))

def _imap_dex(days=45):
    """按 SINCE 缩小范围 + 分批 FETCH，163 对长时间连续 FETCH 会直接 reset 连接。"""
    code = os.environ.get('DSH_SECRET_IMAP_163_AUTH_CODE')
    if not code:
        sys.exit('缺少 DSH_SECRET_IMAP_163_AUTH_CODE')
    M = imaplib.IMAP4_SSL('imap.163.com', 993, timeout=60)
    try:
        M.login('15992891733@163.com', code)
        M.xatom("ID", '("name" "dsh" "version" "1.0.0" "vendor" "dsh")')
        M.select('INBOX', readonly=True)
        since = (datetime.date.today() - datetime.timedelta(days=days)).strftime('%d-%b-%Y')
        typ, data = M.search(None, f'(SINCE {since})')
        ids = data[0].split()
        out = []
        for k in range(0, len(ids), 20):
            chunk = b','.join(ids[k:k + 20]).decode()
            typ, d = M.fetch(chunk, '(BODY.PEEK[HEADER.FIELDS (FROM SUBJECT DATE)])')
            for part in d:
                if not isinstance(part, tuple):
                    continue
                raw = part[1].decode('utf-8', 'replace')
                msg = email.message_from_string(raw)
                frm = str(make_header(decode_header(msg.get('From', ''))))
                subj = str(make_header(decode_header(msg.get('Subject', ''))))
                if ('dingyi' in frm or 'DEX' in subj) and re.search(r'#\s?\d{3}', subj):
                    n = re.search(r'#\s?(\d{3})', subj).group(1)
                    out.append({'no': n, 'subject': subj, 'date': msg.get('Date', '')})
        return out
    finally:
        try:
            M.logout()
        except Exception:
            pass


def _quaily_probe(have, span=3):
    """IMAP 不可用时的兜底：直接按期号探测官方归档。"""
    nums = [int(n) for n in have if str(n).isdigit()]
    top = max(nums) if nums else 371
    out = []
    for n in range(top + 1, top + 1 + span):
        try:
            d = parse(str(n))
        except Exception:
            continue
        if d.get('title'):
            out.append({'no': str(n), 'subject': d['title'], 'date': d.get('date', '')})
    return out


def dex_mails(limit=400):
    out = []
    try:
        out = _imap_dex()
    except Exception as e:
        print(f"⚠️  IMAP 读取失败（{type(e).__name__}: {e}），改用官方归档兜底。")
    out.sort(key=lambda m: m['no'])
    if not out:
        out = _quaily_probe(existing_ids())
        if out:
            print(f"归档兜底找到 {len(out)} 期：" + '、'.join('#' + m['no'] for m in out))
    elif len(out) < 8:
        print(f"⚠️  只找到 {len(out)} 期 DEX。若邮箱里其实更多，多半是 163 的 IMAP「邮件收取选项」"
              "仍是「最近 30 天」——网页版 设置 → POP3/SMTP/IMAP → 收取选项改为「全部」后重跑。")
    return out[-limit:]

def to_entries(mail):
    d = parse(mail['no'])
    date = d['date'] or mail.get('date', '')[:16]
    iid = f"dex-{mail['no']}"
    title = re.sub(r'^#\d+\s*', '', clean(d['title'])) or mail['subject']
    intro = re.sub(r'^dingyi @DEX周刊\s*', '', clean(d['intro']))
    lead = ''.join(s for s in re.split(r'(?<=[。！？])', intro)[:2])[:130] or title
    sections = [s for s in d['sections'] if s['name'] in {'Resources','Products','Upcoming','Cases','Articles'}]
    points = [clean(it['name'])[:12] for s in sections for it in s['items']][:3]
    tools, articles = [], []
    lines = [f"# DEX 周刊 #{mail['no']} · {title}", "", f"日期：{date}  ", f"原文：https://quaily.com/dingyi/p/{mail['no']}", "", "> 自动抓取，正文为结构化摘录。", ""]
    for sec in sections:
        lines += [f"## {sec['name']}", ""]
        for it in sec['items']:
            name, desc, url = clean(it['name']), short(it['desc'], 120), it['url']
            lines.append(f"- [{name}]({url}) — {desc}" if url else f"- {name} — {desc}")
            if sec['name'] in {'Resources','Products','Upcoming'}:
                tools.append(dict(name=name, cat=OVERRIDE.get(name) or cat_of(name, it['desc']),
                                  use=short(it['desc'], 64), url=url or '', src=iid))
            elif sec['name'] == 'Articles':
                articles.append(dict(title=name, by=by_of(url), point=short(it['desc'], 66), url=url or '', src=iid))
            elif sec['name'] == 'Cases':
                articles.append(dict(title=name, by='案例', point=short(it['desc'], 66), url=url or '', src=iid))
        lines.append("")
    open(os.path.join(ROOT, f'mail/dex-{mail["no"]}-{date}.md'), 'w').write("\n".join(lines))
    issue = dict(id=iid, newsletter='DEX 周刊', no=f"#{mail['no']}", date=date,
                 title=title, cover=d.get('cover', ''), file=f"mail/dex-{mail['no']}-{date}.md", lead=lead, points=points)
    return issue, tools, articles

def main():
    have = existing_ids()
    todo = [m for m in dex_mails() if m['no'] not in have]
    if not todo:
        print('没有新一期 DEX（已收录最新）。'); return
    todo.sort(key=lambda m: m['no'])
    issues, tools, articles = [], [], []
    for m in todo:
        i, t, a = to_entries(m)
        issues.append(i); tools += t; articles += a
        print(f"NEW #{m['no']} {i['date']} {i['title']} · {len(t)} 工具 / {len(a)} 文章")
    json.dump(dict(issues=issues, tools=tools, articles=articles), open('/tmp/new_issues.json', 'w'), ensure_ascii=False, indent=1)
    print('已写入 /tmp/new_issues.json，复核 lead/points 后运行 tools/inject_issues.py')

if __name__ == '__main__':
    main()
