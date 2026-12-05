---
type: textbook
---

# 仕事とエネルギー保存則の基本事項

第2章では，運動方程式を時間 $t$ で積分して軌道 $x(t)$ を求めました。ただ物理では，時刻ごとの位置よりも「ある高さまで登ったときの速さ」や「物体がどこまで動けるのか」を知りたい場面が多くあります。しかも斜面が曲がっていたりばねが伸び縮みしたりすると，時間 $t$ で積分するのは急に難しくなります。

このようなときは，運動方程式を時間ではなく**位置で積分**します。ここから**仕事**と**運動エネルギー**の関係が生まれ，さらに力が位置だけで決まる場合には**ポテンシャルエネルギー**を通じて微分方程式を解かずに運動の全体像を見通せるようになります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[線積分【ベクトル解析】](../../09vector_analysis/04/04_010.md){ .related__link }</li>
<li markdown>[経路によらない線積分【ベクトル解析】](../../09vector_analysis/04/04_020.md){ .related__link }</li>
<li markdown>[マクローリン展開と近似【微積分】](../../14calculus/03/03_060.md){ .related__link }</li>
</ul>
</section>

## 仕事から力学的エネルギー保存則へ

空間を動く質点の運動方程式 $m\dfrac{\mathrm{d}\boldsymbol{v}}{\mathrm{d}t} = \boldsymbol{F}$ について，両辺に速度 $\boldsymbol{v} = \dfrac{\mathrm{d}\boldsymbol{r}}{\mathrm{d}t}$ との内積をとり，時刻 $t_1$ から $t_2$ まで積分してみます。左辺では $\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{1}{2}v^2\right) = \boldsymbol{v}\cdot\dfrac{\mathrm{d}\boldsymbol{v}}{\mathrm{d}t}$ の関係が使え，右辺は $\boldsymbol{v}\,\mathrm{d}t = \mathrm{d}\boldsymbol{r}$ から位置に沿った線積分へ変わります。

$$
\begin{aligned}
\int_{t_1}^{t_2} m\frac{\mathrm{d}\boldsymbol{v}}{\mathrm{d}t}\cdot\boldsymbol{v}\,\mathrm{d}t &= \int_{t_1}^{t_2} \boldsymbol{F}\cdot\frac{\mathrm{d}\boldsymbol{r}}{\mathrm{d}t}\,\mathrm{d}t \\
\frac{1}{2}mv_2^2 - \frac{1}{2}mv_1^2 &= \int_C \boldsymbol{F}\cdot\mathrm{d}\boldsymbol{r}
\end{aligned}
$$

右辺の線積分を経路 $C$ に沿って力がした**仕事** $W$，左辺の $\dfrac{1}{2}mv^2$ を**運動エネルギー** $K$ とよびます。この式は，どんな力であっても「された仕事だけ運動エネルギーが増える」ことを表しています。

<figure class="problem-figure" markdown>
![経路Cに沿った仕事と保存力の経路独立性](../../assets/figures/mechanics/03_000-t2-light.svg#only-light)
![経路Cに沿った仕事と保存力の経路独立性](../../assets/figures/mechanics/03_000-t2-dark.svg#only-dark)
</figure>

ただ一般の仕事 $W = \displaystyle\int_C \boldsymbol{F}\cdot\mathrm{d}\boldsymbol{r}$ は，どの経路 $C$ を通ったかをすべて指定しないと計算できません。たとえば机の上で物体を動かすと，動摩擦力はいつも進行方向と逆を向くため，遠回りするほど負の仕事が大きくなります。ところが重力やばねの力のように，始点と終点さえ決まれば途中の道すじ $C$ と別経路 $C'$ のどちらを通っても仕事が変わらない力があります。このような力を**保存力**といいます。

力が保存力であれば，基準点 $\boldsymbol{r}_0$ を1つ決めておくことで，位置 $\boldsymbol{r}$ だけで決まる関数として**ポテンシャルエネルギー** $U(\boldsymbol{r})$ を定義できます。たとえば一様な重力なら $U(z) = mgz$，ばねの力なら $U(x) = \dfrac{1}{2}kx^2$ です。

$$
U(\boldsymbol{r}) = -\int_{\boldsymbol{r}_0}^{\boldsymbol{r}} \boldsymbol{F}(\boldsymbol{r}')\cdot\mathrm{d}\boldsymbol{r}'
$$

位置 $\boldsymbol{r}_1$ から $\boldsymbol{r}_2$ へ移るときに保存力がする仕事は $U(\boldsymbol{r}_1) - U(\boldsymbol{r}_2)$ に等しくなるため，さきほどの $K_2 - K_1 = W$ に代入して移項すると，途中の経路の情報がすべて消えた定数 $E$ が得られます。これが**力学的エネルギー保存則**です。また動摩擦力のような非保存力 $\boldsymbol{F}_{\mathrm{nc}}$ も同時に働くときは，減った力学的エネルギーがちょうど非保存力のした仕事 $\displaystyle\int_C \boldsymbol{F}_{\mathrm{nc}}\cdot\mathrm{d}\boldsymbol{r}$ に等しくなります。

逆にポテンシャル $U(\boldsymbol{r})$ が先にわかっているときは，1次元では $F(x) = -\dfrac{\mathrm{d}U}{\mathrm{d}x}$，3次元では $\boldsymbol{F} = -\nabla U$ と微分するだけで力を取り出すことができます。つまり力は「ポテンシャルの坂道を下る向き」に働きます。

<div class="tb-box" data-title="エネルギー保存則とポテンシャル" markdown>
$$
\begin{aligned}
E &= \frac{1}{2}mv^2 + U(\boldsymbol{r}) \\
\boldsymbol{F} &= -\nabla U(\boldsymbol{r})
\end{aligned}
$$

非保存力が働くときは，始点から終点までの変化が $\Delta E = \displaystyle\int_C \boldsymbol{F}_{\mathrm{nc}}\cdot\mathrm{d}\boldsymbol{r}$ になります。
</div>

<div class="textbook-problems" markdown>
- [仕事と運動エネルギー定理](03_010.md)
- [保存力とポテンシャルエネルギー](03_020.md)
- [力学的エネルギー保存則](03_030.md)
- [非保存力とエネルギー散逸](03_040.md)
</div>

## 1次元ポテンシャルから運動を読み取る

保存則 $E = \dfrac{1}{2}m\dot{x}^2 + U(x)$ が特に役立つのは，1次元の運動の全体像をつかむときです。微分方程式を1回も解かなくても，$U(x)$ のグラフと定数 $E$ の水平線を描くだけで運動の性質が見えてきます。

運動エネルギー $\dfrac{1}{2}m\dot{x}^2$ は $0$ 以上なので，質点は $U(x) \le E$ の領域しか動けません。$U(x)$ のグラフが $E$ の線より下にある区間だけが許される範囲であり，$E$ と $U(x)$ の高さの差がそのまま運動エネルギー $K$ にあたります。境界となる $U(x) = E$ の点では速さが $0$ になって運動の向きが反転するため，ここを**転回点**といいます。

<figure class="problem-figure" markdown>
![1次元ポテンシャルの概形と転回点・平衡点](../../assets/figures/mechanics/03_000-t1-light.svg#only-light)
![1次元ポテンシャルの概形と転回点・平衡点](../../assets/figures/mechanics/03_000-t1-dark.svg#only-dark)
</figure>

次に，グラフの傾きが $0$ になる点，つまり力 $F(x_0) = -U'(x_0) = 0$ となる点 $x_0$ に注目します。ここが力のつり合う**平衡点**です。質点を $x_0$ から少しだけ $\delta x$ だけずらしたときのポテンシャルの形をテイラー展開で調べます。

$$
U(x_0 + \delta x) \simeq U(x_0) + \frac{1}{2}U''(x_0)(\delta x)^2
$$

$U''(x_0) > 0$ のお椀の底では，どちらへずれても坂道が元の位置 $x_0$ へ引き戻す向きになるため**安定平衡**になります。一方，$U''(x_0) < 0$ の山の頂上では少しずれただけで転がり落ちてしまうため**不安定平衡**です。しかも安定平衡点のすぐ近くではポテンシャルが $\dfrac{1}{2}k(\delta x)^2$ と同じ放物線の形をしているため，ばね定数を $k_{\mathrm{eff}} = U''(x_0)$ とみなして角振動数 $\omega = \sqrt{\dfrac{U''(x_0)}{m}}$ の単振動をすることがそのまま読み取れます。

もし定性的な理解だけでなく時刻と位置の関係や周期まで正確に計算したいときは，エネルギー保存則を速度 $\dfrac{\mathrm{d}x}{\mathrm{d}t}$ について解くことで，1階の変数分離形として直接積分することもできます。

<aside class="rigor-note" data-summary="エネルギー積分による周期・軌道の計算手順を見る" markdown>
$\dfrac{1}{2}m\left(\dfrac{\mathrm{d}x}{\mathrm{d}t}\right)^2 + U(x) = E$ を $\dfrac{\mathrm{d}x}{\mathrm{d}t}$ について解きます。

$$
\frac{\mathrm{d}x}{\mathrm{d}t} = \pm\sqrt{\frac{2}{m}\bigl(E - U(x)\bigr)}
$$

変数を $x$ と $t$ に分離して積分すると，位置から時刻を求める式が得られます。

$$
t - t_0 = \pm\int_{x_0}^{x} \frac{\mathrm{d}x'}{\sqrt{\frac{2}{m}\bigl(E - U(x')\bigr)}}
$$

転回点 $x_1$ から $x_2$ までを往復する運動であれば，片道分の積分を2倍することで周期 $T$ が求まります。
</aside>

<div class="tb-box" data-title="1次元ポテンシャルの解析" markdown>
$$
\begin{aligned}
U'(x_0) &= 0 \\
U''(x_0) &> 0
\end{aligned}
$$

上の2式を満たす $x_0$ が安定平衡点であり，そのまわりの微小振動の角振動数は $\omega = \sqrt{\dfrac{U''(x_0)}{m}}$ です。
</div>

<div class="textbook-problems" markdown>
- [一次元ポテンシャル中の運動](03_050.md)
- [エネルギー積分による運動の解析](03_060.md)
- [ポテンシャルの展開と安定平衡](03_070.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[保存系と相図【微分方程式】](../../08differential_equations/03/03_040.md){ .related__link }</li>
<li markdown>[制限三体問題とラグランジュ点【力学・総合問題】](../11/11_920.md){ .related__link }</li>
</ul>
</section>
