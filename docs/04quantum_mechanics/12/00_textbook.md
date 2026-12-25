---
type: textbook
---

# 経路積分の基本事項

第1章から第11章までは，ハミルトニアン演算子 $\hat{H}$ を立ててシュレーディンガー方程式を解く立場で量子力学を扱ってきました。これに対してファインマンが導入した**経路積分**は，演算子の代わりに古典力学の**作用** $S[x]$ を主役にして量子力学を組み立てる方法です。

すべての道筋の振幅を足し合わせるこの見方をとると，古典極限でなぜ最小作用の原理が現れるのかが一目でわかるだけでなく，時間と空間を対等に扱う場の量子論やゲージ理論へそのまま広がります。さらに時間を虚数へ回すだけで，統計力学の分配関数やトンネル効果にも直結します。

この章では**伝播核**から経路積分に至る筋道を押さえたうえで，古典極限の停留位相，2次作用での厳密な計算，そして虚時間定式化の意味を順に整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 ブラケット記法と量子力学の描像](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 調和振動子](../05/00_textbook.md){ .related__link }</li>
<li markdown>[解析力学の基本事項【力学】](../../01mechanics/10/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 伝播核と経路積分の定義

時刻 $t_i$ に位置 $x_i$ にあった粒子が時刻 $t_f$ に位置 $x_f$ で見つかる確率振幅を**伝播核** $K(x_f, t_f; x_i, t_i)$ とよびます。時間発展演算子で書けば次の行列要素です。

$$
K(x_f, t_f; x_i, t_i) = \langle x_f | e^{-i\hat{H}(t_f - t_i)/\hbar} | x_i \rangle
$$

これが1つ決まれば，任意の初期波動関数 $\psi(x_i, t_i)$ は積分 $\psi(x_f, t_f) = \displaystyle\int K(x_f, t_f; x_i, t_i)\psi(x_i, t_i)\,dx_i$ だけで時間発展させることができます。

ヤングの二重スリット実験では，スクリーンに届く振幅は2つのスリットを通る経路の和でした。そこで時間区間 $t_f - t_i$ を $N$ 個の微小ステップ $\epsilon = \dfrac{t_f - t_i}{N}$ に刻み，各時刻に位置の完全性関係を差し込んでみます。これは無数のスリット板を並べて，途中で通り得るあらゆる道筋を足し合わせる操作に対応します。

<figure class="problem-figure" markdown>
![時刻をN分割して中間位置を足し合わせる経路積分の概念図](../../assets/figures/quantum-mechanics/12_000-t1-light.svg#only-light)
![時刻をN分割して中間位置を足し合わせる経路積分の概念図](../../assets/figures/quantum-mechanics/12_000-t1-dark.svg#only-dark)
</figure>

各微小ステップで運動エネルギー部分とポテンシャル部分を切り分け，運動量のガウス積分を実行して $N \to \infty$ の極限をとると，各経路の指数関数の肩にラグランジアン $L = \dfrac{1}{2}m\dot{x}^2 - V(x)$ の時間積分，すなわち**作用** $S[x]$ が現れます。

<div class="tb-box" data-title="経路積分表示と作用" markdown>
$$
\begin{aligned}
K(x_f, t_f; x_i, t_i) &= \int \mathcal{D}[x(t)]\exp\!\left(\frac{i}{\hbar}S[x(t)]\right) \\
S[x(t)] &= \int_{t_i}^{t_f} L(x, \dot{x})\,dt
\end{aligned}
$$

どの経路も大きさは同じ $1$ の重みで足し合わされ，違いは位相 $\dfrac{S[x]}{\hbar}$ の向きだけに現れます。
</div>

この定式化では演算子の非可換性が影を潜め，対称性やゲージ変換が作用 $S[x]$ の変換性から直接見えるようになります。第9章のアハラノフ・ボーム位相も，電磁場中の荷電粒子の作用に加わる $\dfrac{q}{\hbar}\displaystyle\int\boldsymbol{A}\cdot d\boldsymbol{r}$ から自然に現れます。

<div class="textbook-problems" markdown>
- [伝播核と時間発展](12_010.md)
- [経路積分の導入](12_020.md)
</div>

## 古典極限とガウス型経路積分

すべての経路が同じ大きさの振幅をもつなら，なぜ日常の $\hbar \to 0$ の世界では古典力学の1本の軌道しか見えないのでしょうか。

一般の経路のまわりで道筋をほんの少しずらしたとき，作用の変化が $\delta S \neq 0$ なら，$\hbar$ が極めて小さいために位相 $\dfrac{S}{\hbar}$ が激しく回転し，近くの経路どうしが干渉で打ち消し合います。

反対に，作用の1次変分がゼロとなる停留条件 $\delta S = 0$ を満たす**古典経路** $x_{\text{cl}}(t)$ のまわりでは位相がほとんど変わらず，振幅が強め合って生き残ります。解析力学の最小作用の原理は，このように波の干渉の結果として量子力学から立ち現れます。

<figure class="problem-figure" markdown>
![作用の停留点のまわりで位相がそろい古典経路が生き残る様子](../../assets/figures/quantum-mechanics/12_000-t2-light.svg#only-light)
![作用の停留点のまわりで位相がそろい古典経路が生き残る様子](../../assets/figures/quantum-mechanics/12_000-t2-dark.svg#only-dark)
</figure>

さらに自由粒子や調和振動子のようにラグランジアンが位置と速度の2次式以下で書かれる系では，この見方がそのまま厳密な計算手法になります。任意の経路を $x(\tau) = x_{\text{cl}}(\tau) + y(\tau)$ と分けると，$\delta S = 0$ によって1次の項が消えて作用が $S[x] = S_{\text{cl}} + S_0[y]$ へ完全に分離するからです。

両端で $0$ になるゆらぎ $y$ の経路積分は始点や終点によらない時間の関数 $F(t)$ になり，位置依存性は古典作用 $S_{\text{cl}}$ の位相だけに集約されます。

<div class="tb-box" data-title="2次作用の厳密な伝播核" markdown>
$$
\begin{aligned}
K(x_f, t; x_i, 0) &= F(t)\exp\!\left(\frac{i}{\hbar}S_{\text{cl}}(x_f, x_i; t)\right) \\
K_{\text{free}}(x_f, t; x_i, 0) &= \sqrt{\frac{m}{2\pi i\hbar t}}\exp\!\left(\frac{im(x_f - x_i)^2}{2\hbar t}\right)
\end{aligned}
$$

調和振動子でも同様に，古典軌道の作用と前因子 $F(t) \propto 1/\sqrt{\sin\omega t}$ の積で厳密に定まります。
</div>

自由粒子の伝播核を初期幅 $\Delta$ のガウス波束に作用させると，幅の2乗は $\Delta(t)^2 = \Delta^2 + \left(\dfrac{\hbar t}{2m\Delta}\right)^2$ と広がります。最初に狭いほど不確定性関係で運動量の広がりが大きくなるため，時間とともに速く拡散します。

<div class="textbook-problems" markdown>
- [作用と古典極限](12_030.md)
- [自由粒子の伝播核](12_040.md)
- [調和振動子の経路積分](12_050.md)
</div>

## 虚時間定式化と統計力学・トンネル効果

実時間 $t$ を純虚数 $\tau = it$，すなわち $t = -i\tau$ へ移す変換を**ウィック回転**とよびます。すると振動していた時間発展演算子 $e^{-i\hat{H}t/\hbar}$ は，実数で減衰する演算子 $e^{-\hat{H}\tau/\hbar}$ へ変わります。

この変換が便利な理由は2つあります。1つ目は**統計力学との直結**です。最終虚時間を $\tau_f = \hbar\beta$ に選ぶと，時間発展演算子がそのままボルツマン因子 $e^{-\beta\hat{H}}$ になり，分配関数 $Z(\beta) = \mathrm{Tr}(e^{-\beta\hat{H}})$ は虚時間 $\hbar\beta$ で元の位置へ戻る閉じた経路の経路積分で表されます。

2つ目は**トンネル効果**です。$\left(\dfrac{dx}{dt}\right)^2 = -\left(\dfrac{dx}{d\tau}\right)^2$ によって符号が反転するため，指数関数の肩は $-\dfrac{S_{\text{E}}}{\hbar}$ となり，次の**ユークリッド作用**が現れます。

$$
S_{\text{E}} = \int_0^{\tau_f}\left[\frac{1}{2}m\left(\frac{dx}{d\tau}\right)^2 + V(x)\right]d\tau
$$

運動エネルギーとポテンシャルの間がプラスになった結果，虚時間の運動方程式は $m\dfrac{d^2x}{d\tau^2} = +\dfrac{dV}{dx}$ となり，実時間では越えられないポテンシャル障壁が上下逆さの谷 $-V(x)$ に変わります。

<figure class="problem-figure" markdown>
![ウィック回転によってポテンシャル障壁が反転し虚時間の古典解が障壁を越える様子](../../assets/figures/quantum-mechanics/12_000-t3-light.svg#only-light)
![ウィック回転によってポテンシャル障壁が反転し虚時間の古典解が障壁を越える様子](../../assets/figures/quantum-mechanics/12_000-t3-dark.svg#only-dark)
</figure>

そのため障壁の片側 $x_a$ から反対側 $x_b$ へ転がり抜ける虚時間の古典解，すなわち**インスタントン**が存在します。通常の摂動論では取り出せない非摂動的なトンネル透過率 $T \sim \exp(-2S_{\text{E}}/\hbar)$ が，虚時間の古典解の作用から直接評価でき，第10章の WKB 近似と一致します。

<div class="tb-box" data-title="ウィック回転による分配関数とトンネル効果" markdown>
$$
\begin{aligned}
Z(\beta) &= \int_{x(\hbar\beta)=x(0)}\mathcal{D}[x(\tau)]\exp\!\left(-\frac{S_{\text{E}}[x]}{\hbar}\right) \\
S_{\text{E}} &= \int_{x_a}^{x_b}\sqrt{2m\bigl(V(x) - E\bigr)}\,dx
\end{aligned}
$$

ウィック回転によって，量子力学の虚時間発展は熱統計力学およびトンネル効果と1本の道でつながります。
</div>

<div class="textbook-problems" markdown>
- [虚時間と統計力学](12_060.md)
- [経路積分とトンネル効果](12_070.md)
</div>

ここまでで1粒子の量子力学を別の角度から眺め直しました。続く第13章では，これまで外から与える古典波にすぎなかった電磁場そのものを量子化し，**光子**の概念と**自然放出**の仕組みへ進みます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第13章 電磁場の量子化](../13/00_textbook.md){ .related__link }</li>
<li markdown>[カノニカル分布の基本事項【統計力学】](../../05statistical_mechanics/03/00_textbook.md){ .related__link }</li>
</ul>
</section>
