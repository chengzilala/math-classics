#!/usr/bin/env python3
"""数学乐 Logo 套件构建：C 无穷丝带（∞）成品母版生成。

产出（dev/logo/kit/svg/）：
  symbol.svg          符号母版（描边已扩为填充轮廓，主色 #1F4E86）
  symbol-small.svg    小尺寸简化版（加粗、摆正，给 favicon / app icon 用）
  wordmark.svg        标准字「数学乐」（思源黑体 Noto Sans SC Bold 转曲，可独立使用）
  horizontal.svg      横版锁定（符号 + 数学乐）
  stacked.svg         竖版锁定（符号 上 / 数学乐 下）
依赖：shapely；字形来自 fonts/noto-sans-sc-700.json（无需本机字体）。
"""
import json
import math
import re
from pathlib import Path

from shapely.geometry import LineString
from shapely.affinity import affine_transform

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "kit" / "svg"
OUT.mkdir(parents=True, exist_ok=True)

BRAND = "#1F4E86"  # 书卷蓝
FONT_JSON = ROOT / "fonts" / "noto-sans-sc-700.json"  # 思源黑体 Noto Sans SC Bold（OFL 1.1）转曲字形（简体，贴近站点标题黑体）
HANT_FONT_JSON = ROOT / "fonts" / "noto-sans-sc-700-hant.json"  # 同字体繁体三字，供站点简繁切换用
SITE_ASSETS = ROOT.parents[1] / "web" / "public" / "assets" / "logo"  # 站点用的静态 SVG（简/繁各一份）
TEXT = "数学乐"
TEXT_HANT = "數學樂"
TRACKING = 0.97

# 无穷丝带中心线（最终稿 v3，整条为一条闭合曲线）
CENTER = "M 128 128 C 112 94 78 72 52 86 C 24 101 24 155 54 170 C 84 185 116 162 128 128 C 140 94 170 71 200 84 C 230 97 232 153 202 168 C 172 183 142 162 128 128"


# ---------- 1. 描边 → 填充轮廓 ----------
def parse_path(d):
    t = d.replace(",", " ").split()
    i = 0
    segs = []
    cur = None
    while i < len(t):
        if t[i] == "M":
            cur = (float(t[i + 1]), float(t[i + 2]))
            i += 3
        elif t[i] == "C":
            c1 = (float(t[i + 1]), float(t[i + 2]))
            c2 = (float(t[i + 3]), float(t[i + 4]))
            p3 = (float(t[i + 5]), float(t[i + 6]))
            segs.append((cur, c1, c2, p3))
            cur = p3
            i += 7
        else:
            raise ValueError(t[i])
    return segs


def bezier(p0, c1, c2, p3, t):
    mt = 1 - t
    return (
        mt**3 * p0[0] + 3 * mt**2 * t * c1[0] + 3 * mt * t**2 * c2[0] + t**3 * p3[0],
        mt**3 * p0[1] + 3 * mt**2 * t * c1[1] + 3 * mt * t**2 * c2[1] + t**3 * p3[1],
    )


def ribbon_outline(radius, scale, angle_deg, simplify=0.12):
    segs = parse_path(CENTER)
    pts = []
    steps = 28
    for p0, c1, c2, p3 in segs:
        for k in range(steps):
            pts.append(bezier(p0, c1, c2, p3, k / steps))
    line = LineString(pts + [pts[0]])
    geom = line.buffer(radius, quad_segs=16, cap_style=1, join_style=1)
    a = math.radians(angle_deg)
    ca, sa = math.cos(a), math.sin(a)
    if angle_deg:
        # rotate(angle 128 128)：x' = c*x - s*y + (cx - cx*c + cy*s)，y' = s*x + c*y + (cy - cx*s - cy*c)
        geom = affine_transform(geom, [ca, -sa, sa, ca, 128 - 128 * ca + 128 * sa, 128 - 128 * sa - 128 * ca])
    geom = affine_transform(geom, [scale, 0, 0, scale, 128 - 128 * scale, 128 - 128 * scale])
    return geom.simplify(simplify, preserve_topology=True)


def geom_to_d(geom, digits=1):
    fmt = lambda v: (f"{v:.{digits}f}".rstrip("0").rstrip(".")) or "0"
    rings = [geom.exterior] + list(geom.interiors)
    parts = []
    for ring in rings:
        pts = list(ring.coords)[:-1]
        parts.append("M " + " L ".join(f"{fmt(x)} {fmt(y)}" for x, y in pts) + " Z")
    return " ".join(parts)


def svg_wrap(viewbox, body, title):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{viewbox}" role="img" aria-label="{title}">\n'
        f"  <title>{title}</title>\n{body}\n"
        f"</svg>\n"
    )


# ---------- 2. 中文标准字（转曲字形 JSON） ----------
_FONTS = {}


def _font(path=FONT_JSON):
    if path not in _FONTS:
        _FONTS[path] = json.loads(path.read_text(encoding="utf-8"))
    return _FONTS[path]


def _transform_d(d, s, ox, oy):
    """把字体单位（y 向上、基线 y=0）的绝对路径变换到 SVG 坐标（y 向下）。"""
    fmt = lambda v: (f"{v:.2f}".rstrip("0").rstrip(".")) or "0"
    tokens = re.findall(r"[A-Za-z]|-?\d*\.?\d+(?:[eE][-+]?\d+)?", d)
    out = []
    i = 0
    while i < len(tokens):
        c = tokens[i]
        i += 1
        if c == "Z":
            out.append("Z")
            continue
        nums = []
        while i < len(tokens) and not tokens[i].isalpha():
            nums.append(float(tokens[i]))
            i += 1
        if c in ("M", "L"):
            for k in range(0, len(nums), 2):
                cmd = c if k == 0 else "L"
                out.append(f"{cmd} {fmt(ox + nums[k] * s)} {fmt(oy - nums[k + 1] * s)}")
        elif c in ("Q", "C"):
            step = 4 if c == "Q" else 6
            for k in range(0, len(nums), step):
                pairs = [f"{fmt(ox + nums[j] * s)} {fmt(oy - nums[j + 1] * s)}" for j in range(k, k + step, 2)]
                out.append(c + " " + " ".join(pairs))
        elif c in ("H", "V"):
            for v in nums:
                if c == "H":
                    out.append(f"H {fmt(ox + v * s)}")
                else:
                    out.append(f"V {fmt(oy - v * s)}")
        else:
            raise ValueError(f"unsupported path command: {c}")
    return " ".join(out)


def wordmark_paths(text, font_size, tracking=TRACKING, font_path=FONT_JSON):
    """返回 ([(d, x, y), ...], bbox)。坐标：基线 y=0，字在负 y；x 从 0 开始。"""
    font = _font(font_path)
    s = font_size / font["upem"]
    x = 0.0
    items = []
    xmin = ymin = float("inf")
    xmax = ymax = float("-inf")
    for ch in text:
        g = font["glyphs"][ch]
        bx0, by0, bx1, by1 = g["bbox"]
        xmin, ymin = min(xmin, x + bx0 * s), min(ymin, -by1 * s)
        xmax, ymax = max(xmax, x + bx1 * s), max(ymax, -by0 * s)
        items.append((_transform_d(g["d"], s, x, 0.0), 0, 0))
        x += g["advance"] * s * tracking
    return items, (xmin, ymin, xmax, ymax)


def path_tag(d, fill=BRAND, extra=""):
    return f'  <path fill="{fill}" fill-rule="evenodd" d="{d}"{extra}/>'


def shift_paths(items, dx, dy):
    """把 glyph 路径数组整体平移 (dx, dy)，返回 path 标签列表。"""
    out = []
    for d, x, y in items:
        tx, ty = x + dx, y + dy
        fmt = lambda v: (f"{v:.2f}".rstrip("0").rstrip(".")) or "0"
        out.append(f'  <path fill="{BRAND}" fill-rule="evenodd" transform="translate({fmt(tx)} {fmt(ty)})" d="{d}"/>')
    return out


def json_paths(items, dx, dy):
    """给站点的路径数据（不含颜色，由 CSS currentColor 上色）。"""
    fmt = lambda v: (f"{v:.2f}".rstrip("0").rstrip(".")) or "0"
    return [
        {"d": d, "transform": f"translate({fmt(x + dx)} {fmt(y + dy)})"} for d, x, y in items
    ]


def _layout_horizontal(sym, sb, font_path, text, fs=None):
    """横版锁定：返回 (viewBox, paths, 实际 fs)。"""
    pad = 24
    sym_h = 190.0
    k = sym_h / (sb[3] - sb[1])
    sym_w = (sb[2] - sb[0]) * k
    if fs is None:
        # 标准字视觉高度 ≈ 符号视觉高度的 0.56
        _, tb = wordmark_paths(text, 100, font_path=font_path)
        fs = 0.56 * sym_h / ((tb[3] - tb[1]) / 100.0)
    w_items, wb = wordmark_paths(text, fs, font_path=font_path)
    wx0, wy0, wx1, wy1 = wb
    text_w = wx1 - wx0
    gap = 0.24 * sym_h
    W = pad * 2 + sym_w + gap + text_w
    H = pad * 2 + sym_h
    sym_tf = f"translate({pad - sb[0] * k:.2f} {pad - sb[1] * k:.2f}) scale({k:.4f})"
    # 标准字视觉居中（略上移 1.5% 做光学居中）
    tdx = pad + sym_w + gap - wx0
    tdy = pad + sym_h / 2 - (wy0 + wy1) / 2 - 0.015 * sym_h
    paths = [{"d": geom_to_d(sym), "transform": sym_tf}] + json_paths(w_items, tdx, tdy)
    return f"0 0 {W:.1f} {H:.1f}", paths, fs


def _layout_stacked(sym, sb, font_path, text, fs=None):
    """竖版锁定：返回 (viewBox, paths, 实际 fs)。"""
    pad = 24
    sym_h = 170.0
    k = sym_h / (sb[3] - sb[1])
    sym_w = (sb[2] - sb[0]) * k
    if fs is None:
        _, tb = wordmark_paths(text, 100, font_path=font_path)
        # 标准字宽度约等于符号宽度的 0.92
        fs = (sym_w * 0.92) / ((tb[2] - tb[0]) / 100.0)
    w_items, wb = wordmark_paths(text, fs, font_path=font_path)
    wx0, wy0, wx1, wy1 = wb
    text_w, text_h = wx1 - wx0, wy1 - wy0
    gap = 34.0
    W = pad * 2 + max(sym_w, text_w)
    H = pad * 2 + sym_h + gap + text_h
    sx = (W - sym_w) / 2
    sym_tf = f"translate({sx - sb[0] * k:.2f} {pad - sb[1] * k:.2f}) scale({k:.4f})"
    tdx = (W - text_w) / 2 - wx0
    tdy = pad + sym_h + gap - wy0
    paths = [{"d": geom_to_d(sym), "transform": sym_tf}] + json_paths(w_items, tdx, tdy)
    return f"0 0 {W:.1f} {H:.1f}", paths, fs


def main():
    # ---- 符号母版 ----
    sym = ribbon_outline(radius=11, scale=1.18, angle_deg=-7)
    sb = sym.bounds
    print("symbol bounds:", tuple(round(v, 1) for v in sb))
    (OUT / "symbol.svg").write_text(
        svg_wrap("0 0 256 256", path_tag(geom_to_d(sym)), "数学乐 logo — 无穷 ∞"), encoding="utf-8"
    )

    # ---- 小尺寸简化版（加粗 + 摆正）----
    small = ribbon_outline(radius=17, scale=1.06, angle_deg=0, simplify=0.12)
    print("small bounds:", tuple(round(v, 1) for v in small.bounds))
    (OUT / "symbol-small.svg").write_text(
        svg_wrap("0 0 256 256", path_tag(geom_to_d(small, 2)), "数学乐 logo — 小尺寸 ∞"), encoding="utf-8"
    )

    # ---- 标准字单独版 ----
    items, tb = wordmark_paths(TEXT, 100)
    tx0, ty0, tx1, ty1 = tb
    pad = 12
    body = "\n".join(shift_paths(items, -tx0 + pad, -ty0 + pad))
    (OUT / "wordmark.svg").write_text(
        svg_wrap(f"0 0 {tx1 - tx0 + 2 * pad:.1f} {ty1 - ty0 + 2 * pad:.1f}", body, "数学乐 标准字"),
        encoding="utf-8",
    )

    # ---- 横版锁定（简体母版 + 站点用繁体版）----
    hvb, hpaths, hfs = _layout_horizontal(sym, sb, FONT_JSON, TEXT)
    hvb_hant, hpaths_hant, _ = _layout_horizontal(sym, sb, HANT_FONT_JSON, TEXT_HANT, fs=hfs)
    h_svg = [f'  <path fill="{BRAND}" fill-rule="evenodd" transform="{p["transform"]}" d="{p["d"]}"/>' for p in hpaths]
    (OUT / "horizontal.svg").write_text(svg_wrap(hvb, "\n".join(h_svg), "数学乐 logo — 横版"), encoding="utf-8")
    print(f"horizontal: {hvb}, fs={hfs:.1f}")

    # ---- 竖版锁定 ----
    svb, spaths, sfs = _layout_stacked(sym, sb, FONT_JSON, TEXT)
    svb_hant, spaths_hant, _ = _layout_stacked(sym, sb, HANT_FONT_JSON, TEXT_HANT)
    s_svg = [f'  <path fill="{BRAND}" fill-rule="evenodd" transform="{p["transform"]}" d="{p["d"]}"/>' for p in spaths]
    (OUT / "stacked.svg").write_text(svg_wrap(svb, "\n".join(s_svg), "数学乐 logo — 竖版"), encoding="utf-8")
    print(f"stacked: {svb}, fs={sfs:.1f}")
    print(f"horizontal(hant): {hvb_hant}; stacked(hant): {svb_hant}")

    # ---- 站点静态资源（web/public/assets/logo/）：简/繁各一套，颜色书卷蓝，深色主题靠 CSS filter 反白 ----
    SITE_ASSETS.mkdir(parents=True, exist_ok=True)

    def write_site(fname, viewbox, paths, label):
        body = "\n".join(
            f'  <path fill="{BRAND}" fill-rule="evenodd" transform="{p["transform"]}" d="{p["d"]}"/>'
            for p in paths
        )
        (SITE_ASSETS / fname).write_text(svg_wrap(viewbox, body, label), encoding="utf-8")

    write_site("horizontal-hans.svg", hvb, hpaths, "数学乐 logo — 横版")
    write_site("horizontal-hant.svg", hvb_hant, hpaths_hant, "數學樂 logo — 橫版")
    write_site("stacked-hans.svg", svb, spaths, "数学乐 logo — 竖版")
    write_site("stacked-hant.svg", svb_hant, spaths_hant, "數學樂 logo — 縱版")
    (SITE_ASSETS / "symbol.svg").write_text(
        svg_wrap("0 0 256 256", path_tag(geom_to_d(sym)), "数学乐 logo — 无穷 ∞"),
        encoding="utf-8",
    )
    print("site assets ->", SITE_ASSETS)


if __name__ == "__main__":
    main()
