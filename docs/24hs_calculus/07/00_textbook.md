---
type: textbook
---

# 微分方程式と大学微積分の橋渡しの基本事項

<section class="related related--prereq" markdown>

## 前提とする基本事項

* [定積分の応用（面積・体積・弧長）の基本事項](../06/00_textbook.md)
* [不定積分と定積分の計算技法の基本事項](../05/00_textbook.md)

</section>

第 $6$ 章までで，高校の微分積分における極限・微分法・積分法のすべての道具が出そろいました。
最終章となる本章では，これらの道具を使って自然現象の時間変化を表す**微分方程式**を解き，さらに大学微積分の柱となる**広義積分**・**偏微分**・**2重積分**・**フーリエ級数**・**変分法**への橋渡しを行います。

---

## 微分方程式と過渡現象・成長モデル

未知関数 $y(t)$ とその導関数 $y'(t),\ y''(t)$ が結びついた等式を**微分方程式**といいます。
放射性崩壊や抵抗とコイルを含む電気回路の過渡現象のように変化率が現在の値と結びつく式は，変数を左右に分けて積分する**変数分離法**や，指数関数の因子を掛ける**積分因子法**によって解くことができます。

![RL直列回路の過渡電流と定常値](../../assets/figures/hs-calculus/07_000-t1-light.svg#only-light){ .figure-svg }
![RL直列回路の過渡電流と定常値](../../assets/figures/hs-calculus/07_000-t1-dark.svg#only-dark){ .figure-svg }

また定数係数の $2$ 階線形微分方程式 $x'' + px' + qx = 0$ は $x = e^{\lambda t}$ を代入した**特性方程式** $\lambda^2 + p\lambda + q = 0$ の判別式に応じて一般解が定まり，単振動や減衰振動の解を具体的に求めることができます。

<div class="tb-box" data-title="代表的な1階・2階微分方程式" markdown>

* 変数分離形：$\dfrac{dy}{dt} = f(t)g(y)$ は $\displaystyle\int \frac{dy}{g(y)} = \int f(t)\,dt$ で解く
* 2階線形同次方程式：$x'' + px' + qx = 0$ の特性方程式 $\lambda^2 + p\lambda + q = 0$

</div>

<div class="textbook-problems" markdown>

* [変数分離形の1階微分方程式](07_010.md)
* [1階線形微分方程式と過渡現象](07_020.md)
* [定数係数の2階線形微分方程式](07_030.md)
* [ロジスティック方程式と飽和成長モデル](07_040.md)

</div>

---

## 広義積分・多変数微積分と変分法

積分範囲が無限大へ広がる積分や被積分関数が端点で発散する積分は，いったん有限区間で積分したあとに極限をとる**広義積分**として定義します。
さらに多変数関数 $f(x, y)$ では，他の変数を定数とみなして $1$ 変数ずつ微分する**偏微分**と，領域 $D$ の上で積分を縦横に $2$ 回繰り返す**2重積分**が現れます。

![領域D上の2重積分と累次積分の切り出し](../../assets/figures/hs-calculus/07_000-t2-light.svg#only-light){ .figure-svg }
![領域D上の2重積分と累次積分の切り出し](../../assets/figures/hs-calculus/07_000-t2-dark.svg#only-dark){ .figure-svg }

極座標 $x = r\cos\theta,\ y = r\sin\theta$ へ変数変換するときは面積要素が $dx\,dy = r\,dr\,d\theta$ に変わり，この係数 $r$ が**ヤコビアン**にあたります。
これを用いると無限区間のガウス積分 $\displaystyle\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}$ などを求めることができます。

<div class="tb-box" data-title="全微分と2重積分の極座標変換" markdown>

* 2変数関数 $f(x, y)$ の全微分

$$
df = \frac{\partial f}{\partial x}\,dx + \frac{\partial f}{\partial y}\,dy
$$

* 極座標変換による 2重積分

$$
\iint_D f(x, y)\,dx\,dy = \iint_{D'} f(r\cos\theta,\, r\sin\theta)\,r\,dr\,d\theta
$$

</div>

<aside class="rigor-note" data-summary="大学解析学と物理数学への展開" markdown>

周期関数の直交性に基づく**フーリエ級数**は波動や熱伝導の偏微分方程式を解く際の基本になり，曲線の選び方に対する積分の停留条件を与える**オイラー・ラグランジュ方程式**は解析力学や光学のフェルマーの原理へ直接つながります。

</aside>

<div class="textbook-problems" markdown>

* [広義積分の収束と発散](07_050.md)
* [ガウス積分と極座標変換の入口](07_060.md)
* [偏微分の基本計算と全微分](07_070.md)
* [直交座標における2重積分の累次計算](07_080.md)
* [極座標変換とヤコビアンによる面積積分](07_090.md)
* [フーリエ級数の係数積分](07_100.md)
* [最速降下問題と変分法の入口](07_110.md)

</div>

<section class="related" markdown>

## 関連する基本事項

* [多変数関数の微分の基本事項](../../14calculus/05/00_textbook.md)
* [重積分の基本事項](../../14calculus/06/00_textbook.md)

</section>
