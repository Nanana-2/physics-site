---
type: textbook
---

# 級数解法と境界値問題の基本事項

物理で現れる微分方程式では，係数が定数ではなく位置 $x$ の関数になるのが普通です。こうした方程式の解は三角関数や指数関数などの初等関数では書けないことが多いため，べき級数で解を組み立てる方法や，境界条件を満たす関数だけで展開する枠組みが必要になります。

この章では，まず通常点と特異点のまわりでべき級数解を求める**フロベニウス法**の式を整理します。続いて境界条件を課したときに現れる**スツルム・リウビルの固有値問題**と固有関数の直交展開を学び，最後に非同次境界値問題を積分で解く**グリーン関数**をまとめます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[べき級数と収束半径【微積分】](../../14calculus/01/01_060.md){ .related__link }</li>
<li markdown>[内積とノルム【線形代数】](../../07linear_algebra/04/04_010.md){ .related__link }</li>
</ul>
</section>

## べき級数解法とフロベニウス法

2階線形常微分方程式を標準の形に直して係数の振る舞いを調べます。

$$
y'' + p(x)y' + q(x)y = 0
$$

展開の中心 $x = x_0$ で $p(x)$ と $q(x)$ がともに解析的であれば，その点を**通常点**といい，解をべき級数 $y(x) = \sum_{n=0}^\infty c_n (x - x_0)^n$ で表して代入し，各次数の係数の漸化式を解くことで一般解が得られます。

一方，$x_0$ で $p(x)$ や $q(x)$ が発散しても，$(x - x_0)p(x)$ と $(x - x_0)^2 q(x)$ がともに解析的であれば，その点を**確定特異点**といいます。確定特異点のまわりでは通常のべき級数では解けないため，$x_0 = 0$ の場合には先頭にべき $x^r$ を掛けた形を仮定する**フロベニウス法**を用います。

$$
y(x) = x^r \sum_{n=0}^\infty c_n x^n \quad (c_0 \neq 0)
$$

$(x p(x))|_{x=0} = p_0$，$(x^2 q(x))|_{x=0} = q_0$ とおいて代入し，最低次の項の係数を $0$ とおくと指数 $r$ を決める**決定方程式**が得られます。

$$
r(r - 1) + p_0 r + q_0 = 0
$$

2つの根 $r_1, r_2$ の差が整数でないときはそれぞれから独立な級数解が得られ，重根や差が整数のときは2本目の解に $\ln x$ を含む項が現れることがあります。またルジャンドル方程式のように無限級数が特定の次数で打ち切られて有限の多項式になるとき，その打ち切り条件が物理における量子数などの離散的な固有値を生み出します。

<div class="textbook-problems" markdown>
- [べき級数解](04_010.md)
- [フロベニウス法](04_020.md)
- [ルジャンドル方程式の級数解](04_030.md)
</div>

## スツルム・リウビルの固有値問題

初期値問題では1点での値と傾きを与えますが，弦の両端の固定や箱の中の波動関数の問題では，区間の両端 $x = a, b$ で条件を課す**境界値問題**を解きます。

実数関数 $p(x) > 0$，$w(x) > 0$，$q(x)$ を用いて次の形に整理された微分方程式と境界条件を**スツルム・リウビルの固有値問題**といいます。

$$
\frac{d}{dx}\left(p(x)\frac{dy}{dx}\right) + \bigl(q(x) + \lambda w(x)\bigr)y = 0
$$

線形代数の実対称行列やエルミート行列が直交固有ベクトルをもつのとまったく同じように，この自己随伴な形の固有値問題では，固有値 $\lambda_n$ はすべて実数になり，異なる固有値に属する固有関数 $y_n(x), y_m(x)$ は重み関数 $w(x)$ を付けた内積のもとで互いに直交します。

$$
\int_a^b w(x) y_n(x) y_m(x)\,dx = 0 \quad (\lambda_n \neq \lambda_m)
$$

この直交性のおかげで，任意の関数 $f(x)$ を固有関数の無限和として展開し，展開係数 $c_n$ を内積の積分だけで取り出すことができます。

$$
\begin{aligned}
f(x) &= \sum_{n=1}^\infty c_n y_n(x) \\
c_n &= \frac{\displaystyle\int_a^b w(x) f(x) y_n(x)\,dx}{\displaystyle\int_a^b w(x) \{y_n(x)\}^2\,dx}
\end{aligned}
$$

<div class="textbook-problems" markdown>
- [スツルム・リウビルの固有値問題](04_040.md)
- [固有関数の直交性と展開](04_050.md)
</div>

## 境界値問題のグリーン関数

外力や熱源のような非同次項 $f(x)$ が入った境界値問題を考えます。

$$
\frac{d}{dx}\left(p(x)\frac{dy}{dx}\right) + q(x)y = -f(x)
$$

線形性の考え方を使えば，1点 $x = \xi$ だけに単位量の点源を置いたときの応答である**グリーン関数** $G(x, \xi)$ をあらかじめ求めておくことで，任意の分布 $f(x)$ に対する解を積分で書き下すことができます。

$$
y(x) = \int_a^b G(x, \xi) f(\xi)\,d\xi
$$

<figure class="problem-figure" markdown>
![境界値問題のグリーン関数 G(x, xi) のテント型の概形と傾きの跳び](../../assets/figures/differential-equations/04_000-t1-light.svg#only-light)
![境界値問題のグリーン関数 G(x, xi) のテント型の概形と傾きの跳び](../../assets/figures/differential-equations/04_000-t1-dark.svg#only-dark)
</figure>

グリーン関数 $G(x, \xi)$ を実際につくるには，$x = a$ 側の境界条件を満たす同次解 $y_1(x)$ と，$x = b$ 側の境界条件を満たす同次解 $y_2(x)$ を用意し，点 $x = \xi$ でつなぎ合わせます。上の図のように $x = \xi$ で連続のままつながりつつ，1階導関数だけが $-1/p(\xi)$ だけ跳ぶ条件を課すと，$G(x, \xi)$ が一意に決まります。

<div class="tb-box" data-title="グリーン関数の構成条件" markdown>
- $x \neq \xi$ で同次方程式を満たし，$x = a, b$ で同次境界条件を満たします。
- $x = \xi$ で連続であり，1階導関数の跳びは次のように決まります。

$$
G'(\xi + 0, \xi) - G'(\xi - 0, \xi) = -\frac{1}{p(\xi)}
$$
</div>

<aside class="rigor-note" data-summary="グリーン関数の対称性とデルタ関数での見方" markdown>
超関数であるディラックのデルタ関数を用いると，グリーン関数の定義式は $L G(x, \xi) = -\delta(x - \xi)$ と1本に書くことができます。点 $x = \xi$ の前後で積分すると $\delta(x - \xi)$ から $-1$ が現れ，それが $p(\xi)G'$ の跳びの条件に対応します。また自己随伴な境界値問題では $G(x, \xi) = G(\xi, x)$ の対称性が成り立ちます。
</aside>

<div class="textbook-problems" markdown>
- [境界値問題のグリーン関数](04_060.md)
</div>

ここまでで常微分方程式の主要な解法が一通りそろいました。次の第5章からは，未知関数が位置と時刻など複数の変数に依存する**偏微分方程式**の世界へ進みます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第5章 偏微分方程式の基礎の基本事項【微分方程式】](../05/00_textbook.md){ .related__link }</li>
<li markdown>[ルジャンドル多項式とロドリゲスの公式【特殊関数・変分法】](../../12special_functions/02/02_010.md){ .related__link }</li>
<li markdown>[ベッセル関数の級数解【特殊関数・変分法】](../../12special_functions/03/03_010.md){ .related__link }</li>
</ul>
</section>
