---
type: textbook
---

# ガンマ関数とベータ関数の基本事項

統計力学で粒子数 $N \sim 10^{23}$ の状態数を数えるときや，$n$ 次元空間の球の体積を求める場面では，整数だけでなく実数や複素数に対しても階乗の自然な拡張が必要になります。この要請にこたえるのが**ガンマ関数**と**ベータ関数**です。

この章では，積分定義から出発して階乗との対応，半整数の値とガウス積分の関係，ベータ関数を経由した積分の評価，そして大きな $n$ における**スターリングの公式**と高次元球の体積への応用を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[1変数の積分の基本事項【微積分】](../../14calculus/04/00_textbook.md){ .related__link }</li>
<li markdown>[重積分の基本事項【微積分】](../../14calculus/06/00_textbook.md){ .related__link }</li>
</ul>
</section>

## ガンマ関数の定義と基本性質

正の実数部 $\operatorname{Re} z > 0$ をもつ複素数または正の実数 $x > 0$ に対し，**ガンマ関数** $\Gamma(z)$ を

$$
\Gamma(z) = \int_0^\infty t^{z-1} e^{-t}\,dt
$$

の広義積分で定義します。

$z + 1$ に対して部分積分を1回行うと，境界項 $\bigl[-t^z e^{-t}\bigr]_0^\infty = 0$ より基本漸化式が導かれます。とくに正の整数 $n$ に対して $\Gamma(1) = 1$ から順次たどると，階乗を1つずらした $\Gamma(n + 1) = n!$ に一致します。

<div class="tb-box" data-title="ガンマ関数の基本関係と半整数の値" markdown>
$\operatorname{Re} z > 0$ に対して

$$
\begin{aligned}
\Gamma(z + 1) &= z\,\Gamma(z) \\
\Gamma(n + 1) &= n! \quad (n = 0, 1, 2, \dots)
\end{aligned}
$$

が成り立ちます。

また $z = 1/2$ の値は変数変換 $t = u^2$ によってガウス積分に帰し

$$
\Gamma\!\left(\frac{1}{2}\right) = \int_0^\infty t^{-1/2}e^{-t}\,dt = 2\int_0^\infty e^{-u^2}\,du = \sqrt{\pi}
$$

の値をとります。

</div>

<figure class="problem-figure" markdown>
![x > 0 において階乗点を滑らかに結ぶガンマ関数のグラフ](../../assets/figures/special-functions/01_000-t1-light.svg#only-light)
![x > 0 において階乗点を滑らかに結ぶガンマ関数のグラフ](../../assets/figures/special-functions/01_000-t1-dark.svg#only-dark)
</figure>

基本関係式を $\Gamma(z) = \Gamma(z + 1)/z$ と書き直せば，負の実部へも非正の整数 $0, -1, -2, \dots$ を除いて一意に延長できます。また $\Gamma(1/2) = \sqrt{\pi}$ と漸化式を組み合わせることで，$(n + 1/2)!$ のような半整数点の値もすべて $\sqrt{\pi}$ の有理数倍として求められます。

<div class="textbook-problems" markdown>
- [ガンマ関数の定義と性質](01_010.md)
- [Γ(1/2)とガウス積分](01_020.md)
</div>

## ベータ関数・スターリングの公式と高次元体積

2つの変数 $p > 0, q > 0$ に対して定義される**ベータ関数** $B(p, q)$ は，三角関数のべき乗積分や有理関数の積分をガンマ関数へ結びつける橋渡しをします。

$$
B(p, q) = \int_0^1 x^{p-1}(1 - x)^{q-1}\,dx = 2\int_0^{\pi/2} (\sin\theta)^{2p-1}(\cos\theta)^{2q-1}\,d\theta
$$

ガンマ関数の積 $\Gamma(p)\Gamma(q)$ を極座標で変数変換すると，$B(p, q)$ との間に次の美しい等式が成り立つことが確かめられます。

<div class="tb-box" data-title="ベータ関数とガンマ関数の関係" markdown>
$p > 0, q > 0$ に対し，ベータ関数はガンマ関数によって表されます。

$$
B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p + q)}
$$
</div>

一方，大きな整数 $n$ に対して $n! = \Gamma(n + 1) = \int_0^\infty t^n e^{-t}\,dt$ の振る舞いを調べるとき，被積分関数 $t^n e^{-t} = \exp(n\ln t - t)$ は $t = n$ のまわりに非常に鋭いピークを作ります。

<figure class="problem-figure" markdown>
![ピーク位置 t=n のまわりでガンマ関数の被積分関数をガウス近似する図](../../assets/figures/special-functions/01_000-t2-light.svg#only-light)
![ピーク位置 t=n のまわりでガンマ関数の被積分関数をガウス近似する図](../../assets/figures/special-functions/01_000-t2-dark.svg#only-dark)
</figure>

ピーク位置のまわりで指数部を 2 次まで展開してガウス積分で近似する**鞍点法**の考え方を使うと，大きな $n$ に対する漸近表示である**スターリングの公式**が得られます。

$$
n! \simeq \sqrt{2\pi n}\left(\frac{n}{e}\right)^n \quad (n \gg 1)
$$

さらに対数をとった簡便形 $\ln n! \approx n\ln n - n$ は統計力学でエントロピーを計算するときの標準的な道具です。また，$n$ 次元の半径 $R$ の球の体積 $V_n(R)$ も，$n$ 次元ガウス積分を極座標と直交座標の2通りで評価することでガンマ関数を用いて書き下せます。

$$
\int_{\mathbb{R}^n} e^{-|\boldsymbol{r}|^2}\,d^n r = \pi^{n/2} \implies V_n(R) = \frac{\pi^{n/2}}{\Gamma(n/2 + 1)} R^n
$$

<div class="textbook-problems" markdown>
- [ベータ関数とガンマ関数](01_030.md)
- [スターリングの公式](01_040.md)
- [n次元球の体積](01_050.md)
</div>

これでガンマ関数とベータ関数の基礎が整いました。次の第2章では，物理の境界値問題や量子力学で固有関数として現れる代表的な**直交多項式**を学びます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第2章 直交多項式の基本事項【特殊関数・変分法】](../02/00_textbook.md){ .related__link }</li>
<li markdown>[ガンマ関数の解析接続【複素関数】](../../11complex_analysis/06/06_090.md){ .related__link }</li>
<li markdown>[ガウス積分の複素数への拡張【複素関数】](../../11complex_analysis/06/06_050.md){ .related__link }</li>
</ul>
</section>
