---
type: textbook
---

# 仕事と力学的エネルギーの基本事項

第2章で学んだ運動方程式 $ma = F$ を時刻で追いかけると，各時刻の位置や速度がすべて求まります。しかし高さ $H$ から滑り降りた後の速さや，ばねを最も縮めた長さだけを知りたいときには，時刻ごとの経過をたどるより，位置の変化と速さの変化を直接つなぐ見方が役に立ちます。

そのための道具が**仕事**と**力学的エネルギー**です。この章では，力と変位の積として定義される仕事が運動エネルギーの変化と結びつく仕組みを整理し，保存力に対する位置エネルギーとエネルギー保存則の使い方を学びます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 力のつり合いと運動方程式](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第3章 剛体のつり合いと重心](../03/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 仕事・仕事率と運動エネルギー

物体に一定の大きさ $F$ の力を加え続け，力の向きと角度 $\theta$ をなす向きへ距離 $s$ だけ移動させたとします。このとき力が物体にした**仕事** $W$ は進行方向の力成分 $F\cos\theta$ と移動距離 $s$ の積で定義され，単位はジュール $\mathrm{J}$ です。

$$
W = Fs\cos\theta
$$

$\theta = 0$ のように移動と同じ向きに引くときは正の仕事，$\theta = \pi$ のように逆向きに働くときは負の仕事になります。垂直抗力や円運動の向心力のように $\theta = \dfrac{\pi}{2}$ で移動と常に垂直な力は仕事をしません。単位時間あたりにする仕事を**仕事率** $P$ といい，一定の力 $F$ が速さ $v$ で動く物体に力の向きと同じ向きに働くときは次の式で表すことができます。

$$
\begin{aligned}
P &= \frac{W}{t} \\
&= Fv
\end{aligned}
$$

力の大きさが位置 $x$ によって変化する場合には，$F$-$x$ グラフと $x$ 軸で囲まれた部分の符号付き面積が仕事になります。自然長からばねを長さ $x_0$ だけ伸ばすのに必要な外力は $F = kx$ と比例して増えるため，$F$-$x$ グラフの三角形の面積から仕事は $W = \dfrac{1}{2}kx_0^2$ となります。

<figure class="problem-figure" markdown>
![一定の力による仕事とばねのF-xグラフの面積](../../assets/figures/hs-mechanics/04_000-t1-light.svg#only-light)
![一定の力による仕事とばねのF-xグラフの面積](../../assets/figures/hs-mechanics/04_000-t1-dark.svg#only-dark)
</figure>

質量 $m$ の物体が一定の合力 $F$ を受けて距離 $s$ だけ進み，速さが $v_0$ から $v$ へ変わったとします。等加速度運動の関係 $v^2 - v_0^2 = 2as$ と運動方程式 $ma = F$ を組み合わせると次の式が得られます。

$$
\begin{aligned}
\frac{1}{2}mv^2 - \frac{1}{2}mv_0^2 &= Fs \\
&= W
\end{aligned}
$$

この量 $K = \dfrac{1}{2}mv^2$ を**運動エネルギー**といいます。複数の力が働くときは，物体が受けた各力の仕事の総和である**合力の仕事**の分だけ運動エネルギーが変化します。

<div class="tb-box" data-title="仕事・仕事率と運動エネルギーの変化" markdown>
$$
W = Fs\cos\theta
$$

$$
\begin{aligned}
P &= \frac{W}{t} \\
&= Fv
\end{aligned}
$$

$$
\frac{1}{2}mv^2 - \frac{1}{2}mv_0^2 = W
$$

力が位置で変わるときは $F$-$x$ グラフの面積が仕事となり，運動エネルギーの変化は物体にされた合力の仕事 $W$ に等しくなります。
</div>

<aside class="rigor-note" data-summary="線積分としての仕事とベクトルの内積で定理を導く" markdown>
一直線上の一定な力による仕事 $W = Fs\cos\theta$ を，曲がった経路 $C$ に沿って向きも大きさも変化する力 $\boldsymbol{F}$ へと一般化すると，仕事は線積分として定義されます。

$$
W = \int_C \boldsymbol{F}\cdot d\boldsymbol{r}
$$

運動方程式 $m\dfrac{d\boldsymbol{v}}{dt} = \boldsymbol{F}$ の両辺に速度 $\boldsymbol{v} = \dfrac{d\boldsymbol{r}}{dt}$ との内積をとり，時刻 $t_1$ から $t_2$ まで積分すると次のようになります。

$$
\begin{aligned}
\int_{t_1}^{t_2} m\boldsymbol{v}\cdot\frac{d\boldsymbol{v}}{dt}\,dt &= \int_{t_1}^{t_2} \frac{d}{dt}\left(\frac{1}{2}mv^2\right)dt \\
&= \frac{1}{2}mv_2^2 - \frac{1}{2}mv_1^2 \\
&= \int_C \boldsymbol{F}\cdot d\boldsymbol{r}
\end{aligned}
$$

これにより運動エネルギーの変化が合力の仕事に等しいことが，任意の3次元曲線運動に対しても厳密に成り立つとわかります。
</aside>

<div class="textbook-problems" markdown>
- [一定の力がする仕事と仕事率](04_010.md)
- [ばねを伸ばす仕事と弾性エネルギー](04_020.md)
- [運動エネルギーと仕事の関係](04_030.md)
- [非一定力の仕事とグラフの面積](04_120.md)
</div>

## 保存力・力学的エネルギー保存とポテンシャル

始点と終点の位置だけで仕事が決まり経路によらない力を**保存力**といい，重力やばねの弾性力がこれにあたります。一方，動摩擦力や空気抵抗のように経路の長さに応じて仕事が変わる力は**非保存力**です。

保存力に対しては，基準の位置から現在の位置まで保存力がする仕事として**位置エネルギー** $U$ を定めることができます。地上付近の重力による位置エネルギーは $U_g = mgh$，自然長からの伸びまたは縮みが $x$ のときのばねの弾性力による位置エネルギーは $U_e = \dfrac{1}{2}kx^2$ です。

運動エネルギー $K$ と位置エネルギー $U$ の和 $E = K + U$ を**力学的エネルギー**といいます。仕事をする力が保存力だけであるとき力学的エネルギーは一定に保たれ，非保存力が仕事 $W_{\mathrm{nc}}$ をするときはその仕事の分だけ力学的エネルギーが増減します。

$$
\left(\frac{1}{2}mv_2^2 + U_2\right) - \left(\frac{1}{2}mv_1^2 + U_1\right) = W_{\mathrm{nc}}
$$

<figure class="problem-figure" markdown>
![滑らかな軌道でのエネルギー保存と1次元ポテンシャル曲線](../../assets/figures/hs-mechanics/04_000-t2-light.svg#only-light)
![滑らかな軌道でのエネルギー保存と1次元ポテンシャル曲線](../../assets/figures/hs-mechanics/04_000-t2-dark.svg#only-dark)
</figure>

力学的エネルギー $E = \dfrac{1}{2}mv^2 + U(x)$ が保存されるときは，$U(x)$ のグラフに水平線 $E$ を引くことで運動の範囲を一目で読み取ることができます。運動エネルギーは $K = E - U(x) \ge 0$ である必要があるため，物体は $U(x) \le E$ の領域だけを行き来し，$U(x) = E$ となる転回点で速さが $0$ になって折り返します。

力 $F(x)$ はポテンシャルの傾きの負号 $-\dfrac{dU}{dx}$ で与えられます。したがって $U(x)$ が極小となる谷底では少しずれても引き戻される向きに力が働く安定なつり合い点になり，極大となる山頂では不安定なつり合い点になります。

<div class="tb-box" data-title="力学的エネルギーの保存と変化" markdown>
$$
E = \frac{1}{2}mv^2 + mgh + \frac{1}{2}kx^2
$$

$$
E_2 - E_1 = W_{\mathrm{nc}}
$$

非保存力が仕事をしないときは力学的エネルギー $E$ が保存し，動摩擦力などの非保存力が仕事 $W_{\mathrm{nc}}$ をするときはその値だけ $E$ が変化します。
</div>

<aside class="rigor-note" data-summary="勾配と回転による保存力の判定および極小点まわりのテイラー展開" markdown>
3次元で力場 $\boldsymbol{F}(\boldsymbol{r})$ が保存力になる条件は，ベクトル解析の回転を用いて $\nabla \times \boldsymbol{F} = \boldsymbol{0}$ と表されます。このときスカラーポテンシャル $U(\boldsymbol{r})$ により $\boldsymbol{F} = -\nabla U$ と書くことができます。

また1次元ポテンシャル $U(x)$ の安定なつり合い点 $x_0$ で $U'(x_0) = 0$ かつ $U''(x_0) > 0$ が成り立つとき，そのまわりでテイラー展開を行うと，2次近似でばねと同じ形のポテンシャルが現れます。

$$
U(x) \approx U(x_0) + \frac{1}{2}U''(x_0)(x - x_0)^2
$$

そのため，どんな滑らかなポテンシャルでも極小点の近くにおける微小な運動は，実効的なばね定数 $k_{\text{eff}} = U''(x_0)$ をもつ単振動として扱うことができます。
</aside>

<div class="textbook-problems" markdown>
- [重力による力学的エネルギー保存](04_040.md)
- [ばねを含む力学的エネルギー保存](04_050.md)
- [動摩擦力が働く場合のエネルギー変化](04_060.md)
- [振り子の糸がくぎに引っかかる運動](04_070.md)
- [鉛直ばね振り子のつり合い位置とエネルギー](04_080.md)
- [動く台を滑り降りる小物体のエネルギー](04_090.md)
- [摩擦のある水平面とばねの往復運動](04_100.md)
- [糸でつながれた二物体のエネルギー保存](04_110.md)
- [ポテンシャルエネルギーのグラフと安定点](04_130.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[仕事とエネルギー保存則の基本事項【力学】](../../01mechanics/03/00_textbook.md){ .related__link }</li>
<li markdown>[保存力とポテンシャルエネルギー【力学】](../../01mechanics/03/03_020.md){ .related__link }</li>
<li markdown>[ポテンシャルの展開と安定平衡【力学】](../../01mechanics/03/03_070.md){ .related__link }</li>
<li markdown>[線積分【ベクトル解析】](../../09vector_analysis/04/04_010.md){ .related__link }</li>
<li markdown>[マクローリン展開と近似【微積分】](../../14calculus/03/03_060.md){ .related__link }</li>
</ul>
</section>
