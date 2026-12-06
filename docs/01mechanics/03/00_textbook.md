---
type: textbook
---

# 仕事とエネルギー保存則の基本事項

第2章では，運動方程式を時間 $t$ で積分して軌道 $x(t)$ を求める方法を見ました。ある高さでの速さや動ける範囲を知りたい場面では，時間ではなく**位置に沿って積分する**別の枠組みを使います。

この見方が**仕事**と**エネルギー**に対応します。力を位置で積分して保存量を取り出せれば，運動方程式という微分方程式を直接解かなくても運動の全体像を見通せるようになります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[線積分【ベクトル解析】](../../09vector_analysis/04/04_010.md){ .related__link }</li>
<li markdown>[経路によらない線積分【ベクトル解析】](../../09vector_analysis/04/04_020.md){ .related__link }</li>
<li markdown>[マクローリン展開と近似【微積分】](../../14calculus/03/03_060.md){ .related__link }</li>
</ul>
</section>

## 線積分としての仕事と運動エネルギー定理

物体が空間の曲線経路 $C$ に沿って動くとき，経路を細かい矢印 $\Delta\boldsymbol{r}_k$ の集まりに刻んで考えます。それぞれの小刻みな移動では力 $\boldsymbol{F}$ と移動方向が平行とは限らないため，進行方向にどれだけ押したかを表す内積 $\boldsymbol{F}\cdot\Delta\boldsymbol{r}_k$ をつくります。

この小さな積を経路 $C$ に沿って始点から終点まで足し合わせ，刻みを無限に細かくした極限が**線積分** $\displaystyle\int_C \boldsymbol{F}\cdot d\boldsymbol{r}$ です。一定の力での「力×移動距離×$\cos\theta$」を，向きや大きさが変わる場合へ広げたこの量を**仕事** $W$ と呼びます。

<figure class="problem-figure" markdown>
![経路Cに沿った仕事と保存力の経路独立性](../../assets/figures/mechanics/03_000-t2-light.svg#only-light)
![経路Cに沿った仕事と保存力の経路独立性](../../assets/figures/mechanics/03_000-t2-dark.svg#only-dark)
</figure>

では，仕事が物体の運動をどう変えるかを運動方程式 $m\dfrac{d\boldsymbol{v}}{dt} = \boldsymbol{F}$ から確かめます。まず両辺と速度ベクトル $\boldsymbol{v} = \dfrac{d\boldsymbol{r}}{dt}$ との内積をとります。

左辺ではベクトルの内積の微分公式 $\dfrac{d}{dt}(\boldsymbol{v}\cdot\boldsymbol{v}) = 2\boldsymbol{v}\cdot\dfrac{d\boldsymbol{v}}{dt}$ が成り立つため，次のように整理できます。

$$
m\boldsymbol{v}\cdot\frac{d\boldsymbol{v}}{dt} = \frac{d}{dt}\left(\frac{1}{2}m|\boldsymbol{v}|^2\right)
$$

そこで両辺を時刻 $t_1$ から $t_2$ まで積分します。右辺では $\boldsymbol{v}\,dt = \dfrac{d\boldsymbol{r}}{dt}\,dt = d\boldsymbol{r}$ となるため，時間の積分がそのまま経路 $C$ に沿った位置の線積分に置き換わります。

$$
\begin{aligned}
\int_{t_1}^{t_2} \frac{d}{dt}\left(\frac{1}{2}mv^2\right)\,dt &= \int_{t_1}^{t_2} \boldsymbol{F}\cdot\frac{d\boldsymbol{r}}{dt}\,dt \\
\frac{1}{2}mv_2^2 - \frac{1}{2}mv_1^2 &= \int_C \boldsymbol{F}\cdot d\boldsymbol{r}
\end{aligned}
$$

ここで左辺は始点と終点の速さだけで決まる量であり，**運動エネルギー** $K = \dfrac{1}{2}mv^2$ の増減を表しています。対する右辺は，途中の経路 $C$ に沿って力が物体をどれだけ後押ししたか，または押し戻したかをすべて足し上げた仕事 $W$ です。

つまりこの式は「経路 $C$ のあいだに力がした仕事 $W$ のぶんだけ，運動エネルギー $K$ が増減する」という関係を表しています。

## 保存力と力学的エネルギー保存則

一般の仕事 $W = \displaystyle\int_C \boldsymbol{F}\cdot d\boldsymbol{r}$ は，どの経路 $C$ を通るかによって値が変わります。たとえば机の上で物体を滑らせると，動摩擦力はつねに進行方向と逆を向くため，遠回りするほど負の仕事が大きくなります。

ところが重力やばねの力のように，始点 $\boldsymbol{r}_1$ と終点 $\boldsymbol{r}_2$ さえ同じなら途中の道 $C$ と別経路 $C'$ のどちらを通っても仕事の値が一致する力があります。行って戻ってくる1周の経路で正味の仕事が必ず $0$ になるこのような力を**保存力**といいます。

保存力の仕事が途中の道すじによらないなら，始点と終点の「場所の差」だけで仕事を表せるはずです。そこで基準点 $\boldsymbol{r}_0$ を1つ決め，基準点から位置 $\boldsymbol{r}$ まで運ぶあいだに保存力がする仕事にマイナスをつけた量を**ポテンシャルエネルギー** $U(\boldsymbol{r})$ と定義します。

$$
U(\boldsymbol{r}) = -\int_{\boldsymbol{r}_0}^{\boldsymbol{r}} \boldsymbol{F}(\boldsymbol{r}')\cdot d\boldsymbol{r}'
$$

たとえば一様な重力なら $U(z) = mgz$，ばねの力なら $U(x) = \dfrac{1}{2}kx^2$ です。位置 $\boldsymbol{r}_1$ から $\boldsymbol{r}_2$ へ移るときに保存力がする仕事は $U(\boldsymbol{r}_1) - U(\boldsymbol{r}_2)$ に等しくなります。

これを $K_2 - K_1 = W$ へ代入して整理すると，途中の経路の情報がすべて消えた一定値 $E = K + U$ が得られます。これが**力学的エネルギー保存則**です。

また動摩擦力のような非保存力 $\boldsymbol{F}_{\mathrm{nc}}$ も同時に働くときは，失われたり増えたりした力学的エネルギーがそのまま非保存力の仕事 $\displaystyle\int_C \boldsymbol{F}_{\mathrm{nc}}\cdot d\boldsymbol{r}$ に等しくなります。

逆にポテンシャル $U(\boldsymbol{r})$ が先にわかっているときは，1次元では $F(x) = -\dfrac{dU}{dx}$，3次元では $\boldsymbol{F} = -\nabla U$ と微分するだけで力を取り出せます。力学の基本はつねに運動方程式という微分方程式ですが，こうして位置の積分から保存量 $E$ を作っておくと，微分方程式を正面から解かずに運動を調べられるようになります。

<div class="tb-box" data-title="エネルギー保存則とポテンシャル" markdown>
$$
\begin{aligned}
E &= \frac{1}{2}mv^2 + U(\boldsymbol{r}) \\
\boldsymbol{F} &= -\nabla U(\boldsymbol{r})
\end{aligned}
$$

非保存力が働くときは，始点から終点までの変化が $\Delta E = \displaystyle\int_C \boldsymbol{F}_{\mathrm{nc}}\cdot d\boldsymbol{r}$ になります。
</div>

線積分による仕事の計算からポテンシャルの定義，保存則と散逸の扱いまでは次の4題で練習します。

<div class="textbook-problems" markdown>
- [仕事と運動エネルギー定理](03_010.md)
- [保存力とポテンシャルエネルギー](03_020.md)
- [力学的エネルギー保存則](03_030.md)
- [非保存力とエネルギー散逸](03_040.md)
</div>

## 1次元ポテンシャルから運動を読み取る

保存則 $E = \dfrac{1}{2}m\dot{x}^2 + U(x)$ が特に力を発揮するのは，1次元の運動の全体像をつかむときです。微分方程式を1回も解かなくても，$U(x)$ のグラフと定数 $E$ の水平線を描くだけで運動の性質が見えてきます。

運動エネルギー $\dfrac{1}{2}m\dot{x}^2$ は $0$ 以上なので，質点は $U(x) \le E$ の領域しか動けません。$E$ と $U(x)$ の高さの差が運動エネルギー $K$ にあたり，境界 $U(x) = E$ の点では速さが $0$ になって向きが反転するため**転回点**と呼ばれます。

<figure class="problem-figure" markdown>
![1次元ポテンシャルの概形と転回点・平衡点](../../assets/figures/mechanics/03_000-t1-light.svg#only-light)
![1次元ポテンシャルの概形と転回点・平衡点](../../assets/figures/mechanics/03_000-t1-dark.svg#only-dark)
</figure>

次に，グラフの傾きが $0$ になる点，つまり力 $F(x_0) = -U'(x_0) = 0$ となる**平衡点** $x_0$ に注目します。実用的な物理の場面では，ポテンシャル $U(x)$ の厳密な式を最初から書けないことも多いため，平衡点のまわりでテイラー展開して扱いやすい関数でモデル化するのが定石です。

$$
U(x_0 + \delta x) \simeq U(x_0) + \frac{1}{2}U''(x_0)(\delta x)^2
$$

$U''(x_0) > 0$ のお椀の底ではどちらへずれても引き戻す力が働くため**安定平衡**になり，逆に $U''(x_0) < 0$ の山の頂上では離れる向きに力が働くため**不安定平衡**になります。

安定平衡点のすぐ近くでは1次の項が消えて2次の放物線 $\dfrac{1}{2}k_{\mathrm{eff}}(\delta x)^2$ だけが残ります。ばね定数を $k_{\mathrm{eff}} = U''(x_0)$ とみなせば，これがのちに第5章で扱う角振動数 $\omega = \sqrt{\dfrac{U''(x_0)}{m}}$ の**単振動**そのものに対応します。

さらに変位 $\delta x$ が少し大きくなると，展開の続きにある3次や4次の項 $(\delta x)^3, (\delta x)^4$ の非線形な影響が現れます。こうした高次項を扱うときは，まず2次関数モデルの単振動を基準解としておき，そこからのわずかなずれである**摂動**として補正を加えて計算するのが一般的な手法です。

時刻や周期まで正確に求めたいときは，エネルギー保存則を $\dfrac{dx}{dt}$ について解きます。すると1階の変数分離形になり，直接積分できます。

<aside class="rigor-note" data-summary="エネルギー積分による周期・軌道の計算手順を見る" markdown>
$\dfrac{1}{2}m\left(\dfrac{dx}{dt}\right)^2 + U(x) = E$ を $\dfrac{dx}{dt}$ について解きます。

$$
\frac{dx}{dt} = \pm\sqrt{\frac{2}{m}\bigl(E - U(x)\bigr)}
$$

変数を $x$ と $t$ に分離して積分すると，位置から時刻を求める式が得られます。

$$
t - t_0 = \pm\int_{x_0}^{x} \frac{dx'}{\sqrt{\frac{2}{m}\bigl(E - U(x')\bigr)}}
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

上の2式を満たす $x_0$ が安定平衡点であり，そのまわりの微小振動は2次関数モデルを通じて角振動数 $\omega = \sqrt{\dfrac{U''(x_0)}{m}}$ の単振動に対応します。
</div>

グラフからの転回点の読み取りやエネルギー積分に加えて，もっとも基本的な近似パターンとして2次関数で $U$ をモデル化して単振動を導く問題が次の3題です。やや発展的な内容を含むため，第5章の単振動を一度学んでから戻ってきても見通しよく理解できます。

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
