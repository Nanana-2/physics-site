---
type: textbook
---

# 直交多項式の基本事項

電磁気学で球対称でない電荷分布のポテンシャルを展開するときや，量子力学で調和振動子や水素原子のシュレーディンガー方程式を解くとき，解として特定の2階線形微分方程式から生まれる多項式の族が繰り返し登場します。これらが**ルジャンドル多項式**・**エルミート多項式**・**ラゲール多項式**などの**直交多項式**です。

この章では，それぞれの多項式を生み出す微分方程式と**ロドリゲスの公式**，一括して性質を引き出す**母関数**と3項間漸化式，そして重み関数のもとでの直交性と関数展開の仕組みを整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[内積空間と直交化の基本事項【線形代数】](../../07linear_algebra/04/00_textbook.md){ .related__link }</li>
<li markdown>[2階線形常微分方程式の基本事項【微分方程式】](../../08differential_equations/02/00_textbook.md){ .related__link }</li>
</ul>
</section>

## ルジャンドル多項式と母関数・直交性

球座標のラプラシアンを角度部分と動径部分に変数分離すると，極角の余弦 $x = \cos\theta$ について次の**ルジャンドルの微分方程式**が現れます。

$$
(1 - x^2)\frac{d^2 y}{dx^2} - 2x\frac{dy}{dx} + l(l + 1)y = 0
$$

端点 $x = \pm 1$ で発散しない有界な解を非負整数 $l = 0, 1, 2, \dots$ に対して取り出したものが $l$ 次の**ルジャンドル多項式** $P_l(x)$ であり，$P_l(1) = 1$ と規格化した標準形は次の**ロドリゲスの公式**で与えられます。

$$
P_l(x) = \frac{1}{2^l l!}\frac{d^l}{dx^l}(x^2 - 1)^l
$$

<figure class="problem-figure" markdown>
![区間 [-1, 1] 上のルジャンドル多項式 P0 から P3 のグラフ](../../assets/figures/special-functions/02_000-t1-light.svg#only-light)
![区間 [-1, 1] 上のルジャンドル多項式 P0 から P3 のグラフ](../../assets/figures/special-functions/02_000-t1-dark.svg#only-dark)
</figure>

上の図のように $P_l(x)$ は偶奇性 $P_l(-x) = (-1)^l P_l(x)$ をもち，$[-1, 1]$ の積分で互いに直交します。さらに静電ポテンシャルにおける距離の逆数 $1/|\boldsymbol{r} - \boldsymbol{r}'|$ の展開に一致する**母関数** $\Phi(x, t)$ を用いると，隣接する次数の多項式を結ぶ漸化式を一挙に導けます。

<div class="tb-box" data-title="ルジャンドル多項式の母関数・漸化式・直交性" markdown>
母関数 $\Phi(x, t)$ と 3 項間漸化式，および区間 $[-1, 1]$ での直交関係は

$$
\frac{1}{\sqrt{1 - 2xt + t^2}} = \sum_{l=0}^{\infty} P_l(x) t^l \quad (|t| < 1)
$$

となります。

$$
(l + 1)P_{l+1}(x) = (2l + 1)x P_l(x) - l P_{l-1}(x)
$$

$$
\int_{-1}^{1} P_l(x)P_{l'}(x)\,dx = \frac{2}{2l + 1}\delta_{ll'}
$$
</div>

直交性のおかげで，区間 $[-1, 1]$ の関数 $f(x)$ を $f(x) = \sum_{l=0}^\infty c_l P_l(x)$ と展開する係数も，フーリエ級数とまったく同じように内積の積分だけで取り出せます。

<div class="textbook-problems" markdown>
- [ルジャンドル多項式とロドリゲスの公式](02_010.md)
- [母関数と漸化式](02_020.md)
- [直交性と展開](02_030.md)
</div>

## エルミート多項式とラゲール多項式

区間 $[-1, 1]$ 以外の領域で現れる重要な直交多項式として，全実数直線 $(-\infty, \infty)$ 上で定義される**エルミート多項式**と，半無限区間 $[0, \infty)$ 上で定義される**ラゲール多項式**があります。

1次元量子調和振動子の定常状態では，無限遠で波動関数が急激に減衰する条件からガウス因子 $e^{-x^2/2}$ に掛けられる多項式部分としてエルミート多項式 $H_n(x)$ が現れます。一方，水素原子のクーロンポテンシャルにおける動径波動関数では，原点付近と遠方での振る舞いを除いた多項式部分として**結合ラゲール多項式** $L_n^k(x)$ が現れます。

<figure class="problem-figure" markdown>
![量子調和振動子のエルミート・ガウス関数 n=0, 1, 2 の概形図](../../assets/figures/special-functions/02_000-t2-light.svg#only-light)
![量子調和振動子のエルミート・ガウス関数 n=0, 1, 2 の概形図](../../assets/figures/special-functions/02_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="エルミート多項式と結合ラゲール多項式" markdown>
エルミート多項式 $H_n(x)$ は重み $e^{-x^2}$ に関して $(-\infty, \infty)$ で直交します。

$$
H_n(x) = (-1)^n e^{x^2}\frac{d^n}{dx^n}e^{-x^2}
$$

$$
\int_{-\infty}^{\infty} e^{-x^2} H_n(x) H_m(x)\,dx = \sqrt{\pi}\,2^n n!\,\delta_{nm}
$$

結合ラゲール多項式 $L_n^k(x)$ は重み $x^k e^{-x}$ に関して $[0, \infty)$ で直交します。

$$
L_n^k(x) = \frac{e^x x^{-k}}{n!}\frac{d^n}{dx^n}\left(e^{-x} x^{n+k}\right)
$$

$$
\int_0^{\infty} x^k e^{-x} L_n^k(x) L_m^k(x)\,dx = \frac{(n + k)!}{n!}\delta_{nm}
$$
</div>

これらの直交多項式は，いずれもロドリゲス表示における微分回数 $n$ が波動関数の節の数を決め，直交関係の係数から量子状態の規格化定数を直ちに与えてくれます。

<div class="textbook-problems" markdown>
- [エルミート多項式](02_040.md)
- [ラゲール多項式](02_050.md)
</div>

これで多項式で表される直交関数系がそろいました。次の第3章では，円筒座標や球座標の波動方程式から生まれる**ベッセル関数**と**球面調和関数**を学びます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第3章 ベッセル関数と球面調和関数の基本事項【特殊関数・変分法】](../03/00_textbook.md){ .related__link }</li>
<li markdown>[調和振動子の基本事項【量子力学】](../../04quantum_mechanics/05/00_textbook.md){ .related__link }</li>
<li markdown>[中心力場と水素原子の基本事項【量子力学】](../../04quantum_mechanics/08/00_textbook.md){ .related__link }</li>
</ul>
</section>
