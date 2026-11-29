"""SNS でシェアしたときのカード画像（OGP 画像，1200×630）を問題ごとに作る。

    python3 tools/make_og_images.py

docs/assets/og/<分野>/<章>/<問題>.jpg，docs/assets/og/pastexam/<大学>/<問題>.jpg と，
問題以外のページ用の docs/assets/og/default.jpg を書き出す。
問題の図を並べた暗い背景に，トップの分野カードと同じすりガラスの板を置き，
分野と章・番号・題名・難易度のバーを入れる。右下に Practice Physics の題名。
描画には Pillow を使う（pip install pillow）。書体は tools/fonts/ の Zen Kaku Gothic New，
題名とロゴの画像は tools/og/ にある。問題を追加・改題したら実行し直す。
"""

import random
import re
import sys
from pathlib import Path

import yaml
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
OUT = DOCS / "assets/og"
FONTS = ROOT / "tools/fonts"
PARTS = ROOT / "tools/og"
RING = sorted((DOCS / "assets/images/ring").glob("*.webp"))

SUBJECTS = {
    "01mechanics": "力学",
    "02electromagnetism": "電磁気学",
    "03thermodynamics": "熱力学",
    "04quantum_mechanics": "量子力学",
    "05statistical_mechanics": "統計力学",
    "06solid_state": "物性物理学",
    "14calculus": "微積分",
    "07linear_algebra": "線形代数",
    "08differential_equations": "微分方程式",
    "09vector_analysis": "ベクトル解析",
    "10integral_transforms": "積分変換",
    "11complex_analysis": "複素関数",
    "12special_functions": "特殊関数・変分法",
    "13probability_statistics": "確率・統計",
}
LEVELS = {"基本": 1, "標準": 2, "発展": 3}
LEVEL_TEXT = {1: "基本　定期試験に出てくる程度", 2: "標準　院試のベーシックな問題", 3: "発展　やや発展的なトピック"}
EXAM_SHORT = {"東京大学大学院理学系研究科物理学専攻": "東大理物"}

W, H = 1200, 630
BOX = (80, 92, 1120, 478)
PAD = 56
WHITE = (255, 255, 255, 255)
DIM = (255, 255, 255, 184)


def _font(weight: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONTS / f"ZenKakuGothicNew-{weight}.ttf"), size)


SMALL = _font("Regular", 28)
URL = _font("Regular", 26)
TITLE_1 = _font("Medium", 62)
TITLE_2 = _font("Medium", 50)
WORDMARK = Image.open(PARTS / "wordmark.png").convert("RGBA")
MARK = Image.open(PARTS / "mark.png").convert("RGBA")


def _text(draw, xy, text, font, fill, spacing=0.0, right=False):
    """字間をあけて1行を書く。right=True なら xy の x を右端にする。"""
    x, y = xy
    widths = [draw.textlength(c, font=font) for c in text]
    total = sum(widths) + spacing * font.size * (len(text) - 1)
    if right:
        x -= total
    for c, w in zip(text, widths):
        draw.text((x, y), c, font=font, fill=fill)
        x += w + spacing * font.size


def _wrap(draw, text, font, width):
    lines, cur = [], ""
    for c in text:
        if cur and draw.textlength(cur + c, font=font) > width:
            lines.append(cur)
            cur = c
        else:
            cur += c
    return lines + [cur]


def _background(seed: str) -> Image.Image:
    """問題の図を並べて灰色にし，暗くする（トップの帯と同じ見え方）。"""
    rnd = random.Random(seed)
    picks = rnd.sample(RING, len(RING))
    bg = Image.new("RGB", (W, H), (245, 245, 245))
    tw, th, gap = 300, 216, 14
    x0 = -rnd.randint(0, tw // 2)
    i = 0
    for row in range(-1, H // (th + gap) + 2):
        off = (row % 2) * (tw // 2)
        for col in range(-1, W // (tw + gap) + 2):
            tile = Image.open(picks[i % len(picks)]).convert("L").resize((tw, th))
            i += 1
            bg.paste(tile.convert("RGB"), (x0 + col * (tw + gap) + off, 20 + row * (th + gap)))
    return Image.blend(bg, Image.new("RGB", (W, H), (14, 14, 14)), 0.86)


def _glass(img: Image.Image, radius: int = 28) -> None:
    """BOX の範囲をぼかして白を少し混ぜ，角の丸い板にする。"""
    x0, y0, x1, y1 = BOX
    region = img.crop(BOX).filter(ImageFilter.GaussianBlur(18))
    region = Image.blend(region, Image.new("RGB", region.size, (255, 255, 255)), 0.10)
    mask = Image.new("L", region.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, x1 - x0 - 1, y1 - y0 - 1), radius, fill=255)
    img.paste(region, (x0, y0), mask)


def card(path: Path, where: str, number: str, title: str, level: int, note: str = "") -> None:
    img = _background(str(path.relative_to(OUT)) if path.is_relative_to(OUT) else str(path))
    _glass(img)
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.rounded_rectangle(BOX, 28, outline=(255, 255, 255, 64), width=2)
    left, right = BOX[0] + PAD, BOX[2] - PAD

    _text(d, (left, BOX[1] + 44), where, SMALL, DIM)
    if number:
        _text(d, (right, BOX[1] + 44), number, SMALL, DIM, right=True)

    font, lines = TITLE_1, _wrap(d, title, TITLE_1, right - left)
    if len(lines) > 1:
        font, lines = TITLE_2, _wrap(d, title, TITLE_2, right - left)
        if len(lines) > 2:
            lines = lines[:1] + [lines[1][:-1] + "…"]
    y = BOX[1] + (112 if len(lines) == 1 else 104)
    for line in lines:
        _text(d, (left, y), line, font, WHITE, spacing=0.04)
        y += 70

    # 難易度のバー：難易度の数だけ明るくする（トップの分野カードのバーと同じ太さと間隔）
    ybar = BOX[3] - 112
    seg = (right - left - 2 * 8) / 3
    for i in range(3):
        x = left + i * (seg + 8)
        fill = (232, 232, 232, 255) if i < level else (255, 255, 255, 36)
        d.rounded_rectangle((x, ybar, x + seg, ybar + 8), 4, fill=fill)
    if level:
        _text(d, (left, ybar + 30), f"{'★' * level}{'☆' * (3 - level)}  {LEVEL_TEXT[level]}", SMALL, DIM)
    elif note:
        _text(d, (left, ybar + 30), note, SMALL, DIM)

    layer.alpha_composite(MARK, (80, 520))
    layer.alpha_composite(WORDMARK, (80 + MARK.width + 16, 520 + (MARK.height - WORDMARK.height) // 2 + 2))
    _text(d, (1120, 534), "practice-physics.com", URL, (255, 255, 255, 150), right=True)

    out = Image.alpha_composite(img.convert("RGBA"), layer).convert("RGB")
    path.parent.mkdir(parents=True, exist_ok=True)
    out.save(path, quality=82, optimize=True, progressive=True)


def _meta(md: Path):
    text = md.read_text(encoding="utf-8")
    m = re.match(r"---\s*\n(.*?)\n---", text, re.DOTALL)
    meta = (yaml.safe_load(m.group(1)) if m else None) or {}
    title = re.search(r"^#\s+(.+?)\s*$", text, re.MULTILINE).group(1)
    return title, meta


def _chapter_title(subject: str, chapter: str) -> str:
    pages = DOCS / subject / chapter / ".pages"
    if pages.exists():
        data = yaml.safe_load(pages.read_text(encoding="utf-8")) or {}
        return str(data.get("title", chapter))
    return chapter


def _problem_count() -> int:
    return sum(1 for s in SUBJECTS if (DOCS / s).is_dir() for _ in (DOCS / s).glob("*/*.md"))


def main() -> None:
    card(OUT / "default.jpg", "物理6分野と物理数学", "", "大学物理の問題集", 0,
         f"{_problem_count()}問の問題と解答・解説を分野別に掲載しています")
    count = 0
    for subject, name in SUBJECTS.items():
        if not (DOCS / subject).is_dir():
            continue
        for chapter_dir in sorted(p for p in (DOCS / subject).iterdir() if p.is_dir()):
            chapter = _chapter_title(subject, chapter_dir.name)
            chapter_no = re.match(r"\d+", chapter)
            chapter_name = re.sub(r"^\d+\.\s*", "", chapter)
            for i, md in enumerate(sorted(chapter_dir.glob("*.md")), 1):
                title, meta = _meta(md)
                tags = meta.get("tags") or []
                level = next((LEVELS[t] for t in tags if t in LEVELS), 0)
                number = f"{chapter_no.group(0)}-{i}" if chapter_no else ""
                card(OUT / subject / chapter_dir.name / f"{md.stem}.jpg", f"{name}｜{chapter_name}", number, title, level)
                count += 1
    for md in sorted((DOCS / "pastexam").glob("*/*.md")):
        title, meta = _meta(md)
        if not meta.get("exam_number"):
            continue
        univ = EXAM_SHORT.get(meta.get("exam_university", ""), meta.get("exam_university", ""))
        topic = title.split("：", 1)[1] if "：" in title else title
        where = f"{univ}｜{meta.get('exam_year', '')} {meta.get('exam_subject', '')}"
        card(OUT / "pastexam" / md.parent.name / f"{md.stem}.jpg", where, str(meta["exam_number"]), topic, 0,
             "院試過去問の解答・解説")
        count += 1
    print(f"{count} cards + default")


if __name__ == "__main__":
    if len(sys.argv) > 2 and sys.argv[1] == "--sample":
        card(Path(sys.argv[2]), "力学｜運動方程式と力学の基本", "2-1", "斜面上の束縛運動と摩擦", 1)
    else:
        main()
