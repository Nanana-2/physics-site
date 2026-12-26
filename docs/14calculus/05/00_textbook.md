---
type: textbook
---

# 多変数関数の微分の基本事項

熱力学の状態量や空間に広がる電磁場のように，物理で扱う量は複数の変数に依存するのが普通です。1つの変数だけを動かしたときの変化率と，すべての変数が同時に微小変化したときの振る舞いを結びつける枠組みが必要になります。

この章では，他の変数を固定して微分する**偏微分**と接平面を表す**全微分**から出発し，座標変換に欠かせない連鎖律と陰関数の微分法を整理します。最後に2階偏導関数による極値判定と，拘束条件のもとで最大・最小を求めるラグランジュの未定乗数法をまとめます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[合成関数と逆関数の微分【微積分】](../03/03_010.md){ .related__link }</li>
<li markdown>[テイラーの定理と剰余項【微積分】](../03/03_050.md){ .related__link }</li>
</ul>
</section>

## 偏微分・全微分と連鎖律

2変数関数 $f(x, y)$ について，$y$ を定数として固定したまま $x$ だけで微分したものを $x$ に関する**偏導関数**といい，$f_x$ や $\partial f / \partial x$ と書きます。同様に $x$ を固定して $y$ で微分したものが偏導関数 $f_y$ です。

2つの変数 $x, y$ が同時に微小量 $dx, dy$ だけ変化したとき，1次の近似で与えられる関数値の変化を**全微分**といいます。

$$
df = \frac{\partial f}{\partial x}\,dx + \frac{\partial f}{\partial y}\,dy
$$

<figure class="problem-figure" markdown>
![全微分 df と曲面 z=f(x,y) の接平面](../../assets/figures/calculus/05_000-t1-light.svg#only-light)
![全微分 df と曲面 z=f(x,y) の接平面](../../assets/figures/calculus/05_000-t1-dark.svg#only-dark)
</figure>

上の図のように，全微分 $df$ は点 $P$ で曲面に接する接平面上の高さの変化を表しています。測定値に小さな誤差があるときに積や商の誤差を素早く見積もれるのも，この接平面による1次近似が成り立つためです。

直交座標 $(x, y)$ で書かれた式を極座標 $(r, \theta)$ など別の座標へ移し替えるときは，多変数の合成関数の微分である**連鎖律**を使います。変数が増えると変化が複数の経路を通って伝わるため，それぞれの経路を通る偏微分の積を足し合わせます。

<div class="tb-box" data-title="全微分と連鎖律" markdown>
$u = u(r, \theta)$ かつ $r = r(x, y)$，$\theta = \theta(x, y)$ のとき，偏導関数の連鎖律は次のとおりです。

$$
\begin{aligned}
\frac{\partial u}{\partial x} &= \frac{\partial u}{\partial r}\frac{\partial r}{\partial x} + \frac{\partial u}{\partial \theta}\frac{\partial \theta}{\partial x} \\
\frac{\partial u}{\partial y} &= \frac{\partial u}{\partial r}\frac{\partial r}{\partial y} + \frac{\partial u}{\partial \theta}\frac{\partial \theta}{\partial y}
\end{aligned}
$$
</div>

同じ計算を2階微分へ繰り返せば，偏微分方程式に現れるラプラシアンを別の座標系で書き直すことができます。

<div class="textbook-problems" markdown>
- [偏微分と全微分](05_010.md)
- [合成関数の偏微分](05_020.md)
</div>

## 陰関数の微分と3変数の関係式

方程式 $F(x, y) = 0$ が変数 $x$ と $y$ の間の関係を定めているとき，わざわざ $y$ について陽に解かなくても，全微分 $F_x\,dx + F_y\,dy = 0$ をとるだけで $F_y \neq 0$ のもとで導関数を取り出すことができます。

$$
\frac{dy}{dx} = -\frac{F_x}{F_y}
$$

同じ考え方は3つの変数 $x, y, z$ が状態方程式 $F(x, y, z) = 0$ で結ばれているときにも使えます。1つの変数を固定して残りの2変数の比をとる計算を3通り並べると，符号の打ち消し合いから次の循環関係式が得られます。

$$
\left(\frac{\partial x}{\partial y}\right)_z \left(\frac{\partial y}{\partial z}\right)_x \left(\frac{\partial z}{\partial x}\right)_y = -1
$$

<aside class="rigor-note" data-summary="偏微分で固定する変数を明記する理由" markdown>
多変数関数では，どの変数を定数として固定するかによって偏微分の値がまったく変わります。そのため熱力学のように同じ物理量を異なる独立変数の組で表す分野では，固定する変数を添字に付けて明記し，普通の分数のように約分しないよう注意します。
</aside>

<div class="textbook-problems" markdown>
- [陰関数の微分](05_030.md)
</div>

## 2変数関数の極値とラグランジュの未定乗数法

微分可能な2変数関数 $f(x, y)$ が定義域の内部で極値をとる点では，どの向きに動いても1次の変化が $0$ になる必要があるため，$f_x = 0$ かつ $f_y = 0$ を満たす**停留点**になります。停留点が極大か極小か，あるいは向きによって上がり下がりが変わる**鞍点**かを見分けるには，2階偏導関数でつくる**ヘッセ行列の行列式** $D$ の符号を調べます。

$$
D = f_{xx}f_{yy} - (f_{xy})^2
$$

停留点まわりの2次テイラー展開を平方完成すると，$D > 0$ ならすべての向きに同じ符号で曲がって極値になり，$D < 0$ なら鞍点になることがわかります。

一方，物理や幾何では $g(x, y) = 0$ という拘束条件を満たす曲線の上だけで $f(x, y)$ の最大・最小を探したい場面が多くあります。このときに使うのが**ラグランジュの未定乗数法**です。

<figure class="problem-figure" markdown>
![等高線 f(x,y)=c と制約曲線 g(x,y)=0 が接する図形的な意味](../../assets/figures/calculus/05_000-t2-light.svg#only-light)
![等高線 f(x,y)=c と制約曲線 g(x,y)=0 が接する図形的な意味](../../assets/figures/calculus/05_000-t2-dark.svg#only-dark)
</figure>

上の図のように，制約曲線に沿って関数値が極値をとる点では，等高線 $f(x, y) = c$ と制約曲線 $g(x, y) = 0$ が互いに接します。等高線に垂直な向きが勾配 $\nabla f$ で，制約曲線に垂直な向きが $\nabla g$ であるため，接点では両者のベクトルが平行になります。この条件を1つの関数にまとめたものがラグランジュ関数です。

<div class="tb-box" data-title="2変数の極値判定とラグランジュの未定乗数法" markdown>
- **拘束なし**：停留点 $f_x = f_y = 0$ で $D$ を調べます。$D > 0$ かつ $f_{xx} > 0$ で極小，$D > 0$ かつ $f_{xx} < 0$ で極大，$D < 0$ で鞍点です。
- **拘束つき**：制約 $g(x, y) = 0$ のもとで次のラグランジュ関数をつくり，$x, y, \lambda$ での偏微分をすべて $0$ とおいて解きます。

$$
\mathcal{L}(x, y, \lambda) = f(x, y) - \lambda g(x, y)
$$
</div>

<div class="textbook-problems" markdown>
- [2変数のテイラー展開と極値](05_040.md)
- [条件付き極値](05_050.md)
</div>

多変数関数の微分と極値の考え方が整いました。最後の第6章では，多変数関数を平面や空間の領域で足し上げる重積分と，座標変換に伴うヤコビアンを学びます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第6章 重積分の基本事項【微積分】](../06/00_textbook.md){ .related__link }</li>
<li markdown>[熱力学ポテンシャルとマクスウェルの関係式の基本事項【熱力学】](../../03thermodynamics/05/00_textbook.md){ .related__link }</li>
<li markdown>[比熱・膨張率・圧縮率の関係【熱力学】](../../03thermodynamics/05/05_060.md){ .related__link }</li>
</ul>
</section>
