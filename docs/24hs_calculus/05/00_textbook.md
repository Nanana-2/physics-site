---
type: textbook
---

# 不定積分と定積分の計算技法の基本事項

<section class="related related--prereq" markdown>

## 前提とする基本事項

* [微分法の基本と初等関数の導関数の基本事項](../03/00_textbook.md)
* [微分の応用とグラフの概形の基本事項](../04/00_textbook.md)

</section>

第 $4$ 章までは関数を微分して変化率やグラフの概形を求める方法を学びました。
本章ではその逆操作である**不定積分**と，図形の面積や累積量を表す**定積分**の計算技法を整理します。
基本公式から出発し，**置換積分法**・**部分積分法**・**部分分数分解**・対称置換までをそろえて，次章の面積・体積の計算へ備えます。

---

## 微積分の基本定理と置換積分

連続関数 $f(t)$ に対して下端を固定した面積関数 $S(x) = \displaystyle\int_a^x f(t)\,dt$ を考えると，$x$ を微小量 $\Delta x$ だけ増やしたときの増分 $\Delta S$ は高さ $f(x)$，幅 $\Delta x$ の長方形で近似でき，$S'(x) = f(x)$ が成り立ちます。
この関係から定積分の値が原始関数 $F(x)$ の差 $F(b) - F(a)$ として計算できることを**微分積分学の基本定理**といいます。

![微積分の基本定理と面積関数の微小増分](../../assets/figures/hs-calculus/05_000-t1-light.svg#only-light){ .figure-svg }
![微積分の基本定理と面積関数の微小増分](../../assets/figures/hs-calculus/05_000-t1-dark.svg#only-dark){ .figure-svg }

合成関数を含む積分では，変数を $u = g(x)$ と置き換えて微分形式 $du = g'(x)\,dx$ ごと変数変換する**置換積分法**が有効です。
とくに $\sqrt{a^2 - x^2}$ には $x = a\sin\theta$，$\dfrac{1}{x^2 + a^2}$ には $x = a\tan\theta$ とおく三角置換を用いると根号や分母の $2$ 次式を解消できます。

<div class="tb-box" data-title="微分積分学の基本定理と置換積分法" markdown>

* $F'(x) = f(x)$ のとき，区間 $[a, b]$ 上の定積分

$$
\begin{aligned}
\frac{d}{dx}\int_a^x f(t)\,dt &= f(x) \\
\int_a^b f(x)\,dx &= F(b) - F(a)
\end{aligned}
$$

* 置換積分法：$x = g(t)$，$a = g(\alpha)$，$b = g(\beta)$ のとき

$$
\int_a^b f(x)\,dx = \int_\alpha^\beta f(g(t)) g'(t)\,dt
$$

</div>

<div class="textbook-problems" markdown>

* [基本的な不定積分の計算練習](05_010.md)
* [多項式関数の不定積分と初期条件](05_020.md)
* [基本関数の不定積分と定積分の基本計算](05_030.md)
* [置換積分の基本計算練習](05_040.md)
* [置換積分法の基本と変数変換](05_050.md)
* [三角置換と対数積分法](05_060.md)

</div>

---

## 部分積分・対称性と定積分の漸化式

積の微分法則 $\{u(x)v(x)\}' = u'(x)v(x) + u(x)v'(x)$ の両辺を積分すると，積分の対象を $u(x)v'(x)$ から $u'(x)v(x)$ へ移し替える**部分積分法**が得られます。
$u$ と $v$ の平面長方形で曲線の上側と下側の面積を足すと全体の長方形の面積になる図が，この変換の視覚的な対応を表しています。

![部分積分法に対応する長方形の面積分割](../../assets/figures/hs-calculus/05_000-t2-light.svg#only-light){ .figure-svg }
![部分積分法に対応する長方形の面積分割](../../assets/figures/hs-calculus/05_000-t2-dark.svg#only-dark){ .figure-svg }

さらに有理関数の分母を $1$ 次式と既約 $2$ 次式に分ける**部分分数分解**，偶関数・奇関数や $t = a + b - x$ による対称置換，そして $\sin^n x$ の定積分から漸化式を作る**ウォリス積分**など，不定積分が初等関数で表すことができない式にも通用する計算手順が並びます。

<div class="tb-box" data-title="部分積分法と対称区間の性質" markdown>

* 部分積分法

$$
\int_a^b f(x)g'(x)\,dx = \Big[ f(x)g(x) \Big]_a^b - \int_a^b f'(x)g(x)\,dx
$$

* 偶関数と奇関数の定積分

$$
\int_{-a}^{a} f(x)\,dx = \begin{cases} 2\displaystyle\int_0^a f(x)\,dx & f(-x) = f(x) \\ 0 & f(-x) = -f(x) \end{cases}
$$

</div>

<aside class="rigor-note" data-summary="積分方程式と区分求積・広義積分へのつながり" markdown>

定積分の値が未知関数ではなく定数になることを用いて解く**積分方程式**や，絶対値を含む定積分の最小値問題は，微分と積分を往復する代表的な題材です。
次章以降では定積分を面積・体積・弧長の計算に応用し，さらに無限区間の広義積分へと進みます。

</aside>

<div class="textbook-problems" markdown>

* [部分積分の基本計算練習](05_070.md)
* [部分積分法の基本計算](05_080.md)
* [部分積分の反復と同型出現](05_090.md)
* [分数関数と三角関数の定積分計算練習](05_100.md)
* [部分分数分解による有理関数の積分](05_110.md)
* [三角関数のべき乗と積和の積分](05_120.md)
* [偶関数・奇関数と対称置換による定積分](05_130.md)
* [定積分の漸化式とウォリス積分](05_140.md)
* [定積分で表された関数の微分と積分方程式](05_150.md)
* [絶対値や文字を含む定積分の最小化](05_160.md)

</div>

<section class="related" markdown>

## 関連する基本事項

* [1変数の積分の基本事項](../../14calculus/04/00_textbook.md)
* [数列と級数の基本事項](../../14calculus/01/00_textbook.md)

</section>
