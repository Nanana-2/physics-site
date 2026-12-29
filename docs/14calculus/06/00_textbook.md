---
type: textbook
---

# 重積分の基本事項

平面上の板の重心や，3次元の立体がもつ慣性モーメント・ポテンシャルを求めるときには，広がった領域全体にわたって微小部分の寄与を足し上げる**重積分**が必要になります。直交座標のままでは手が止まる積分でも，順序を入れ替えたり対称性に合った座標へ変数を変換したりすると，計算が大きく進みます。

この章では，まず2重積分を1変数の積分に分解する累次積分と積分順序の交換から出発します。次に変数変換で生じる面積・体積の伸縮率である**ヤコビアン**の考え方を押さえ，ガウス積分や3次元球座標での連続体の計算へつなげます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[置換積分と部分積分【微積分】](../04/04_010.md){ .related__link }</li>
<li markdown>[合成関数の偏微分【微積分】](../05/05_020.md){ .related__link }</li>
</ul>
</section>

## 累次積分と積分順序の交換

平面上の領域 $D$ で定義された2変数関数の2重積分は，一方の変数を固定してもう一方の変数で積分し，その結果を残りの変数で積分する**累次積分**に直して計算します。たとえば $a \le x \le b$ かつ $g_1(x) \le y \le g_2(x)$ で表される領域では，内側に $y$，外側に $x$ の積分を置きます。

$$
\iint_D f(x, y)\,dx\,dy = \int_a^b \left(\int_{g_1(x)}^{g_2(x)} f(x, y)\,dy\right)dx
$$

ここで重要なのが，領域 $D$ の図を描いて積分順序を入れ替える工夫です。一方の順序では原始関数が初等関数で書けずに行き詰まる式でも，横切りと縦切りを取り替えて他方の変数を先に積分すると，係数が補われて素直に積分できる形に変わることがあります。

<div class="textbook-problems" markdown>
- [累次積分と積分順序の交換](06_010.md)
</div>

## 変数変換とヤコビアン・ガウス積分

円板や楕円のような領域では，直交座標 $(x, y)$ のまま境界を書くと根号が現れて計算が煩雑になります。そこで極座標 $(r, \theta)$ や図形に合う座標 $(u, v)$ に変数を変換します。このとき微小面積はそのまま置き換わるのではなく，変換に伴う面積の倍率を掛ける必要があります。

<figure class="problem-figure" markdown>
![変数変換による微小長方形から微小平行四辺形への面積倍率とヤコビアン](../../assets/figures/calculus/06_000-t1-light.svg#only-light)
![変数変換による微小長方形から微小平行四辺形への面積倍率とヤコビアン](../../assets/figures/calculus/06_000-t1-dark.svg#only-dark)
</figure>

上の図のように，$(u, v)$ 平面の微小長方形は，$(x, y)$ 平面では2つの偏微分ベクトルがつくる微小平行四辺形に写ります。この面積の倍率を与える行列式を**ヤコビアン**といい，変換後の積分にその絶対値を掛けます。

$$
\begin{aligned}
dx\,dy &= \left|\frac{\partial(x, y)}{\partial(u, v)}\right|\,du\,dv \\
\frac{\partial(x, y)}{\partial(u, v)} &= \begin{vmatrix} \dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} \\ \dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v} \end{vmatrix}
\end{aligned}
$$

たとえば平面極座標ではヤコビアンが $r$ になり，面積要素 $r\,dr\,d\theta$ が現れます。統計力学や確率論で欠かせない**ガウス積分**が求められるのも，2乗して2次元の極座標へ移したときにヤコビアンから因子 $r$ が補われるおかげです。

<div class="tb-box" data-title="重積分の変数変換とガウス積分" markdown>
$$
\begin{aligned}
\iint_D f(x, y)\,dx\,dy &= \iint_{D'} f(x(u, v), y(u, v))\,\left|\frac{\partial(x, y)}{\partial(u, v)}\right|\,du\,dv \\
\int_{-\infty}^\infty e^{-x^2}\,dx &= \sqrt{\pi}
\end{aligned}
$$
</div>

<aside class="rigor-note" data-summary="平面全体の重積分を円板の極限として扱う理由" markdown>
全平面での重積分は，原点を中心とする半径 $R$ の円板上の積分の $R \to \infty$ の極限として評価します。被積分関数が常に正である場合，正方形領域と円板領域を互いに挟み込むことで，領域の広げ方によらず同じ極限値に収束することが確かめられます。
</aside>

<div class="textbook-problems" markdown>
- [極座標による重積分とガウス積分](06_020.md)
- [変数変換とヤコビアン](06_030.md)
</div>

## 3重積分と球座標・連続体の物理量

空間領域の体積や質量・慣性モーメントを求めるときは，体積要素の3重積分に広げます。3次元で座標変換を行うときも，3行3列のヤコビアンの絶対値が微小平行六面体の体積倍率になります。

球対称な問題を扱うときに用いる3次元**球座標** $(r, \theta, \phi)$ では，ヤコビアンを計算すると体積要素は

$$
dV = r^2\sin\theta\,dr\,d\theta\,d\phi
$$

の形になります。

<figure class="problem-figure" markdown>
![3次元球座標の微小体積要素 dV の図形的な意味](../../assets/figures/calculus/06_000-t2-light.svg#only-light)
![3次元球座標の微小体積要素 dV の図形的な意味](../../assets/figures/calculus/06_000-t2-dark.svg#only-dark)
</figure>

上の図のように，動径・天頂角・方位角の微小変化でできる微小直方体の3辺の長さはそれぞれ $dr$，$r\,d\theta$，$r\sin\theta\,d\phi$ であり，3辺の積から同じ体積要素がそのまま導かれます。

連続体の重心や慣性モーメント，広がった質量や電荷がつくるポテンシャルは，密度を掛けた微小部分の寄与をこうして領域全体で足し上げることで求められます。積分しやすい変数の選び方と対称性の活用が，物理の計算を見通しよく進める鍵になります。

<div class="textbook-problems" markdown>
- [3重積分と球座標](06_040.md)
- [重心と慣性モーメント](06_050.md)
- [重積分の物理への応用](06_060.md)
</div>

ここまでで数列と級数から多変数の微積分までの一通りの道具がそろいました。これらの計算手法は，続く線形代数や微分方程式，さらに力学・電磁気学・統計力学の各単元でそのまま基礎として使われます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[慣性モーメントの導出【力学】](../../01mechanics/09/09_010.md){ .related__link }</li>
<li markdown>[マクスウェル速度分布【統計力学】](../../05statistical_mechanics/05/05_030.md){ .related__link }</li>
<li markdown>[一様帯電球の電場と電位【電磁気学】](../../02electromagnetism/01/01_040.md){ .related__link }</li>
</ul>
</section>
