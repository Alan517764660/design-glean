# 从 data.ts 的 `use` 句抽能力标签（精keywords，避免"开发/模型"泛匹配）
import re, json, collections

SRC = 'app/src/data.ts'
CAP = [
    ("AI 生图", r"生图|文生图|text-to-image|图像生成|生成图片|AI 画图|出图"),
    ("3D", r"\b3D\b|三维|gltf|glb|three\.?js|体素|建模|low.?poly"),
    ("动效", r"动效|动画|motion|animation|缓动|过渡动画"),
    ("字体", r"字体|font|typeface|字形|可变字重|排版"),
    ("图标", r"图标|icon"),
    ("渐变", r"渐变|gradient"),
    ("抠图", r"抠图|去背景|移除背景|remove ?bg"),
    ("截图录屏", r"截图|录屏|screenshot|屏幕录制"),
    ("压缩", r"压缩|compress|tiny"),
    ("配色", r"配色|色板|palette|配色方案"),
    ("组件与系统", r"组件|设计系统|design system|shadcn|UI 库|UI 组件"),
    ("原型", r"原型|prototype|线框|wireframe"),
    ("笔记与文档", r"笔记|文档|markdown|待办|知识库"),
    ("灵感与参考", r"灵感|参考|画廊|作品集|合集|收录|案例库"),
    ("图表可视化", r"图表|可视化|dashboard|数据看板"),
    ("协作", r"协作|协同|多人编辑|团队共享"),
    ("音频视频", r"音频|视频|配音|播客|语音|录屏成片"),
]
STATE = [
    ("开源", r"开源|open ?source|MIT|Apache|AGPL|BSD|GPL"),
    ("免费", r"免费|free"),
    ("付费", r"付费|收费|订阅|美(?:金|元)|美元|\$\d|价格"),
    ("预告", r"即将|预告|waitlist|coming soon|内测|候补|Coming"),
]
# 人工修正：名称 -> 能力标签（覆盖规则）
OVERRIDE = {
    "Mainframe": ["组件与系统"],
    "Doop": ["原型"],
    "Blueprint": ["配色"],
    "desigma": ["原型"],
    "Textures": ["组件与系统"],
    "SOOTY": ["灵感与参考"],
    "magpie": ["灵感与参考"],
    "1git": ["开发者工具"],
    "Blob0": ["开发者工具"],
    "SlashVibe": ["开发者工具"],
    "Droppen": ["开发者工具"],
    "Orgo": ["开发者工具"],
    "Maritime": ["开发者工具"],
    "Input": ["笔记与文档"],
    "TrellisWM": ["开发者工具"],
    "Badgey": ["灵感与参考"],
    "Rainbrand": ["组件与系统"],
    "recent.design": ["灵感与参考"],
    "Compositor": ["动效"],
    "Onlight": ["3D"],
    "ArtCraft": ["动效"],
    "Forge": ["原型"],
    "Ambi": ["笔记与文档"],
    "Paper": ["原型"],
    "Wonder 2.0": ["原型"],
    "Tenor": ["原型"],
    "Shift Nudge 16 Design Principles": ["灵感与参考"],
    "Stageshow": ["动效"],
    "unslop": ["组件与系统"],
    "/interface-bts": ["动效"],
    "88x31": ["灵感与参考"],
    "Geist Serif": ["字体"],
    "affectUI": ["组件与系统"],
    "Ideogram 矢量模型": ["AI 生图"],
    "OpenShaders": ["渐变"],
    "Hallmark": ["灵感与参考"],
    "Interface Lineage": ["灵感与参考"],
    "Browse": ["开发者工具"],
    "Offhand MCP": ["开发者工具"],
    "Composio": ["开发者工具"],
    "shop.dev": ["开发者工具"],
    "SortUI 2.0": ["组件与系统"],
    "Slinky": ["开发者工具"],
    "Clonk": ["开发者工具"],
    "OpenCode 2.0": ["开发者工具"],
    "AgentReady": ["开发者工具"],
    "Harness（Autonomous）": ["开发者工具"],
    "Ardor": ["开发者工具"],
    "vgpu": ["开发者工具"],
    "AirBuild": ["开发者工具"],
    "Crest": ["浏览器"],
    "Kaze": ["浏览器"],
    "Ardia": ["浏览器"],
    "Zigzag": ["浏览器"],
    "Facet": ["浏览器"],


}

def tags_for(use, name, cat, url):
    text = f"{name} {use}"
    out = [t for t, pat in CAP if re.search(pat, text, re.I)]
    if name in OVERRIDE:
        out = OVERRIDE[name]
    st = [t for t, pat in STATE if re.search(pat, text, re.I)]
    if not url:
        st.append("无链接")
    return out[:3], st

rows = [l for l in open(SRC).read().split('\n') if re.search(r'cat: "', l)]
res = []; cap_count = collections.Counter(); st_count = collections.Counter()
for l in rows:
    name = re.search(r'name: "([^"]*)"', l).group(1)
    cat = re.search(r'cat: "([^"]*)"', l).group(1)
    use = re.search(r'use: "([^"]*)"', l).group(1)
    m = re.search(r'url: "([^"]*)"', l); url = m.group(1) if m else ""
    c, s = tags_for(use, name, cat, url)
    res.append({"name": name, "cat": cat, "cap": c, "st": s, "use": use})
    cap_count.update(c); st_count.update(s)

print("工具数", len(res))
print("能力标签:", dict(cap_count.most_common()))
print("状态:", dict(st_count.most_common()))
print("无标签:", [r["name"] for r in res if not r["cap"]])
print()
for tag in ["字体","开发者工具","AI 模型","浏览器","动效","灵感与参考"]:
    hits=[r["name"] for r in res if tag in r["cap"]]
    print(f"[{tag}] {len(hits)}: {hits[:14]}")
json.dump(res, open('/tmp/tool_tags.json','w'), ensure_ascii=False, indent=1)
