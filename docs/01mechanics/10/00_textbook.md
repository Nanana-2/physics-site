---
type: textbook
---

# 第10章 解析力学

ニュートン力学では，物体が斜面や糸に縛られるたびに，向きが絶えず変わる垂直抗力や張力などの拘束力を未知数として書き出し，座標成分ごとに連立させて消去する必要がありました。二重振り子のように自由度が増えたり座標軸を傾けたりすると，力の成分分解だけでも手作業が急激に煩雑になります。

**解析力学**は，向きをもった力のベクトルではなく，向きをもたないスカラー量であるエネルギーの関数を主役に据えることで，どんな座標系を選んでも同じ手順で運動方程式と保存則を取り出せるようにした定式化です。この章では，まず具体的な系で**ラグランジアン**から運動方程式が出る仕組みを手で確かめたうえで，**ハミルトンの原理**による変分の見方，さらに量子力学や統計力学へそのまま接続する**ハミルトン形式**までを順にたどります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第3章 仕事とエネルギー保存則](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 連成振動と小振動](../06/00_textbook.md){ .related__link }</li>
<li markdown>[偏微分と全微分【微積分】](../../14calculus/05/05_010.md){ .related__link }</li>
</ul>
</section>

## 一般化座標とラグランジアン

解析力学の出発点では，まず複雑な拘束条件を外側から無理に解くのをやめて，系が実際に動ける自由度の数だけ独立な変数を用意します。これを**一般化座標** $q = (q_1, \dots, q_n)$ と呼びます。たとえば傾角 $\alpha$ の滑らかな斜面上を動く質点では，直交座標 $(x, y)$ のあいだに $x\sin\alpha + y\cos\alpha = 0$ という拘束があるため自由度は1です。斜面に沿った距離 $s$ だけを座標にとれば，斜面の拘束条件は最初から座標の選び方の中に織り込まれます。

次に，運動エネルギー $T$ とポテンシャルエネルギー $U$ の差で定義されるスカラー関数**ラグランジアン** $L(q, \dot{q}, t) = T - U$ を作り，次の**オイラー・ラグランジュ方程式**に当てはめます。

$$
\frac{\mathrm{d}}{\mathrm{d}t}\left(\frac{\partial L}{\partial \dot{q}_i}\right) - \frac{\partial L}{\partial q_i} = 0
$$

なぜ $T + U$ ではなく引き算の $T - U$ を使うと運動方程式が出るのかは，1次元のポテンシャル $U(x)$ 中を動く質量 $m$ の質点で確かめるとすぐに納得できます。このとき $L = \dfrac{1}{2}m\dot{x}^2 - U(x)$ なので，各偏微分を計算すると次のようになります。

$$
\begin{aligned}
\frac{\partial L}{\partial \dot{x}} &= m\dot{x} \\
\frac{\partial L}{\partial x} &= -\frac{\mathrm{d}U}{\mathrm{d}x} = F(x)
\end{aligned}
$$

これを上の式へ代入すると $\dfrac{\mathrm{d}}{\mathrm{d}t}(m\dot{x}) - F(x) = 0$，すなわちニュートンの運動方程式 $m\ddot{x} = F(x)$ がそのまま出てきます。$L = T - U$ として符号を逆にしておくからこそ，$\dfrac{\partial L}{\partial q}$ が力 $F = -\dfrac{\partial U}{\partial q}$ になり，移項したときに運動量変化と力が正しく釣り合う仕組みです。

しかもこの公式の強みは，直交座標以外の曲がった座標や複数の角度を使っても式のかたちがまったく変わらない点にあります。たとえば図の**平面振り子**と**二重振り子**を考えてみます。

<figure class="problem-figure" markdown>
![一般化座標で表した平面振り子と二重振り子](../../assets/figures/mechanics/10_000-t3-light.svg#only-light)
![一般化座標で表した平面振り子と二重振り子](../../assets/figures/mechanics/10_000-t3-dark.svg#only-dark)
</figure>

平面振り子では棒の長さ $l$ が一定なので，位置は振れ角 $\theta$ だけで決まります。水平・鉛直の座標 $(x, y) = (l\sin\theta, l\cos\theta)$ から速さの2乗は $\dot{x}^2 + \dot{y}^2 = l^2\dot{\theta}^2$ となるため，運動エネルギーと支点基準の位置エネルギーは次のように書けます。

$$
L = T - U = \frac{1}{2}ml^2\dot{\theta}^2 + mgl\cos\theta
$$

あとは $\theta$ と $\dot{\theta}$ で偏微分するだけで，未知の張力を一度も式に出さずに運動方程式 $ml^2\ddot{\theta} + mgl\sin\theta = 0$ が得られます。同様に二重振り子でも，2つの振れ角 $(\theta_1, \theta_2)$ で $T - U$ を書いてそれぞれにオイラー・ラグランジュ方程式を適用すれば，第6章の固有値問題で扱える微小振動の連立方程式まで一直線に導けます。

<div class="tb-box" data-title="ラグランジアンとオイラー・ラグランジュ方程式" markdown>
$$
\begin{aligned}
L(q, \dot{q}, t) &= T - U \\
\frac{\mathrm{d}}{\mathrm{d}t}\left(\frac{\partial L}{\partial \dot{q}_i}\right) - \frac{\partial L}{\partial q_i} &= 0
\end{aligned}
$$

一般化座標 $q_i$ の取り方によらず，同じ形の微分方程式から運動方程式が得られます。
</div>

<div class="textbook-problems" markdown>
- [ラグランジアンの構成](10_010.md)
- [拘束条件と一般化座標](10_030.md)
- [二重振り子の連成振動](10_060.md)
</div>

## ハミルトンの原理と対称性・保存則

オイラー・ラグランジュ方程式がどの一般化座標でも同じ形を保つ理由は，各時刻の瞬間だけを見るのではなく，時刻 $t_1$ から $t_2$ までの**経路全体**を見渡す変分原理から理解できます。

時刻 $t_1$ と $t_2$ の位置を固定したまま，ある試みの軌道 $q(t)$ を考えたとき，各瞬間における $L(q, \dot{q}, t) = T - U$ を時間 $t_1$ から $t_2$ まで積分した量を**作用** $S$ と呼びます。

$$
S = \int_{t_1}^{t_2} L(q, \dot{q}, t)\,\mathrm{d}t
$$

たとえば上に投げ上げたボールなら，できるだけゆっくり動いて $T$ を抑えつつ高い場所へ行って $U$ を大きくしたくなりますが，急に高い位置へ行くには最初と最後で速く動かざるを得ず $T$ が増えてしまいます。この $T$ と $U$ の兼ね合いを時間全体で合計したのが作用 $S$ であり，両端の条件 $\delta q(t_1) = \delta q(t_2) = 0$ を保ったまま実際の運動軌道 $q(t)$ のまわりで軌道をわずかに $\delta q(t)$ だけずらしても作用 $S$ の1次の変化 $\delta S$ が $0$ になるという法則が**ハミルトンの原理**です。

<figure class="problem-figure" markdown>
![両端を固定した軌道の微小変分](../../assets/figures/mechanics/10_000-t1-light.svg#only-light)
![両端を固定した軌道の微小変分](../../assets/figures/mechanics/10_000-t1-dark.svg#only-dark)
</figure>

$$
\delta S = \int_{t_1}^{t_2} \left(\frac{\partial L}{\partial q} - \frac{\mathrm{d}}{\mathrm{d}t}\frac{\partial L}{\partial \dot{q}}\right)\delta q\,\mathrm{d}t = 0
$$

途中の変分 $\delta q(t)$ は両端以外では自由に動かせるため，任意の $\delta q(t)$ に対して積分が $0$ になるには括弧の中身が恒等的に $0$ でなければならず，ここからオイラー・ラグランジュ方程式が必然的に導かれます。しかも作用積分 $S$ 自体は座標系を変えただけでは値が変わらないスカラーなので，この導出法によってどの座標を選んでも方程式の形が不変であることも同時に保証されます。

<aside class="rigor-note" data-summary="作用の変分から部分積分でオイラー・ラグランジュ方程式を出す計算を見る" markdown>
軌道 $q(t)$ を $q(t) + \delta q(t)$ に変えると速度も $\delta\dot{q} = \dfrac{\mathrm{d}}{\mathrm{d}t}(\delta q)$ を用いて $\dot{q}(t) + \delta\dot{q}(t)$ に変わるため，作用の1次の変化 $\delta S$ は次のようになります。

$$
\delta S = \int_{t_1}^{t_2} \left(\frac{\partial L}{\partial q}\delta q + \frac{\partial L}{\partial \dot{q}}\frac{\mathrm{d}(\delta q)}{\mathrm{d}t}\right)\mathrm{d}t
$$

第2項に部分積分を施すと，境界項 $\left[\dfrac{\partial L}{\partial \dot{q}}\delta q\right]_{t_1}^{t_2}$ は両端の条件 $\delta q(t_1) = \delta q(t_2) = 0$ により消え，残りの項を $\delta q$ でくくることができます。

$$
\delta S = \int_{t_1}^{t_2} \left(\frac{\partial L}{\partial q} - \frac{\mathrm{d}}{\mathrm{d}t}\frac{\partial L}{\partial \dot{q}}\right)\delta q\,\mathrm{d}t = 0
$$
</aside>

またラグランジュ形式では，**拘束力そのものを求めたい場合**と**保存則を見つけたい場合**の2つの扱いも明快に整理されます。垂直抗力や張力の大きさを知りたいときは，あえて直交座標 $(x, y)$ を残したまま拘束条件 $f(x, y) = 0$ に**未定乗数** $\lambda$ を掛けて右辺へ $\lambda\dfrac{\partial f}{\partial q_i}$ を添えると，運動方程式と拘束力が同時に求まります。一方，極座標の角度 $\theta$ のようにラグランジアンの中に座標 $q_k$ 自体が含まれないとき，すなわち $\dfrac{\partial L}{\partial q_k} = 0$ のとき，その $q_k$ を**循環座標**と呼びます。このときオイラー・ラグランジュ方程式は $\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\partial L}{\partial \dot{q}_k}\right) = 0$ となるため，対応する**一般化運動量** $p_k = \dfrac{\partial L}{\partial \dot{q}_k}$ が時間によらず保存することが式を一目見るだけでわかります。たとえば中心力場の $L = \dfrac{1}{2}m(\dot{r}^2 + r^2\dot{\theta}^2) - U(r)$ では $\theta$ が循環座標なので，第7章で導いた角運動量 $p_\theta = mr^2\dot{\theta}$ の保存則が直ちに出てきます。

<div class="textbook-problems" markdown>
- [オイラー・ラグランジュ方程式](10_020.md)
- [ラグランジュ未定乗数法](10_040.md)
- [循環座標と保存量](10_050.md)
</div>

## ハミルトン形式と位相空間

ラグランジュ形式は2階の微分方程式を扱いますが，変数には位置 $q$ とその時間微分 $\dot{q}$ が入っているため，初期時刻に位置と速度の両方を決めて初めて次の状態が決まるという時間発展の対称性が表に見えにくい面があります。そこで速度 $\dot{q}_i$ の代わりに一般化運動量 $p_i = \dfrac{\partial L}{\partial \dot{q}_i}$ を独立変数に据え直す**ルジャンドル変換**を行い，新しい関数**ハミルトニアン** $H(q, p, t)$ を定義します。

$$
H(q, p, t) = \sum_{i=1}^n p_i\dot{q}_i - L(q, \dot{q}, t)
$$

ここで右辺に現れる $\dot{q}_i$ は，定義式 $p_i = \dfrac{\partial L}{\partial \dot{q}_i}$ を逆に解いて $q$ と $p$ の関数で書き直しておきます。たとえば1次元の質点 $L = \dfrac{1}{2}m\dot{x}^2 - U(x)$ では $p = m\dot{x}$ すなわち $\dot{x} = p/m$ なので，代入すると $H(x, p) = \dfrac{p^2}{2m} + U(x)$ となり，運動エネルギーとポテンシャルエネルギーの和という全エネルギーの形そのものが現れます。

$q$ と $p$ を対等な独立変数とみなして $H$ をそれぞれで偏微分すると，2階微分方程式1本が1階微分方程式2本の組である**正準方程式**に書き換わります。

$$
\begin{aligned}
\dot{q}_i &= \frac{\partial H}{\partial p_i} \\
\dot{p}_i &= -\frac{\partial H}{\partial q_i}
\end{aligned}
$$

<aside class="rigor-note" data-summary="ルジャンドル変換の全微分から正準方程式が出る確認を見る" markdown>
$H = \sum_i p_i\dot{q}_i - L(q, \dot{q}, t)$ の全微分をとると，次のようになります。

$$
\begin{aligned}
\mathrm{d}H &= \sum_i \left(\dot{q}_i\,\mathrm{d}p_i + p_i\,\mathrm{d}\dot{q}_i - \frac{\partial L}{\partial q_i}\,\mathrm{d}q_i - \frac{\partial L}{\partial \dot{q}_i}\,\mathrm{d}\dot{q}_i\right) - \frac{\partial L}{\partial t}\,\mathrm{d}t \\
&= \sum_i \left(\dot{q}_i\,\mathrm{d}p_i - \dot{p}_i\,\mathrm{d}q_i\right) - \frac{\partial L}{\partial t}\,\mathrm{d}t
\end{aligned}
$$

$p_i = \dfrac{\partial L}{\partial \dot{q}_i}$ により $\mathrm{d}\dot{q}_i$ の係数が相殺し，さらにオイラー・ラグランジュ方程式より $\dfrac{\partial L}{\partial q_i} = \dot{p}_i$ となるため，$\mathrm{d}q_i$ と $\mathrm{d}p_i$ の係数を比べるだけで正準方程式が得られます。
</aside>

1階の連立方程式に書き換える最大の利点は，$(q, p)$ を座標軸にとった空間，すなわち**位相空間**の中で今どこにいてどのくらいの勢いをもっているかがただ1つの代表点で表され，その点の次の瞬間の向きと速さが $(\dot{q}, \dot{p})$ で一意に決まる点にあります。

たとえば1次元調和振動子 $H(x, p) = \dfrac{p^2}{2m} + \dfrac{1}{2}kx^2 = E$ では，エネルギー一定の軌道は楕円を描き，$p > 0$ で $\dot{x} = p/m > 0$，$x > 0$ で $\dot{p} = -kx < 0$ となる正準方程式の符号から，代表点がエネルギーごとに決まった楕円上を時計回りに回ることが一目で読み取れます。

<figure class="problem-figure" markdown>
![調和振動子の位相空間軌道](../../assets/figures/mechanics/10_000-t2-light.svg#only-light)
![調和振動子の位相空間軌道](../../assets/figures/mechanics/10_000-t2-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [ルジャンドル変換とハミルトニアン](10_070.md)
- [正準方程式](10_080.md)
- [位相空間と軌道](10_090.md)
</div>

## ポアソン括弧と正準変換

位相空間の上で任意の物理量 $A(q, p, t)$ が時間とともにどう変化するかを合成関数の微分で書き出し，そこに正準方程式 $\dot{q}_i = \dfrac{\partial H}{\partial p_i}$，$\dot{p}_i = -\dfrac{\partial H}{\partial q_i}$ を代入してみます。

$$
\frac{\mathrm{d}A}{\mathrm{d}t} = \frac{\partial A}{\partial t} + \sum_{i=1}^n \left(\frac{\partial A}{\partial q_i}\frac{\partial H}{\partial p_i} - \frac{\partial A}{\partial p_i}\frac{\partial H}{\partial q_i}\right)
$$

ここで右辺の和の組は物理において頻繁に現れるため，2つの関数 $f, g$ に対して反対称な演算**ポアソン括弧** $\{f, g\}$ としてまとめておきます。

$$
\{f, g\} = \sum_{i=1}^n \left(\frac{\partial f}{\partial q_i}\frac{\partial g}{\partial p_i} - \frac{\partial f}{\partial p_i}\frac{\partial g}{\partial q_i}\right)
$$

するとあらゆる物理量の時間発展は $\dfrac{\mathrm{d}A}{\mathrm{d}t} = \dfrac{\partial A}{\partial t} + \{A, H\}$ という1行の式に集約され，時間を陽に含まない物理量 $A(q, p)$ が保存量である条件も $\{A, H\} = 0$ と言い換えられます。さらに基本変数のあいだには $\{q_i, p_j\} = \delta_{ij}$ が成り立ち，この関係はそのまま量子力学で演算子の交換関係 $[\hat{q}_i, \hat{p}_j] = i\hbar\delta_{ij}$ へと置き換わる対応の橋渡しになります。

またラグランジュ形式では座標 $q$ だけの変換しか許されませんでしたが，ハミルトン形式では $(q, p)$ が対等なので，運動量も含めて混ぜ合わせた変数変換 $(q, p) \to (Q, P)$ を行うことができます。変換後も同じ形の正準方程式 $\dot{Q} = \dfrac{\partial H'}{\partial P}$，$\dot{P} = -\dfrac{\partial H'}{\partial Q}$ が成り立つような変換を**正準変換**と呼び，1自由度なら $\{Q, P\}_{q,p} = 1$ を保つ条件で判定できます。とくに新しいハミルトニアンが $0$ になって新変数 $Q, P$ が定数になってしまうような正準変換の母関数 $S(q, E, t)$ を求めれば，古典力学の軌道問題を偏微分方程式である**ハミルトン・ヤコビ方程式**へ帰着させることができ，ここから古典的な軌道と波動関数の位相が結びつきます。

<div class="tb-box" data-title="正準方程式とポアソン括弧" markdown>
$$
\begin{aligned}
\dot{q}_i &= \frac{\partial H}{\partial p_i} \\
\dot{p}_i &= -\frac{\partial H}{\partial q_i} \\
\frac{\mathrm{d}A}{\mathrm{d}t} &= \frac{\partial A}{\partial t} + \{A, H\}
\end{aligned}
$$

時間を陽に含まない物理量 $A(q, p)$ は $\{A, H\} = 0$ のときに保存量となり，基本変数は $\{q_i, p_j\} = \delta_{ij}$ を満たします。
</div>

<div class="textbook-problems" markdown>
- [ポアソン括弧](10_100.md)
- [正準変換](10_110.md)
- [ハミルトン・ヤコビ方程式](10_120.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[支点が振動する振り子【力学・総合問題】](../11/11_930.md){ .related__link }</li>
<li markdown>[東大理物 令和6年度 第1問：倒立調和振動子とスクイーズド状態【院試過去問】](../../pastexam/todai-ributsu/R6_1.md){ .related__link }</li>
<li markdown>[第2章 シュレーディンガー方程式と固有値問題【量子力学】](../../04quantum_mechanics/02/00_textbook.md){ .related__link }</li>
</ul>
</section>
