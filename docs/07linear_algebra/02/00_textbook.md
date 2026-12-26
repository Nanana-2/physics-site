---
type: textbook
---

# 行列式と連立一次方程式の基本事項

連立1次方程式 $A\boldsymbol{x} = \boldsymbol{b}$ を扱うとき，いつでも解がただ1つに決まるわけではありません。解が1つもない場合もあれば，無限個の解が線や面として広がる場合もあります。

この章では，まず線形変換が面積や体積を何倍にするかを表す**行列式**の性質と計算方法を整理します。そのうえで，行列が正則でないときや正方でないときも含めて解の有無と自由度を見分ける**階数**の考え方をまとめます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[核と像，次元定理【線形代数】](../01/01_040.md){ .related__link }</li>
</ul>
</section>

## 行列式の性質と余因子展開

$n$ 次正方行列 $A$ に対して定まるスカラー量 $\det A$ を**行列式**といいます。2次元の場合は，2つの列ベクトル $\boldsymbol{a}_1, \boldsymbol{a}_2$ がつくる平行四辺形の符号付き面積を表し，3次元では3本のベクトルが張る平行六面体の符号付き体積を表します。

<figure class="problem-figure" markdown>
![2つの列ベクトルが張る平行四辺形の面積と行列式](../../assets/figures/linear-algebra/02_000-t1-light.svg#only-light)
![2つの列ベクトルが張る平行四辺形の面積と行列式](../../assets/figures/linear-algebra/02_000-t1-dark.svg#only-dark)
</figure>

上の図のように，もし列ベクトルどうしが一次従属になると平行四辺形が潰れて面積が $0$ になるため，$\det A = 0$ は行列が逆行列をもたないことと一致します。この面積・体積としての意味から，行列式の3つの基本性質が自然に従います。

- 1つの行または列を定数倍すると行列式も定数倍になり，和についても分解できる多重線形性。
- 2つの行または列を入れ替えると符号が反転する交代性。
- ある行の定数倍を別の行に足しても行列式の値は変わらない性質。

これらを使って行列の成分を $0$ が多くなる形に整理したあと，1つの行または列に沿って次数を1つ下げる方法が**余因子展開**です。とくに成分が規則的に並ぶブロック行列やヴァンデルモンド型の行列式でも，基本変形と余因子展開を組み合わせることで見通しよく計算できます。

<div class="tb-box" data-title="行列式と逆行列・クラメルの公式" markdown>
正方行列 $A$ が正則であることは $\det A \neq 0$ と同値であり，余因子行列 $\tilde{A}$ を用いて逆行列が表せます。

$$
A^{-1} = \frac{1}{\det A}\tilde{A}
$$

連立方程式 $A\boldsymbol{x} = \boldsymbol{b}$ の解の成分 $x_i$ は，$A$ の第 $i$ 列を $\boldsymbol{b}$ に置き換えた行列 $A_i$ を用いて表すことができます。

$$
x_i = \frac{\det A_i}{\det A}
$$
</div>

この表示を**クラメルの公式**といいます。未知数の個数が少ないときに各成分の式の形を文字のまま書き下したい場面で力を発揮します。

<div class="textbook-problems" markdown>
- [行列式の性質](02_010.md)
- [余因子展開と逆行列](02_020.md)
- [クラメルの公式](02_030.md)
- [ブロック行列の行列式](02_050.md)
- [ヴァンデルモンドの行列式](02_060.md)
</div>

## 階数と連立一次方程式の解の存在

$\det A = 0$ となる正方行列や，式の本数と未知数の個数が異なる長方形行列では，逆行列やクラメルの公式が使えません。この場合に方程式 $A\boldsymbol{x} = \boldsymbol{b}$ に解があるかどうかを判定する基準が，行列の**階数** $\operatorname{rank} A$ です。

行基本変形を行って階段行列に直したときの $0$ でない行の個数が階数であり，これは一次独立な列ベクトルの最大本数である $\dim \operatorname{Im} A$ に一致します。$A$ の右端に定数項ベクトル $\boldsymbol{b}$ を並べた拡大係数行列 $[A \mid \boldsymbol{b}]$ の階数を比べることで，解の構造が完全に決まります。

<div class="tb-box" data-title="連立一次方程式の解の存在条件" markdown>
$m \times n$ 行列 $A$ による方程式 $A\boldsymbol{x} = \boldsymbol{b}$ の解の有無は次の条件で決まります。

- $\operatorname{rank} A = \operatorname{rank} [A \mid \boldsymbol{b}]$ のときに限り解が存在します。
- 解が存在するとき，解空間の自由度である任意定数の個数は $n - \operatorname{rank} A$ になります。
</div>

<aside class="rigor-note" data-summary="解の存在条件が次元定理とつながる理由" markdown>
$\operatorname{rank} A = \operatorname{rank} [A \mid \boldsymbol{b}]$ は，ベクトル $\boldsymbol{b}$ が $A$ の列ベクトルの一次結合で表せること，すなわち $\boldsymbol{b} \in \operatorname{Im} A$ であることを表しています。そして解が1つ見つかったとき，残りの自由度は $A\boldsymbol{x} = \boldsymbol{0}$ の解空間 $\operatorname{Ker} A$ の次元に等しく，次元定理から $n - \operatorname{rank} A$ になります。
</aside>

<div class="textbook-problems" markdown>
- [階数と解の存在](02_040.md)
</div>

ここまでで連立1次方程式の解の存在と一意性を判定する道具がそろいました。次の第3章では，行列を何度も掛けたり時間発展の方程式を解いたりするときに要となる固有値と対角化へ進みます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第3章 固有値問題と対角化の基本事項【線形代数】](../03/00_textbook.md){ .related__link }</li>
<li markdown>[結晶構造と逆格子の基本事項【物性物理学】](../../06solid_state/01/00_textbook.md){ .related__link }</li>
<li markdown>[変数変換とヤコビアン【微積分】](../../14calculus/06/06_030.md){ .related__link }</li>
</ul>
</section>
