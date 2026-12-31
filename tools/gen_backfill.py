import json, re
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

BACK = json.load(open('tools/dex_back.json'))

META = {
 '362': dict(title="独立开发者新三件套",
   lead="独立开发者的「新三件套」从笔记、记账、todo 变成了录屏、AI 套壳和终端。Vercel 开源 vgpu（WebGPU shader 工具链），Mac 上冒出一批本地录屏/截图工具。",
   points=["录屏截图上位","WebGPU 动效","个人开发工具化"]),
 '363': dict(title="Readmate",
   lead="资源侧 Orbkit 给 AI agent 的状态展示提供 WebGL shader orb，bloub 复刻 Grok Bot 的 logo 动画并可导出 PNG/GIF；产品侧 Mac 本地沟通工具 Comms 把反馈整理成结构化简报交给 agent。",
   points=["agent 状态可视","Grok Bot 复刻","Mac 沟通工具"]),
 '364': dict(title="Sketch 团队的新产品",
   lead="Sketch 创始人带来的 Elyx 公开：可读、适合 AI 处理的 .elyx 设计语言 + 原生跨平台编辑器 + CLI 与 agent 技能。资源侧 Sky — Solaris 是可编程的天空与太阳光照组件。",
   points=["设计即代码",".elyx 格式","shader 平台"]),
 '365': dict(title="Personal Agent",
   lead="主线是个人 agent：Opus 5.5 做动效视频很强，Compositor、Powermove 这类可接 agent 的创作工具冒出来。资源侧 Spectrum UI 是给 AI 深度优化过的动画组件库，可通过 MCP 接入 Cursor。",
   points=["个人 agent","动态图形工具","组件库接 MCP"]),
 '366': dict(title="个人 agent、云端电脑、AI 电脑",
   lead="个人 agent、云端电脑、AI 电脑三条线：AirBuild 在云端开发 iOS，magpie 用 Go 编译出完整网关。字体端有免费的 Timeless Type Family 与 Paper Mono 1.0。",
   points=["云端电脑","个人 agent","字体与排版"]),
 '367': dict(title="压缩和解压缩",
   lead="作者感叹人与人的交流正变成压缩和解压缩。资源侧 Anatomy 用一句话生成可转动的等距立体机器装置图，Design systems for agents 让 agent 一句话生成整套设计系统。",
   points=["skill 生态","agent 设计系统","项目变画布"]),
}

from dex_util import clean, short, cat_of, OVERRIDE, by_of  # noqa: E402

SECTIONS_TOOL = ['Resources', 'Products', 'Upcoming']
issues, tools, articles = [], [], []
for no in ['362','363','364','365','366','367']:
    d = BACK[no]; m = META[no]; date = d['date']
    iid = f"dex-{no}"
    issues.append(dict(id=iid, newsletter="DEX 周刊", no=f"#{no}", date=date,
        title=m['title'], file=f"mail/dex-{no}-{date}.md", lead=m['lead'], points=m['points']))
    lines = [f"# DEX 周刊 #{no} · {m['title']}", "", f"日期：{date}  ", f"原文：https://quaily.com/dingyi/p/{no}", "", "> 归档抓取，正文为结构化摘录。", ""]
    for sec in d['sections']:
        if sec['name'] not in {'Resources','Products','Upcoming','Cases','Articles'}:
            continue
        lines.append(f"## {sec['name']}")
        lines.append("")
        for it in sec['items']:
            name = clean(it['name']); desc = short(it['desc'], 120); url = it['url']
            link = f"[{name}]({url})" if url else name
            lines.append(f"- {link} — {desc}" if desc else f"- {link}")
            if sec['name'] in SECTIONS_TOOL:
                tools.append(dict(name=name, cat=OVERRIDE.get(name) or cat_of(name, it['desc']), use=short(it['desc'], 64),
                    url=url or '', src=iid))
            elif sec['name'] == 'Articles':
                articles.append(dict(title=name, by=by_of(url), point=short(it['desc'], 66), url=url or '', src=iid))
            elif sec['name'] == 'Cases':
                articles.append(dict(title=name, by="案例", point=short(it['desc'], 66), url=url or '', src=iid))
        lines.append("")
    open(f"mail/dex-{no}-{date}.md", 'w').write("\n".join(lines))

json.dump(dict(issues=issues, tools=tools, articles=articles), open('/tmp/backfill.json','w'), ensure_ascii=False, indent=1)
print("issues", len(issues), "tools", len(tools), "articles", len(articles))
for t in tools: print(f"  {t['cat']:<8} {t['name'][:34]:<36} {t['use'][:46]}")
