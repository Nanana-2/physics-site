---
type: textbook
---

# ベクトル空間と線形写像の基本事項

高校までは向きと大きさをもつ矢印をベクトルと呼んでいました。しかし物理で扱う多項式や波動関数，右辺が 0 の連立方程式の解の集まりも，足し算と定数倍という同じ規則に従っています。

この章では，矢印にとどまらない一般的な**ベクトル空間**と，空間の構造を保つ**線形写像**を整理します。座標の物差しである基底を取り替えたときに行列表示がどう変化するかを押さえることで，後の章で扱う対角化や量子力学の基底変換への土台をつくります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[合成関数と逆関数の微分【微積分】](../../14calculus/03/03_010.md){ .related__link }</li>
</ul>
</section>

## ベクトル空間と基底

和とスカラー倍が定義され，交換法則や分配法則などの基本的な計算規則を満たす集合を**ベクトル空間**といいます。$\mathbb{R}^n$ の列ベクトルだけでなく，ある次数以下の多項式全体のように，元どうしを足して定数倍できるものもすべてベクトル空間になります。またベクトル空間の中で，空でなく，和とスカラー倍について閉じている部分集合を**部分空間**といいます。

ベクトルたち $\boldsymbol{v}_1, \dots, \boldsymbol{v}_k$ について，次の関係式を満たす係数がすべて $0$ しかないとき，これらのベクトルは**一次独立**であるといいます。

$$
c_1\boldsymbol{v}_1 + \dots + c_k\boldsymbol{v}_k = \boldsymbol{0}
$$

空間内の任意のベクトルをただ1通りの一次結合で表せる一次独立な組を**基底**といい，基底を構成するベクトルの個数をその空間の**次元**といいます。基底を1組決めることで，多項式のような抽象的な元も列ベクトルとして座標で扱えるようになります。

<div class="textbook-problems" markdown>
- [一次独立と基底](01_010.md)
- [部分空間と次元](01_020.md)
</div>

## 線形写像と次元定理

2つのベクトル空間 $V$ から $W$ への写像 $f$ が，和とスカラー倍を保つ次の性質を満たすとき，これを**線形写像**といいます。

$$
f(a\boldsymbol{x} + b\boldsymbol{y}) = a f(\boldsymbol{x}) + b f(\boldsymbol{y})
$$

定義域と終域にそれぞれ基底を選ぶと，線形写像の作用は**表現行列** $A$ の左からの掛け算 $f(\boldsymbol{x}) = A\boldsymbol{x}$ として表せます。基底ベクトルの移り先を順に列として並べるだけで表現行列をつくることができます。

線形写像がもつ構造を見るために，行き先が $\boldsymbol{0}$ になる元の集まりである**核** $\operatorname{Ker} f$ と，写像で到達できる元の集まりである**像** $\operatorname{Im} f$ を考えます。

<figure class="problem-figure" markdown>
![線形写像の核と像および次元定理の図](../../assets/figures/linear-algebra/01_000-t2-light.svg#only-light)
![線形写像の核と像および次元定理の図](../../assets/figures/linear-algebra/01_000-t2-dark.svg#only-dark)
</figure>

上の図のように，写像によって潰れてしまう方向の次元と，像として残る方向の次元を合わせると，もとの空間 $V$ の次元に一致します。これを**次元定理**といいます。

<div class="tb-box" data-title="次元定理" markdown>
有限次元ベクトル空間 $V$ 上の線形写像 $f: V \to W$ に対して

$$
\dim \operatorname{Ker} f + \dim \operatorname{Im} f = \dim V
$$

が成り立ちます。

</div>

<div class="textbook-problems" markdown>
- [線形写像の表現行列](01_030.md)
- [核と像，次元定理](01_040.md)
- [多項式空間の線形写像](01_060.md)
</div>

## 基底変換と表現行列の変化

同じ線形写像であっても，空間の物差しとして選ぶ基底を変えれば，成分で表した表現行列の姿は変わります。

<figure class="problem-figure" markdown>
![同じベクトルを異なる基底で表す基底変換の図](../../assets/figures/linear-algebra/01_000-t1-light.svg#only-light)
![同じベクトルを異なる基底で表す基底変換の図](../../assets/figures/linear-algebra/01_000-t1-dark.svg#only-dark)
</figure>

元の基底から新しい基底への移り変わりを表す正則行列を $P$ とすると，古い基底での表現行列 $A$ は新しい基底では次の行列 $B$ になります。

$$
B = P^{-1} A P
$$

この関係を**相似変換**といいます。表現行列の見た目が $A$ から $B$ へ変わっても，写像そのものが変わるわけではないため，固有多項式やトレースなど写像に固有の量は変化しません。

<aside class="rigor-note" data-summary="表現行列が左から P^{-1}AP の形になる理由" markdown>
新しい基底における座標ベクトル $\boldsymbol{x}'$ と古い基底での座標ベクトル $\boldsymbol{x}$ は，$\boldsymbol{x} = P\boldsymbol{x}'$ で結ばれます。写像による行き先でも $A\boldsymbol{x} = P\boldsymbol{y}'$ となるため，$\boldsymbol{y}' = P^{-1} A P \boldsymbol{x}'$ と変形され，新しい基底での表現行列が $P^{-1} A P$ になることがわかります。
</aside>

<div class="textbook-problems" markdown>
- [基底変換と表現行列の変化](01_050.md)
</div>

ここまででベクトル空間の次元と線形写像の表現行列の扱いがそろいました。次の第2章では，連立1次方程式の解が存在するかどうかを見極めるための行列式と階数を整理します。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第2章 行列式と連立一次方程式の基本事項【線形代数】](../02/00_textbook.md){ .related__link }</li>
<li markdown>[基準座標と基準振動【力学】](../../01mechanics/06/06_020.md){ .related__link }</li>
<li markdown>[完全性関係と基底展開【量子力学】](../../04quantum_mechanics/02/02_020.md){ .related__link }</li>
</ul>
</section>
