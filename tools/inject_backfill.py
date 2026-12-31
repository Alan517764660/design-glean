import json
d = json.load(open('/tmp/backfill.json'))
p = 'app/src/data.ts'
s = open(p).read()

def q(v): return json.dumps(v, ensure_ascii=False)

iss_lines = []
for i in d['issues']:
    iss_lines.append(
        "    {\n"
        f"      id: {q(i['id'])}, newsletter: {q(i['newsletter'])}, no: {q(i['no'])}, date: {q(i['date'])},\n"
        f"      title: {q(i['title'])}, file: {q(i['file'])},\n"
        f"      lead: {q(i['lead'])},\n"
        f"      points: {q(i['points']).replace(chr(34), chr(34))}\n"
        "    },")
iss_block = "\n".join(iss_lines) + "\n"

tool_lines = ["    // ── 归档补充 #362–#367 ──"]
for t in d['tools']:
    tool_lines.append(
        f"    {{ name: {q(t['name'])}, cat: {q(t['cat'])}, use: {q(t['use'])}, url: {q(t['url'])}, src: {q(t['src'])} }},")
art_lines = ["    // ── 归档补充 #362–#367 ──"]
for a in d['articles']:
    art_lines.append(
        f"    {{ title: {q(a['title'])}, by: {q(a['by'])}, point: {q(a['point'])}, url: {q(a['url'])}, src: {q(a['src'])} }},")

def insert_after(s, anchor, block, closing="\n  ],"):
    start = s.index(anchor)
    end = s.index(closing, start)
    return s[:end] + "\n" + block + s[end:]

# issues: prepend right after "issues: [\n"
s = s.replace("  issues: [\n", "  issues: [\n" + iss_block, 1)
# tools & articles: insert before their closing "  ],"
s = insert_after(s, "  tools: [", "\n".join(tool_lines) + "\n")
s = insert_after(s, "  articles: [", "\n".join(art_lines) + "\n")
s = s.replace('updated: "2026-11-17"', 'updated: "2026-11-18"', 1)
s = s.replace('range: "2026-10-18 → 2026-11-17"', 'range: "2026-09-01 → 2026-11-17"', 1)
open(p, 'w').write(s)
print("injected issues", len(d['issues']), "tools", len(d['tools']), "articles", len(d['articles']))
