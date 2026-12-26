---
type: textbook
---

# 剛体のつり合いと重心の基本事項

第2章までは物体を大きさのない点とみなし，力の和が $0$ であれば動かないと扱ってきました。しかしたとえば机の上の棒の右端を上へ押し，同時に左端を同じ大きさの力で下へ押すと，合力は $0$ なのに棒はその場で回転し始めます。

現実の物体のように大きさをもち，力を加えても形が変わらないものを**剛体**といいます。剛体が静止し続けるためには，場所を移動しない条件に加えて回転を始めない条件が必要になります。この章では，回転させる働きを測る力のモーメントと，重力の代表点である重心の扱いを整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 力のつり合いと運動方程式](../02/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 力のモーメントと剛体のつり合い

ドアを開けるとき，蝶番のすぐ近くを押すよりドアノブの端を押す方が軽い力で回ります。また，ドアの蝶番に向かう向きにいくら強く押してもドアは回転しません。

回転させる働きの大きさは力の大きさ $F$ だけでなく，回転軸 O から力の作用線へ下ろした垂線の長さ $l$ に比例します。この距離 $l$ を**腕の長さ**といい，積 $M = Fl$ を点 O のまわりの**力のモーメント**といいます。O から力の作用点までの距離を $r$，力の向きとのなす角を $\theta$ とすると，$l = r\sin\theta$ より次のように表されます。

<figure class="problem-figure" markdown>
![回転軸Oのまわりの力のモーメントと腕の長さ](../../assets/figures/hs-mechanics/03_000-t1-light.svg#only-light)
![回転軸Oのまわりの力のモーメントと腕の長さ](../../assets/figures/hs-mechanics/03_000-t1-dark.svg#only-dark)
</figure>

$$
M = Fl = Fr\sin\theta
$$

回転には向きがあるため，反時計回りに回そうとするモーメントを正，時計回りに回そうとするモーメントを負とします。また剛体では，力を作用線に沿ってずらしても腕の長さ $l$ が変わらないため，モーメントの働きは変わりません。

平行で大きさが等しく向きが互いに逆の1対の力を**偶力**といいます。偶力は力の和が $0$ でも回転させる働きが残り，しかもどの点を軸に選んでもモーメントの和は一定値になります。

剛体が静止し続けるためのつり合いの条件は次の2つです。

1. 働く力の和が $0$ である。
2. 任意の点のまわりの力のモーメントの和が $0$ である。

2つ目の条件では，力の和が $0$ になっていればどの点を基準にしてもモーメントの和の値は変わりません。そのため，未知の力である垂直抗力や静止摩擦力の作用線が交わる点を軸に選ぶと，その未知の力の腕の長さが $0$ になり，式から自動的に消えて計算が軽くなります。

<div class="tb-box" data-title="力のモーメントと剛体のつり合い" markdown>
$$
M = Fl = Fr\sin\theta
$$

剛体が静止し続ける条件は，座標軸ごとの力の和が $0$ であることと，任意の点まわりの力のモーメントの和が $0$ であることの2つです。
</div>

<aside class="rigor-note" data-summary="外積による力のモーメントと回転の運動方程式" markdown>
平面内の回転は回転軸の向きが紙面に垂直な1通りに定まるため，正負の符号付きスカラー $M = Fr\sin\theta$ だけで扱うことができます。これを一般の3次元空間へ広げ，位置ベクトル $\boldsymbol{r}$ と力ベクトル $\boldsymbol{F}$ の外積 $\boldsymbol{N} = \boldsymbol{r} \times \boldsymbol{F}$ を力のモーメントと定義すると，大きさと同時に回転軸の向きも1つのベクトルにまとまります。並進の運動方程式 $\dfrac{d\boldsymbol{p}}{dt} = \boldsymbol{F}$ に対して回転の運動方程式 $\dfrac{d\boldsymbol{L}}{dt} = \boldsymbol{N}$ が成り立ち，剛体のつり合いの条件は，運動量 $\boldsymbol{p}$ と角運動量 $\boldsymbol{L}$ がともに時間変化しない $\boldsymbol{F} = \boldsymbol{0}$，$\boldsymbol{N} = \boldsymbol{0}$ の場合に他なりません。
</aside>

<div class="textbook-problems" markdown>
- [力のモーメントの計算](03_010.md)
- [水平な棒のつり合いと支点の抗力](03_020.md)
- [壁に立てかけた棒のつり合い](03_050.md)
- [偶力と剛体の静的安定](03_080.md)
- [階段の段差を乗り越える円柱](03_090.md)
</div>

## 重心とくり抜き・転倒の条件

剛体の各部分にはそれぞれ重力が働きますが，その無数の重力を1点に働く1つの重力へと代表させることができます。この代表点を**重心**といいます。

一直線上の座標 $x_1$ に質量 $m_1$，$x_2$ に質量 $m_2$ の質点があるとき，2つの重力のモーメントが重心 $x_G$ のまわりで釣り合う条件 $m_1 g(x_G - x_1) = m_2 g(x_2 - x_G)$ を解くと，重心の座標が求まります。平面や空間でも各成分ごとに同じ式が成り立ちます。

$$
x_G = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}
$$

一様な板から一部をくり抜いた図形の重心を求めるときは，元の板全体の質量 $M$ の重心と，くり抜いた部分に負の質量 $-m$ を置いたときの重心とを合成して計算することができます。1本の糸で剛体を吊るして静止させたときは，張力の作用線と重力の作用線が一致するように重心の真上に支点がきます。

床の上に置かれた直方体の上端を横に押していくと，傾く前から垂直抗力の作用点が少しずつ端へ寄っていきます。作用点が底面の端に達した瞬間が倒れる限界であり，それより先に最大静止摩擦力に達すれば倒れずに滑り出します。

<figure class="problem-figure" markdown>
![くり抜いた板の重心と直方体が倒れる瞬間の力](../../assets/figures/hs-mechanics/03_000-t2-light.svg#only-light)
![くり抜いた板の重心と直方体が倒れる瞬間の力](../../assets/figures/hs-mechanics/03_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="重心の座標" markdown>
質量 $m_1, m_2, \dots$ の部分が位置 $(x_1, y_1), (x_2, y_2), \dots$ にあるとき，全体の重心 $(x_G, y_G)$ は次の式で定まります。

$$
x_G = \frac{m_1 x_1 + m_2 x_2 + \cdots}{m_1 + m_2 + \cdots}, \qquad y_G = \frac{m_1 y_1 + m_2 y_2 + \cdots}{m_1 + m_2 + \cdots}
$$
</div>

<aside class="rigor-note" data-summary="連続体の重心積分と慣性モーメントによる回転運動を見る" markdown>
なめらかな曲線で囲まれた板や立体の重心を求めるときは，重積分を用いて質点の和を連続な積分 $\boldsymbol{r}_G = \dfrac{1}{M}\displaystyle\int \boldsymbol{r}\,dm$ に置き換えます。くり抜きの問題で負の質量を置ける理由も，集合の差に対する積分の線形性として次のように表せるからです。

$$
\int_{D \setminus D'} \boldsymbol{r}\,dm = \int_D \boldsymbol{r}\,dm - \int_{D'} \boldsymbol{r}\,dm
$$

さらに剛体が倒れたあとの回転運動では，並進の質量にあたる量として慣性モーメント $I = \displaystyle\int \rho^2\,dm$ を導入し，回転の方程式 $I\ddot{\theta} = N$ から角加速度を求めることができます。
</aside>

<div class="textbook-problems" markdown>
- [一次元の重心と二次元の重心](03_030.md)
- [一様な板をくり抜いた物体の重心](03_040.md)
- [直方体の転倒と滑りの条件](03_060.md)
- [糸で吊るされた剛体の傾き](03_070.md)
- [積み重ねた直方体の張り出し限界](03_100.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[剛体の力学の基本事項【力学】](../../01mechanics/09/00_textbook.md){ .related__link }</li>
<li markdown>[慣性モーメントの導出【力学】](../../01mechanics/09/09_010.md){ .related__link }</li>
<li markdown>[転がり運動【力学】](../../01mechanics/09/09_040.md){ .related__link }</li>
<li markdown>[重心と慣性モーメント【微積分】](../../14calculus/06/06_050.md){ .related__link }</li>
<li markdown>[級数の収束判定法【微積分】](../../14calculus/01/01_040.md){ .related__link }</li>
</ul>
</section>
