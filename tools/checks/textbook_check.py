"""各章の基本事項のページ（`docs/<分野>/<章>/00_textbook.md`）の形を点検する。

    python3 tools/checks/textbook_check.py                 # すべての基本事項のページ
    python3 tools/checks/textbook_check.py docs/02electromagnetism
    python3 tools/checks/textbook_check.py --fix           # 直せるところは直す

Antigravity などで本文を作ったあと，マージの前に流す。見つかれば一覧を出して 1 で終わる。
見た目はフック（hooks/problem_layout.py）とスタイルシートが受け持つので，ここでは
Markdown の書き方が決まりどおりかだけを見る。--fix で直すのは次の2つ。

- 題名（`# ...`）を `<章名>の基本事項` にする（章名は章の `.pages` の title から取る）。
- 分野の index.md で，その章のリストの先頭に基本事項のページへのリンクを置く。

文体は別に `python3 tools/checks/flag_sentences.py <分野>` で点検する。
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / "docs"
WIDGET_JS = DOCS / "javascripts" / "textbook-widgets.js"

FRONT = re.compile(r"\A---\n(.*?)\n---\n", re.S)
H1 = re.compile(r"^# (.+)$", re.M)
LINK = re.compile(r"\]\(([^)\s]+?\.md)(#[^)]*)?\)")
IMG = re.compile(r"!\[[^\]]*\]\(([^)#\s]+)")
BLOCK = re.compile(r"<(div|aside|figure|section)[^>]*markdown[^>]*>(.*?)</\1>", re.S)
MATH = re.compile(r"\$[^$]*\$")


def chapter_name(chapter_dir: Path) -> str:
    pages = chapter_dir / ".pages"
    if not pages.is_file():
        return ""
    m = re.search(r"^title:\s*['\"]?\s*\d+\.\s*(.+?)['\"]?\s*$", pages.read_text(encoding="utf-8"), re.M)
    return m.group(1).strip() if m else ""


def expected_title(name: str) -> str:
    # 章名が「基本」で終わるときは「基本の基本事項」と重ねない
    return f"{name}事項" if name.endswith("基本") else f"{name}の基本事項"


def widget_names() -> set:
    if not WIDGET_JS.is_file():
        return set()
    return set(re.findall(r'kind === "([^"]+)"', WIDGET_JS.read_text(encoding="utf-8")))


def check_page(md: Path, fix: bool, widgets: set) -> list:
    issues = []
    rel = md.relative_to(ROOT)
    text = md.read_text(encoding="utf-8")
    chapter_dir = md.parent
    subject_dir = chapter_dir.parent

    front = FRONT.match(text)
    if not front or not re.search(r"^type:\s*textbook\s*$", front.group(1), re.M):
        issues.append("フロントマターに `type: textbook` がない")

    name = chapter_name(chapter_dir)
    want = expected_title(name) if name else ""
    h1 = H1.search(text)
    if not h1:
        issues.append("題名（`# ...`）がない")
    elif want and h1.group(1).strip() != want:
        if fix:
            text = text[: h1.start(1)] + want + text[h1.end(1):]
            md.write_text(text, encoding="utf-8")
            issues.append(f"[直した] 題名を「{want}」にした")
        else:
            issues.append(f"題名が「{h1.group(1).strip()}」になっている（「{want}」にする）")
    title = want or (h1.group(1).strip() if h1 else "")

    # 分野の index.md：章のリストの先頭に基本事項のページへのリンク
    index = subject_dir / "index.md"
    if index.is_file() and title:
        itext = index.read_text(encoding="utf-8")
        link = f"{chapter_dir.name}/00_textbook.md"
        first = re.search(rf"^([ \t]*)\* \[[^\]]*\]\({re.escape(chapter_dir.name)}/[^)]+\.md\)[ \t]*$", itext, re.M)
        line = f"* [{title}]({link})"
        if not first:
            issues.append(f"{index.relative_to(ROOT)} に第{int(chapter_dir.name)}章のリストが見つからない")
        elif first.group(0).strip() != line:
            if link in itext:
                old = re.search(rf"^[ \t]*\* \[[^\]]*\]\({re.escape(link)}\)[ \t]*\n", itext, re.M)
                if fix:
                    itext = itext.replace(old.group(0), "", 1)
                elif old.start() != first.start():
                    issues.append(f"{index.relative_to(ROOT)} で基本事項のリンクが章のリストの先頭にない")
                else:
                    issues.append(f"{index.relative_to(ROOT)} のリンクの文言が題名と違う（「{title}」にする）")
            elif not fix:
                issues.append(f"{index.relative_to(ROOT)} の章のリストの先頭に `{line}` がない")
            if fix:
                first = re.search(rf"^([ \t]*)\* \[[^\]]*\]\({re.escape(chapter_dir.name)}/[^)]+\.md\)[ \t]*$", itext, re.M)
                itext = itext[: first.start()] + first.group(1) + line + "\n" + itext[first.start():]
                index.write_text(itext, encoding="utf-8")
                issues.append(f"[直した] {index.relative_to(ROOT)} の章のリストの先頭にリンクを置いた")

    # 前提となる知識
    if 'class="related related--prereq"' not in text:
        issues.append('前提となる知識の欄（`<section class="related related--prereq" ... markdown>`）がない')

    # リンク先と図のファイルがあるか
    for m in LINK.finditer(text):
        if m.group(1).startswith("http"):
            continue
        if not (chapter_dir / m.group(1)).resolve().is_file():
            issues.append(f"リンク先がない：{m.group(1)}")
    for m in IMG.finditer(text):
        if not (chapter_dir / m.group(1)).resolve().is_file():
            issues.append(f"図のファイルがない：{m.group(1)}")

    # この節の問題：章の問題が漏れていないか
    listed = set()
    for block in re.finditer(r'<div class="textbook-problems"[^>]*>(.*?)</div>', text, re.S):
        listed |= {Path(l).stem for l, _ in LINK.findall(block.group(1)) if "/" not in l}
    problems = sorted(p.stem for p in chapter_dir.glob("*.md") if p.name != md.name)
    missing = [p for p in problems if p not in listed]
    if missing:
        issues.append("「この節の問題」に出てこない章の問題：" + "，".join(missing))

    # まとめ箱の見出し
    for m in re.finditer(r'<div class="tb-box"([^>]*)>', text):
        t = re.search(r'data-title="([^"]*)"', m.group(1))
        if not t:
            issues.append("まとめ箱に `data-title` がない")
        else:
            # 見出しの数式は $...$ で囲む（フックが MathJax で組む）。囲み忘れの TeX は生のまま出る
            outside = re.sub(r"\$[^$]+\$", "", t.group(1))
            if re.search(r"[\\_^{}$]", outside):
                issues.append(f"まとめ箱の見出しの数式が $ で囲まれていない：{t.group(1)}")

    # 補足の見出し
    for m in re.finditer(r'<aside class="rigor-note"([^>]*)>', text):
        if "data-summary=" not in m.group(1):
            issues.append("補足（rigor-note）に `data-summary` がない")

    # 動く図
    for name_ in re.findall(r'data-tb-widget="([^"]+)"', text):
        if name_ not in widgets:
            issues.append(f"動く図 `{name_}` が textbook-widgets.js にない")

    # <div markdown> などの中の `<x`
    for block in BLOCK.finditer(text):
        for math in MATH.finditer(block.group(2)):
            if re.search(r"<[A-Za-z]", math.group(0)):
                line = text.count("\n", 0, block.start(2) + math.start()) + 1
                issues.append(f"{line} 行目：数式の `<` の前後に空白を入れる（{math.group(0)[:40]}）")

    # 微分の d を記号の直後に詰めて書くと，`\cdotd` のような存在しない命令になって表示が崩れる
    for m in re.finditer(r"\\(cdot|times|wedge|quad|qquad)d(?![a-z])", text):
        line = text.count("\n", 0, m.start()) + 1
        issues.append(f"{line} 行目：`{m.group(0)}` は存在しない命令（`\\{m.group(1)} d` のように空白を入れる）")

    return [f"{rel}: {i}" for i in issues]


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    fix = "--fix" in sys.argv
    targets = [Path(a) for a in args] or [DOCS]
    widgets = widget_names()
    pages = []
    for t in targets:
        t = t if t.is_absolute() else ROOT / t
        pages += [t] if t.is_file() else sorted(t.rglob("00_textbook.md"))
    found = []
    for md in pages:
        found += check_page(md, fix, widgets)
    for line in found:
        print(line)
    rest = [l for l in found if "[直した]" not in l]
    print(f"{len(pages)} ページを点検：直すところ {len(rest)} 件")
    sys.exit(1 if rest else 0)


if __name__ == "__main__":
    main()
