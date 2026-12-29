"""ページの切り替えをなめらかにするための，読み込みの工夫。

1. 見出しの写真の小さい版を HTML に直接入れる（写真だけが遅れて出るのを防ぐ）。
   画像は tools/make_hero_images.py で作る。写真を使うのは，トップで JavaScript が動かないときだけ。
   トップ以外の見出しの帯には，数式の画像の置き場所と大きさの一覧を渡す（javascripts/hero-equations.js が流す）。
2. 数式のないページでは MathJax を読み込まない。
3. 切り替えを始める前に待つ場所の目印（#page-ready）を置く。overrides/main.html の rel="expect" が，
   目印まで読み終わってからページを出す（途中までのページが見えるのを防ぐ）。
"""
import base64
import json
import re
from functools import lru_cache
from pathlib import Path

MATHJAX = re.compile(r'\s*<script src="[^"]*(?:/npm/mathjax@|javascripts/mathjax\.js)[^"]*"></script>')
HOME_MOTION = re.compile(r'\s*<script src="[^"]*javascripts/home-motion\.js[^"]*"></script>')
READY = '<span id="page-ready" hidden></span>'


@lru_cache(maxsize=None)
def _eq_sizes(path):
    return json.dumps(json.loads(Path(path).read_text(encoding="utf-8")), separators=(",", ":"))


@lru_cache(maxsize=None)
def _inline(path):
    return "data:image/webp;base64," + base64.b64encode(Path(path).read_bytes()).decode()


def on_page_context(context, page, config, nav):
    image = page.meta.get("hero_image") or ("assets/images/index.jpg" if page.is_homepage else None)
    if image:
        large = Path(image).parent / "hero" / (Path(image).stem + ".webp")
        small = Path(config["docs_dir"]) / large.with_name(large.stem + "-s.webp")
        if not small.exists():
            raise FileNotFoundError(f"{small} がありません。tools/make_hero_images.py の NAMES に足して実行してください")
        context["hero_large"] = large.as_posix()
        context["hero_small"] = _inline(str(small))
    if page.meta.get("hero_image") and not page.is_homepage:
        # 分野の一覧（docs/<分野>/index.md）はその分野の式，ほかはトップと同じ式（tools/home_equations/）
        field = re.match(r"^(\d\d[a-z_]+)/index\.md$", page.file.src_uri)
        eq = "assets/images/eq/" + (field.group(1) + "/" if field else "")
        sizes = Path(config["docs_dir"]) / eq / "sizes.json"
        if not sizes.exists():
            eq, sizes = "assets/images/eq/", Path(config["docs_dir"]) / "assets/images/eq/sizes.json"
        context["hero_eq_base"] = eq
        context["hero_eq_sizes"] = _eq_sizes(str(sizes))
    return context


def on_post_page(output, page, config):
    if 'class="arithmatex"' not in output and "data-tb-widget" not in output:
        output = MATHJAX.sub("", output)
    ready = READY
    if page.is_homepage:
        # トップは home-motion.js が画面を組み立てるので，組み立てが終わるところまで待つ
        script = HOME_MOTION.search(output)
        if script:
            output = output.replace(script.group(0), "", 1)
            ready = script.group(0).strip() + READY
    # 本文の終わりに置く。このあとに続くスクリプトは待たない
    return output.replace('<script id="__config"', ready + '<script id="__config"', 1)
