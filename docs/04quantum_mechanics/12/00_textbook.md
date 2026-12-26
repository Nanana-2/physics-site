---
type: textbook
---

# 経路積分の基本事項

第1章から第11章までは，ハミルトニアン演算子 $\hat{H}$ を使って状態の時間発展や固有値を求める方法で量子力学を学んできました。これに対してファインマンが考えた**経路積分**は，演算子の代わりに古典力学の**作用** $S[x]$ を中心に据えて量子力学を定式化する方法です。

途中で粒子が通り得るあらゆる経路の振幅を足し合わせるこの定式化では，古典極限 $\hbar \to 0$ でなぜ最小作用の原理が出てくるのかが波の干渉からそのまま理解できます。また時間と空間を対等に扱いやすいため，場の量子論やゲージ理論との相性がよく，時間を虚数に置き換えるだけで統計力学の分配関数やトンネル効果の計算にもつながります。

ここでは**伝播核**から経路積分の式を導き，古典極限と自由粒子・調和振動子の計算，さらに虚時間を用いた統計力学とトンネル効果への応用までを見ていきます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 ブラケット記法と量子力学の描像](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 調和振動子](../05/00_textbook.md){ .related__link }</li>
<li markdown>[解析力学の基本事項【力学】](../../01mechanics/10/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 伝播核と経路積分の定義

時刻 $t_i$ に位置 $x_i$ にあった粒子が，時刻 $t_f$ に位置 $x_f$ で見つかる確率振幅を**伝播核** $K(x_f, t_f; x_i, t_i)$ とよびます。時間発展演算子を使えば次のように表せます。

$$
K(x_f, t_f; x_i, t_i) = \langle x_f | e^{-i\hat{H}(t_f - t_i)/\hbar} | x_i \rangle
$$

伝播核がわかっていれば，任意の初期波動関数 $\psi(x_i, t_i)$ を与えたとき，時刻 $t_f$ の波動関数は積分 $\psi(x_f, t_f) = \displaystyle\int K(x_f, t_f; x_i, t_i)\psi(x_i, t_i)\,dx_i$ だけで求めることができます。

ヤングの二重スリット実験では，スクリーンに届く波の振幅は2つの穴を通る経路の和でした。そこで時刻 $t_i$ から $t_f$ までの時間を $N$ 個の短い区間 $\epsilon = \dfrac{t_f - t_i}{N}$ に分け，各時刻に位置の完全性関係を挟み込んでみます。これは途中に穴の開いた板を何枚も並べて，あらゆる通り道の寄与を足し上げる操作にあたります。

<figure class="problem-figure" markdown>
![時刻をN分割して中間位置を足し合わせる経路積分の概念図](../../assets/figures/quantum-mechanics/12_000-t1-light.svg#only-light)
![時刻をN分割して中間位置を足し合わせる経路積分の概念図](../../assets/figures/quantum-mechanics/12_000-t1-dark.svg#only-dark)
</figure>

各微小時間 $\epsilon$ のあいだで運動エネルギーの項とポテンシャルの項を分け，運動量についてガウス積分をして $N \to \infty$ の極限をとると，すべての経路がラグランジアン $L = \dfrac{1}{2}m\dot{x}^2 - V(x)$ の時間積分である**作用** $S[x]$ を位相にもって足し合わされます。

<div class="tb-box" data-title="経路積分表示と作用" markdown>
$$
\begin{aligned}
K(x_f, t_f; x_i, t_i) &= \int \mathcal{D}[x(t)]\exp\!\left(\frac{i}{\hbar}S[x(t)]\right) \\
S[x(t)] &= \int_{t_i}^{t_f} L(x, \dot{x})\,dt
\end{aligned}
$$

どの経路も重みの大きさは同じで，違うのは作用から決まる位相 $\dfrac{S[x]}{\hbar}$ だけです。
</div>

この形にしておくと，演算子の交換関係を追わなくても，系の対称性やゲージ変換の性質が作用 $S[x]$ から直接わかります。第9章で見たアハラノフ・ボーム位相も，電磁場中の荷電粒子の作用に加わる $\dfrac{q}{\hbar}\displaystyle\int\boldsymbol{A}\cdot d\boldsymbol{r}$ からそのまま現れます。

<div class="textbook-problems" markdown>
- [伝播核と時間発展](12_010.md)
- [経路積分の導入](12_020.md)
</div>

## 古典極限とガウス型経路積分

すべての経路を同じ大きさの重みで足し合わせるのに，日常の世界，すなわち $\hbar \to 0$ の極限ではなぜ古典力学の1本の軌道だけが見えるのでしょうか。

ある経路のまわりで道筋を少しずらしたとき，作用が1次で変化する $\delta S \neq 0$ の領域では，$\hbar$ が非常に小さいために位相 $\dfrac{S}{\hbar}$ が激しく回転し，近くの経路どうしが互いに打ち消し合ってしまいます。

これに対して，作用の1次変分がゼロになる停留条件 $\delta S = 0$ を満たす**古典経路** $x_{\text{cl}}(t)$ のすぐ近くでは位相がほとんど変わらず，振幅が強め合って残ります。解析力学の最小作用の原理は，このように波の干渉の結果として量子力学から導かれます。

<figure class="problem-figure" markdown>
![作用の停留点のまわりで位相がそろい古典経路が生き残る様子](../../assets/figures/quantum-mechanics/12_000-t2-light.svg#only-light)
![作用の停留点のまわりで位相がそろい古典経路が生き残る様子](../../assets/figures/quantum-mechanics/12_000-t2-dark.svg#only-dark)
</figure>

自由粒子や調和振動子のようにラグランジアンが位置と速度の2次式以下で表される系では，任意の経路を古典経路とそこからのずれに分けて $x(\tau) = x_{\text{cl}}(\tau) + y(\tau)$ と書くと，$\delta S = 0$ によって1次の項が消え，作用が $S[x] = S_{\text{cl}} + S_0[y]$ の和にきれいに分かれます。

両端が $0$ に固定されたずれ $y(\tau)$ の経路積分は始点と終点 $x_i, x_f$ によらない時間だけの関数 $F(t)$ になるため，位置への依存性は古典作用 $S_{\text{cl}}$ の位相因子だけにまとまります。

<div class="tb-box" data-title="2次作用の厳密な伝播核" markdown>
$$
\begin{aligned}
K(x_f, t; x_i, 0) &= F(t)\exp\!\left(\frac{i}{\hbar}S_{\text{cl}}(x_f, x_i; t)\right) \\
K_{\text{free}}(x_f, t; x_i, 0) &= \sqrt{\frac{m}{2\pi i\hbar t}}\exp\!\left(\frac{im(x_f - x_i)^2}{2\hbar t}\right)
\end{aligned}
$$

調和振動子でも同じ形で，古典経路の作用と前因子 $F(t) \propto 1/\sqrt{\sin\omega t}$ の積で厳密に表されます。
</div>

自由粒子の伝播核を初期幅 $\Delta$ のガウス型波束に掛けると，時刻 $t$ での幅の2乗は $\Delta(t)^2 = \Delta^2 + \left(\dfrac{\hbar t}{2m\Delta}\right)^2$ になります。最初に狭い場所へ押し込めた波束ほど運動量の不確定性が大きくなるため，時間がたつと速く広がっていきます。

<div class="textbook-problems" markdown>
- [作用と古典極限](12_030.md)
- [自由粒子の伝播核](12_040.md)
- [調和振動子の経路積分](12_050.md)
</div>

## 虚時間定式化と統計力学・トンネル効果

実時間 $t$ を純虚数の変数 $\tau = it$，すなわち $t = -i\tau$ に置き換える変換を**ウィック回転**といいます。すると振動していた時間発展演算子 $e^{-i\hat{H}t/\hbar}$ は，実数の減衰する演算子 $e^{-\hat{H}\tau/\hbar}$ に変わります。

この置き換えには大きく2つの使い道があります。1つ目は**統計力学**への応用です。虚時間を $\tau_f = \hbar\beta$ までとると，演算子 $e^{-\hat{H}\tau_f/\hbar}$ が統計力学のボルツマン因子 $e^{-\beta\hat{H}}$ そのものになるため，分配関数 $Z(\beta) = \mathrm{Tr}(e^{-\beta\hat{H}})$ を虚時間 $\hbar\beta$ で元の位置に戻る閉じた経路の経路積分で表すことができます。

2つ目は**トンネル効果**の計算です。$\left(\dfrac{dx}{dt}\right)^2 = -\left(\dfrac{dx}{d\tau}\right)^2$ と符号が反転するため，指数関数の肩は $-\dfrac{S_{\text{E}}}{\hbar}$ となり，次の**ユークリッド作用**が現れます。

$$
S_{\text{E}} = \int_0^{\tau_f}\left[\frac{1}{2}m\left(\frac{dx}{d\tau}\right)^2 + V(x)\right]d\tau
$$

運動エネルギーとポテンシャルの間の符号がプラスになった結果，虚時間の運動方程式は $m\dfrac{d^2x}{d\tau^2} = +\dfrac{dV}{dx}$ となり，実時間では越えられないポテンシャル障壁が上下逆さの谷 $-V(x)$ に変わります。

<figure class="problem-figure" markdown>
![ウィック回転によってポテンシャル障壁が反転し虚時間の古典解が障壁を越える様子](../../assets/figures/quantum-mechanics/12_000-t3-light.svg#only-light)
![ウィック回転によってポテンシャル障壁が反転し虚時間の古典解が障壁を越える様子](../../assets/figures/quantum-mechanics/12_000-t3-dark.svg#only-dark)
</figure>

すると障壁の片側 $x_a$ から反対側 $x_b$ へ転がり落ちる虚時間の古典解が存在し，これを**インスタントン**といいます。通常の摂動論では取り出せないトンネル透過率 $T \sim \exp(-2S_{\text{E}}/\hbar)$ も，この虚時間古典解の作用からそのまま計算でき，第10章の WKB 近似の結果と一致します。

<div class="tb-box" data-title="ウィック回転による分配関数とトンネル効果" markdown>
$$
\begin{aligned}
Z(\beta) &= \int_{x(\hbar\beta)=x(0)}\mathcal{D}[x(\tau)]\exp\!\left(-\frac{S_{\text{E}}[x]}{\hbar}\right) \\
S_{\text{E}} &= \int_{x_a}^{x_b}\sqrt{2m\bigl(V(x) - E\bigr)}\,dx
\end{aligned}
$$

ウィック回転を通すと，量子力学の虚時間発展から熱統計力学の分配関数やトンネル確率を同じ考え方から求めることができます。
</div>

<div class="textbook-problems" markdown>
- [虚時間と統計力学](12_060.md)
- [経路積分とトンネル効果](12_070.md)
</div>

ここまでは粒子だけを量子力学の対象にしてきましたが，次の第13章では，これまで外から与える古典的な波として扱ってきた電磁場そのものを量子化し，**光子**や**自然放出**の仕組みへ進みます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第13章 電磁場の量子化](../13/00_textbook.md){ .related__link }</li>
<li markdown>[カノニカル分布の基本事項【統計力学】](../../05statistical_mechanics/03/00_textbook.md){ .related__link }</li>
</ul>
</section>
