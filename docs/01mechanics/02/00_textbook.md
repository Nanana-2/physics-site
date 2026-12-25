---
type: textbook
---

# 運動方程式と力学の基本事項

第1章では，位置ベクトルを微分して速度と加速度を定義し，加速度から積分によって位置をたどる手続きを整理しました。ただ，運動学の式だけでは，物体がどのような加速度をもつかはわかりません。

物体の運動を決める基本法則が**運動方程式**です。

$$
m\frac{d^2\boldsymbol{r}}{dt^2} = \boldsymbol{F}
$$

この式は未知の位置 $\boldsymbol{r}(t)$ の2階微分を含む微分方程式であり，右辺の力 $\boldsymbol{F}$ が時刻 $t$ で変わるのか，速度 $\boldsymbol{v}$ で変わるのか，位置 $\boldsymbol{r}$ で変わるのかによって解き方が変わります。

この章では，垂直抗力や摩擦といった束縛力の扱いから始め，時間で決まる外力と速度に依存する抵抗力の運動方程式を順に整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 運動学と座標系](../01/00_textbook.md){ .related__link }</li>
<li markdown>[変数分離形【微分方程式】](../../08differential_equations/01/01_010.md){ .related__link }</li>
<li markdown>[1階線形微分方程式【微分方程式】](../../08differential_equations/01/01_030.md){ .related__link }</li>
</ul>
</section>

## 運動方程式と束縛力

物体に働く力には，重力やばねの力のようにあらかじめ式で与えられる力と，垂直抗力や糸の張力のように運動の条件からあとで定まる**束縛力**があります。束縛力の大きさは最初から決まっているわけではなく，面から離れない，あるいは糸が伸びないといった拘束条件を満たすように調整されます。

例として，水平面から角度 $\theta$ だけ傾いた粗い斜面上の質量 $m$ の物体を考えます。斜面に沿って下向きに $x$ 軸，斜面に垂直で上向きに $y$ 軸をとると，働く力は重力 $mg$，垂直抗力 $N$，摩擦力 $f$ の3つです。

<figure class="problem-figure" markdown>
![粗い斜面上の物体に働く力と座標軸](../../assets/figures/mechanics/02_000-t2-light.svg#only-light)
![粗い斜面上の物体に働く力と座標軸](../../assets/figures/mechanics/02_000-t2-dark.svg#only-dark)
</figure>

物体は斜面にめり込んだり浮き上がったりしないため，$y$ 方向の加速度はつねに $a_y = 0$ です。$y$ 方向の運動方程式から垂直抗力 $N$ が先に定まります。

$$
0 = N - mg\cos\theta \implies N = mg\cos\theta
$$

垂直抗力 $N$ が求まると，摩擦力の条件も定まります。静止している間の静止摩擦力 $f$ は $mg\sin\theta$ と釣り合う値にとどまり，最大静止摩擦力 $\mu N$ を超える $\tan\theta > \mu$ の条件で初めて滑り出します。

滑り出したあとは動摩擦力 $f = \mu' N$ が働くため，$x$ 方向の運動方程式は次の形になります。

$$
m\frac{d^2 x}{dt^2} = mg\sin\theta - \mu' mg\cos\theta
$$

右辺が定数になるため加速度も一定になり，第1章の積分をそのまま使うことができます。

<div class="tb-box" data-title="運動方程式と束縛力の扱い" markdown>
$$
\begin{aligned}
m\frac{d^2\boldsymbol{r}}{dt^2} &= \boldsymbol{F} \\
m a_y &= 0 \implies N = mg\cos\theta
\end{aligned}
$$

動かない方向の加速度を $0$ とおいて束縛力を先に求め，その値を運動する方向の式へ代入します。
</div>

<div class="textbook-problems" markdown>
- [斜面上の束縛運動と摩擦](02_010.md)
</div>

## 時間で決まる外力と直接積分

外力が時刻 $t$ だけの関数 $\boldsymbol{F}(t)$ として与えられている場合は，運動方程式の右辺に未知の位置や速度が含まれません。そのため第1章の運動学と同じ手順で，時刻 $t$ について2回積分するだけで解を求めることができます。

$$
\begin{aligned}
\boldsymbol{v}(t) &= \boldsymbol{v}(t_0) + \frac{1}{m}\int_{t_0}^{t} \boldsymbol{F}(t')\,dt' \\
\boldsymbol{r}(t) &= \boldsymbol{r}(t_0) + \int_{t_0}^{t} \boldsymbol{v}(t')\,dt'
\end{aligned}
$$

ここで速度の式の両辺を $m$ 倍すると，外力の時間積分である**力積** $\boldsymbol{I}(t)$ が運動量 $\boldsymbol{p} = m\boldsymbol{v}$ の変化に等しい関係が現れます。

$$
\boldsymbol{I}(t) = \int_{t_0}^{t} \boldsymbol{F}(t')\,dt' = m\boldsymbol{v}(t) - m\boldsymbol{v}(t_0)
$$

外力が一定のときだけでなく，徐々に弱まる力や短い時間だけ働く力でも，積分の形に書き下して1回ずつたどる方針は変わりません。この力積と運動量の見方は，第4章で衝突や分裂を扱うときの土台になります。

<div class="textbook-problems" markdown>
- [時間に依存する外力を受ける運動](02_050.md)
</div>

## 速度に依存する抵抗力と終端速度

空気や液体の中を進む物体には，その瞬間の速度 $v$ に応じて強くなる抵抗力が働きます。運動方程式の右辺に未知関数 $v(t)$ が含まれるため，単純に時刻 $t$ で積分することはできません。

このようなときは加速度を $\dfrac{d^2 y}{dt^2}$ ではなく速度の1階微分 $\dfrac{dv}{dt}$ と書きます。すると運動方程式は速度 $v(t)$ の1階微分方程式になり，変数分離法で解くことができます。

まず，比較的ゆっくり動くときに現れる速度比例の抵抗力 $-kv$ を考えます。鉛直下向きを $y$ 軸の正とし，初速度 $v(0) = 0$ で質量 $m$ の物体が落下する場合，運動方程式は次のようになります。

$$
m\frac{dv}{dt} = mg - kv
$$

右辺が $0$ になる速度 $v_\infty = \dfrac{mg}{k}$ をおくと，方程式は $\dfrac{dv}{dt} = \dfrac{k}{m}(v_\infty - v)$ と整理できます。左辺に $v$，右辺に $t$ を集めて積分すると，速度の時間変化が求まります。

$$
\begin{aligned}
\int_0^v \frac{dv'}{v_\infty - v'} &= \int_0^t \frac{k}{m}\,dt' \\
-\ln\frac{v_\infty - v}{v_\infty} &= \frac{k}{m}t
\end{aligned}
$$

両辺の指数関数をとって $v$ について解きます。

$$
v(t) = v_\infty\left(1 - e^{-\frac{k}{m}t}\right)
$$

<figure class="problem-figure" markdown>
![速度比例抵抗を受ける落下での速度変化](../../assets/figures/mechanics/02_000-t1-light.svg#only-light)
![速度比例抵抗を受ける落下での速度変化](../../assets/figures/mechanics/02_000-t1-dark.svg#only-dark)
</figure>

上の図のように，落ち始めの $v \simeq 0$ では抵抗力が小さいため速度は傾き $g$ でほぼ直線的に増えます。時定数 $\tau = \dfrac{m}{k}$ 程度の時間がたつと加速が鈍り，一定の**終端速度** $v_\infty = \dfrac{mg}{k}$ に近づきます。

もう少し速い運動では，抵抗力の大きさが速度の2乗 $kv^2$ に比例するようになります。運動方程式は $m\dfrac{dv}{dt} = mg - kv^2$ となり，加速度 $\dfrac{dv}{dt} = 0$ とおけば終端速度は $v_\infty = \sqrt{\dfrac{mg}{k}}$ と求まります。

この $v_\infty$ を用いて $k = \dfrac{mg}{v_\infty^2}$ と書き換えると，方程式は次のすっきりした形になります。

$$
\frac{dv}{dt} = g\left(1 - \frac{v^2}{v_\infty^2}\right)
$$

ここで $v = v_\infty \tanh\theta$ と置換すると，$dv = v_\infty\,\mathrm{sech}^2\theta\,d\theta$ および $1 - \tanh^2\theta = \mathrm{sech}^2\theta$ によって両辺の $\mathrm{sech}^2\theta$ が約分されます。残る $\dfrac{d\theta}{dt} = \dfrac{g}{v_\infty}$ を $v(0) = 0$ のもとで積分すると，速度が求まります。

$$
v(t) = v_\infty \tanh\left(\frac{gt}{v_\infty}\right)
$$

双曲線正接 $\tanh u$ は $u \ll 1$ で $u$ に近づき，$u \to \infty$ で $1$ に近づきます。そのため速度の2乗に比例する抵抗でも，落ち始めは自由落下 $v \simeq gt$ に一致し，十分時間がたつと終端速度 $v_\infty$ に近づきます。

どちらの抵抗則でも，位置 $y(t)$ が必要なときは得られた $v(t)$ を最後にもう1回時間 $t$ で積分します。また終端速度そのものは微分方程式を解かずに $\dfrac{dv}{dt} = 0$ とおくだけで求めることができます。

<div class="tb-box" data-title="抵抗力と終端速度" markdown>
$$
\begin{aligned}
v(t) &= v_\infty\left(1 - e^{-\frac{k}{m}t}\right) \\
v_\infty &= \frac{mg}{k}
\end{aligned}
$$

2乗抵抗 $m\dfrac{dv}{dt} = mg - kv^2$ では，終端速度は $v_\infty = \sqrt{\dfrac{mg}{k}}$，速度は $v(t) = v_\infty \tanh\left(\dfrac{gt}{v_\infty}\right)$ です。
</div>

<div class="textbook-problems" markdown>
- [速度比例抵抗を受ける落下](02_030.md)
- [二乗抵抗を受ける運動](02_040.md)
</div>

これで時間が変わる外力と速度に依存する抵抗力の運動方程式が一通りそろいました。続く第3章では，ばねや重力のように位置によって変わる力 $\boldsymbol{F}(\boldsymbol{r})$ に対して，仕事とポテンシャルエネルギーを用いた見方を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第3章 仕事とエネルギー保存則](../03/00_textbook.md){ .related__link }</li>
<li markdown>[変数分離形【微分方程式】](../../08differential_equations/01/01_010.md){ .related__link }</li>
<li markdown>[支点が振動する振り子【力学・総合問題】](../11/11_930.md){ .related__link }</li>
</ul>
</section>
