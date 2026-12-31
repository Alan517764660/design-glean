import re, html, json, sys, urllib.request
UA={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120 Safari/537.36'}

def get(n):
    req=urllib.request.Request(f"https://quaily.com/dingyi/p/{n}", headers=UA)
    return urllib.request.urlopen(req, timeout=40).read().decode('utf-8','replace')

def strip(t):
    t=re.sub(r'<br\s*/?>','\n',t)
    t=re.sub(r'<[^>]+>','',t)
    return re.sub(r'[ \t]+',' ',html.unescape(t)).strip()

def cover_from_html(body, title):
    """优先找标注封面的主图；当前 Quaily 排版中标题后的第一张非头像图即封面。"""
    tags = re.findall(r'<img\b[^>]*>', body, re.S | re.I)
    candidates = []
    for tag in tags:
        src = re.search(r'(?:src|data-src)=["\']([^"\']+)', tag, re.I)
        if not src:
            continue
        url = html.unescape(src.group(1))
        alt_match = re.search(r'alt=["\']([^"\']*)', tag, re.I)
        alt = strip(alt_match.group(1)) if alt_match else ''
        if '42:42' in url or 'avatar' in alt.lower():
            continue
        if re.search(r'封面|cover', alt, re.I) or (title and title in alt):
            return url
        candidates.append(url)
    return candidates[0] if candidates else ''

def _li_items(seg):
    """新排版：<li><a href title>名字</a> - 描述</li>（外层 li 是分组名，无直接链接）。"""
    out=[]
    for m in re.finditer(r'<a href="(https?://[^"]+)"[^>]*>(.*?)</a>(.{0,700}?)</li>', seg, re.S):
        url, name, rest = m.group(1), strip(m.group(2)), m.group(3)
        if not name or '<ol' in rest or '<ul' in rest:
            continue
        desc = re.sub(r'^[\s\-–—:：]+','', strip(rest))
        if len(desc) < 4 and not desc:
            continue
        out.append({'name':name,'desc':desc[:400],'url':url})
    return out

def _legacy_items(seg):
    """老排版：h4 是条目名，后面的 p 是描述。"""
    out=[]; item=None
    for tag, inner in re.findall(r'<(h4|p|li)\b[^>]*>(.*?)</\1>', seg, re.S):
        txt=strip(inner)
        if not txt: continue
        if tag=='h4':
            link=re.search(r'href="(https?://[^"]+)"', inner)
            item={'name':strip(inner),'desc':'','url':link.group(1) if link else ''}
            out.append(item)
        elif item is not None:
            item['desc']=(item['desc']+' '+txt).strip()
            if not item['url']:
                link=re.search(r'href="(https?://[^"]+)"', inner)
                if link: item['url']=link.group(1)
    return out

def parse(n):
    s=get(n)
    m=re.search(r'<article[^>]*>(.*?)</article>', s, re.S)
    body=m.group(1) if m else s
    h1=re.search(r'<h1[^>]*>(.*?)</h1>', body, re.S)
    title=strip(h1.group(1)) if h1 else ''
    cover=cover_from_html(body, title)
    date=''
    for pat in [r'"datePublished"\s*:\s*"([^"]+)"', r'datetime="([^"]+)"']:
        d=re.search(pat, s)
        if d: date=d.group(1)[:10]; break
    # 按 h3 切段：第一段是开篇（含观点小标题），后面每段是一个板块
    parts=re.split(r'<h3[^>]*>(.*?)</h3>', body, flags=re.S)
    intro_html=parts[0]
    sections=[]; intro=[]
    for i in range(1, len(parts)-1, 2):
        name=strip(parts[i]).replace('↘','').strip()
        seg=parts[i+1]
        if re.match(r'^#\d+', name):   # 文末往期推荐
            continue
        items=_li_items(seg) or _legacy_items(seg)
        sections.append({'name':name,'items':items})
    # 开篇正文文字（含 h4 小标题段）
    for tag, inner in re.findall(r'<(h4|p|li)\b[^>]*>(.*?)</\1>', intro_html, re.S):
        txt=strip(inner)
        if txt: intro.append(txt)
    return {'no':n,'title':title,'date':date,'intro':' '.join(intro)[:900],'sections':sections,'cover':cover}

if __name__=='__main__':
    n=sys.argv[1]
    d=parse(n)
    print(json.dumps(d, ensure_ascii=False, indent=1)[:3000])
