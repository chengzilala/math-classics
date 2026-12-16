#!/usr/bin/env bash
# Polypad 风格「站点级覆盖层 Demo」预览脚本
#
# 做法：把当前构建产物 web/dist 复制到临时目录，给每个 html 的 </head> 前
# 注入 <link rel="stylesheet" href="/polypad-override.css">，再起本地静态服务。
# 这样不改动源码就能看到「新样式套在真实站点上」的效果。
#
# 用法：
#   bash dev/polypad-site-demo/preview.sh          # 默认端口 4525
#   bash dev/polypad-site-demo/preview.sh 4530     # 指定端口
# 前置：web/dist 已构建（cd web && npm run build）；若没有会自动构建。

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
PORT="${1:-4525}"
OUT="/tmp/mc-polypad-demo"

if [ ! -f "$ROOT/web/dist/index.html" ]; then
  echo "未找到 web/dist，先构建一次…"
  (cd "$ROOT/web" && npm run build)
fi

rm -rf "$OUT"
cp -R "$ROOT/web/dist" "$OUT"
cp "$ROOT/dev/polypad-site-demo/polypad-override.css" "$OUT/polypad-override.css"

python3 - "$OUT" <<'PY'
import pathlib, sys
out = pathlib.Path(sys.argv[1])
link = '<link rel="stylesheet" href="/polypad-override.css">'
n = 0
for p in out.rglob('*.html'):
    s = p.read_text(encoding='utf-8')
    if 'polypad-override.css' in s or '</head>' not in s:
        continue
    p.write_text(s.replace('</head>', link + '\n</head>', 1), encoding='utf-8')
    n += 1
print(f'已注入样式链接：{n} 个 html')
PY

echo "Demo 已启动：http://127.0.0.1:${PORT}/"
echo "（Ctrl+C 停止；临时目录：${OUT}）"
cd "$OUT" && python3 -m http.server "$PORT"
