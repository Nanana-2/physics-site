---
type: textbook
---

# 1階常微分方程式の基本事項

自然界の現象の多くは，ある時刻や場所における量そのものではなく，その瞬間的な変化率どうしの関係として表されます。未知関数とその1階導関数だけを含む関係式が**1階常微分方程式**であり，力学の落下運動や放射性崩壊，電気回路の過渡現象の基本になります。

この章では，まず変数分離形と変数変換によって解ける形を式で整理します。続いて積分因子と定数変化法で解く線形方程式とベルヌーイ型を学び，最後に完全微分方程式と初期値問題の解がただ1つに決まる条件をまとめます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[置換積分と部分積分【微積分】](../../14calculus/04/04_010.md){ .related__link }</li>
<li markdown>[偏微分と全微分【微積分】](../../14calculus/05/05_010.md){ .related__link }</li>
</ul>
</section>

## 変数分離形と変数変換

未知関数 $y(x)$ に関する1階常微分方程式は，一般に

$$
\frac{dy}{dx} = f(x, y)
$$

の形に書かれます。

<figure class="problem-figure" markdown>
![1階微分方程式の方向場と初期値を通る解曲線](../../assets/figures/differential-equations/01_000-t1-light.svg#only-light)
![1階微分方程式の方向場と初期値を通る解曲線](../../assets/figures/differential-equations/01_000-t1-dark.svg#only-dark)
</figure>

上の図のように，各点 $(x, y)$ には方程式が定める傾き $f(x, y)$ が割り当てられています。この傾きに接しながらつながる曲線が**一般解**であり，1つの初期条件 $(x_0, y_0)$ を指定すると任意定数 $C$ が決まって1本の曲線が選ばれます。

右辺が $x$ だけの関数と $y$ だけの関数の積に分かれる形を**変数分離形**といいます。$h(y) \neq 0$ のもとで変数を左右に振り分けて両辺を積分すれば一般解が得られます。

$$
\frac{dy}{dx} = g(x)h(y)
$$

$$
\int \frac{dy}{h(y)} = \int g(x)\,dx + C
$$

なお $h(y_0) = 0$ となる定数関数 $y(x) = y_0$ も方程式を満たすため，一般解から抜け落ちないよう別に確かめておきます。

そのままでは分離できなくても，右辺が比 $y/x$ だけの関数 $F(y/x)$ で表される**同次形**では，新しい変数 $u = y/x$ すなわち $y = ux$ を導入します。積の微分から次の関係が成り立つため，$u$ と $x$ に関する変数分離形に直すことができます。

$$
\frac{dy}{dx} = u + x\frac{du}{dx} = F(u)
$$

$$
\int \frac{du}{F(u) - u} = \int \frac{dx}{x} + C
$$

<div class="textbook-problems" markdown>
- [変数分離形](01_010.md)
- [同次形](01_020.md)
</div>

## 1階線形方程式とベルヌーイ型

$y$ と $dy/dx$ について1次式だけで構成された方程式を**1階線形微分方程式**といいます。

$$
\frac{dy}{dx} + P(x)y = Q(x)
$$

両辺に**積分因子** $\mu(x) = \exp\!\left(\int P(x)\,dx\right)$ を掛けると，$\mu'(x) = P(x)\mu(x)$ より左辺が積の微分 $(\mu y)'$ にまとまります。両辺を積分して $\mu(x)$ で割ることで一般解の公式が得られます。

<div class="tb-box" data-title="1階線形微分方程式の一般解" markdown>
積分因子 $\mu(x) = \exp\!\left(\int P(x)\,dx\right)$ を用いると，一般解は

$$
\frac{d}{dx}\bigl(\mu(x)y\bigr) = \mu(x)Q(x)
$$

の形に表されます。

$$
y(x) = \frac{1}{\mu(x)}\left(\int \mu(x)Q(x)\,dx + C\right)
$$
</div>

同じ式は，まず $Q(x) = 0$ の同次方程式を解いた解 $y = C\exp\!\left(-\int P(x)\,dx\right)$ の任意定数 $C$ を未知関数 $C(x)$ に置き換えて代入する**定数変化法**でも導くことができます。

さらに $n \neq 0, 1$ に対して $y^n$ の項を含む非線形方程式である**ベルヌーイ型方程式**を考えます。

$$
\frac{dy}{dx} + P(x)y = Q(x)y^n
$$

両辺を $y^n$ で割り，$u = y^{1 - n}$ とおくと $du/dx = (1 - n)y^{-n}(dy/dx)$ となるため，$u(x)$ に関する1階線形方程式に直すことができます。

$$
\frac{du}{dx} + (1 - n)P(x)u = (1 - n)Q(x)
$$

<div class="textbook-problems" markdown>
- [1階線形微分方程式](01_030.md)
- [ベルヌーイ型](01_040.md)
</div>

## 完全微分方程式と解の一意性

微分の形で書いた方程式が，ある2変数関数 $\Phi(x, y)$ の全微分 $d\Phi = \Phi_x\,dx + \Phi_y\,dy = 0$ に一致するとき，これを**完全微分方程式**といい，一般解は $\Phi(x, y) = C$ と得られます。

$$
M(x, y)\,dx + N(x, y)\,dy = 0
$$

全微分となるための判定条件は，2階偏微分の順序交換 $\Phi_{xy} = \Phi_{yx}$ から導かれる

$$
\frac{\partial M}{\partial y} = \frac{\partial N}{\partial x}
$$

です。

この条件が成り立つときは，$\Phi(x, y) = \int M(x, y)\,dx + g(y)$ とおいて $y$ で偏微分し，$\Phi_y = N(x, y)$ と比べることで $g(y)$ を決めることができます。また条件を満たさない式でも，適切な積分因子を両辺に掛けると完全微分方程式に直せる場合があります。

なお物理の計算では初期条件を1つ決めれば未来の状態も1通りに決まると考えがちですが，関数 $f(x, y)$ が $y$ について滑らかでない点では，1つの初期値から複数の解曲線が枝分かれすることがあります。リプシッツ条件と呼ばれる滑らかさの条件が成り立つ範囲では，解が存在してただ1つに定まることが保証されます。

<aside class="rigor-note" data-summary="解の一意性が保証される条件" markdown>
初期条件 $(x_0, y_0)$ のまわりで $f(x, y)$ が連続であり，さらに $y$ に関する偏導関数 $\partial f / \partial y$ が連続であるか，$f$ がリプシッツ条件 $|f(x, y_1) - f(x, y_2)| \le L|y_1 - y_2|$ を満たすものであれば，その近傍で初期値問題の解は存在し，かつただ1つに決まります。
</aside>

<div class="textbook-problems" markdown>
- [完全微分方程式と積分因子](01_050.md)
- [解の存在と一意性](01_060.md)
</div>

ここまでで1階常微分方程式の基本的な解法がそろいました。次の第2章では，単振動や電気回路で頻出する2階線形常微分方程式の解き方へ進みます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第2章 2階線形常微分方程式の基本事項【微分方程式】](../02/00_textbook.md){ .related__link }</li>
<li markdown>[速度比例抵抗を受ける落下【力学】](../../01mechanics/02/02_030.md){ .related__link }</li>
<li markdown>[二乗抵抗を受ける運動【力学】](../../01mechanics/02/02_040.md){ .related__link }</li>
</ul>
</section>
