---
type: textbook
---

# 仕事とエネルギー保存則の基本事項

第2章では，運動方程式を時刻 $t$ で積分して軌道 $x(t)$ を求める方法を見ました。ある高さでの速さや動ける範囲を知りたい場面では，時間ではなく位置に沿って積分する見方が役に立ちます。

この見方が**仕事**と**エネルギー**に対応します。力を位置で積分して保存量を取り出すことができれば，運動方程式を直接解かなくても運動の全体像を見通すことができます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 運動方程式と力学の基本](../02/00_textbook.md){ .related__link }</li>
<li markdown>[線積分【ベクトル解析】](../../09vector_analysis/04/04_010.md){ .related__link }</li>
<li markdown>[経路によらない線積分【ベクトル解析】](../../09vector_analysis/04/04_020.md){ .related__link }</li>
<li markdown>[マクローリン展開と近似【微積分】](../../14calculus/03/03_060.md){ .related__link }</li>
</ul>
</section>

## 線積分としての仕事と運動エネルギー定理

物体が曲線経路 $C$ に沿って動くとき，経路を細かい変位ベクトル $\Delta\boldsymbol{r}_k$ の集まりに分けて考えます。それぞれの小刻みな移動では力 $\boldsymbol{F}$ と進む向きが平行とは限らないため，進行方向にどれだけ押したかを表す内積 $\boldsymbol{F}\cdot\Delta\boldsymbol{r}_k$ をつくります。

この内積を経路 $C$ に沿って足し合わせ，刻みを無限に細かくした極限が**線積分**です。一定の力の場合の定義を向きや大きさが変わる力へ広げたこの量を**仕事** $W$ といいます。

$$
W = \int_C \boldsymbol{F}\cdot d\boldsymbol{r}
$$

<figure class="problem-figure" markdown>
![経路Cに沿った仕事と保存力の経路独立性](../../assets/figures/mechanics/03_000-t2-light.svg#only-light)
![経路Cに沿った仕事と保存力の経路独立性](../../assets/figures/mechanics/03_000-t2-dark.svg#only-dark)
</figure>

仕事が物体の速さをどう変えるかを見るために，運動方程式 $m\dfrac{d\boldsymbol{v}}{dt} = \boldsymbol{F}$ の両辺と速度 $\boldsymbol{v} = \dfrac{d\boldsymbol{r}}{dt}$ の内積をとります。左辺は内積の微分公式 $\dfrac{d}{dt}(\boldsymbol{v}\cdot\boldsymbol{v}) = 2\boldsymbol{v}\cdot\dfrac{d\boldsymbol{v}}{dt}$ によって，運動エネルギー $K = \dfrac{1}{2}mv^2$ の時間微分に書き換わります。

$$
m\boldsymbol{v}\cdot\frac{d\boldsymbol{v}}{dt} = \frac{d}{dt}\left(\frac{1}{2}m|\boldsymbol{v}|^2\right)
$$

両辺を時刻 $t_1$ から $t_2$ まで積分し，右辺で $\boldsymbol{v}\,dt = d\boldsymbol{r}$ と置き換えます。

$$
\begin{aligned}
\int_{t_1}^{t_2} \frac{d}{dt}\left(\frac{1}{2}mv^2\right)\,dt &= \int_{t_1}^{t_2} \boldsymbol{F}\cdot\frac{d\boldsymbol{r}}{dt}\,dt \\
\frac{1}{2}mv_2^2 - \frac{1}{2}mv_1^2 &= \int_C \boldsymbol{F}\cdot d\boldsymbol{r}
\end{aligned}
$$

左辺の $\dfrac{1}{2}mv^2$ は始点と終点の速さだけで決まる**運動エネルギー** $K$ です。途中の経路 $C$ に沿って力がした仕事 $W$ のぶんだけ，運動エネルギーが増減する関係が得られました。

線積分による仕事と運動エネルギー定理の導出は，下の問題で確かめることができます。

<div class="textbook-problems" markdown>
- [仕事と運動エネルギー定理](03_010.md)
</div>

## 保存力とポテンシャルエネルギー

一般の仕事 $W = \displaystyle\int_C \boldsymbol{F}\cdot d\boldsymbol{r}$ は，どの経路 $C$ を通るかによって値が変わります。ところが重力やばねの力のように，始点 $\boldsymbol{r}_1$ と終点 $\boldsymbol{r}_2$ さえ同じなら途中の道すじによらず仕事が一致する力があります。

1周の閉経路で仕事が必ず $0$ になるこのような力を**保存力**といいます。保存力では基準点 $\boldsymbol{r}_0$ を1つ決め，基準点から位置 $\boldsymbol{r}$ まで運ぶ間に保存力がする仕事に負号をつけた量を**ポテンシャルエネルギー** $U(\boldsymbol{r})$ と定義します。

$$
U(\boldsymbol{r}) = -\int_{\boldsymbol{r}_0}^{\boldsymbol{r}} \boldsymbol{F}(\boldsymbol{r}')\cdot d\boldsymbol{r}'
$$

一様な重力なら $U(z) = mgz$，ばねの力なら $U(x) = \dfrac{1}{2}kx^2$ になります。逆に $U(\boldsymbol{r})$ から力を取り出すときは，1次元で $F(x) = -\dfrac{dU}{dx}$，3次元で $\boldsymbol{F} = -\nabla U$ と微分します。

位置 $\boldsymbol{r}_1$ から $\boldsymbol{r}_2$ へ移るときに保存力がする仕事は $U(\boldsymbol{r}_1) - U(\boldsymbol{r}_2)$ に等しくなります。これを運動エネルギー定理 $K_2 - K_1 = W$ に代入すると，途中の経路の情報を含まない一定量 $E = K + U$ が現れます。

$$
\frac{1}{2}mv_1^2 + U(\boldsymbol{r}_1) = \frac{1}{2}mv_2^2 + U(\boldsymbol{r}_2)
$$

これが**力学的エネルギー保存則**です。保存則を先に作っておくと，軌道を時刻の関数として解かなくても2点間の速さを比べることもできます。

<div class="tb-box" data-title="エネルギー保存則とポテンシャル" markdown>
$$
\begin{aligned}
E &= \frac{1}{2}mv^2 + U(\boldsymbol{r}) \\
\boldsymbol{F} &= -\nabla U(\boldsymbol{r})
\end{aligned}
$$

保存力だけが働く運動では力学的エネルギー $E$ が一定に保たれます。
</div>

保存力の経路独立性と力学的エネルギー保存則の計算は，下の問題で確かめることができます。

<div class="textbook-problems" markdown>
- [保存力とポテンシャルエネルギー](03_020.md)
- [力学的エネルギー保存則](03_030.md)
</div>

## 非保存力とエネルギー散逸

現実の運動では，動摩擦力や空気抵抗のように進む向きと逆向きに働く力も加わります。こうした力は遠回りするほど負の仕事が大きくなるため，ポテンシャルエネルギーを定義できない**非保存力** $\boldsymbol{F}_{\mathrm{nc}}$ です。

物体に保存力 $\boldsymbol{F}_{\mathrm{c}}$ と非保存力 $\boldsymbol{F}_{\mathrm{nc}}$ の両方が働くとき，運動エネルギー定理の全仕事は $W = W_{\mathrm{c}} + W_{\mathrm{nc}}$ と分かれます。保存力の仕事 $W_{\mathrm{c}} = U(\boldsymbol{r}_1) - U(\boldsymbol{r}_2)$ を左辺へ移すと，力学的エネルギーの変化が非保存力の仕事に等しくなります。

$$
\Delta E = (K_2 + U_2) - (K_1 + U_1) = \int_C \boldsymbol{F}_{\mathrm{nc}}\cdot d\boldsymbol{r}
$$

動摩擦力はつねに速度と逆向きなので右辺は負になり，その大きさのぶんだけ力学的エネルギーが熱などへ散逸します。

たとえば動摩擦係数 $\mu$ の粗い斜面を滑り降りる場合も，重力の仕事は位置エネルギーの差として左辺に入れ，動摩擦力の仕事 $-\mu mg\cos\theta \cdot s$ だけを右辺に置けば速さを見通しよく求めることができます。

非保存力を含むエネルギー収支の計算は，下の問題で扱っています。

<div class="textbook-problems" markdown>
- [非保存力とエネルギー散逸](03_040.md)
</div>

## 1次元ポテンシャルと安定平衡

エネルギー保存則 $E = \dfrac{1}{2}m\dot{x}^2 + U(x)$ は，1次元運動の全体像をグラフから読むときに特に便利です。運動エネルギーは $0$ 以上であるため，質点が動ける範囲は $U(x) \le E$ を満たす領域に限られます。

<figure class="problem-figure" markdown>
![1次元ポテンシャルの概形と転回点・平衡点](../../assets/figures/mechanics/03_000-t1-light.svg#only-light)
![1次元ポテンシャルの概形と転回点・平衡点](../../assets/figures/mechanics/03_000-t1-dark.svg#only-dark)
</figure>

グラフの高さの差 $E - U(x)$ が運動エネルギー $K$ にあたります。境界 $U(x) = E$ の点では速さが $0$ になって向きが反転するため，こうした点を**転回点**といいます。

次に，力 $F(x_0) = -U'(x_0) = 0$ となる**平衡点** $x_0$ のまわりを調べます。$U(x)$ を $x_0$ のまわりで2次までテイラー展開すると，1次の項は $U'(x_0) = 0$ で消えます。

$$
U(x_0 + \delta x) \simeq U(x_0) + \frac{1}{2}U''(x_0)(\delta x)^2
$$

$U''(x_0) > 0$ の谷底ではどちらへずれても引き戻す力が働くため**安定平衡**になります。逆に $U''(x_0) < 0$ の山頂では離れる向きに力が働くため**不安定平衡**です。

安定平衡点のすぐ近くでは，有効なばね定数 $k_{\mathrm{eff}} = U''(x_0)$ の放物線と同じ形になります。そのため微小な往復運動は，角振動数 $\omega = \sqrt{\dfrac{U''(x_0)}{m}}$ の単振動に対応します。

またエネルギー保存則を $\dfrac{dx}{dt}$ について解くと，変数分離形から位置と時刻の関係を積分で表すこともできます。

$$
t - t_0 = \pm\int_{x_0}^{x} \frac{dx'}{\sqrt{\frac{2}{m}\bigl(E - U(x')\bigr)}}
$$

<div class="tb-box" data-title="安定平衡と微小振動" markdown>
$$
\begin{aligned}
U'(x_0) &= 0, \qquad U''(x_0) > 0 \\
\omega &= \sqrt{\frac{U''(x_0)}{m}}
\end{aligned}
$$

安定平衡点のすぐ近くではポテンシャルを2次関数で近似することができ，微小な運動は単振動になります。
</div>

転回点やエネルギー積分，分子間力ポテンシャルの展開と微小振動の計算は，下の問題で確かめることができます。微小振動の部分は第5章の単振動を読んだあとで取り組んでも見通しが立ちます。

<div class="textbook-problems" markdown>
- [一次元ポテンシャル中の運動](03_050.md)
- [エネルギー積分による運動の解析](03_060.md)
- [ポテンシャルの展開と安定平衡](03_070.md)
</div>

これで位置に沿った積分からエネルギー保存則を導く見方がそろいました。続く第4章では，衝突や分裂のように力学的エネルギーが保存しない場面で威力を発揮する運動量と力積を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第4章 運動量・力積・衝突](../04/00_textbook.md){ .related__link }</li>
<li markdown>[保存系と相図【微分方程式】](../../08differential_equations/03/03_040.md){ .related__link }</li>
<li markdown>[制限三体問題とラグランジュ点【力学・総合問題】](../11/11_920.md){ .related__link }</li>
</ul>
</section>
