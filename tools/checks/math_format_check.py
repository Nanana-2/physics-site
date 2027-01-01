r"""スマホ可読性と数式・解答枠の規則を点検する。

確認項目：
1. aligned を使わない別行数式（$$ ... $$）に等号・不等号・同値記号が2つ以上並ぶ行，
   または \quad / \qquad で複数式を横に並べている行
2. $$ ... $$ の外に単独で置かれた \finalanswer{...}
3. 数式内の \text{...}（日本語混入）や \mathrm{d}

使い方：python3 tools/checks/math_format_check.py <ファイルかフォルダ> ...
"""
import pathlib
import re
import sys

SKIP_ENV = re.compile(
    r"\\begin\{(aligned|cases|array|pmatrix|bmatrix|vmatrix|matrix|split|gather)\}"
)
REL_OP = re.compile(r"(?:=|\\equiv\b|\\implies\b|\\iff\b|\\geq?\b|\\leq?\b|\\neq?\b|<|>)")
INEQ_ONLY = re.compile(r"^(?:\\le|<)$")
JP_CHAR = re.compile(r"[ぁ-んァ-ン一-龥]")


def strip_braced_arg(s, macro):
    out = s
    pat = re.compile(re.escape(macro) + r"\{")
    while True:
        m = pat.search(out)
        if not m:
            break
        start = m.start()
        depth = 0
        end = m.end()
        while end < len(out):
            if out[end] == "{":
                depth += 1
            elif out[end] == "}":
                if depth == 0:
                    end += 1
                    break
                depth -= 1
            end += 1
        out = out[:start] + out[end:]
    return out


def check_file(path):
    lines = path.read_text(encoding="utf-8").splitlines()
    found = 0
    i = 0
    in_code = False
    while i < len(lines):
        line = lines[i]
        s = line.strip()
        if s.startswith("```"):
            in_code = not in_code
            i += 1
            continue
        if in_code:
            i += 1
            continue

        if s == "$$":
            start_line = i + 1
            block = []
            i += 1
            while i < len(lines) and lines[i].strip() != "$$":
                block.append(lines[i])
                i += 1
            body = "\n".join(block).strip()
            if not SKIP_ENV.search(body):
                for offset, raw_bline in enumerate(block):
                    bline = raw_bline.strip()
                    if not bline:
                        continue
                    if "\\finalanswer{" in bline:
                        if "\\quad" in bline or "\\qquad" in bline:
                            print(
                                f"{path}:{start_line + 1 + offset}: "
                                "\\finalanswer に \\quad / \\qquad で複数項目を横に並べています"
                            )
                            found += 1
                        continue
                    cleaned = strip_braced_arg(bline, "\\pmod")
                    cleaned = strip_braced_arg(cleaned, "\\underset")
                    cleaned = strip_braced_arg(cleaned, "_")
                    rels = REL_OP.findall(cleaned)
                    is_range_ineq = len(rels) == 2 and all(INEQ_ONLY.match(r) for r in rels) and "\\quad" not in bline
                    if len(rels) >= 2 and not is_range_ineq:
                        print(
                            f"{path}:{start_line + 1 + offset}: "
                            f"1行に複数の関係記号があります（aligned で1行1段にします）: {bline}"
                        )
                        found += 1
                    elif "\\quad" in bline or "\\qquad" in bline:
                        print(
                            f"{path}:{start_line + 1 + offset}: "
                            f"\\quad / \\qquad で複数の式を横に並べています（aligned または改行にします）: {bline}"
                        )
                        found += 1
            for offset, raw_bline in enumerate(block):
                bline = raw_bline.strip()
                if "\\mathrm{d}" in bline:
                    print(
                        f"{path}:{start_line + 1 + offset}: "
                        "\\mathrm{d} ではなく斜体の d を使います"
                    )
                    found += 1
                if "\\text{" in bline and JP_CHAR.search(bline):
                    print(
                        f"{path}:{start_line + 1 + offset}: "
                        f"数式内に日本語を含む \\text{{}} があります: {bline}"
                    )
                    found += 1
            i += 1
            continue

        if "\\finalanswer{" in s:
            print(
                f"{path}:{i + 1}: "
                "\\finalanswer は $$ ... $$ の中に置きます"
            )
            found += 1

        for m in re.finditer(r"(?<!\$)\$(?!\$)([^$]+?)(?<!\$)\$(?!\$)", line):
            expr = m.group(1)
            if "\\mathrm{d}" in expr:
                print(f"{path}:{i + 1}: 文中数式に \\mathrm{{d}} があります")
                found += 1
            if "\\text{" in expr and JP_CHAR.search(expr):
                print(f"{path}:{i + 1}: 文中数式に日本語を含む \\text{{}} があります")
                found += 1

        i += 1
    return found


def main():
    paths = []
    for arg in sys.argv[1:] or ["docs"]:
        p = pathlib.Path(arg)
        paths += sorted(p.rglob("*.md")) if p.is_dir() else [p]
    total = sum(check_file(p) for p in paths if "_pastexam_preview" not in p.parts)
    sys.exit(1 if total else 0)


if __name__ == "__main__":
    main()
