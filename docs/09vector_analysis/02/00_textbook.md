---
type: textbook
---

# 勾配・発散・回転の基本事項

温度や静電ポテンシャルのように各点に1つの数値が定まる量を**スカラー場**，流速や電場・磁場のように各点に大きさと向きが定まる量を**ベクトル場**といいます。空間に広がった場の変化を捉えるには，単なる偏微分を座標の取り方に依らない意味をもつ微分演算子へ組み上げる必要があります。

この章では，場の空間微分を表す演算子ナブラ $\nabla$ を軸に，**勾配**・**発散**・**回転**の定義と意味を整理します。さらに，複数の微分を組み合わせた恒等式と添字計算の方法を身につけ，どんなベクトル場がポテンシャルから導かれる保存場になるかを見極める方法を学びます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[多変数関数の微分の基本事項【微積分】](../../14calculus/05/00_textbook.md){ .related__link }</li>
<li markdown>[第1章 ベクトルの代数と微分の基本事項【ベクトル解析】](../01/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 勾配と方向微分

空間内の点 $\boldsymbol{r} = (x, y, z)$ で微分可能なスカラー場 $f(\boldsymbol{r})$ が与えられたとき，微小変位 $d\boldsymbol{r} = (dx, dy, dz)$ に伴う値の全変化 $df$ は偏微分を用いて

$$
df = \frac{\partial f}{\partial x}dx + \frac{\partial f}{\partial y}dy + \frac{\partial f}{\partial z}dz
$$

と表されます。

右辺は2つのベクトルの内積の形をしており，微分演算子ベクトル $\nabla$ を導入すると $df = \nabla f \cdot d\boldsymbol{r}$ と表せます。このベクトル場 $\nabla f$ を $f$ の**勾配**といいます。

$$
\nabla = \left(\frac{\partial}{\partial x},\; \frac{\partial}{\partial y},\; \frac{\partial}{\partial z}\right)
$$

$$
\nabla f = \frac{\partial f}{\partial x}\boldsymbol{e}_x + \frac{\partial f}{\partial y}\boldsymbol{e}_y + \frac{\partial f}{\partial z}\boldsymbol{e}_z
$$

任意の単位ベクトル $\boldsymbol{u}$ が指す向きへ進んだときの $f$ の変化率である**方向微分** $D_{\boldsymbol{u}} f$ は，勾配との内積で与えられます。

$$
D_{\boldsymbol{u}} f = \nabla f \cdot \boldsymbol{u} = |\nabla f|\cos\theta
$$

ここで $\theta$ は $\nabla f$ と $\boldsymbol{u}$ のなす角です。この式から，$\boldsymbol{u}$ が $\nabla f$ と同じ向きを向くときに変化率が最大値 $|\nabla f|$ をとること，および等位面 $f = \text{const.}$ に沿う方向では $df = 0$ より $\nabla f$ が等位面に直交することが読み取れます。

<figure class="problem-figure" markdown>
![等高線と勾配ベクトルの直交関係を示す図](../../assets/figures/vector-analysis/02_000-t1-light.svg#only-light)
![等高線と勾配ベクトルの直交関係を示す図](../../assets/figures/vector-analysis/02_000-t1-dark.svg#only-dark)
</figure>

力学の保存力 $\boldsymbol{F} = -\nabla U$ や電磁気学の電場 $\boldsymbol{E} = -\nabla \phi$ に負号がつくのは，物質や電荷がポテンシャルの高い方から低い方へ降りようとする向きを示すためです。

<div class="textbook-problems" markdown>
- [勾配と方向微分](02_010.md)
</div>

## 発散と回転

演算子 $\nabla$ を形式的なベクトルとみなし，ベクトル場 $\boldsymbol{A} = (A_x, A_y, A_z)$ に対して内積と外積をとったものが**発散**と**回転**です。

<div class="tb-box" data-title="発散 $\nabla\cdot\boldsymbol{A}$ と回転 $\nabla\times\boldsymbol{A}$ の定義" markdown>
ベクトル場 $\boldsymbol{A} = (A_x, A_y, A_z)$ の発散はスカラー場，回転はベクトル場を与えます。

$$
\nabla \cdot \boldsymbol{A} = \frac{\partial A_x}{\partial x} + \frac{\partial A_y}{\partial y} + \frac{\partial A_z}{\partial z}
$$

$$
\nabla \times \boldsymbol{A} = \left(\frac{\partial A_z}{\partial y} - \frac{\partial A_y}{\partial z}\right)\boldsymbol{e}_x + \left(\frac{\partial A_x}{\partial z} - \frac{\partial A_z}{\partial x}\right)\boldsymbol{e}_y + \left(\frac{\partial A_y}{\partial x} - \frac{\partial A_x}{\partial y}\right)\boldsymbol{e}_z
$$
</div>

発散 $\nabla\cdot\boldsymbol{A}$ は，ある点のまわりの微小体積から単位体積あたりにどれだけの流れが湧き出しているかを表します。値が正なら湧き出し，負なら吸い込みがある点であり，定常な非圧縮性流体のように湧き出しも吸い込みもない場では $\nabla\cdot\boldsymbol{A} = 0$ となります。

一方，回転 $\nabla\times\boldsymbol{A}$ は，その点に微小な水車を置いたときにどれだけの速さでどの軸のまわりに回るかという局所的な渦の強さを測ります。

<figure class="problem-figure" markdown>
![発散による湧き出しと回転による渦の対比図](../../assets/figures/vector-analysis/02_000-t2-light.svg#only-light)
![発散による湧き出しと回転による渦の対比図](../../assets/figures/vector-analysis/02_000-t2-dark.svg#only-dark)
</figure>

注意すべき点として，直線的に流れていても速度に場所による勾配があれば水車は回転し，$\nabla\times\boldsymbol{A} \neq \boldsymbol{0}$ になり得ます。逆に，円周方向に回っていても距離に反比例する特別な流速分布では局所的な循環が打ち消し合い，中心を除けば $\nabla\times\boldsymbol{A} = \boldsymbol{0}$ になります。式をそのまま計算する姿勢と図のイメージを併用することが大切です。

<div class="textbook-problems" markdown>
- [発散の計算と意味](02_020.md)
- [回転の計算と意味](02_030.md)
</div>

## ナブラを含む恒等式と添字記法

積の微分と2階微分を組み合わせると，ナブラを含む多くの公式が現れます。すべてを暗記するよりも，微分演算子が後ろにあるどの関数に作用しているかを積の微分法で追いかけられるようにしておくことが重要です。特に2階微分に関しては，偏微分の順序交換により

$$
\begin{aligned}
\nabla \times (\nabla f) &= \boldsymbol{0} \\
\nabla \cdot (\nabla \times \boldsymbol{A}) &= 0
\end{aligned}
$$

の2つが常に成り立ちます。

また，勾配の発散は**ラプラシアン** $\nabla^2 = \nabla\cdot\nabla$ であり，回転を2回とる操作にはベクトル三重積に似た展開公式が成り立ちます。

<div class="tb-box" data-title="代表的な2階微分恒等式" markdown>
2回連続微分可能な場 $f, \boldsymbol{A}$ に対し

$$
\begin{aligned}
\nabla^2 f &= \frac{\partial^2 f}{\partial x^2} + \frac{\partial^2 f}{\partial y^2} + \frac{\partial^2 f}{\partial z^2} \\
\nabla \times (\nabla \times \boldsymbol{A}) &= \nabla(\nabla \cdot \boldsymbol{A}) - \nabla^2 \boldsymbol{A}
\end{aligned}
$$

が成り立ちます。

</div>

こうした成分の多い恒等式を迷わず確かめるための便利な記法が，アインシュタインの縮約規約と**クロネッカーのデルタ** $\delta_{ij}$，**レヴィ・チビタ記号** $\varepsilon_{ijk}$ です。同じ添字が1つの項に2回現れたときは $1$ から $3$ までの和をとると約束し，$\partial_i = \partial/\partial x_i$ とおくと，内積・外積・回転は

$$
\begin{aligned}
\boldsymbol{a}\cdot\boldsymbol{b} &= a_i b_i \\
(\boldsymbol{a}\times\boldsymbol{b})_i &= \varepsilon_{ijk} a_j b_k \\
(\nabla \times \boldsymbol{A})_i &= \varepsilon_{ijk}\partial_j A_k
\end{aligned}
$$

と短く表されます。

<aside class="rigor-note" data-summary="レヴィ・チビタ記号の縮約公式の役割" markdown>
完全反対称記号 $\varepsilon_{ijk}$ は $(1,2,3)$ の偶置換で $+1$，奇置換で $-1$，添字が重複すると $0$ をとります。共通の添字 $i$ について和をとる次の縮約公式を使えば，2重の外積や $\nabla\times(\nabla\times\boldsymbol{A})$ の計算を単なる添字の代入へと機械的に還元できます。

$$
\varepsilon_{ijk}\varepsilon_{imn} = \delta_{jm}\delta_{kn} - \delta_{jn}\delta_{km}
$$
</aside>

<div class="textbook-problems" markdown>
- [ナブラを含む恒等式](02_040.md)
- [レヴィ・チビタ記号による証明](02_050.md)
</div>

## 保存場とスカラーポテンシャル

ベクトル場 $\boldsymbol{F}$ に対して $\boldsymbol{F} = \nabla\phi$，あるいは物理の慣習で $\boldsymbol{F} = -\nabla U$ を満たすスカラー場が存在するとき，$\boldsymbol{F}$ を**保存場**といいます。

恒等式 $\nabla\times(\nabla\phi) = \boldsymbol{0}$ より，保存場であれば $\nabla\times\boldsymbol{F} = \boldsymbol{0}$ が成り立ちます。逆に，穴のない単連結な領域で $\nabla\times\boldsymbol{F} = \boldsymbol{0}$ が満たされていれば，各成分の偏微分を順に積分することでスカラーポテンシャルを実際に構成できます。

<div class="textbook-problems" markdown>
- [保存場の判定とポテンシャル](02_060.md)
</div>

ここまで直交座標 $(x, y, z)$ で勾配・発散・回転を扱ってきました。次の第3章では，円筒や球の対称性に合わせて座標系を選んだとき，これらの演算子や積分要素がどのように書き換わるかを調べます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第3章 曲線座標の基本事項【ベクトル解析】](../03/00_textbook.md){ .related__link }</li>
<li markdown>[仕事とエネルギー保存則の基本事項【力学】](../../01mechanics/03/00_textbook.md){ .related__link }</li>
<li markdown>[クーロンの法則とガウスの法則の基本事項【電磁気学】](../../02electromagnetism/01/00_textbook.md){ .related__link }</li>
</ul>
</section>
