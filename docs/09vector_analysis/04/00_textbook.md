---
type: textbook
---

# 線積分と面積分の基本事項

力を受けながら曲線軌道を描く粒子の仕事や，閉曲面を通り抜ける電束・磁束のように，物理学では空間の直線や平面に限らず，曲がった経路や曲面の上で場の量を足し合わせる操作が頻繁に現れます。

この章では，向きづけられた曲線に沿う**線積分**と，経路に依存しない保存場の性質を整理します。さらに，向きづけられた曲面を貫く流れを測る**面積分**と，空間の広がり角を測る**立体角**を導入します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[1変数の積分の基本事項【微積分】](../../14calculus/04/00_textbook.md){ .related__link }</li>
<li markdown>[第2章 勾配・発散・回転の基本事項【ベクトル解析】](../02/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 線積分と仕事

空間内の始点 $P$ から終点 $Q$ へ向かう向きづけられた滑らかな曲線 $C$ を考えます。曲線上の微小変位ベクトルを $d\boldsymbol{r}$ とするとき，ベクトル場 $\boldsymbol{F}(\boldsymbol{r})$ の $C$ に沿った**線積分**を次のように定めます。

$$
\int_C \boldsymbol{F}\cdot d\boldsymbol{r} = \int_{t_1}^{t_2} \boldsymbol{F}(\boldsymbol{r}(t))\cdot \frac{d\boldsymbol{r}}{dt} dt
$$

ここで $\boldsymbol{r}(t)\;(t_1 \le t \le t_2)$ は曲線 $C$ のパラメータ表示です。この積分は，各点で場の接線方向の成分を拾い上げて経路全体で足し合わせたものであり，力学では力 $\boldsymbol{F}$ が粒子に行う仕事に対応します。

<figure class="problem-figure" markdown>
![曲線に沿う線積分と経路の比較図](../../assets/figures/vector-analysis/04_000-t1-light.svg#only-light)
![曲線に沿う線積分と経路の比較図](../../assets/figures/vector-analysis/04_000-t1-dark.svg#only-dark)
</figure>

上の図のように同じ2点 $P, Q$ を結ぶ別の経路 $C_2$ をとると，一般には線積分の値は経路によって変わります。また，向きを逆にした曲線 $-C$ に沿う線積分は符号が反転します。始点と終点が一致する閉曲線 $C$ に沿った線積分は周回積分と呼び，$\oint_C \boldsymbol{F}\cdot d\boldsymbol{r}$ と記します。

<div class="textbook-problems" markdown>
- [線積分](04_010.md)
</div>

## 経路によらない線積分

場 $\boldsymbol{F}$ がスカラーポテンシャル $\phi$ の勾配として $\boldsymbol{F} = \nabla\phi$ と表せるとき，曲線に沿う線積分の被積分関数は全微分 $d\phi = \nabla\phi\cdot d\boldsymbol{r}$ に一致します。そのため微積分学の基本定理により，積分の値は途中の経路に依らず両端のポテンシャルの差だけで決まります。

<div class="tb-box" data-title="経路独立性と保存場の同値条件" markdown>
単連結な領域において連続微分可能なベクトル場 $\boldsymbol{F}$ に対し，次の4つの条件はすべて互いに同値です。

1. あるスカラー場 $\phi$ が存在して $\boldsymbol{F} = \nabla\phi$ と表せる。
2. 領域全体で $\nabla \times \boldsymbol{F} = \boldsymbol{0}$ が成り立つ。
3. 線積分 $\int_C \boldsymbol{F}\cdot d\boldsymbol{r}$ が経路に依らず始点と終点のみに依存する。
4. 任意の閉曲線 $C$ に沿う周回積分が $\oint_C \boldsymbol{F}\cdot d\boldsymbol{r} = 0$ となる。
</div>

静電気力や万有引力のように保存力として扱える場では，複雑な曲線経路を直接パラメータ表示して積分する代わりに，ポテンシャル $\phi$ を求めて始点と終点の値を引くだけで仕事を計算できます。

<aside class="rigor-note" data-summary="単連結な領域が必要になる理由" markdown>
任意の閉曲線 $C$ を1点に連続的に縮められるとき，その領域を単連結といいます。無限に長い直線電流まわりの磁場のように，特異点や線を取り囲んで領域に穴が空いていると，穴のまわりを除く領域で $\nabla\times\boldsymbol{F} = \boldsymbol{0}$ でも穴を1周する周回積分は $0$ にならないことがあります。
</aside>

<div class="textbook-problems" markdown>
- [経路によらない線積分](04_020.md)
</div>

## 面積分と流束・立体角

次に，空間内に置かれた滑らかな曲面 $S$ の各点に単位法線ベクトル $\boldsymbol{n}$ を連続的に選び，曲面の表裏の向きを定めます。面積要素 $dS$ に法線ベクトルを掛けた面素ベクトル $d\boldsymbol{S} = \boldsymbol{n}\,dS$ を用いると，ベクトル場 $\boldsymbol{A}$ が曲面 $S$ を貫いて通り抜ける量である**面積分**または**流束** $\Phi$ が次のように定義されます。

$$
\Phi = \int_S \boldsymbol{A}\cdot\boldsymbol{n}\,dS = \int_S \boldsymbol{A}\cdot d\boldsymbol{S}
$$

曲面がパラメータ $(u, v)$ を用いて $\boldsymbol{r}(u, v)$ と表されるとき，接線方向の偏微分ベクトル $\partial\boldsymbol{r}/\partial u$ と $\partial\boldsymbol{r}/\partial v$ が張る微小平行四辺形の面積が面積要素を与え，向きを含めた面素ベクトルは次の外積で表せます。

$$
d\boldsymbol{S} = \left(\frac{\partial\boldsymbol{r}}{\partial u} \times \frac{\partial\boldsymbol{r}}{\partial v}\right) du dv
$$

<figure class="problem-figure" markdown>
![曲面の流束と立体角の投影図](../../assets/figures/vector-analysis/04_000-t2-light.svg#only-light)
![曲面の流束と立体角の投影図](../../assets/figures/vector-analysis/04_000-t2-dark.svg#only-dark)
</figure>

面積分の図形的な意味をもつ例として重要なのが**立体角**です。図の右側に示したように，観測点 $O$ から距離 $r$ にある面積要素 $dS$ が $O$ に張る立体角 $d\Omega$ は，面を視線方向に垂直な面へ射影し，さらに半径 $1$ の単位球面上に投影したときの面積として定義されます。

$$
d\Omega = \frac{\boldsymbol{r}\cdot\boldsymbol{n}}{r^3}dS
$$

平面上の角度の単位ラジアンでは円周全体が $2\pi$ であるのに対し，3次元空間の全周囲が張る全立体角は単位球の表面積に等しく $4\pi$ となります。距離の2乗に反比例し放射状に広がる点源の場 $\boldsymbol{r}/r^3$ を面積分すると，ちょうどこの立体角の積分そのものが現れます。

<div class="textbook-problems" markdown>
- [面積分と流束](04_030.md)
- [立体角](04_040.md)
</div>

ここまでで曲線に沿う積分と曲面に沿う積分の計算方法がそろいました。次の第5章では，領域内部の微分と境界上の積分を結びつけるガウスの発散定理やストークスの定理を学びます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第5章 積分定理の基本事項【ベクトル解析】](../05/00_textbook.md){ .related__link }</li>
<li markdown>[仕事とエネルギー保存則の基本事項【力学】](../../01mechanics/03/00_textbook.md){ .related__link }</li>
<li markdown>[クーロンの法則とガウスの法則の基本事項【電磁気学】](../../02electromagnetism/01/00_textbook.md){ .related__link }</li>
</ul>
</section>
