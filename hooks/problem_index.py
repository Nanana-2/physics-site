"""Build a compact, searchable index of all exercise pages."""

import json
import re
import unicodedata
from pathlib import Path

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


def _pages_title(directory: Path, fallback: str) -> str:
    pages_file = directory / ".pages"
    if not pages_file.exists():
        return fallback

    try:
        data = yaml.safe_load(pages_file.read_text(encoding="utf-8")) or {}
    except yaml.YAMLError:
        return fallback
    return str(data.get("title", fallback)).strip()


def _front_matter(markdown: str) -> dict:
    if not markdown.startswith("---"):
        return {}

    match = re.match(r"^---\s*\n(.*?)\n---\s*(?:\n|$)", markdown, re.DOTALL)
    if not match:
        return {}

    try:
        return yaml.safe_load(match.group(1)) or {}
    except yaml.YAMLError:
        return {}


def _heading(markdown: str, fallback: str) -> str:
    match = re.search(r"^#\s+(.+?)\s*$", markdown, re.MULTILINE)
    return match.group(1).strip() if match else fallback


def _question_text(markdown: str) -> str:
    match = re.search(
        r"^##\s+問題\s*$\n(.*?)(?=^##\s+(?:解答・)?解説\s*$|\Z)",
        markdown,
        re.MULTILINE | re.DOTALL,
    )
    text = match.group(1) if match else ""
    text = re.sub(r"<!--.*?-->", " ", text, flags=re.DOTALL)
    text = re.sub(r"<figure\b.*?</figure>", " ", text, flags=re.DOTALL)
    text = re.sub(r"!\[[^]]*]\([^)]*\)", " ", text)
    text = re.sub(r"\[([^]]+)]\([^)]*\)", r"\1", text)
    text = re.sub(r"[`*_>#|]", " ", text)
    text = re.sub(r"\s+", " ", text)
    return unicodedata.normalize("NFKC", text).strip()


def _sort_key(path: Path):
    return tuple(
        (0, int(part)) if part.isdigit() else (1, part)
        for part in path.stem.split("_")
    )


# 院試過去問（docs/pastexam/<大学>/<年度>_<大問>.md）。問題を印刷するページで選べるよう，本編とは別の exams に入れる。
# 問題を探す（site-search.js）は problems だけを読むので，院試過去問は検索には出ない
EXAM_GROUPS = ("", "butsuri", "sugaku", "ippan_butsuri", "ippan_sugaku")


def _exam_year_order(year: str):
    return (0 if year[0] == "R" else 1, -int(year[1:]))


def _exams(docs_dir: Path) -> list:
    exams = []
    root = docs_dir / "pastexam"
    if not root.is_dir():
        return exams
    for univ_dir in sorted(path for path in root.iterdir() if path.is_dir()):
        for markdown_file in univ_dir.glob("*_*.md"):
            parts = markdown_file.stem.split("_")
            if not parts[-1].isdigit():
                continue
            markdown = markdown_file.read_text(encoding="utf-8")
            metadata = _front_matter(markdown)
            if not metadata.get("exam_number"):
                continue
            title = str(metadata.get("title", markdown_file.stem))
            label, _, name = title.partition("：")
            tags = metadata.get("tags", [])
            if isinstance(tags, str):
                tags = [tags]
            group = "_".join(parts[1:-1])
            exams.append(
                {
                    "title": name or label,
                    "label": label,
                    "url": markdown_file.relative_to(docs_dir).with_suffix("").as_posix() + "/",
                    "univ": univ_dir.name,
                    "univName": label.split(" ")[0],
                    "university": str(metadata.get("exam_university", "")),
                    "sourceUrl": str(metadata.get("exam_source_url", "")),
                    "year": parts[0],
                    "yearName": str(metadata.get("exam_year", parts[0])),
                    "group": group,
                    "groupName": str(metadata.get("exam_subject", "")),
                    "number": int(parts[-1]),
                    "examNumber": str(metadata.get("exam_number", "")),
                    "fields": [tag for tag in tags if tag not in ("院試過去問", label.split(" ")[0])],
                }
            )
    exams.sort(
        key=lambda e: (
            e["univ"],
            _exam_year_order(e["year"]),
            EXAM_GROUPS.index(e["group"]) if e["group"] in EXAM_GROUPS else 9,
            e["number"],
        )
    )
    return exams


def on_post_build(config, **kwargs):
    docs_dir = Path(config["docs_dir"])
    site_dir = Path(config["site_dir"])
    problems = []

    for subject_order, subject_slug in enumerate(SUBJECT_DIRS):
        subject_dir = docs_dir / subject_slug
        if not subject_dir.exists():
            continue

        subject = _pages_title(subject_dir, subject_slug)
        chapter_dirs = sorted(
            (path for path in subject_dir.iterdir() if path.is_dir()),
            key=lambda path: (
                (0, int(path.name)) if path.name.isdigit() else (1, path.name)
            ),
        )

        for chapter_dir in chapter_dirs:
            chapter = _pages_title(chapter_dir, chapter_dir.name)
            markdown_files = sorted(chapter_dir.glob("*.md"), key=_sort_key)

            for markdown_file in markdown_files:
                markdown = markdown_file.read_text(encoding="utf-8")
                metadata = _front_matter(markdown)
                if metadata.get("type") == "textbook":
                    continue
                tags = metadata.get("tags", [])
                if isinstance(tags, str):
                    tags = [tags]

                difficulty = next(
                    (tag for tag in ("基本", "標準", "発展") if tag in tags),
                    "未設定",
                )
                title = _heading(markdown, markdown_file.stem)
                relative_path = markdown_file.relative_to(docs_dir).with_suffix("")

                problems.append(
                    {
                        "title": title,
                        "url": relative_path.as_posix() + "/",
                        "subject": subject,
                        "subjectSlug": subject_slug,
                        "subjectOrder": subject_order,
                        "chapter": chapter,
                        "chapterSlug": chapter_dir.name,
                        "difficulty": difficulty,
                        "number": markdown_file.stem,
                        "searchText": _question_text(markdown),
                    }
                )
                # 補足の問題（importance: 補足）は星を灰色にするので印を付ける
                if str(metadata.get("importance") or "").strip() == "補足":
                    problems[-1]["minor"] = True

    output = site_dir / "problem-index.json"
    output.write_text(
        json.dumps({"problems": problems, "exams": _exams(docs_dir)}, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
