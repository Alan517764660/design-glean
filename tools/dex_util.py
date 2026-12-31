"""DEX 周刊解析公用工具（供 gen_backfill / dex_sync 复用）。"""
import re, html
from urllib.parse import urlparse

def clean(t):
    t = re.sub(r'<[^>]+>', '', t)
    t = re.sub(r'\s+', ' ', html.unescape(t)).strip()
    return t

def short(t, n=78):
    t = clean(t)
    t = re.sub(r'^\W+', '', t)
    t = re.split(r'(?<=[。！？])', t)[0]
    if len(t) > n:
        t = re.sub(r'[，、；]\s*$', '', t[:n])
    return t


OVERRIDE = {
 'vgpu': 'Agent 与开发', 'Textures': '设计工具', 'Prequel': '桌面与小工具',
 'playgrnd': '设计工具', 'Nimble': '桌面与小工具', 'Zoah': '设计工具',
 'OpenShaders': '组件与设计系统', 'Tangerine': '桌面与小工具', 'ZenNotes': '桌面与小工具',
 'Search': '桌面与小工具', 'Rex by Superlogical': 'Agent 与开发',
 'Anatomy · A skill for Claude Code': 'Agent 与开发', 'Spirograph': '设计工具',
 'Forge': '设计工具', 'komo': '设计工具', 'Ambi': '桌面与小工具', 'Comms': '桌面与小工具',
}

def cat_of(name, desc):
    s = (name + ' ' + desc).lower()
    if re.search(r'字体|font|typeface|mono|grotesk|serif|typograph|type family|icon|图标', s): return '字体与视觉'
    if re.search(r'组件|component|react|shadcn|design system|设计系统|shader|着色器|orb|库', s): return '组件与设计系统'
    if re.search(r'agent|mcp|cli|终端|terminal|云端|cloud|sandbox|沙箱|部署|deploy|api|sdk', s): return 'Agent 与开发'
    if re.search(r'mac\b|macos|iphone|ios|windows|desktop|本地运行|桌面|应用|app\b|客户端', s): return '桌面与小工具'
    if re.search(r'模型|model|llm|moe|权重|推理', s): return 'AI 模型与平台'
    return '设计工具'

def by_of(url):
    h = urlparse(url).netloc.replace('www.', '')
    return h or 'DEX 周刊'

