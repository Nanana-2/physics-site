"""分野の一覧のページの見出しの帯に流す式を，その分野の問題と基本事項のページから書いてあるとおりに抜き出す。

使い方：
  python3 tools/home_equations/pick_fields.py      （fields.json を作る）
  cd tools/home_equations && npm i --no-save mathjax-full@3.2.2 && node render_fields.js
render_fields.js が docs/assets/images/eq/<分野>/ に SVG と sizes.json を作る。
分野の一覧以外のページ（印刷，問題を探す，参考書紹介など）は，トップと同じ docs/assets/images/eq/ の式を使う。

選び方：別行の式のうち，答えの式（\\finalanswer）と日本語を含む式を除き，
分数・積分・和・偏微分などを含む，長すぎず短すぎない式を選ぶ。章ごとに順に1つずつ取り，偏りを減らす。
開くたびに変わらないよう，並べ替えは種を決めた乱数で行う。
"""
import json
import random
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
D = HERE.parents[1] / 'docs'
PER_FIELD = 16
FIELDS = sorted(p.name for p in D.iterdir() if p.is_dir() and re.match(r'\d\d[a-z]', p.name))
BLOCK = re.compile(r'^[ \t]*\$\$[ \t]*\n(.*?)\n[ \t]*\$\$', re.S | re.M)
RICH = re.compile(r'\\(frac|int|oint|sum|prod|partial|nabla|hat|langle|sqrt|lim|exp)')
BAD = re.compile(r'finalanswer|\\tag|\\text|\\mathrm\{[^}]*[^\x00-\x7f]|\\label|\\boxed|\\color|\\class|\\begin\{(array|tabular)')


def ok(tex):
    flat = re.sub(r'\s+', ' ', tex).strip()
    if BAD.search(flat) or re.search(r'[^\x00-\x7f]', flat):
        return False
    if not RICH.search(flat):
        return False
    if flat.count(r'\\') > 3:
        return False
    return 40 <= len(flat) <= 150


def pick(field):
    chapters = {}
    for md in sorted((D / field).glob('*/*.md')):
        eqs = [m.group(1).strip() for m in BLOCK.finditer(md.read_text(encoding='utf-8')) if ok(m.group(1))]
        chapters.setdefault(md.parent.name, []).extend(eqs)
    r = random.Random(field)
    lists = []
    for ch in sorted(chapters):
        eqs = list(dict.fromkeys(chapters[ch]))
        r.shuffle(eqs)
        lists.append(eqs)
    out = []
    while len(out) < PER_FIELD and any(lists):
        for eqs in lists:
            if eqs and len(out) < PER_FIELD:
                out.append(eqs.pop())
    return out


result = {f: pick(f) for f in FIELDS}
(HERE / 'fields.json').write_text(json.dumps(result, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
for f, eqs in result.items():
    print(f, len(eqs))
