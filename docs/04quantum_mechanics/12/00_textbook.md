---
type: textbook
---

# 経路積分の基本事項

第1章から第11章までは，ハミルトニアン演算子 $\hat{H}$ を立ててシュレーディンガー方程式を解く立場で量子力学を扱ってきました。これに対してファインマンが導入した**経路積分**は，演算子の代わりに古典力学の**作用** $S[x]$ を主役にして量子力学を組み立てる方法です。

演算子の非可換性を追う代わりに通常の軌道の積分として表せるため，古典極限で最小作用の原理が現れる理由が見通しよくなるほか，空間と時間を対等に扱う相対論的な場の量子論やゲージ理論へそのまま広がります。さらに時間を虚数へ回すだけで統計力学の分配関数やトンネル効果にも直結する点がこの見方の大きな利点です。

この章では2点間を結ぶ**伝播核**から経路積分を導き，古典極限と自由粒子・調和振動子の計算を経て，虚時間による統計力学とトンネル効果の結び付きまでを順に整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 ブラケット記法と量子力学の描像](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 調和振動子](../05/00_textbook.md){ .related__link }</li>
<li markdown>[解析力学の基本事項【力学】](../../01mechanics/10/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 伝播核と経路積分の定義

粒子が時刻 $t_i$ に位置 $x_i$ を出発し，時刻 $t_f$ に位置 $x_f$ で観測される過程を考えます。ヤングの二重スリット実験では，スクリーンに届く波の振幅は2つのスリットを通る経路の振幅を足し合わせたものでした。

そこで時刻 $t_i$ と $t_f$ の間にスリットの開いた板を何枚も差し込み，さらに各板に無数の穴を開けていった極限を想像します。すると粒子が $(x_i, t_i)$ から $(x_f, t_f)$ へ移る確率振幅は，中間で粒子が通りうるあらゆる道筋の寄与をすべて足し合わせたものになるはずです。

この2点間の遷移確率振幅を**伝播核** $K(x_f, t_f; x_i, t_i)$ とよびます。時間発展演算子を用いると時刻 $t_f$ の状態は $|\psi(t_f)\rangle = \exp\bigl(-i\hat{H}(t_f - t_i)/\hbar\bigr)|\psi(t_i)\rangle$ で与えられるため，時刻 $t_i$ に位置 $x_i$ にあった状態が時刻 $t_f$ に $x_f$ で見つかる振幅は次の形になります。

$$
K(x_f, t_f; x_i, t_i) = \langle x_f | \exp\bigl(-i\hat{H}(t_f - t_i)/\hbar\bigr) | x_i \rangle
$$

位置の完全性関係 $\int_{-\infty}^{\infty} |x_i\rangle\langle x_i|\,dx_i = 1$ やエネルギー固有状態 $|n\rangle$ の完全性関係を挟むと，伝播核は波動関数の時間発展と固有状態の重ね合わせを結び付けます。

<div class="tb-box" data-title="伝播核による時間発展と固有状態展開" markdown>
$$
\psi(x_f, t_f) = \int_{-\infty}^{\infty} K(x_f, t_f; x_i, t_i)\psi(x_i, t_i)\,dx_i
$$

$$
K(x_f, t_f; x_i, t_i) = \sum_{n} \phi_n(x_f)\phi_n^*(x_i)\exp\left(-\frac{iE_n(t_f - t_i)}{\hbar}\right)
$$

伝播核 $K$ がひとつ決まれば，任意の初期状態 $\psi(x_i, t_i)$ に対するその後の時間発展が積分だけで求まります。
</div>

では，個々の経路にはどのような複素振幅が割り当てられるのでしょうか。それを確かめるため，時間区間 $t_f - t_i$ を $N$ 等分して幅 $\epsilon = \dfrac{t_f - t_i}{N}$ の微小ステップに刻み，各中間時刻 $t_j = t_i + j\epsilon$ に位置の完全性関係を挿入します。

すると長時間の伝播核は，各時刻の中間位置 $x_1, x_2, \dots, x_{N-1}$ にわたる短時間伝播核の積を積分した形に分解されます。これはスリット板を何重にも並べる操作を数式で表したものです。

<figure class="problem-figure" markdown>
![時刻をN分割して中間位置を足し合わせる経路積分の概念図](../../assets/figures/quantum-mechanics/12_000-t1-light.svg#only-light)
![時刻をN分割して中間位置を足し合わせる経路積分の概念図](../../assets/figures/quantum-mechanics/12_000-t1-dark.svg#only-dark)
</figure>

運動エネルギー $\hat{K} = \dfrac{\hat{p}^2}{2m}$ とポテンシャル $\hat{V}$ は可換ではありませんが，微小時間 $\epsilon \to 0$ では指数関数を積に分けた誤差が $\epsilon^2$ の次数に抑えられます。

運動量固有状態の完全性関係を挟んで短時間伝播核を計算し，$N \to \infty$ の極限で和を時間積分に書き換えると，指数関数の肩にラグランジアン $L(x, \dot{x}) = \dfrac{1}{2}m\dot{x}^2 - V(x)$ を積分した**作用** $S[x]$ が現れます。

<aside class="rigor-note" data-summary="短時間伝播核のガウス積分から作用が導かれる手順を確認する" markdown>
トロッターの近似式を用い，$\exp(-i\hat{V}\epsilon/\hbar)$ を $|x_{j-1}\rangle$ に作用させたうえで運動量の完全性関係を挟みます。

$$
\exp\bigl(-i(\hat{K}+\hat{V})\epsilon/\hbar\bigr) \approx \exp(-i\hat{K}\epsilon/\hbar)\exp(-i\hat{V}\epsilon/\hbar)
$$

$$
\langle x_j | \exp(-i\hat{K}\epsilon/\hbar) | x_{j-1} \rangle = \frac{1}{2\pi\hbar}\int_{-\infty}^{\infty}\exp\left[-\frac{i\epsilon}{2m\hbar}p_j^2 + \frac{i(x_j - x_{j-1})}{\hbar}p_j\right]dp_j
$$

$p_j$ についてのガウス積分を計算すると次の短時間伝播核が得られます。

$$
K_\epsilon(x_j, x_{j-1}) = \sqrt{\frac{m}{2\pi i\hbar\epsilon}}\exp\left[\frac{i\epsilon}{\hbar}\left(\frac{m}{2}\left(\frac{x_j - x_{j-1}}{\epsilon}\right)^2 - V(x_{j-1})\right)\right]
$$

これを $j = 1$ から $N$ まで掛け合わせて $\epsilon \to 0$ をとると，指数の中身が作用 $S[x] = \int_{t_i}^{t_f} L(x,\dot{x})\,dt$ になります。
</aside>

<div class="tb-box" data-title="経路積分表示と作用" markdown>
$$
K(x_f, t_f; x_i, t_i) = \int \mathcal{D}[x(t)]\exp\left(\frac{i}{\hbar}S[x(t)]\right), \qquad S[x(t)] = \int_{t_i}^{t_f} L(x, \dot{x})\,dt
$$

すべての経路が同じ大きさ $1$ の重みで足し合わされ，経路ごとの違いは作用から決まる位相 $\dfrac{S[x]}{\hbar}$ の向きだけに現れます。
</div>

この式ではハミルトニアン演算子の代わりに古典的な作用 $S[x]$ だけで時間発展が表されているため，対称性やゲージ変換の性質が作用の変換性から直接読み取れます。第9章で扱ったアハラノフ・ボーム位相 $\dfrac{q}{\hbar}\int\boldsymbol{A}\cdot d\boldsymbol{r}$ も，電磁場中の荷電粒子の作用にそのまま組み込まれています。

伝播核の基本性質と時間分割による経路積分の導出は，次の2題で練習します。

<div class="textbook-problems" markdown>
- [伝播核と時間発展](12_010.md)
- [経路積分の導入](12_020.md)
</div>

## 古典極限とガウス型経路積分

すべての経路が同じ大きさの振幅で足し合わされるのに，日常スケールの $\hbar \to 0$ の世界ではなぜ古典力学の1本の軌道だけが現れるのでしょうか。

ある経路 $x_0(t)$ のまわりで端点固定の微小変分 $\alpha\eta(t)$ を加えると，作用は $S[x_0 + \alpha\eta] \approx S[x_0] + \alpha\,\delta S[x_0, \eta]$ と変化します。$\delta S \neq 0$ となる一般の経路の近くでは，$\hbar$ が極めて小さいとわずかに経路をずらしただけで位相 $S/\hbar$ が高速に回転し，近傍の振幅が互いに打ち消し合います。

一方，作用の1次変分がゼロとなる停留条件 $\delta S[x_{\text{cl}}, \eta] = 0$ を満たす**古典経路** $x_{\text{cl}}(t)$ のまわりでは位相がそろい，振幅が消えずに残ります。解析力学の最小作用の原理は，このように波の干渉の結果として量子力学から導かれます。

<figure class="problem-figure" markdown>
![作用の停留点のまわりで位相がそろい古典経路が生き残る様子](../../assets/figures/quantum-mechanics/12_000-t2-light.svg#only-light)
![作用の停留点のまわりで位相がそろい古典経路が生き残る様子](../../assets/figures/quantum-mechanics/12_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="最小作用の原理と古典極限" markdown>
$$
\delta S[x_{\text{cl}}, \eta] = 0 \implies \frac{d}{dt}\left(\frac{\partial L}{\partial \dot{x}}\right) - \frac{\partial L}{\partial x} = 0
$$

$\hbar \to 0$ では作用が停留値をとる古典経路とそのごく近傍だけが干渉で生き残り，ニュートンの運動方程式 $m\ddot{x} = -\dfrac{dV}{dx}$ が現れます。
</div>

ラグランジアンが位置と速度の2次式以下で書かれる**自由粒子**や**調和振動子**では，この展開が近似ではなく厳密な計算手法になります。

任意の経路を古典経路からのずれ $y(\tau)$ で $x(\tau) = x_{\text{cl}}(\tau) + y(\tau)$ と分けると，$\delta S = 0$ のため1次の項が消えて作用は $S[x] = S_{\text{cl}} + S_0[y]$ と分離します。ずれ $y(\tau)$ は両端で $0$ のため，$y$ の経路積分は始点や終点によらない時間だけの関数 $F(t)$ になり，位置依存性は古典作用 $S_{\text{cl}}$ の位相因子だけに集約されます。

<div class="tb-box" data-title="2次作用の厳密な伝播核" markdown>
$$
K(x_f, t; x_i, 0) = F(t)\exp\left(\frac{i}{\hbar}S_{\text{cl}}(x_f, x_i; t)\right)
$$

$$
K_{\text{free}}(x_f, t; x_i, 0) = \sqrt{\frac{m}{2\pi i\hbar t}}\exp\left(\frac{im(x_f - x_i)^2}{2\hbar t}\right)
$$

$$
K_{\text{ho}}(x_f, t; x_i, 0) = \sqrt{\frac{m\omega}{2\pi i\hbar\sin\omega t}}\exp\left(\frac{im\omega}{2\hbar\sin\omega t}\bigl[(x_i^2 + x_f^2)\cos\omega t - 2x_i x_f\bigr]\right)
$$

自由粒子や調和振動子のように作用が2次の系では，古典経路の作用と端点によらないゆらぎの因子 $F(t)$ の積だけで厳密な伝播核が定まります。
</div>

自由粒子の伝播核を初期幅 $\Delta$ のガウス型波束に掛けると，時刻 $t$ における確率密度の幅の2乗は次のように広がります。

$$
\Delta(t)^2 = \Delta^2 + \left(\frac{\hbar t}{2m\Delta}\right)^2
$$

初めに狭い波束ほど不確定性関係によって運動量の広がりが大きくなり，時間とともに速く広がっていきます。

<aside class="rigor-note" data-summary="調和振動子の古典作用と前因子 F(t) の求め方を確認する" markdown>
調和振動子の運動方程式 $\ddot{x}_{\text{cl}} + \omega^2 x_{\text{cl}} = 0$ の解を境界条件 $x_{\text{cl}}(0) = x_i$，$x_{\text{cl}}(t) = x_f$ のもとで求め，部分積分を使うと古典作用は次の境界項だけで書けます。

$$
S_{\text{cl}} = \frac{1}{2}m\bigl[x_{\text{cl}}(\tau)\dot{x}_{\text{cl}}(\tau)\bigr]_0^t = \frac{m\omega}{2\sin\omega t}\bigl[(x_i^2 + x_f^2)\cos\omega t - 2x_i x_f\bigr]
$$

前因子 $F(t)$ は $K = F(t)e^{iS_{\text{cl}}/\hbar}$ を終点座標についてのシュレーディンガー方程式に代入し，$t \to 0+$ で自由粒子核に一致する条件から求まります。

$$
\frac{F'(t)}{F(t)} = -\frac{\omega}{2}\cot\omega t \implies F(t) = \sqrt{\frac{m\omega}{2\pi i\hbar\sin\omega t}}
$$
</aside>

古典極限の停留位相と自由粒子・調和振動子の厳密な伝播核は，次の3題で確認します。

<div class="textbook-problems" markdown>
- [作用と古典極限](12_030.md)
- [自由粒子の伝播核](12_040.md)
- [調和振動子の経路積分](12_050.md)
</div>

## 虚時間定式化と統計力学・トンネル効果

実時間 $t$ を純虚数 $\tau = it$ へ移す変換を**ウィック回転**とよびます。時間変数に $t = -i\tau$ を代入すると，振動する時間発展演算子 $e^{-i\hat{H}t/\hbar}$ が実数で指数減衰する演算子 $e^{-\hat{H}\tau/\hbar}$ へ変わります。

この表式は数学的に振動積分の収束を良くするだけでなく，統計力学と直接つながる視点を与えてくれます。最終虚時間を逆温度 $\beta = \dfrac{1}{k_{\text{B}}T}$ に対応する $\tau_f = \hbar\beta$ に選ぶと，時間発展演算子は統計力学のボルツマン因子 $e^{-\beta\hat{H}}$ とまったく同じ形になります。

正準集団の分配関数 $Z(\beta) = \mathrm{Tr}\bigl(e^{-\beta\hat{H}}\bigr)$ は位置表示の対角和 $\int_{-\infty}^{\infty} \langle x|e^{-\beta\hat{H}}|x\rangle\,dx$ であるため，虚時間 $\hbar\beta$ で元の位置へ戻る閉じた経路 $x(\hbar\beta) = x(0)$ にわたる経路積分で表せます。

このとき実時間作用の指数因子 $\dfrac{i}{\hbar}S$ は $-\dfrac{1}{\hbar}S_{\text{E}}$ に移り，次の**ユークリッド作用** $S_{\text{E}}$ が現れます。

$$
S_{\text{E}} = \int_{0}^{\tau_f} \left[\frac{1}{2}m\left(\frac{dx}{d\tau}\right)^2 + V(x)\right] d\tau
$$

実時間では速度の2乗が $\left(\dfrac{dx}{dt}\right)^2 = -\left(\dfrac{dx}{d\tau}\right)^2$ と符号を反転するため，ユークリッド作用では運動エネルギーとポテンシャルの間のマイナス符号がプラスに変わります。

その結果，虚時間における古典的な運動方程式は次のようになり，通常の古典力学と比べてポテンシャルの符号が反転した形をとります。

$$
m\frac{d^2x}{d\tau^2} = +\frac{dV(x)}{dx}
$$

<figure class="problem-figure" markdown>
![ウィック回転によってポテンシャル障壁が反転し虚時間の古典解が障壁を越える様子](../../assets/figures/quantum-mechanics/12_000-t3-light.svg#only-light)
![ウィック回転によってポテンシャル障壁が反転し虚時間の古典解が障壁を越える様子](../../assets/figures/quantum-mechanics/12_000-t3-dark.svg#only-dark)
</figure>

上の図のように，実時間では越えられないポテンシャル障壁 $V(x) > E$ も，虚時間では符号が反転した谷 $-V(x) < -E$ に変わるため，障壁の片側 $x_a$ から反対側 $x_b$ へ転がり抜ける虚時間の古典解が存在します。この古典解を**インスタントン**といいます。

通常の摂動論では $\exp(-c/\hbar)$ のようなトンネル因子を取り出せませんが，虚時間の古典解の作用を計算すれば半古典的な透過確率を直接評価できます。

<aside class="rigor-note" data-summary="インスタントンのユークリッド作用が WKB の指数に一致することを確認する" markdown>
虚時間の運動方程式は反転ポテンシャル $-V(x)$ に対するエネルギー保存則をもち，実時間エネルギー $E$ のトンネル過程は $E_{\text{E}} = -E$ に対応します。

$$
\frac{1}{2}m\left(\frac{dx}{d\tau}\right)^2 - V(x) = E_{\text{E}} = -E \implies \frac{dx}{d\tau} = \sqrt{\frac{2}{m}\bigl(V(x) - E\bigr)}
$$

これを用いてエネルギー固定の作用 $S_{\text{E}} = I_{\text{E}} - E(\tau_f - \tau_i)$ から $d\tau$ を消去すると次式が得られます。

$$
S_{\text{E}} = \int_{x_a}^{x_b}\sqrt{2m\bigl(V(x) - E\bigr)}\,dx
$$

経路積分の振幅因子 $\exp(-S_{\text{E}}/\hbar)$ を2乗した透過確率 $\exp(-2S_{\text{E}}/\hbar)$ は，第10章で学んだ WKB 近似のトンネル因子と一致します。
</aside>

<div class="tb-box" data-title="ウィック回転と分配関数・インスタントン" markdown>
$$
Z(\beta) = \int_{-\infty}^{\infty} K_{\text{E}}(x, \hbar\beta; x, 0)\,dx = \int_{x(\hbar\beta)=x(0)} \mathcal{D}[x(\tau)]\exp\left(-\frac{1}{\hbar}S_{\text{E}}[x(\tau)]\right)
$$

$$
T \sim \exp\left(-\frac{2}{\hbar}S_{\text{E}}\right), \qquad S_{\text{E}} = \int_{x_a}^{x_b}\sqrt{2m\bigl(V(x) - E\bigr)}\,dx
$$

ウィック回転によって，量子力学の虚時間発展は熱統計力学の分配関数と結び付き，摂動論では扱いにくいトンネル効果も虚時間の古典経路から計算できます。
</div>

虚時間を用いた分配関数の表現とトンネル効果のインスタントン解析は，最後の2題で確かめます。

<div class="textbook-problems" markdown>
- [虚時間と統計力学](12_060.md)
- [経路積分とトンネル効果](12_070.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第10章 摂動論・変分法・WKB近似](../10/00_textbook.md){ .related__link }</li>
<li markdown>[カノニカル分布の基本事項【統計力学】](../../05statistical_mechanics/03/00_textbook.md){ .related__link }</li>
</ul>
</section>
