"""トップの分野のタイルに載せる図（<図>-home.svg）を作る。

分野の欄はヒーローと同じ暗い背景に載せるので，暗い図（<図>-dark.svg）をもとにする。
暗い図の色を灰色にそろえ，注目する線（MARK に書いた番号の線）だけをサイトの黄色にする。
線の番号は，stroke を持つ <path> を上から数えたもの（0 から）。矢じりのように線と同じ色で塗った部分も黄色にする。

    python3 tools/figures/home_highlight.py

HOME_FIGS（hooks/problem_layout.py）の図を替えたら，MARK も直してから流し直す。
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
FIG_DIR = ROOT / "docs" / "assets" / "figures"
YELLOW = "#f2c200"

# 図ごとに黄色にする線の番号
MARK = {
    "hs-mechanics/01_070-p": [4],                         # 放物線の軌道
    "hs-thermodynamics/04_000-t1": [4, 5, 6, 7],          # 熱機関のサイクル
    "hs-waves/02_000-t1": [3, 8, 13],                     # 弦の定常波
    "hs-electromagnetism/01_000-t1": list(range(3, 19)),  # 電気力線
    "hs-atomic/01_050-p": [4],                            # X線のスペクトル
    "mechanics/05_020-p": [98, 99],                       # 糸とおもり
    "electromagnetism/07_000-t2": list(range(6, 19)),     # 電場の波と矢印
    "thermodynamics/03_050-p": list(range(0, 8)),         # カルノーサイクル
    "quantum-mechanics/04_000-t1": [6, 7, 8],             # 波動関数
    "statistical-mechanics/06_030-s": [1, 14],            # T > 0 のフェルミ分布と凡例
    "solid-state/01_020-p": list(range(12, 28)),          # ダイヤモンド構造の結合
    "calculus/04_040-p": [4, 5],                          # 2本の曲線
    "linear-algebra/04_030-p": [3, 4],                    # 射影 p
    "differential-equations/03_040-s": [0, 1, 6, 7, 12, 13],  # セパラトリクス
    "vector-analysis/05_010-p": list(range(11, 17)),      # 法線ベクトル
    "integral-transforms/01_030-s": [0],                  # フーリエ級数の部分和
    "complex-analysis/04_040-p": [4, 5, 6, 7, 8],         # 積分路
    "special-functions/01_040-s": [2],                    # いちばん鋭い曲線
    "probability-statistics/02_060-s": [0],               # 分布の曲線
}

STROKED = re.compile(r'<path [^>]*stroke="(rgb\([^)]*\)|#[0-9a-fA-F]{6})"[^>]*>')


def to_gray(svg: str) -> str:
    """#rrggbb を同じ明るさの灰色にする（タイルの暗い図は，これまで CSS の grayscale で灰色にしていた）。"""
    def gray(m):
        x = m.group(1)
        r, g, b = (int(x[i:i + 2], 16) for i in (0, 2, 4))
        y = f"{round(.299 * r + .587 * g + .114 * b):02x}"
        return "#" + y * 3
    return re.sub(r"#([0-9a-fA-F]{6})\b", gray, svg)


def highlight(svg: str, idx: list) -> str:
    count = -1

    def repl(m):
        nonlocal count
        count += 1
        tag, color = m.group(0), m.group(1)
        if count not in idx:
            return tag
        fill = re.search(r' fill="([^"]*)"', tag)
        tag = tag.replace(f' stroke="{color}"', f' stroke="{YELLOW}"')
        if fill and fill.group(1) == color:
            tag = tag.replace(f' fill="{color}"', f' fill="{YELLOW}"')
        return tag

    return STROKED.sub(repl, svg)


def main():
    for fig, idx in MARK.items():
        src = FIG_DIR / f"{fig}-dark.svg"
        out = FIG_DIR / f"{fig}-home.svg"
        out.write_text(highlight(to_gray(src.read_text()), idx))
        print(out.relative_to(ROOT))


if __name__ == "__main__":
    main()
