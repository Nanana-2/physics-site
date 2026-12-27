#!/usr/bin/env python3
"""ページ上部の見出しの写真を，白黒にして暗くした軽い画像に変える。

もとの写真：docs/assets/images/<名前>.jpg
できる画像：docs/assets/images/hero/<名前>.webp（PC 用）と <名前>-s.webp（スマホ用。HTML に直接入れる）

写真と黒い塗りを別々に重ねると，写真だけが遅れて出る。そのため，1枚の画像にまとめておく。
写真を足したり差し替えたりしたら，`python3 tools/make_hero_images.py` を実行する（Pillow が要る）。
"""
from pathlib import Path

from PIL import Image

IMAGES = Path(__file__).resolve().parents[1] / "docs/assets/images"
NAMES = ["index", "mechanical", "electromagnetism", "thermodynamics", "quantum_mechanics",
         "statistical_mechanics", "finder", "print", "tag"]
BLACK, ALPHA = 11, 0.58  # 黒い塗りの明るさと濃さ。下へ向けて少し濃くする分は extra.css で足す
GRAY = (0.2126, 0.7152, 0.0722, 0)  # CSS の grayscale(1) と同じ重み


def main():
    out = IMAGES / "hero"
    out.mkdir(exist_ok=True)
    for name in NAMES:
        im = Image.open(IMAGES / f"{name}.jpg").convert("RGB").convert("L", GRAY)
        # 見出しは横長で，写真の中央だけが見える。縦に長い分は切り落とす
        h = min(im.height, round(im.width * 0.75))
        top = (im.height - h) // 2
        im = im.crop((0, top, im.width, top + h))
        im = im.point([round(v * (1 - ALPHA) + BLACK * ALPHA) for v in range(256)]).convert("RGB")
        for suffix, width, quality in (("", 1920, 70), ("-s", 800, 55)):
            w = min(width, im.width)
            path = out / f"{name}{suffix}.webp"
            im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(path, quality=quality, method=6)
            print(f"{path.name}\t{path.stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    main()
