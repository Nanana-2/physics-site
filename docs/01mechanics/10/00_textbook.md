---
type: textbook
---

# 解析力学の基本事項

ニュートン力学では，物体が斜面や糸に縛られるたびに未知の拘束力を書き出し，成分ごとに連立させて消す必要がありました。二重振り子のように自由度が増えたり座標軸を傾けたりすると，力の分解だけでも手間が大きくなります。

**解析力学**は，ベクトルである力の代わりにスカラー量であるエネルギーの関数を主役に据えた定式化です。この章では，**ラグランジアン**から**ハミルトンの原理**，さらに量子力学や統計力学へ接続する**ハミルトン形式**までを順に整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第3章 仕事とエネルギー保存則](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 連成振動と小振動](../06/00_textbook.md){ .related__link }</li>
<li markdown>[偏微分と全微分【微積分】](../../14calculus/05/05_010.md){ .related__link }</li>
</ul>
</section>

## 一般化座標とラグランジアン

解析力学ではまず，系が実際に動ける自由度の数だけ独立な変数を用意します。これを**一般化座標** $q = (q_1, \dots, q_n)$ といいます。

たとえば傾角 $\alpha$ の滑らかな斜面上を動く質点では，斜面に沿った距離 $s$ だけを座標にとれば拘束条件が最初から座標の選び方に織り込まれます。

次に，運動エネルギー $T$ とポテンシャルエネルギー $U$ の差 $L(q, \dot{q}, t) = T - U$ を**ラグランジアン**と定義し，次の**オイラー・ラグランジュ方程式**を立てます。

$$
\frac{d}{dt}\left(\frac{\partial L}{\partial \dot{q}_i}\right) - \frac{\partial L}{\partial q_i} = 0
$$

$T + U$ ではなく引き算の $T - U$ を使う理由は，1次元の質点 $L = \dfrac{1}{2}m\dot{x}^2 - U(x)$ で確かめることができます。偏微分をとると $\dfrac{\partial L}{\partial \dot{x}} = m\dot{x}$ と $\dfrac{\partial L}{\partial x} = -\dfrac{dU}{dx} = F(x)$ が現れます。

これらを上の式に代入すると $\dfrac{d}{dt}(m\dot{x}) - F(x) = 0$，つまりニュートンの運動方程式 $m\ddot{x} = F(x)$ が出ます。符号を逆にしておくからこそ，$\dfrac{\partial L}{\partial q}$ が力に一致します。

しかもこの方程式は，角度のような曲がった座標を使っても形が変わりません。図の**平面振り子**と**二重振り子**のように，拘束力である張力を一度も出さずに運動方程式を立てることができます。

<figure class="problem-figure" markdown>
![一般化座標で表した平面振り子と二重振り子](../../assets/figures/mechanics/10_000-t3-light.svg#only-light)
![一般化座標で表した平面振り子と二重振り子](../../assets/figures/mechanics/10_000-t3-dark.svg#only-dark)
</figure>

平面振り子では棒の長さ $l$ が一定なため，振れ角 $\theta$ だけで $T = \dfrac{1}{2}ml^2\dot{\theta}^2$ と $U = -mgl\cos\theta$ を書くことができます。

$$
L = \frac{1}{2}ml^2\dot{\theta}^2 + mgl\cos\theta
$$

あとは $\theta$ と $\dot{\theta}$ で偏微分するだけで，運動方程式 $ml^2\ddot{\theta} + mgl\sin\theta = 0$ が得られます。二重振り子でも $(\theta_1, \theta_2)$ で $T - U$ を書けば，同じ手順で連立方程式を導くことができます。

<div class="tb-box" data-title="ラグランジアンとオイラー・ラグランジュ方程式" markdown>
$$
\begin{aligned}
L(q, \dot{q}, t) &= T - U \\
\frac{d}{dt}\left(\frac{\partial L}{\partial \dot{q}_i}\right) - \frac{\partial L}{\partial q_i} &= 0
\end{aligned}
$$

一般化座標 $q_i$ の取り方によらず，同じ形の式から運動方程式が得られます。
</div>

<div class="textbook-problems" markdown>
- [ラグランジアンの構成](10_010.md)
- [拘束条件と一般化座標](10_030.md)
- [二重振り子の連成振動](10_060.md)
- [回転する輪に沿って動く質点](10_140.md)
</div>

## ハミルトンの原理と循環座標

オイラー・ラグランジュ方程式がどの座標でも同じ形を保つ理由は，時刻 $t_1$ から $t_2$ までの経路全体を見る変分原理から理解できます。

両端の位置を固定した軌道 $q(t)$ に対して，ラグランジアンを時間積分した量を**作用** $S$ といいます。

$$
S = \int_{t_1}^{t_2} L(q, \dot{q}, t)\,dt
$$

両端の条件 $\delta q(t_1) = \delta q(t_2) = 0$ を保ちながら軌道をわずかに $\delta q(t)$ だけずらしても作用の1次の変化 $\delta S$ が $0$ になる法則を**ハミルトンの原理**といいます。

<figure class="problem-figure" markdown>
![両端を固定した軌道の微小変分](../../assets/figures/mechanics/10_000-t1-light.svg#only-light)
![両端を固定した軌道の微小変分](../../assets/figures/mechanics/10_000-t1-dark.svg#only-dark)
</figure>

$$
\delta S = \int_{t_1}^{t_2} \left(\frac{\partial L}{\partial q} - \frac{d}{dt}\frac{\partial L}{\partial \dot{q}}\right)\delta q\,dt = 0
$$

途中の $\delta q(t)$ は自由に動かせるため，括弧の中身が恒等的に $0$ になる必要があり，ここからオイラー・ラグランジュ方程式が導かれます。作用 $S$ は座標変換で値が変わらないスカラーであるため，方程式の形も座標によらず保たれます。

<aside class="rigor-note" data-summary="作用の変分から部分積分でオイラー・ラグランジュ方程式を出す計算を見る" markdown>
軌道 $q(t)$ を $q(t) + \delta q(t)$ に変えると速度も $\dot{q}(t) + \dfrac{d(\delta q)}{dt}$ に変わるため，作用の1次の変化 $\delta S$ は次のようになります。

$$
\delta S = \int_{t_1}^{t_2} \left(\frac{\partial L}{\partial q}\delta q + \frac{\partial L}{\partial \dot{q}}\frac{d(\delta q)}{dt}\right)dt
$$

第2項を部分積分すると，境界項 $\left[\dfrac{\partial L}{\partial \dot{q}}\delta q\right]_{t_1}^{t_2}$ は両端の条件 $\delta q(t_1) = \delta q(t_2) = 0$ で消えます。残りの項を $\delta q$ でくくると本文の式が得られます。
</aside>

またラグランジュ形式では，拘束力そのものを求めるときは拘束条件 $f(q) = 0$ に**未定乗数** $\lambda$ を掛けて右辺へ $\lambda\dfrac{\partial f}{\partial q_i}$ を添えます。これにより運動方程式と拘束力が同時に求まります。

一方，ラグランジアンに座標 $q_k$ 自体が含まれず $\dfrac{\partial L}{\partial q_k} = 0$ となる座標を**循環座標**といいます。このとき**一般化運動量** $p_k = \dfrac{\partial L}{\partial \dot{q}_k}$ の時間微分が $0$ になり，保存則が式から直接読み取れます。

たとえば中心力場の $L = \dfrac{1}{2}m(\dot{r}^2 + r^2\dot{\theta}^2) - U(r)$ では $\theta$ が循環座標です。したがって角運動量 $p_\theta = mr^2\dot{\theta}$ が保存することがすぐにわかります。

<div class="textbook-problems" markdown>
- [オイラー・ラグランジュ方程式](10_020.md)
- [ラグランジュ未定乗数法](10_040.md)
- [循環座標と保存量](10_050.md)
- [円錐の内面を動く質点](10_150.md)
</div>

## ハミルトン形式と位相空間

ラグランジュ形式は $(q, \dot{q})$ を使う2階微分方程式です。そこで速度 $\dot{q}_i$ の代わりに一般化運動量 $p_i = \dfrac{\partial L}{\partial \dot{q}_i}$ を独立変数に据える**ルジャンドル変換**を行い，**ハミルトニアン** $H(q, p, t)$ を定義します。

$$
H(q, p, t) = \sum_{i=1}^n p_i\dot{q}_i - L(q, \dot{q}, t)
$$

右辺の $\dot{q}_i$ は $p_i = \dfrac{\partial L}{\partial \dot{q}_i}$ を解いて $(q, p)$ で書き直します。1次元質点 $L = \dfrac{1}{2}m\dot{x}^2 - U(x)$ では $\dot{x} = \dfrac{p}{m}$ となり，全エネルギーと同じ $H(x, p) = \dfrac{p^2}{2m} + U(x)$ が得られます。

$(q, p)$ を対等な独立変数とみなすと，2階方程式1本が1階方程式2本の組である**正準方程式**へ書き換わります。

$$
\begin{aligned}
\dot{q}_i &= \frac{\partial H}{\partial p_i} \\
\dot{p}_i &= -\frac{\partial H}{\partial q_i}
\end{aligned}
$$

<aside class="rigor-note" data-summary="ルジャンドル変換の全微分から正準方程式が出る確認を見る" markdown>
$H = \displaystyle\sum_i p_i\dot{q}_i - L(q, \dot{q}, t)$ の全微分をとります。

$$
\begin{aligned}
dH &= \sum_i \left(\dot{q}_i\,dp_i + p_i\,d\dot{q}_i - \frac{\partial L}{\partial q_i}\,dq_i - \frac{\partial L}{\partial \dot{q}_i}\,d\dot{q}_i\right) - \frac{\partial L}{\partial t}\,dt \\
&= \sum_i \left(\dot{q}_i\,dp_i - \dot{p}_i\,dq_i\right) - \frac{\partial L}{\partial t}\,dt
\end{aligned}
$$

$p_i = \dfrac{\partial L}{\partial \dot{q}_i}$ により $d\dot{q}_i$ の係数が打ち消し合い，オイラー・ラグランジュ方程式より $\dfrac{\partial L}{\partial q_i} = \dot{p}_i$ となるため，$dq_i$ と $dp_i$ の係数を比べることで正準方程式が得られます。
</aside>

$(q, p)$ を座標軸にとった**位相空間**では，系の状態が1つの代表点で表されます。その点の次の瞬間の向きと速さは $(\dot{q}, \dot{p})$ で1通りに定まります。

たとえば1次元調和振動子 $H(x, p) = \dfrac{p^2}{2m} + \dfrac{1}{2}kx^2 = E$ では，エネルギー一定の軌道が楕円を描きます。$p > 0$ で $\dot{x} > 0$，$x > 0$ で $\dot{p} < 0$ となるため，代表点は楕円上を時計回りに回ります。

<figure class="problem-figure" markdown>
![調和振動子の位相空間軌道](../../assets/figures/mechanics/10_000-t2-light.svg#only-light)
![調和振動子の位相空間軌道](../../assets/figures/mechanics/10_000-t2-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [ルジャンドル変換とハミルトニアン](10_070.md)
- [正準方程式](10_080.md)
- [位相空間と軌道](10_090.md)
- [電磁場中の荷電粒子のラグランジアン](10_130.md)
</div>

## ポアソン括弧と正準変換

任意の物理量 $A(q, p, t)$ の時間微分に正準方程式を代入すると，次の形になります。

$$
\frac{dA}{dt} = \frac{\partial A}{\partial t} + \sum_{i=1}^n \left(\frac{\partial A}{\partial q_i}\frac{\partial H}{\partial p_i} - \frac{\partial A}{\partial p_i}\frac{\partial H}{\partial q_i}\right)
$$

右辺の和の組は2つの関数 $f, g$ に対する**ポアソン括弧** $\{f, g\}$ として定義されます。

$$
\{f, g\} = \sum_{i=1}^n \left(\frac{\partial f}{\partial q_i}\frac{\partial g}{\partial p_i} - \frac{\partial f}{\partial p_i}\frac{\partial g}{\partial q_i}\right)
$$

物理量の時間発展は $\dfrac{dA}{dt} = \dfrac{\partial A}{\partial t} + \{A, H\}$ とまとまります。時間を陽に含まない量 $A(q, p)$ が保存する条件は $\{A, H\} = 0$ です。

基本変数のあいだには $\{q_i, p_j\} = \delta_{ij}$ が成り立ちます。この関係は量子力学における交換関係 $[\hat{q}_i, \hat{p}_j] = i\hbar\delta_{ij}$ への橋渡しになります。

また $(q, p)$ を混ぜ合わせて変換 $(q, p) \to (Q, P)$ したあとも同じ形の正準方程式が成り立つ変換を**正準変換**といいます。1自由度では $\{Q, P\}_{q,p} = 1$ が判定条件になります。

新しいハミルトニアンが $0$ になるような正準変換の母関数 $S$ を求める方程式が**ハミルトン・ヤコビ方程式**であり，古典的な軌道と波の位相がここから結びつきます。

<div class="tb-box" data-title="正準方程式とポアソン括弧" markdown>
$$
\begin{aligned}
\dot{q}_i &= \frac{\partial H}{\partial p_i} \\
\dot{p}_i &= -\frac{\partial H}{\partial q_i} \\
\frac{dA}{dt} &= \frac{\partial A}{\partial t} + \{A, H\}
\end{aligned}
$$

時間を陽に含まない $A(q, p)$ は $\{A, H\} = 0$ のときに保存量となります。
</div>

<div class="textbook-problems" markdown>
- [ポアソン括弧](10_100.md)
- [正準変換](10_110.md)
- [ハミルトン・ヤコビ方程式](10_120.md)
</div>

これで力学の基本事項が一通りそろいました。ここで整理したハミルトニアンや位相空間，ポアソン括弧の見方は，量子力学や統計力学の基礎へとそのままつながっていきます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[支点が振動する振り子【力学・総合問題】](../11/11_930.md){ .related__link }</li>
<li markdown>[東大理物 令和6年度 第1問：倒立調和振動子とスクイーズド状態【院試過去問】](../../pastexam/todai-ributsu/R6_1.md){ .related__link }</li>
<li markdown>[第2章 シュレーディンガー方程式と固有値問題【量子力学】](../../04quantum_mechanics/02/00_textbook.md){ .related__link }</li>
</ul>
</section>
