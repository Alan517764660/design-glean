#!/usr/bin/env python3
"""把 /tmp/new_issues.json 注入 app/src/data.ts（issues 置顶按日期、tools/articles 追加）。"""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(ROOT, 'app/src/data.ts')
d = json.load(open('/tmp/new_issues.json'))
s = open(p).read()
def q(v): return json.dumps(v, ensure_ascii=False)
iss = "\n".join(
    "    {\n"
    f"      id: {q(i['id'])}, newsletter: {q(i['newsletter'])}, no: {q(i['no'])}, date: {q(i['date'])},\n"
    f"      title: {q(i['title'])}, cover: {q(i.get('cover', ''))}, file: {q(i['file'])},\n"
    f"      lead: {q(i['lead'])},\n"
    f"      points: {q(i['points'])}\n"
    "    }," for i in sorted(d['issues'], key=lambda x: x['date'], reverse=True))
s = s.replace("  issues: [\n", "  issues: [\n" + iss + "\n", 1)
tag = "    // ── 自动同步 ──"
def tool_line(t):
    extra = ''
    if t.get('tags'):
        extra += f", tags: {q(t['tags'])}"
    if t.get('flags'):
        extra += f", flags: {q(t['flags'])}"
    return (f"    {{ name: {q(t['name'])}, cat: {q(t['cat'])}, use: {q(t['use'])}, "
            f"url: {q(t['url'])}, src: {q(t['src'])}{extra} }},")
tl = [tag] + [tool_line(t) for t in d['tools']]
al = [tag] + [f"    {{ title: {q(a['title'])}, by: {q(a['by'])}, point: {q(a['point'])}, url: {q(a['url'])}, src: {q(a['src'])} }}," for a in d['articles']]
def append_before_close(s, anchor, lines):
    start = s.index(anchor); end = s.index("\n  ],", start)
    k = end - 1
    while s[k] in ' \t': k -= 1
    sep = ',' if s[k] != ',' else ''
    return s[:k+1] + sep + "\n" + "\n".join(lines) + s[k+1:]
s = append_before_close(s, "  tools: [", tl)
s = append_before_close(s, "  articles: [", al)
open(p, 'w').write(s)
print('注入完成：', len(d['issues']), '期 ·', len(d['tools']), '工具 ·', len(d['articles']), '文章')
