---
type: textbook
---

# ベクトルの代数と微分の基本事項

3次元空間における力，速度，角運動量，電磁場といった物理量は，大きさと向きの両方をもってはじめて定まります。こうしたベクトル量を座標成分に分解せず丸ごと操れるようになると，物理法則の見通しが格段によくなります。

この章では，内積・外積と三重積による空間の代数計算から始め，時間や弧長をパラメータにもつベクトル関数の微分，さらには曲線上の運動や動く基底ベクトルを扱う極座標の運動学へと進みます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[内積とノルム【線形代数】](../../07linear_algebra/04/04_010.md){ .related__link }</li>
<li markdown>[微分とその応用の基本事項【微積分】](../../14calculus/03/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 内積・外積と多重積

2つの3次元ベクトル $\boldsymbol{a}, \boldsymbol{b}$ に対し，なす角を $\theta$ として**内積** $\boldsymbol{a}\cdot\boldsymbol{b}$ と**外積** $\boldsymbol{a}\times\boldsymbol{b}$ を次のように定めます。外積の大きさは $\boldsymbol{a}, \boldsymbol{b}$ が張る平行四辺形の面積に等しく，向きは $\boldsymbol{a}$ から $\boldsymbol{b}$ へ右ねじを回して進む方向です。

$$
\begin{aligned}
\boldsymbol{a}\cdot\boldsymbol{b} &= |\boldsymbol{a}||\boldsymbol{b}|\cos\theta \\
&= a_x b_x + a_y b_y + a_z b_z
\end{aligned}
$$

$$
\begin{aligned}
|\boldsymbol{a}\times\boldsymbol{b}| &= |\boldsymbol{a}||\boldsymbol{b}|\sin\theta \\
\boldsymbol{a}\times\boldsymbol{b} &= (a_y b_z - a_z b_y,\; a_z b_x - a_x b_z,\; a_x b_y - a_y b_x)
\end{aligned}
$$

内積はスカラーを与え，直交の判定や射影の長さの取り出しに使います。一方，外積は $\boldsymbol{a}$ と $\boldsymbol{b}$ の両方に直交するベクトルを与え，向きを含めた面積や回転の軸を表します。外積は順序を入れ替えると符号が反転する反交換性 $\boldsymbol{a}\times\boldsymbol{b} = -\boldsymbol{b}\times\boldsymbol{a}$ をもちます。

これらを組み合わせた3つのベクトルの積には，次の2種類があります。

<figure class="problem-figure" markdown>
![スカラー三重積と平行六面体の図](../../assets/figures/vector-analysis/01_000-t1-light.svg#only-light)
![スカラー三重積と平行六面体の図](../../assets/figures/vector-analysis/01_000-t1-dark.svg#only-dark)
</figure>

上の図のように，$\boldsymbol{b}\times\boldsymbol{c}$ が底面積に等しい法線ベクトルを与えるため，**スカラー三重積** $\boldsymbol{a}\cdot(\boldsymbol{b}\times\boldsymbol{c})$ の絶対値は $\boldsymbol{a}, \boldsymbol{b}, \boldsymbol{c}$ が張る平行六面体の体積を表します。また，外積を2回かけた**ベクトル三重積**は，外積の方向が平面内に引き戻されることから次の公式で展開できます。

<div class="tb-box" data-title="スカラー三重積とベクトル三重積" markdown>
スカラー三重積は3つのベクトルの巡回的な入れ替えに対して不変です。

$$
\boldsymbol{a}\cdot(\boldsymbol{b}\times\boldsymbol{c}) = \boldsymbol{b}\cdot(\boldsymbol{c}\times\boldsymbol{a}) = \boldsymbol{c}\cdot(\boldsymbol{a}\times\boldsymbol{b})
$$

ベクトル三重積は次の展開公式を満たします。

$$
\boldsymbol{a}\times(\boldsymbol{b}\times\boldsymbol{c}) = (\boldsymbol{a}\cdot\boldsymbol{c})\boldsymbol{b} - (\boldsymbol{a}\cdot\boldsymbol{b})\boldsymbol{c}
$$
</div>

ベクトル三重積では，$\boldsymbol{b}\times\boldsymbol{c}$ に直交する方向，つまり $\boldsymbol{b}$ と $\boldsymbol{c}$ が張る平面内のベクトルしか現れません。その結果，外積の結合律は成り立たず，次のヤコビ恒等式が成立します。

$$
\boldsymbol{a}\times(\boldsymbol{b}\times\boldsymbol{c}) + \boldsymbol{b}\times(\boldsymbol{c}\times\boldsymbol{a}) + \boldsymbol{c}\times(\boldsymbol{a}\times\boldsymbol{b}) = \boldsymbol{0}
$$

<div class="textbook-problems" markdown>
- [内積・外積・スカラー三重積](01_010.md)
- [ベクトル三重積](01_020.md)
</div>

## ベクトル関数の微分と空間曲線

パラメータ $t$ に依存するベクトル $\boldsymbol{r}(t)$ の微分は，各成分をそのまま $t$ で微分して定めます。和や定数倍だけでなく，内積と外積についても通常の積の微分法と同じ形の公式が成り立ちます。

$$
\begin{aligned}
\frac{d}{dt}(\boldsymbol{a}\cdot\boldsymbol{b}) &= \frac{d\boldsymbol{a}}{dt}\cdot\boldsymbol{b} + \boldsymbol{a}\cdot\frac{d\boldsymbol{b}}{dt} \\
\frac{d}{dt}(\boldsymbol{a}\times\boldsymbol{b}) &= \frac{d\boldsymbol{a}}{dt}\times\boldsymbol{b} + \boldsymbol{a}\times\frac{d\boldsymbol{b}}{dt}
\end{aligned}
$$

ただし外積の微分では順序を保ったまま微分する必要があります。ここからただちに得られる重要な性質として，大きさが一定のベクトル $\boldsymbol{u}(t)$ では $|\boldsymbol{u}|^2 = \boldsymbol{u}\cdot\boldsymbol{u} = \text{const.}$ を微分して次が従います。

$$
\boldsymbol{u}\cdot\frac{d\boldsymbol{u}}{dt} = 0
$$

すなわち，大きさが変わらないベクトルの変化方向は，常にもとのベクトル自身に直交します。

この性質は空間曲線の形を調べるうえで中心的な役割を果たします。位置ベクトル $\boldsymbol{r}(t)$ が描く曲線に沿った道のりである**弧長** $s$ は，速さ $|d\boldsymbol{r}/dt|$ を積分して次のように定義されます。

$$
s(t) = \int_{t_0}^{t} \left|\frac{d\boldsymbol{r}}{dt'}\right| dt'
$$

弧長 $s$ で微分して得られる単位接線ベクトル $\boldsymbol{T} = d\boldsymbol{r}/ds$ は常に大きさ $1$ を保つため，その微分 $d\boldsymbol{T}/ds$ は $\boldsymbol{T}$ に直交します。

<figure class="problem-figure" markdown>
![空間曲線の単位接線ベクトルと主法線ベクトルの図](../../assets/figures/vector-analysis/01_000-t2-light.svg#only-light)
![空間曲線の単位接線ベクトルと主法線ベクトルの図](../../assets/figures/vector-analysis/01_000-t2-dark.svg#only-dark)
</figure>

図のように，曲線が曲がっていく内向きの単位ベクトルを**主法線単位ベクトル** $\boldsymbol{N}$ とし，曲がり具合の大きさを**曲率** $\kappa \ge 0$ として次の関係を置きます。

$$
\frac{d\boldsymbol{T}}{ds} = \kappa\boldsymbol{N}
$$

曲率の逆数 $1/\kappa$ は，その点で曲線に最もよく接する円の半径である曲率半径に対応します。さらに $\boldsymbol{B} = \boldsymbol{T}\times\boldsymbol{N}$ を従法線ベクトルとして組 $(\boldsymbol{T}, \boldsymbol{N}, \boldsymbol{B})$ をつくると，曲線のねじれまで含めた空間構造を追うことができます。

<div class="textbook-problems" markdown>
- [空間曲線の接線と曲率](01_030.md)
</div>

## 動く基底ベクトルと極座標の運動学

直交座標の基本ベクトル $\boldsymbol{e}_x, \boldsymbol{e}_y, \boldsymbol{e}_z$ は空間内のどの点でも向きが変わりません。これに対し，極座標の基本ベクトル $\boldsymbol{e}_r, \boldsymbol{e}_\theta$ は粒子の位置に応じて向きが回転するため，時間微分を行うとゼロでない寄与が現れます。

<figure class="problem-figure" markdown>
![平面極座標の基底ベクトルとその変化の図](../../assets/figures/vector-analysis/01_000-t3-light.svg#only-light)
![平面極座標の基底ベクトルとその変化の図](../../assets/figures/vector-analysis/01_000-t3-dark.svg#only-dark)
</figure>

偏角 $\theta$ を使って基底ベクトルを書くと $\boldsymbol{e}_r = (\cos\theta, \sin\theta)$，$\boldsymbol{e}_\theta = (-\sin\theta, \cos\theta)$ であるため，連鎖律で時間微分すると次の関係が得られます。

$$
\begin{aligned}
\frac{d\boldsymbol{e}_r}{dt} &= \dot{\theta}\,\boldsymbol{e}_\theta \\
\frac{d\boldsymbol{e}_\theta}{dt} &= -\dot{\theta}\,\boldsymbol{e}_r
\end{aligned}
$$

この2式を位置ベクトル $\boldsymbol{r} = r\boldsymbol{e}_r$ の1階および2階の時間微分に当てはめることで，極座標での速度と加速度が基底ベクトルの変化まで含めて正しく導かれます。

<div class="tb-box" data-title="平面極座標の速度と加速度" markdown>
位置ベクトル $\boldsymbol{r} = r\boldsymbol{e}_r$ を時間で微分すると，速度と加速度は次のように表されます。

$$
\begin{aligned}
\boldsymbol{v} &= \dot{r}\,\boldsymbol{e}_r + r\dot{\theta}\,\boldsymbol{e}_\theta \\
\boldsymbol{a} &= (\ddot{r} - r\dot{\theta}^2)\boldsymbol{e}_r + (r\ddot{\theta} + 2\dot{r}\dot{\theta})\boldsymbol{e}_\theta
\end{aligned}
$$
</div>

加速度の $\boldsymbol{e}_r$ 成分に現れる $-r\dot{\theta}^2$ は円運動で中心へ向かう項，すなわち遠心力の裏返しに相当する向心成分です。また $\boldsymbol{e}_\theta$ 成分の $2\dot{r}\dot{\theta}$ は，動径方向の運動と回転が組み合わさって生じるコリオリの加速度に対応します。動く基底を微分するという単純な操作が，回転系特有の力の起源を直接浮かび上がらせます。

<div class="textbook-problems" markdown>
- [極座標での速度と加速度](01_040.md)
</div>

これでベクトルの積と時間・弧長による微分の扱いがそろいました。次の第2章では，空間の各点に定義されたスカラー場やベクトル場を空間座標で微分する勾配・発散・回転を学びます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第2章 勾配・発散・回転の基本事項【ベクトル解析】](../02/00_textbook.md){ .related__link }</li>
<li markdown>[運動学と座標系の基本事項【力学】](../../01mechanics/01/00_textbook.md){ .related__link }</li>
<li markdown>[並進加速系と回転座標系の基本事項【力学】](../../01mechanics/08/00_textbook.md){ .related__link }</li>
</ul>
</section>
