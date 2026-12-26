---
type: textbook
---

# 変分法の基本事項

普通の微積分では，関数 $f(x)$ が最小や最大をとる**点 $x$** を求めます。これに対し**変分法**では，2点を結ぶ曲線の長さ，最も早く滑り落ちる軌道の時間，あるいは作用積分のように，関数 $y(x)$ 全体を入力として1つの数値を返す対応である**汎関数**を停留にする**関数 $y(x)$ そのもの**を求めます。

この章では，1次の変分から**オイラー・ラグランジュ方程式**を導き，最短経路や最速降下線・懸垂線などの古典的変分問題への使われ方，拘束条件つき変分の**ラグランジュの未定乗数**，連続な場への拡張である**汎関数微分**，そして量子力学の基底エネルギーを上界から見積もる**レイリー・リッツ法**を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[多変数関数の微分の基本事項【微積分】](../../14calculus/05/00_textbook.md){ .related__link }</li>
<li markdown>[微分とその応用の基本事項【微積分】](../../14calculus/03/00_textbook.md){ .related__link }</li>
</ul>
</section>

## オイラー・ラグランジュ方程式と古典的変分問題

両端点を $(x_1, y_1)$ および $(x_2, y_2)$ に固定した滑らかな関数 $y(x)$ に対し，汎関数

$$
I[y] = \int_{x_1}^{x_2} f(x, y(x), y'(x))\,dx
$$

が停留値をとる条件を考えます。両端点で $0$ となる任意の微小なずれ関数 $\eta(x)$ をとり，$\epsilon$ を実数パラメータとして $y(x) + \epsilon\eta(x)$ を代入した $I[y + \epsilon\eta]$ を $\epsilon$ で微分して $\epsilon = 0$ とおきます。

<figure class="problem-figure" markdown>
![両端点を固定した試行曲線 y(x) と変分曲線 y(x) + epsilon eta(x) の図](../../assets/figures/special-functions/04_000-t1-light.svg#only-light)
![両端点を固定した試行曲線 y(x) と変分曲線 y(x) + epsilon eta(x) の図](../../assets/figures/special-functions/04_000-t1-dark.svg#only-dark)
</figure>

第2項の $\eta'(x)$ に部分積分を行い，境界条件 $\eta(x_1) = \eta(x_2) = 0$ によって境界項を落とすと，任意の $\eta(x)$ に対して $1$ 次変分 $\delta I = 0$ となるための必要条件として**オイラー・ラグランジュ方程式**が得られます。

<div class="tb-box" data-title="オイラー・ラグランジュ方程式とベルトラミの恒等式" markdown>
汎関数 $I[y] = \int_{x_1}^{x_2} f(x, y, y')\,dx$ を停留にする曲線 $y(x)$ は次の方程式を満たします。

$$
\frac{\partial f}{\partial y} - \frac{d}{dx}\left(\frac{\partial f}{\partial y'}\right) = 0
$$

とくに被積分関数 $f$ が独立変数 $x$ を陽に含まない場合，次の第1積分である**ベルトラミの恒等式**が成り立ちます。

$$
f - y'\frac{\partial f}{\partial y'} = \text{const.}
$$
</div>

ベルトラミの恒等式は，2階の微分方程式を1階の方程式へ一段階下げてくれる強力な公式です。平面上の最短経路，重力下で最も短い時間で滑り落ちる最速降下線，一定の長さの鎖が垂れ下がって位置エネルギーを最小にする懸垂線といった問題では，いずれも被積分関数に $x$ が陽に現れないためこの第1積分から一挙に解の形が見えてきます。

<div class="textbook-problems" markdown>
- [オイラー・ラグランジュ方程式](04_010.md)
- [平面上の最短経路](04_020.md)
- [最速降下線](04_030.md)
- [懸垂線](04_040.md)
</div>

## 拘束条件・汎関数微分・レイリー・リッツ法

面積を一定に保ちながら周長を最小にする**等周問題**のように，別の汎関数 $J[y] = \int_{x_1}^{x_2} g(x, y, y')\,dx = C$ が一定値に固定された拘束条件つき変分問題では，**ラグランジュの未定乗数** $\lambda$ を導入して組み合わせた汎関数

$$
\tilde{I}[y] = \int_{x_1}^{x_2} \bigl(f(x, y, y') - \lambda g(x, y, y')\bigr)\,dx
$$

に対して通常のオイラー・ラグランジュ方程式を立てます。

また，空間と時間の座標 $(t, x)$ に依存する**場** $\phi(x, t)$ の作用に対しても，部分積分の境界項が領域の端で消える条件のもとで変分をとると，場の運動方程式を導く**汎関数微分** $\delta S / \delta \phi = 0$ が得られます。

$$
\begin{aligned}
S[\phi] &= \iint \mathcal{L}(\phi, \partial_t\phi, \partial_x\phi)\,dt\,dx \\
\frac{\partial \mathcal{L}}{\partial \phi} &- \frac{\partial}{\partial t}\left(\frac{\partial \mathcal{L}}{\partial(\partial_t\phi)}\right) - \frac{\partial}{\partial x}\left(\frac{\partial \mathcal{L}}{\partial(\partial_x\phi)}\right) = 0
\end{aligned}
$$

さらに量子力学でハミルトニアン $\hat{H}$ の厳密な基底エネルギー $E_0$ が解けないときでも，正規化されていない任意の試行関数 $\psi(\alpha)$ を用いてエネルギー期待値汎関数を最小化すれば，真の基底エネルギーに対する最もよい上界が得られます。これが**レイリー・リッツ法**です。

<figure class="problem-figure" markdown>
![試行パラメータ alpha に対するエネルギー期待値と真の基底エネルギー E0 の比較図](../../assets/figures/special-functions/04_000-t2-light.svg#only-light)
![試行パラメータ alpha に対するエネルギー期待値と真の基底エネルギー E0 の比較図](../../assets/figures/special-functions/04_000-t2-dark.svg#only-dark)
</figure>

$$
E[\psi] = \frac{\langle \psi | \hat{H} | \psi \rangle}{\langle \psi | \psi \rangle} \ge E_0
$$

線形独立な基底関数の線形結合 $\psi = \sum_i c_i \phi_i$ を試行関数にとれば，係数 $c_i$ に関する変分はそのまま一般化固有値問題に帰します。

<div class="textbook-problems" markdown>
- [等周問題とラグランジュの未定乗数](04_050.md)
- [場の汎関数微分](04_060.md)
- [レイリー・リッツ法](04_070.md)
</div>

これで変分法の基本枠組みがそろいました。最後の第5章では，誤差関数や母関数・陪関数といった特殊関数のさらなる性質と，力学・光学・量子力学への変分法の幅広い応用を確かめます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第5章 特殊関数の性質と変分法の応用の基本事項【特殊関数・変分法】](../05/00_textbook.md){ .related__link }</li>
<li markdown>[解析力学の基本事項【力学】](../../01mechanics/10/00_textbook.md){ .related__link }</li>
<li markdown>[摂動論・変分法・WKB近似の基本事項【量子力学】](../../04quantum_mechanics/10/00_textbook.md){ .related__link }</li>
</ul>
</section>
