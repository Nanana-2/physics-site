"""問題ページの組版：問題文を枠で囲み，難易度の★と小問のぶら下げインデントを付ける。

Markdown 側は今まで通り「## 問題」…「---」…「## 解答・解説」と書けばよく，
ここで HTML を次の形に組み替える（見出しの id はそのまま残すので目次はそのまま使える）。

    <div class="problem-box">
      <h2 id="..."><span>問題</span><span class="problem-stars">★☆☆</span></h2>
      <div class="problem-box__body"> 問題文（小問は p.subq） </div>
    </div>

タイトルの h1 には class="problem-title" を付け，パンくずはタイトルの下へ移す。
分野別の問題一覧（<分野>/index.md）は，章ごとのカードを番号・タイトル・★の目次に組み替える。
"""

import posixpath
import re
from pathlib import Path

import material
import yaml

SUBJECT_DIRS = (
    "15hs_mechanics",
    "16hs_thermodynamics",
    "17hs_waves",
    "18hs_electromagnetism",
    "19hs_atomic",
    "01mechanics",
    "02electromagnetism",
    "03thermodynamics",
    "04quantum_mechanics",
    "05statistical_mechanics",
    "06solid_state",
    "14calculus",
    "07linear_algebra",
    "08differential_equations",
    "09vector_analysis",
    "10integral_transforms",
    "11complex_analysis",
    "12special_functions",
    "13probability_statistics",
)
LEVELS = {"基本": 1, "標準": 2, "発展": 3}
BLANK_LABEL = re.compile(r"\[ [ア-ン] \]")

PROBLEM_HEADING = re.compile(r'<h2 id="([^"]+)">問題</h2>')
SUBQUESTION = re.compile(r"<p>\((\d+)\)\s*(.*?)</p>", re.DOTALL)
SOURCE_NOTE = re.compile(r"<blockquote>\s*<p>(出典：.*?)</p>\s*</blockquote>", re.DOTALL)
SUBQUESTION_SUB = re.compile(r"<p>\(([a-z]|[ivx]{2,4})\)\s*(.*?)</p>", re.DOTALL)


def _level_from_tags(tags) -> int:
    if isinstance(tags, str):
        tags = [tags]
    return next((LEVELS[tag] for tag in tags or [] if tag in LEVELS), 0)


def _is_minor(meta) -> bool:
    # フロントマターの importance: 補足 の問題は，星を灰色にする（重要度の区別。星の数は難易度のまま）
    return str((meta or {}).get("importance") or "").strip() == "補足"


def _stars_html(level: int, cls: str, on: str = "★", off: str = "☆", minor: bool = False) -> str:
    if not level:
        return ""
    if minor:
        cls += " stars--minor"
    return (
        f'<span class="{cls}" aria-label="難易度 {level}/3">'
        f'<span class="on">{on * level}</span><span class="off">{off * (3 - level)}</span></span>'
    )


def _exam_level(meta) -> int:
    # 過去問の難易度はフロントマターの exam_level（1〜3）。本編の★と区別するため † で出す
    try:
        level = int(meta.get("exam_level") or 0)
    except (TypeError, ValueError):
        return 0
    return level if 1 <= level <= 3 else 0


def _stars(meta) -> str:
    exam = bool(meta.get("exam_number"))
    level = _exam_level(meta) if exam else _level_from_tags(meta.get("tags"))
    if not level:
        return ""
    on, off = ("†", "†") if exam else ("★", "☆")
    return (
        f'<span class="problem-stars{" problem-stars--exam" if exam else ""}{" stars--minor" if _is_minor(meta) else ""}" aria-label="難易度 {level}/3">'
        f'<span class="problem-stars__on">{on * level}</span>'
        f'<span class="problem-stars__off">{off * (3 - level)}</span></span>'
    )


# 小問の途中で設定を足す前置きの段落（「以下，〜の場合を考える。」など）は，小問の続きとして下げない
LEAD_PARAGRAPH = re.compile(r'<p class="problem-source">|<p class="problem-lead">|<p>(?=以下，|以下では|以下の設問では|以下の小問では|次に，|つぎに，|最後に，|続いて，)')
SUBQ = '<p class="subq">'
SUBQ_SUB = '<p class="subq subq--sub">'


def _wrap_after(segment: str, marker: str, cls: str, inner=None) -> str:
    """marker の小問ごとに，その後ろ（次の小問か前置きの段落まで）を cls の div で囲む。
    外側の小問では，後ろにまだ (a)，(b) が続く前置きの段落はその小問の中のものとして囲む。"""
    parts = segment.split(marker)
    for i in range(1, len(parts)):
        end = parts[i].index("</p>") + len("</p>")
        rest = parts[i][end:]
        lead = next((m for m in LEAD_PARAGRAPH.finditer(rest)
                     if not inner or SUBQ_SUB not in rest[m.start():]), None)
        cont, tail = (rest[: lead.start()], rest[lead.start() :]) if lead else (rest, "")
        if inner:
            cont = inner(cont)
        if cont.strip():
            cont = f'<div class="{cls}">{cont}</div>'
        parts[i] = parts[i][:end] + cont + tail
    return marker.join(parts)


def _indent_continuations(body: str) -> str:
    """小問の途中に別行立ての数式や箇条書きがあるとき，その後ろ（次の小問まで）も小問の本文と同じだけ下げる。
    (1) の中の (a)，(b) のような小問も，同じ形で1段深く下げる。"""
    return _wrap_after(body, SUBQ, "subq__cont", inner=lambda s: _wrap_after(s, SUBQ_SUB, "subq__cont"))


def _band_label(page) -> str:
    """問題の帯の見出し。過去問は「東大理物 令和8年度 第1問」のように題名の「：」より前を出す。"""
    if page.meta.get("exam_number"):
        return str(page.meta.get("title", "")).split("：")[0] or "過去問"
    return "総合問題" if _is_comprehensive(page.file.src_uri) else "問題"


def on_page_content(html, page, config, files):
    if page.file.src_uri == "books.md":
        return _books(html)
    if page.is_homepage:
        return _home(html, page, config)
    if page.file.src_uri == "physmath.md":
        return _physmath(html, config)
    if page.file.src_uri == "hsphys.md":
        return _physmath(html, config, HS_SUBJECTS)
    if page.file.src_uri == "pastexam/index.md":
        return html + _exam_top(page, config)
    if re.fullmatch(r"pastexam/[^/]+/index\.md", page.file.src_uri):
        return html + _exam_years(page, config)
    if not page.file.src_uri.startswith(SUBJECT_DIRS) and not page.meta.get("exam_number"):
        return html
    # 穴埋めの空欄「[ ア ]」は途中で改行しないよう1つにまとめる（スマホで「[ ウ」と「]」が別の行に分かれていた）
    html = BLANK_LABEL.sub(r'<span class="blank-label">\g<0></span>', html)
    if page.file.src_uri.endswith("/index.md"):
        return _subject_index(html, page, config)
    if page.meta.get("type") == "textbook":
        return _textbook(html, page, config)
    heading = PROBLEM_HEADING.search(html)
    if not heading:
        return html
    # 問題文は「問題」の見出しから，解答の前の区切り線（---）まで
    rule = re.compile(r"<hr\s*/?>").search(html, heading.end())
    if not rule:
        return html

    body = html[heading.end() : rule.start()]
    body = SUBQUESTION.sub(
        lambda m: f'<p class="subq"><span class="subq__number">({m.group(1)})</span>'
        f"<span>{m.group(2)}</span></p>",
        body,
    )
    body = SUBQUESTION_SUB.sub(
        lambda m: f'<p class="subq subq--sub"><span class="subq__number">({m.group(1)})</span>'
        f"<span>{m.group(2)}</span></p>",
        body,
    )
    # 過去問の出典の注記：引用の枠をやめ，小問の続きとして下げずに，上に細い線を引いて置く
    body = SOURCE_NOTE.sub(r'<p class="problem-source">\1</p>', body)
    body = _indent_continuations(body)
    box = (
        '<div class="problem-box">'
        f'<h2 id="{heading.group(1)}"><span>{_band_label(page)}</span>{_stars(page.meta)}</h2>'
        f'<div class="problem-box__body">{body}</div>'
        "</div>"
    )
    rest = html[rule.end() :]
    # 解答・解説の帯と，小問ごとの小見出し（(1) の右に細い線）
    rest = re.sub(r'<h2 id="([^"]+)">解答・解説</h2>', r'<h2 id="\1" class="solution-heading">解答・解説</h2>', rest, count=1)
    rest = re.sub(r'<h3 id="([^"]+)">', r'<h3 id="\1" class="solution-part">', rest)
    rest = _fold_answers(rest)
    head = re.sub(r"<h1 ", '<h1 class="problem-title" ', html[: heading.start()], count=1)
    # 作成中の注意書きは「Markdownでコピー」のボタンの下に置く
    notes = "".join(WIP_NOTE.findall(head))
    head = WIP_NOTE.sub("", head)
    return head + _copy_source(page) + notes + box + rest


WIP_NOTE = re.compile(r'<p class="wip-note">.*?</p>', re.DOTALL)
ANSWER_TOGGLE = '<button type="button" class="answer-toggle" data-answer-toggle hidden>解答を見る</button>'


def _fold_answers(rest: str) -> str:
    """小問ごとの解答（(1) の見出しの下から次の見出しまで）を折りたためるように包む。
    JavaScript が動かないときは全部見えたまま（javascripts/answers.js がボタンを出して閉じる）。"""
    heading = re.search(r'<h2 id="[^"]+" class="solution-heading">.*?</h2>', rest)
    if not heading:
        return rest
    before, after = rest[: heading.end()], rest[heading.end() :]
    # 末尾の補足は，最後の解答の外へ出して，押すと開く1行（details）にする
    # 途中にも補足があるページで，途中の補足から末尾までを1つの補足と取り違えないよう，最後の補足だけを取る
    note = ""
    m = re.search(r'<aside class="rigor-note">((?:(?!<aside class="rigor-note">).)*?)</aside>\s*$', after, re.DOTALL)
    if m:
        after = after[: m.start()]
        note = ('<details class="rigor-note"><summary>'
                f'<span class="rigor-note__icon" aria-hidden="true">{_icon("circle-info")}</span>補足</summary>'
                f'<div class="rigor-note__body">{m.group(1).strip()}</div></details>')
    parts = re.split(r'(<h3 id="[^"]+" class="solution-part">.*?</h3>)', after)
    if len(parts) == 1:
        return before + ANSWER_TOGGLE + f'<div class="answer"><div class="answer__inner">{after}</div></div>' + note
    out = parts[0]
    for i in range(1, len(parts), 2):
        out += parts[i] + ANSWER_TOGGLE + f'<div class="answer"><div class="answer__inner">{parts[i + 1]}</div></div>'
    return before + out + note


def _is_comprehensive(path: str) -> bool:
    # 総合問題はファイル名の番号を 9xx にする（<章>_910.md など）
    return re.search(r"_9\d\d$", Path(path).stem) is not None


def _copy_source(page) -> str:
    """「Markdown でコピー」用に，問題と解答の Markdown をページに埋め込む（図は「（図）」に置き換える）。"""
    title = page.title or ""
    text = re.sub(r"<figure.*?</figure>", "（図は省略）", page.markdown or "", flags=re.DOTALL)
    text = re.sub(r'<aside class="rigor-note" markdown>\s*(.*?)\s*</aside>', r"補足：\1", text, flags=re.DOTALL)
    text = re.sub(r'<div class="approach" markdown>\s*(.*?)\s*</div>', r"考え方：\1", text, flags=re.DOTALL)
    text = re.sub(r'<div class="approach-points" markdown>\s*(.*?)\s*</div>', r"性質：\n\1", text, flags=re.DOTALL)
    text = re.sub(r"\n{3,}", "\n\n", text).strip()
    text = f"# {title}\n\n{text}" if not text.startswith("# ") else text
    text = text.replace("</", "<\\/")
    return (
        '<div class="page-tools">'
        '<button type="button" class="page-tools__copy" data-copy-markdown hidden>'
        '<span class="page-tools__icon" aria-hidden="true"></span><span data-copy-label>Markdownでコピー</span></button></div>'
        f'<script type="text/markdown" id="page-markdown">{text}</script>'
    )


BREADCRUMB = re.compile(r'<nav class="md-path".*?</nav>\s*', re.DOTALL)
ARTICLE_START = '<article class="md-content__inner md-typeset">'


# ---- 関連する問題：hooks/related_problems.txt のグループから，前後の問題とこの章の問題の下に並べる ----
RELATED_FILE = Path(__file__).with_name("related_problems.txt")
_related_cache = {}


def _related_index(docs: Path) -> dict:
    if "index" in _related_cache:
        return _related_cache["index"]
    index = {}
    for raw in RELATED_FILE.read_text(encoding="utf-8").splitlines():
        group = raw.split("#")[0].split()
        for key in group:
            index.setdefault(key, [])
            for other in group:
                if other != key and other not in index[key]:
                    index[key].append(other)
    # 高校物理の問題は，本文に書いた大学の問題へのリンクをそのまま関連にする（逆向きにも足す）。
    # related_problems.txt のグループとは違い，リンク先の大学の問題どうしはつながない
    for slug, *_ in HS_SUBJECTS:
        for md in sorted((docs / slug).glob("*/[0-9][0-9]_[0-9]*.md")):
            key = f"{slug}/{md.stem}"
            for subject, stem in HS_LINK.findall(md.read_text(encoding="utf-8")):
                other = f"{subject}/{stem}"
                if not (docs / subject / stem[:2] / f"{stem}.md").exists():
                    continue
                for a, b in ((key, other), (other, key)):
                    index.setdefault(a, [])
                    if b not in index[a]:
                        index[a].append(b)
    _related_cache["index"] = index
    return index


HS_LINK = re.compile(r"\]\(\.\./\.\./((?:0[1-9]|1[0-4])[a-z_]+)/\d\d/(\d\d_\d+)\.md")


def _problem_info(docs: Path, key: str):
    subject, stem = key.split("/")
    chapter = stem[:2]
    files = sorted(f for f in (docs / subject / chapter).glob("*.md") if _front_matter(f).get("type") != "textbook")
    path = docs / subject / chapter / f"{stem}.md"
    title = re.search(r"^# (.*)$", path.read_text(encoding="utf-8"), re.M).group(1)
    number = f"{int(chapter)}-{files.index(path) + 1}"
    return subject, number, title, f"{subject}/{chapter}/{stem}/"


# ---- 院試過去問との関連：pastexam/todai-ributsu/related_links.md の「過去問ごとの関連一覧」を読む ----
# 各過去問は「#### `<過去問キー>` 題名」で始まり，その下に「関連する本編の問題」「関連する過去問」の箇条書きが
# `<キー>` で始まる形で並ぶ。本編の問題ページには，そこから逆に引いた過去問を新しい年度から並べる。
EXAM_LINKS_FILE = Path(__file__).resolve().parent.parent / "pastexam" / "todai-ributsu" / "related_links.md"
EXAM_DIR = "pastexam/todai-ributsu"


def _exam_links() -> dict:
    if "exam" in _related_cache:
        return _related_cache["exam"]
    links = {"main": {}, "exam": {}, "reverse": {}}
    if EXAM_LINKS_FILE.exists():
        text = EXAM_LINKS_FILE.read_text(encoding="utf-8")
        body = text.split("## 過去問ごとの関連一覧", 1)[-1].split("\n## ", 1)[0]
        for block in re.split(r"^#### ", body, flags=re.M)[1:]:
            key = re.match(r"`([^`]+)`", block).group(1)
            main, exam, target = [], [], None
            for line in block.splitlines():
                if "**関連する本編の問題**" in line:
                    target = main
                elif "**関連する過去問**" in line:
                    target = exam
                elif target is not None:
                    m = re.match(r"\s+- `([^`]+)`", line)
                    if m:
                        target.append(m.group(1))
            links["main"][key] = main
            links["exam"][key] = exam
            # 一覧は新しい年度から並んでいるので，読んだ順に足せば逆引きも新しい順になる
            for other in main:
                links["reverse"].setdefault(other, []).append(key)
    _related_cache["exam"] = links
    return links


def _exam_info(docs: Path, key: str):
    meta = _front_matter(docs / EXAM_DIR / f"{key}.md")
    head, _, name = meta.get("title", key).partition("：")
    return f"{name or head}【{head}】", f"{EXAM_DIR}/{key}/"


def _related_section(label: str, links) -> str:
    items = "".join(f'<li><a class="related__link" href="{href}">{text}</a></li>' for href, text in links)
    return (
        f'<section class="related" aria-label="{label}">'
        f'<span class="related__label"><span class="related__icon" aria-hidden="true">{_icon("link")}</span>{label}</span>'
        f'<ul class="related__list">{items}</ul></section>'
    )


def _related_html(page, config) -> str:
    src = page.file.src_uri
    docs = Path(config["docs_dir"])
    here = page.url.rstrip("/") or "."
    names = {slug: name for slug, name, _, _ in (*HS_SUBJECTS, *HOME_SUBJECTS, *MATH_SUBJECTS)}
    exam_links = _exam_links()

    def main_link(key):
        subject, number, title, url = _problem_info(docs, key)
        return posixpath.relpath(url, here) + "/", f"{title}【{names.get(subject, subject)}】"

    def exam_link(key):
        text, url = _exam_info(docs, key)
        return posixpath.relpath(url, here) + "/", text

    # 本編の問題と過去問を同じ「関連」の欄に並べる。本編の問題を先に，過去問をあとに置く
    em = re.fullmatch(EXAM_DIR + r"/(\w+)\.md", src)
    if em and em.group(1) != "index":
        key = em.group(1)
        links = [main_link(k) for k in exam_links["main"].get(key, [])[:5]]
        links += [exam_link(k) for k in exam_links["exam"].get(key, [])[:5]]
        return _related_section("関連", links) if links else ""

    m = re.match(r"(\d\d[a-z_]+)/\d\d/(\d\d_\d\d\d)\.md$", src)
    if not m:
        return ""
    key = f"{m.group(1)}/{m.group(2)}"
    # 他の分野の問題を先に，最大5つ。大学の問題のページでは，高校物理の問題をいちばん後ろにする
    hs = tuple(slug for slug, *_ in HS_SUBJECTS)
    here_hs = m.group(1) in hs
    others = sorted(
        _related_index(docs).get(key, []),
        key=lambda k: (not here_hs and k.startswith(hs), k.split("/")[0] == m.group(1)),
    )[:5]
    links = [main_link(k) for k in others]
    links += [exam_link(k) for k in exam_links["reverse"].get(key, [])[:3]]
    return _related_section("関連", links) if links else ""


# ---- 参考書：参考文献一覧（docs/books.md）の本を，同じ分野の問題ページ・基本事項のページの末尾に1冊ずつ出す ----
# 本の題名・著者・表紙・リンクは books.md のものをそのまま使う。紹介文は出さない。
# 過去問のページには出さない（収益につながるものを置かない決まり）。参考文献一覧に欄がない分野にも出ない。
BOOK_SECTIONS = {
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


def _book_list(docs: Path) -> dict:
    if "books" in _related_cache:
        return _related_cache["books"]
    text = (docs / "books.md").read_text(encoding="utf-8")
    books = {}
    for part in re.split(r"^## ", text, flags=re.MULTILINE)[1:]:
        name = part.splitlines()[0].strip()
        for card in part.split('<div class="book-card">')[1:]:
            img = re.search(r'<img src="([^"]+)"', card)
            title = re.search(r"<h3>(.*?)</h3>", card, re.DOTALL)
            meta = re.search(r'<p class="book-meta">(.*?)</p>', card, re.DOTALL)
            link = re.search(r'<a href="([^"]+)"[^>]*class="book-btn"', card)
            # 紹介文：参考文献一覧の段落をそのまま使う（著者の行は除く）
            text_ps = re.findall(r"<p>(.*?)</p>", card, re.DOTALL)
            if img and title and link:
                books.setdefault(name, []).append(
                    (img.group(1), title.group(1).strip(), meta.group(1).strip() if meta else "", link.group(1), text_ps)
                )
    _related_cache["books"] = books
    return books


def _book_html(page, config) -> str:
    """参考文献一覧の同じ分野の本を，紹介文ごと1冊出す。全部の本を書き出しておき，
    javascripts/book-pick.js が開くたびにランダムに1冊を見せる（JS がないときは問題の番号で決まる1冊）。"""
    # 問題ページ・基本事項のページと，分野の一覧ページ（目次の下）に出す
    m = re.match(r"(\d\d[a-z_]+)/(?:(\d\d)/(\d\d_\d\d\d|00_textbook)|index)\.md$", page.file.src_uri)
    if not m or m.group(1) not in BOOK_SECTIONS:
        return ""
    books = _book_list(Path(config["docs_dir"])).get(BOOK_SECTIONS[m.group(1)], [])
    if not books:
        return ""
    # JS がないときに見せる1冊：問題は番号，基本事項は章の番号で決める
    if m.group(3) == "00_textbook":
        shown = int(m.group(2)) % len(books)
    elif m.group(3):
        shown = (int(m.group(3).replace("_", "")) // 10) % len(books)
    else:
        shown = 0
    books_href = posixpath.relpath("books", page.url.rstrip("/")) + "/"
    cards = []
    for i, (img, title, meta, href, text_ps) in enumerate(books):
        meta_html = f'<p class="book-meta">{meta}</p>' if meta else ""
        body = "".join(f"<p>{t.strip()}</p>" for t in text_ps)
        cards.append(
            f'<div class="book-pick__card"{"" if i == shown else " hidden"}>'
            f'<a class="book-pick__cover" href="{href}" target="_blank" rel="noopener sponsored"><img src="{img}" alt="{title}の表紙" loading="lazy"></a>'
            f'<div class="book-pick__head"><p class="book-pick__title">{title}</p>{meta_html}</div>'
            f'<div class="book-pick__body">{body}'
            f'<div class="book-pick__actions"><a class="book-btn" href="{href}" target="_blank" rel="noopener sponsored">Amazonでみる</a>'
            f'<a class="book-pick__more" href="{books_href}">参考文献一覧</a></div></div></div>'
        )
    return (
        '<section class="book-pick" aria-label="参考書紹介">'
        '<p class="tb-prereq__label">参考書紹介（Amazonアソシエイト）</p>'
        f'<div class="book-pick__box">{"".join(cards)}</div></section>'
    )


def on_post_page(output, page, config):
    # 参考書紹介は，問題を印刷する・参考文献一覧のボタンの下（ページの最後）に置く
    book = "" if page.file.src_uri.endswith("index.md") else _book_html(page, config)
    if book:
        nav_at = output.find('<nav class="page-links')
        end = output.find("</nav>", nav_at) if nav_at >= 0 else -1
        if end >= 0:
            end += len("</nav>")
            output = output[:end] + book + output[end:]
    related = _related_html(page, config)
    if related:
        # 次の問題とこの章の問題の下（参考文献一覧の上）に置く
        # 過去問のページには参考文献の欄がないので，共有ボタンの上に置く
        at = output.find('<nav class="page-links')
        if at < 0:
            at = output.find('<section class="page-share')
        if at < 0:
            at = output.rfind("</article>")
        if at >= 0:
            output = output[:at] + related + output[at:]
    # パンくずは本文の中へ移して左端をそろえる。タイトルがあればその（下線の）下，なければ本文の先頭
    nav = BREADCRUMB.search(output)
    article = output.find(ARTICLE_START, nav.end()) if nav else -1
    if article < 0:
        return output
    title_end = output.find("</h1>", article)
    at = title_end + len("</h1>") if title_end >= 0 else article + len(ARTICLE_START)
    crumb = nav.group(0).replace('class="md-path__link"', 'class="md-path__link" aria-label="トップページ"', 1)
    return output[: nav.start()] + output[nav.end() : at] + crumb + output[at:]


# ---- 教科書ページ：見出し・折りたたみ補足・問題ロードマップの組版 ----

def _textbook(html: str, page, config) -> str:
    docs = Path(config["docs_dir"])
    chapter_dir = docs / Path(page.file.src_uri).parent
    chapter_no = int(chapter_dir.name) if chapter_dir.name.isdigit() else 0
    prob_files = sorted(f for f in chapter_dir.glob("*.md") if _front_matter(f).get("type") != "textbook")
    prob_num = {f.stem: f"{chapter_no}-{i}" for i, f in enumerate(prob_files, 1)}

    html = re.sub(r"<h1 ", '<h1 class="problem-title textbook-title" ', html, count=1)
    html = re.sub(r"<h2 (?!class=)", '<h2 class="textbook-head" ', html)

    def convert_note(m):
        attrs, body = m.group(1), m.group(2).strip()
        s = re.search(r'data-summary="([^"]+)"', attrs)
        summary = s.group(1) if s else "補足"
        # 見出しの $...$ は本文と同じく MathJax で組む
        summary = re.sub(r'\$([^$]+)\$', r'<span class="arithmatex">\\(\1\\)</span>', summary)
        return (
            f'<details class="rigor-note"><summary>'
            f'<span class="rigor-note__icon" aria-hidden="true">{_icon("circle-info")}</span>{summary}</summary>'
            f'<div class="rigor-note__body">{body}</div></details>'
        )

    html = re.sub(r'<aside class="rigor-note"([^>]*)>(.*?)</aside>', convert_note, html, flags=re.DOTALL)

    def convert_tb_boxes(src: str) -> str:
        out, pos = [], 0
        for m in re.finditer(r'<div class="tb-box"([^>]*)>', src):
            if m.start() < pos:
                continue
            out.append(src[pos:m.start()])
            attrs = m.group(1)
            depth, i = 1, m.end()
            while depth > 0 and i < len(src):
                nxt_open = src.find("<div", i)
                nxt_close = src.find("</div>", i)
                if nxt_close < 0:
                    break
                if 0 <= nxt_open < nxt_close:
                    depth += 1
                    i = nxt_open + 4
                else:
                    depth -= 1
                    i = nxt_close + 6
            if depth == 0:
                body = src[m.end():i - 6].strip()
                t = re.search(r'data-title="([^"]+)"', attrs)
                title = t.group(1) if t else "まとめ"
                # 見出しの $...$ は本文と同じく MathJax で組む（点群の名前 $C_{2v}$ など）
                title = re.sub(r'\$([^$]+)\$', r'<span class="arithmatex">\\(\1\\)</span>', title)
                out.append(f'<section class="tb-box"><p class="tb-box__title"><span>{title}</span></p><div class="tb-box__body">{body}</div></section>')
                pos = i
            else:
                out.append(m.group(0))
                pos = m.end()
        out.append(src[pos:])
        return "".join(out)

    html = convert_tb_boxes(html)

    # 前提となる知識と，ページ末尾の発展：黒地に白字の吹き出しを見出しにし，その下の灰色の地の箱にリンクを1行ずつ並べる
    def convert_links(m, label):
        links = re.findall(r'<a[^>]*href="([^"]+)"[^>]*>(.*?)</a>', m.group(1))
        items = "".join(f'<li><a class="tb-prereq__link" href="{href}">{name}</a></li>' for href, name in links)
        return (
            f'<section class="tb-prereq" aria-label="{label}">'
            f'<p class="tb-prereq__label">{label}</p>'
            f'<ul class="tb-prereq__list">{items}</ul></section>'
        )

    def convert_related(m):
        found = re.search(r'<span class="related__label">(.*?)</span>', m.group(1))
        return convert_links(m, found.group(1) if found else "発展")

    html = re.sub(r'<section\b[^>]*class="related related--prereq"[^>]*>(.*?)</section>', lambda m: convert_links(m, "前提となる知識"), html, flags=re.DOTALL)
    html = re.sub(r'<section\b[^>]*class="related"[^>]*>(.*?)</section>', convert_related, html, flags=re.DOTALL)
    html = re.sub(
        r'(<section\b[^>]*class="related[^"]*"[^>]*>\s*)<p>(<span class="related__label">.*?</span>)</p>',
        r"\1\2",
        html,
        flags=re.DOTALL,
    )

    def convert_roadmap(m):
        attrs, inner = m.group(1), m.group(2)
        label_m = re.search(r'data-label="([^"]+)"', attrs)
        label = label_m.group(1) if label_m else "この節の問題"
        links = re.findall(r'<a href="([^"]+)">(.*?)</a>', inner)
        rows = ""
        for href, name in links:
            rel = posixpath.normpath(posixpath.join(page.url.rstrip("/") or ".", href.strip("/")))
            if rel.startswith("."):
                target = chapter_dir / (href.strip("/").split("/")[-1] + ".md")
            else:
                target = docs / f"{rel}.md"
            stem = target.stem
            if target.parent == chapter_dir:
                num = prob_num.get(stem, "")
            elif target.is_file() and target.parent.name.isdigit():
                files = sorted(f for f in target.parent.glob("*.md") if _front_matter(f).get("type") != "textbook")
                num = f"{int(target.parent.name)}-{files.index(target) + 1}" if target in files else ""
            else:
                num = ""
            stars = _stars_html(_level(target), "toc-row__stars") if target.is_file() else ""
            rows += (
                f'<a class="toc-row" href="{href}">'
                f'<span class="toc-row__num">{num}</span>'
                f'<span class="toc-row__title">{name}</span>{stars}</a>'
            )
        return f'<div class="toc-chapter__body textbook-roadmap" data-label="{label}">{rows}</div>'

    html = re.sub(r'<div class="textbook-problems"([^>]*)>\s*<ul>(.*?)</ul>\s*</div>', convert_roadmap, html, flags=re.DOTALL)
    return html


# ---- 分野別の問題一覧：章ごとのカードを目次（番号・タイトル・★）に組み替え，最初に章の目次（押すとその章へ移る）を置く ----

CHAPTER_CARD = re.compile(
    r"<li>\s*<p><strong>(\d+)\.\s*(.*?)</strong></p>\s*<hr\s*/?>\s*(?:<p>(.*?)</p>\s*)?<ul>(.*?)</ul>\s*</li>", re.DOTALL
)
CARD_GRID = re.compile(r'<div class="grid cards">.*?</div>', re.DOTALL)


def _level(md_path: Path) -> int:
    return _level_from_tags(_front_matter(md_path).get("tags"))


def _subject_index(html, page, config):
    base = Path(config["docs_dir"]) / Path(page.file.src_uri).parent
    grid = CARD_GRID.search(html)
    if not grid:
        return html
    sections, index = [], []
    for number, title, note, items in CHAPTER_CARD.findall(grid.group(0)):
        links = re.findall(r'<a href="([^"]+)">(.*?)</a>', items)
        rows = ""
        prob_i = 0
        for href, name in links:
            md_path = base / (href.strip("/") + ".md")
            if _front_matter(md_path).get("type") == "textbook":
                rows += (
                    f'<a class="toc-row toc-row--textbook" href="{href}">'
                    f'<span class="toc-row__num toc-row__num--textbook" aria-hidden="true"><span class="tb-pen"></span></span>'
                    f'<span class="toc-row__title">{name}</span></a>'
                )
            else:
                prob_i += 1
                rows += (
                    f'<a class="toc-row" href="{href}"><span class="toc-row__num">{number}-{prob_i}</span>'
                    f'<span class="toc-row__title">{name}</span>{_stars_html(_level(md_path), "toc-row__stars", minor=_is_minor(_front_matter(md_path)))}</a>'
                )
        sections.append(
            f'<section class="toc-chapter" id="ch{number}"><h2 class="toc-chapter__head"><span class="toc-chapter__no">{number}</span>'
            f'<span class="toc-chapter__title">{title}</span></h2><div class="toc-chapter__body">'
            + (f'<p class="wip-note">{note}</p>' if note else "")
            + f"{rows}</div></section>"
        )
        index.append(
            f'<a class="toc-index__link" href="#ch{number}"><span class="toc-index__no">{number}</span>'
            f'<span class="toc-index__title">{title}</span></a>'
        )
    if not sections:
        return html
    # 章の目次は，章と同じ形の節（見出し「目次」）に入れて，章の並びの先頭に置く。PC では2列にし，縦に流す行の数を渡す
    nav = (
        '<section class="toc-chapter toc-chapter--index"><h2 class="toc-chapter__head"><span class="toc-chapter__title">目次</span></h2>'
        f'<div class="toc-chapter__body"><nav class="toc-index" aria-label="章の一覧" style="--toc-rows: {(len(index) + 1) // 2}">'
        + "".join(index)
        + "</nav></div></section>"
    )
    slug = page.file.src_uri.split("/")[0]
    # 一覧の最後：問題用紙をつくるページ（この分野を選んだ状態で開く）と参考文献一覧。問題ページの参考文献一覧と同じボタンを2列に並べる
    exam = (
        '<nav class="page-links page-links--pair" aria-label="関連ページ">'
        f'<a class="page-links__button page-links__button--print" href="../exam/?subject={slug}">'
        '<span class="page-links__label">問題を<wbr>印刷する</span><span class="page-links__arrow" aria-hidden="true">→</span></a>'
        '<a class="page-links__button page-links__button--books" href="../books/">'
        '<span class="page-links__label">参考文献一覧</span><span class="page-links__arrow" aria-hidden="true">→</span></a></nav>'
    )
    # 参考書紹介（物理5分野だけ）は目次の下，最初の章の上に置く
    book = _book_html(page, config)
    return html[: grid.start()] + '<div class="toc">' + nav + book + "".join(sections) + "</div>" + exam + html[grid.end() :]


# ---- 過去問の大学のページ：年度ごとに大問を並べる（年度の目次を先に置く）。中身は同じフォルダのページのフロントマターから作る ----

# 令和2年度以前の科目（ファイル名の年度と番号の間）。この順に並べる。平成8〜12年度は一般教育科目もある
EXAM_SUBJECTS = {"butsuri": "物理学", "sugaku": "数学", "ippan_butsuri": "一般教育科目 物理学", "ippan_sugaku": "一般教育科目 数学"}
EXAM_GROUP_ORDER = {key: i for i, key in enumerate(EXAM_SUBJECTS)}
# 問題のない年度：年度の一覧に欄だけ置く
EXAM_GAPS = {"todai-ributsu": {"R3": ("令和3年度", "筆記試験は行われませんでした。")}}


def _front_matter(md_path: Path) -> dict:
    try:
        text = md_path.read_text(encoding="utf-8")
        return yaml.safe_load(re.match(r"---\s*\n(.*?)\n---", text, re.DOTALL).group(1)) or {}
    except (OSError, AttributeError, yaml.YAMLError):
        return {}


def _exam_rows(base: Path) -> dict:
    """大学のフォルダのページを年度ごとにまとめる。{年度: {"name": 令和8年度, "rows": [...]}}"""
    years = {}
    for md in base.glob("*.md"):
        if md.stem == "index":
            continue
        meta = _front_matter(md)
        parts = md.stem.split("_")
        # 令和2年度以前は科目に分ける（H30_butsuri_2，H10_ippan_sugaku_1）。令和4年度からは専門科目の1つ（R8_2）
        group = "_".join(parts[1:-1])
        title = str(meta.get("title", md.stem)).split("：", 1)[-1]
        years.setdefault(parts[0], {"name": meta.get("exam_year", parts[0]), "rows": []})["rows"].append(
            (group, int(parts[-1]), title, md.stem, _exam_level(meta))
        )
    return years


def _year_order(year: str):
    return (0 if year[0] == "R" else 1, -int(year[1:]))


def _exam_section(year: str, data: dict, href_prefix: str = "") -> str:
    body, last = "", None
    for group, number, title, stem, level in sorted(data["rows"], key=lambda r: (EXAM_GROUP_ORDER.get(r[0], 9), r[1])):
        if group and group != last:
            body += f'<p class="toc-group">{EXAM_SUBJECTS.get(group, group)}</p>'
        last = group
        body += (
            f'<a class="toc-row" href="{href_prefix}{stem}/"><span class="toc-row__num">第{number}問</span>'
            f'<span class="toc-row__title">{title}</span>'
            f'{_stars_html(level, "toc-row__stars toc-row__stars--exam", "†", "†")}</a>'
        )
    if "note" in data:
        body += f'<p class="toc-note">{data["note"]}</p>'
    return (
        f'<section class="toc-chapter" id="{year}"><h2 class="toc-chapter__head">'
        f'<span class="toc-chapter__title">{data["name"]}</span></h2><div class="toc-chapter__body">{body}</div></section>'
    )


def _exam_years(page, config) -> str:
    base = Path(config["docs_dir"]) / Path(page.file.src_uri).parent
    years = _exam_rows(base)
    if not years:
        return ""
    for year, (name, note) in EXAM_GAPS.get(base.name, {}).items():
        years.setdefault(year, {"name": name, "rows": [], "note": note})
    order = sorted(years, key=_year_order)
    index = "".join(f'<a class="toc-index__link" href="#{y}">{years[y]["name"].replace("年度", "")}</a>' for y in order)
    sections = "".join(_exam_section(y, years[y]) for y in order)
    return (
        f'<nav class="toc-index toc-index--years" aria-label="年度の一覧">{index}</nav>'
        f'<div class="toc toc--exam">{sections}</div>'
    )


def _exam_tiles(root: Path, prefix: str = "", short: bool = False) -> str:
    """大学のタイル（名前と年度の範囲）。院試過去問の最初のページとトップで使う。
    short のときは名前を略称（年度の一覧の .pages の title，例：東大理物）にする。"""
    tiles = ""
    for univ in sorted(d for d in root.iterdir() if (d / "index.md").is_file()):
        years = _exam_rows(univ)
        if not years:
            continue
        order = sorted(years, key=_year_order)
        # 院試過去問のページでは，タイルの名前は略称（東大理物）でなく，ページのフロントマターの exam_university
        first = next(md for md in sorted(univ.glob("*.md")) if md.stem != "index")
        name = _front_matter(first).get("exam_university") or univ.name
        if short:
            pages = univ / ".pages"
            m = re.search(r"^title:\s*(.+)$", pages.read_text(encoding="utf-8"), re.MULTILINE) if pages.is_file() else None
            name = m.group(1).strip() if m else name
        name_html = re.sub(r"(大学院|研究科)", r"\1<wbr>", name)
        tiles += (
            f'<a class="home-tile" href="{prefix}{univ.name}/"><span class="home-tile__body">'
            # 問題数は出さない。過去問は年度でまとまっているので，量は年度の範囲で示す（新しい年度から遡る順に書く）
            # 長い正式名はスマホで語の途中（物／理学専攻）で折れないよう，大学院・研究科の後ろだけで折り返す
            f'<span class="home-tile__name home-tile__name--keep">{name_html}</span>'
            f'<span class="home-tile__desc">{years[order[0]]["name"]}から{years[order[-1]]["name"]}まで</span></span></a>'
        )
    return tiles


def _exam_top(page, config) -> str:
    """院試過去問の最初のページ：大学のタイル（正式な名前と年度の範囲）。"""
    tiles = _exam_tiles(Path(config["docs_dir"]) / "pastexam")
    if not tiles:
        return ""
    # 大学が1つのうちは，タイルを本文の幅いっぱいにする
    single = " home-tiles--single" if tiles.count('class="home-tile"') == 1 else ""
    return f'<div class="home-tiles{single}">{tiles}</div>'


# ---- 参考文献一覧：分野の見出しを帯にする（科目のアイコンは付けない），冒頭の「このページは何？」を薄いグレーの面で囲む ----

ICON_DIR = Path(material.__file__).parent / "templates/.icons/fontawesome/solid"
SITE_ICON_DIR = Path(__file__).resolve().parents[1] / "overrides/.icons/site"
BOOK_SUBJECTS = (
    "力学",
    "電磁気学",
    "熱力学",
    "量子力学",
    "統計力学",
    "物性物理学",
    "微積分",
    "線形代数",
    "微分方程式",
    "ベクトル解析",
    "積分変換",
    "複素関数",
    "特殊関数・変分法",
    "確率・統計",
    "その他",
)


def _icon(name: str) -> str:
    # site/ で始まる名前はサイト独自のアイコン（overrides/.icons/site/），それ以外は Font Awesome
    path = SITE_ICON_DIR / f"{name[5:]}.svg" if name.startswith("site/") else ICON_DIR / f"{name}.svg"
    return re.sub(r"<!--.*?-->", "", path.read_text(encoding="utf-8"))


def _books(html: str) -> str:
    def head(m):
        title = m.group(2).strip()
        if title not in BOOK_SUBJECTS:
            return m.group(0)
        return f'<h2 id="{m.group(1)}" class="books-head books-head--plain">{title}</h2>'

    html = re.sub(r'<h2 id="([^"]+)">(.*?)</h2>', head, html)
    intro = re.search(r'<h2 id="[^"]+">このページは何？</h2>.*?(?=<h2 )', html, re.DOTALL)
    if intro:
        html = html[: intro.start()] + f'<section class="books-intro">{intro.group(0)}</section>' + html[intro.end() :]
    return html


# ---- トップページ：分野のタイル（問題数と難易度の割合のバー），難易度の入口，運営者のカード ----

# 高校物理：トップでは大学の物理の上に置く
HS_SUBJECTS = (
    ("15hs_mechanics", "高校力学", "", "運動の表し方から円運動・単振動，万有引力まで"),
    ("16hs_thermodynamics", "高校熱力学", "", "熱と温度，気体の法則から熱力学第一法則・熱機関まで"),
    ("17hs_waves", "高校波動", "", "波の表し方から弦・気柱，ドップラー効果，光の干渉まで"),
    ("18hs_electromagnetism", "高校電磁気学", "", "静電気・コンデンサーから直流回路，電磁誘導，交流まで"),
    ("19hs_atomic", "高校原子物理", "", "電子と光子，原子の構造から原子核・素粒子まで"),
)
HOME_SUBJECTS = (
    ("01mechanics", "力学", "apple-whole", "運動方程式・剛体から解析力学まで"),
    ("02electromagnetism", "電磁気学", "magnet", "静電場・静磁場からマクスウェル方程式，放射まで"),
    ("03thermodynamics", "熱力学", "temperature-half", "熱力学の諸法則から熱力学関数，相転移まで"),
    ("04quantum_mechanics", "量子力学", "atom", "束縛・散乱問題から電磁場の量子化まで"),
    ("05statistical_mechanics", "統計力学", "dice", "古典・量子統計から非平衡，開放量子系まで"),
    ("06solid_state", "物性物理学", "cube", "結晶構造・格子振動からバンド，磁性・超伝導，トポロジカル物性まで"),
)
MATH_SUBJECTS = (
    ("14calculus", "微積分", "site/integral", "数列の極限・級数から1変数・多変数の微積分まで"),
    ("07linear_algebra", "線形代数", "table-cells", "行列の計算から固有値問題・内積空間・物理への応用まで"),
    ("08differential_equations", "微分方程式", "chart-line", "1階・2階の常微分方程式から偏微分方程式，安定性まで"),
    ("09vector_analysis", "ベクトル解析", "location-arrow", "勾配・発散・回転から積分定理，曲線座標まで"),
    ("10integral_transforms", "積分変換", "wave-square", "フーリエ級数・フーリエ変換・デルタ関数・ラプラス変換"),
    ("11complex_analysis", "複素関数", "infinity", "正則関数・複素積分・留数定理と物理への応用"),
    ("12special_functions", "特殊関数・変分法", "bezier-curve", "ガンマ関数・直交多項式・ベッセル関数と変分法"),
    ("13probability_statistics", "確率・統計", "chart-column", "確率分布・極限定理・統計的推定と確率過程の入口"),
)
# トップの分野のタイルに載せる代表の問題の図（docs/assets/figures/ からのパス，-home.svg を付ける前）。
# 図を替えたら tools/figures/home_highlight.py の MARK も直して流し直す
HOME_FIGS = {
    "15hs_mechanics": "hs-mechanics/01_070-p",
    "16hs_thermodynamics": "hs-thermodynamics/04_000-t1",
    "17hs_waves": "hs-waves/02_000-t1",
    "18hs_electromagnetism": "hs-electromagnetism/01_000-t1",
    "19hs_atomic": "hs-atomic/01_050-p",
    "01mechanics": "mechanics/05_020-p",
    "02electromagnetism": "electromagnetism/07_000-t2",
    "03thermodynamics": "thermodynamics/03_050-p",
    "04quantum_mechanics": "quantum-mechanics/04_000-t1",
    "05statistical_mechanics": "statistical-mechanics/06_030-s",
    "06solid_state": "solid-state/01_020-p",
    "14calculus": "calculus/04_040-p",
    "07linear_algebra": "linear-algebra/04_030-p",
    "08differential_equations": "differential-equations/03_040-s",
    "09vector_analysis": "vector-analysis/05_010-p",
    "10integral_transforms": "integral-transforms/01_030-s",
    "11complex_analysis": "complex-analysis/04_040-p",
    "12special_functions": "special-functions/01_040-s",
    "13probability_statistics": "probability-statistics/02_060-s",
}
HOME_LEVELS = (("基本", "定期試験に出てくる程度"), ("標準", "院試のベーシックな問題"), ("発展", "やや発展的なトピック"))
BRAND_DIR = ICON_DIR.parent / "brands"


def _level_counts(docs: Path, subject: str) -> dict:
    counts = {name: 0 for name in LEVELS}
    for md in sorted((docs / subject).glob("*/*.md")):
        level = _level(md)
        for name, value in LEVELS.items():
            if value == level:
                counts[name] += 1
    return counts


def _home_heading(title: str, id_: str = "") -> str:
    # トップの見出しは飾りを付けず，大きな文字と短い下線だけにする（見た目は extra.css の .home-head）
    id_attr = f' id="{id_}"' if id_ else ""
    return f'<h2{id_attr} class="home-head">{title}</h2>'


def _subject_tiles(subjects, counts, prefix: str = "", figs: bool = False) -> str:
    """分野のタイル（名前・問題数・難易度の割合のバー・説明）。トップと物理数学の一覧で使う。
    figs=True（トップ）では，名前の上に代表の問題の図を置く。説明は CSS で隠す。"""
    out = ""
    for slug, name, _icon_name, desc in subjects:
        fig = HOME_FIGS.get(slug) if figs else None
        # トップの分野の欄はどちらのモードでも暗い背景なので，暗い図の注目する線を黄色にした
        # <図>-home.svg だけを載せる（作り方は tools/figures/home_highlight.py）
        thumb = (
            f'<span class="home-tile__fig">'
            f'<img class="home-tile__img" src="{prefix}assets/figures/{fig}-home.svg" alt="" loading="lazy"></span>'
        ) if fig else ""
        c = counts[slug]
        bar = "".join(
            f'<span class="home-bar__seg home-bar__seg--{i}" style="flex:{c[k]}" title="{k} {c[k]}問"></span>'
            for i, k in enumerate(LEVELS, 1)
        )
        out += (
            f'<a class="home-tile{" home-tile--fig" if fig else ""}" href="{prefix}{slug}/">{thumb}'
            f'<span class="home-tile__body"><span class="home-tile__name">{name}<span class="home-tile__count">{sum(c.values())}問</span></span>'
            f'<span class="home-bar">{bar}</span><span class="home-tile__desc">{desc}</span></span></a>'
        )
    return out


def _level_legend() -> str:
    return '<p class="home-legend">' + "".join(
        f'<span class="home-bar__seg home-bar__seg--{i}"></span>{"★" * i} {k}' for i, k in enumerate(LEVELS, 1)
    ) + "</p>"


def _physmath(html: str, config, group=None) -> str:
    """物理数学・高校物理の一覧：カードを，トップの欄と同じタイルに置き換える。"""
    grid = CARD_GRID.search(html)
    if not grid:
        return html
    docs = Path(config["docs_dir"])
    subjects = [m for m in (group or MATH_SUBJECTS) if (docs / m[0]).is_dir()]
    counts = {slug: _level_counts(docs, slug) for slug, *_ in subjects}
    tiles = f'<div class="home-tiles">{_subject_tiles(subjects, counts, "../")}</div>' + _level_legend()
    return html[: grid.start()] + tiles + html[grid.end() :]


def _home(html: str, page, config) -> str:
    docs = Path(config["docs_dir"])
    math_subjects = [m for m in MATH_SUBJECTS if (docs / m[0]).is_dir()]
    hs_subjects = [m for m in HS_SUBJECTS if (docs / m[0]).is_dir()]
    counts = {slug: _level_counts(docs, slug) for slug, *_ in (*hs_subjects, *HOME_SUBJECTS, *math_subjects)}
    page.meta["problem_total"] = sum(sum(c.values()) for c in counts.values())
    # トップの説明文と検索結果の説明に出す内訳（高校物理・大学物理・物理数学・院試過去問）
    part = lambda group: sum(sum(counts[slug].values()) for slug, *_ in group)
    exam_pages = [md for md in (docs / "pastexam").rglob("*.md") if md.stem != "index"] if (docs / "pastexam").is_dir() else []
    page.meta["home_counts"] = {
        "hs": part(hs_subjects), "univ": part(HOME_SUBJECTS), "math": part(math_subjects), "exam": len(exam_pages),
    }
    page.meta["description"] = (
        f"高校物理から大学院入試まで，物理と物理数学の演習問題{page.meta['problem_total']}問を解答・解説つきで掲載しています。"
        f"東大院試の過去問{len(exam_pages)}問の解説も載せています。分野や難易度で探すことも，選んだ問題を試験の形で印刷することもできます。"
    )

    sections = {}
    for m in re.finditer(r'<h2 id="[^"]+">(.*?)</h2>(.*?)(?=<h2 |\Z)', html, re.DOTALL):
        sections[re.sub(r"<[^>]+>", "", m.group(1)).strip()] = m.group(2)

    tiles = _subject_tiles(HOME_SUBJECTS, counts, figs=True)
    math_tiles = _subject_tiles(math_subjects, counts, figs=True)
    hs_tiles = _subject_tiles(hs_subjects, counts, figs=True)
    legend = _level_legend()

    levels = ""
    for i, (name, desc) in enumerate(HOME_LEVELS, 1):
        total = sum(c[name] for c in counts.values())
        levels += (
            f'<a class="home-level" href="tags/?difficulty={name}"><span class="home-level__stars">{"★" * i}'
            f'<span class="off">{"☆" * (3 - i)}</span></span><span class="home-level__name">{name}</span>'
            f'<span class="home-level__desc">{desc}</span><span class="home-level__count">{total}問</span></a>'
        )

    owner = sections.get("運営者情報・SNS", "")
    bio = re.search(r"<p>(.*?)</p>", owner, re.DOTALL)
    links = re.findall(r'<strong>(.*?)：?</strong>\s*<a href="([^"]+)">', owner)
    buttons = ""
    for label, href in links:
        icon = (BRAND_DIR / "x-twitter.svg") if "twitter" in href or "x.com" in href else (ICON_DIR / "pen-nib.svg")
        svg = re.sub(r"<!--.*?-->", "", icon.read_text(encoding="utf-8"))
        name = "X" if "twitter" in href or "x.com" in href else re.sub(r"[:：\s]", "", label)
        buttons += f'<a class="home-owner__link" href="{href}" target="_blank" rel="noopener"><span class="home-owner__icon">{svg}</span>{name}</a>'
    owner_card = (
        '<div class="home-owner"><img class="home-owner__avatar" src="assets/favicon.svg" alt="" width="64" height="64">'
        f'<div class="home-owner__body"><p class="home-owner__name">ななな２</p>'
        f'<p class="home-owner__bio">{bio.group(1) if bio else ""}</p><p class="home-owner__links">{buttons}</p></div></div>'
    )

    news = sections.get("更新履歴", "")
    # 最新の1回分だけを見せ，それより前は「以前の更新」の中に畳む
    entries = re.split(r"(?=<li><strong>)", news.strip().removeprefix("<ul>").removesuffix("</ul>").strip())
    entries = [e for e in entries if e.strip()]
    if len(entries) > 1:
        news = (
            f"<ul>{entries[0]}</ul>"
            f'<details class="home-news__more"><summary>以前の更新</summary><ul>{"".join(entries[1:])}</ul></details>'
        )
    exam_root = docs / "pastexam"
    # 院試過去問の入口：正式な名前（東京大学大学院理学系研究科物理学専攻）で，大学が1つのうちは欄の幅いっぱいに置く
    exam_tiles = _exam_tiles(exam_root, "pastexam/") if exam_root.is_dir() else ""
    exam_single = " home-tiles--single" if exam_tiles.count('class="home-tile"') == 1 else ""
    return (
        _home_heading("分野から選ぶ", "fields")
        # 高校物理は大学の物理の上に置く。高校物理を置いたので，大学の欄の見出しは「大学物理」にする
        + (f'<h3 class="home-subhead">高校物理</h3><div class="home-tiles">{hs_tiles}</div>' if hs_tiles else "")
        + f'<h3 class="home-subhead">{"大学物理" if hs_tiles else "物理"}</h3><div class="home-tiles">{tiles}</div>'
        + (f'<h3 class="home-subhead">物理数学</h3><div class="home-tiles home-tiles--4">{math_tiles}</div>' if math_tiles else "")
        + legend
        # 院試過去問の入口：大学ごとのタイル（略称と年度の範囲）
        + (_home_heading("院試に挑戦", "pastexam") + f'<div class="home-tiles{exam_single}">{exam_tiles}</div>' if exam_tiles else "")
        # 便利な機能：問題を探す・問題を印刷する・参考文献一覧への入口。分野・院試と並べて，サイトの入口を上にまとめる
        + _home_heading("便利な機能", "tools") + '<div class="home-tiles home-tools">'
        '<a class="home-tile" href="tags/"><span class="home-tile__body"><span class="home-tile__name">問題を探す</span>'
        '<span class="home-tile__desc">キーワードと難易度で，すべての分野から問題を絞り込みます。</span></span></a>'
        '<a class="home-tile" href="exam/"><span class="home-tile__body"><span class="home-tile__name">問題を印刷する</span>'
        '<span class="home-tile__desc">好きな問題を選んで，試験の形式で印刷します。</span></span></a>'
        '<a class="home-tile" href="books/"><span class="home-tile__body"><span class="home-tile__name">参考文献一覧</span>'
        '<span class="home-tile__desc">このサイトを作るにあたって参照した教科書を紹介します。</span></span></a>'
        '</div>'
        # 「何のサイト？」「AIの利用について」「推奨される使い方」は「このサイトについて」1つの節にまとめ，小見出しで分ける
        + _home_heading("このサイトについて", "about")
        + '<h3 class="home-minihead" id="what">何のサイト？</h3>' + sections.get("何のサイト？", "")
        + '<h3 class="home-minihead" id="ai">AIの利用について</h3>' + sections.get("AIの利用について", "")
        + '<h3 class="home-minihead" id="usage">推奨される使い方</h3>'
        + f'<div class="home-promise">{sections.get("推奨される使い方", "")}</div>'
        + (_home_heading("更新履歴", "news") + f'<div class="home-news">{news}</div>' if news else "")
    )
