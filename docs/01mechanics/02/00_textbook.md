---
type: textbook
---

# 運動方程式と力学の基本事項

第1章では，位置ベクトルを微分して速度と加速度を定義し，加速度から積分によって位置をたどる手続きを整理しました。ただ，運動学の式だけでは，物体がどのような加速度をもつかはわかりません。

物体の運動を決める基本法則が**運動方程式**です。

$$
m\frac{d^2\boldsymbol{r}}{dt^2} = \boldsymbol{F}
$$

この式は未知の位置 $\boldsymbol{r}(t)$ の2階微分を含む微分方程式であり，右辺の力 $\boldsymbol{F}$ が時刻 $t$ で変わるのか，速度 $\boldsymbol{v}$ で変わるのかに応じて解き方が変わります。

この章では，垂直抗力や摩擦のような束縛力を含む立式から出発し，時間で変わる外力の直接積分，そして速度に比例する抵抗力と2乗に比例する抵抗力の1階微分方程式を順に扱います。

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

具体例として，水平面から角度 $\theta$ だけ傾いた粗い斜面上の質量 $m$ の物体を考えます。斜面に沿って下向きに $x$ 軸，斜面に垂直で上向きに $y$ 軸をとると，働く力は重力 $mg$，垂直抗力 $N$，摩擦力 $f$ の3つです。

<figure class="problem-figure" markdown>
![粗い斜面上の物体に働く力と座標軸](../../assets/figures/mechanics/02_000-t2-light.svg#only-light)
![粗い斜面上の物体に働く力と座標軸](../../assets/figures/mechanics/02_000-t2-dark.svg#only-dark)
</figure>

物体は斜面にめり込んだり浮き上がったりしないため，$y$ 方向の加速度はつねに $a_y = 0$ です。$y$ 方向の運動方程式から垂直抗力 $N$ が次のように定まります。

$$
0 = N - mg\cos\theta \implies N = mg\cos\theta
$$

垂直抗力 $N$ が求まると，摩擦力の条件も定まります。静止している間の静止摩擦力 $f$ は重力の斜面成分 $mg\sin\theta$ と釣り合う値にとどまり，最大静止摩擦力 $\mu N$ を超える $\tan\theta > \mu$ の条件で初めて滑り出します。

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

斜面上の束縛力や摩擦を含む運動の詳しい計算は，下の問題で確かめることができます。

<div class="textbook-problems" markdown>
- [斜面上の束縛運動と摩擦](02_010.md)
</div>

## 時間で決まる外力と直接積分

外力が時刻 $t$ だけの関数 $\boldsymbol{F}(t)$ として与えられている場合は，運動方程式の右辺に未知の位置や速度が含まれません。そのため，第1章の運動学と同じ手順で時刻 $t$ について2回積分するだけで解を求めることができます。

$$
\begin{aligned}
\boldsymbol{v}(t) &= \boldsymbol{v}(t_0) + \frac{1}{m}\int_{t_0}^{t} \boldsymbol{F}(t')\,dt' \\
\boldsymbol{r}(t) &= \boldsymbol{r}(t_0) + \int_{t_0}^{t} \boldsymbol{v}(t')\,dt'
\end{aligned}
$$

ここで速度の式を両辺 $m$ 倍すると，外力の時間積分である**力積** $\boldsymbol{I}(t)$ が運動量 $\boldsymbol{p} = m\boldsymbol{v}$ の変化に等しい関係が現れます。

$$
\boldsymbol{I}(t) = \int_{t_0}^{t} \boldsymbol{F}(t')\,dt' = m\boldsymbol{v}(t) - m\boldsymbol{v}(t_0)
$$

たとえば時刻 $t = 0$ に原点で静止した物体へ，時間とともに弱まる外力 $F(t) = F_0 e^{-kt}$ を加えた場合を考えます。1回目の積分から $v(t) = \dfrac{F_0}{mk}(1 - e^{-kt})$ が得られ，外力が弱まった $t \to \infty$ では一定の速さ $\dfrac{F_0}{mk}$ に近づきます。

時間とともに変化する外力の計算と力積との関係は，下の問題で扱っています。

<div class="textbook-problems" markdown>
- [時間に依存する外力を受ける運動](02_050.md)
</div>

## 速度に比例する抵抗力

空気や液体の中を進む物体では，抵抗力がその瞬間の速度 $v$ に応じて変化します。右辺に未知関数 $v(t)$ が含まれるため，先ほどのように単純に時刻 $t$ で積分することはできません。

このようなときは加速度を $\dfrac{d^2 y}{dt^2}$ ではなく速度の1階微分 $\dfrac{dv}{dt}$ と書きます。すると運動方程式は速度 $v(t)$ についての1階微分方程式になり，変数分離法で解くことができます。

鉛直下向きを $y$ 軸の正とし，質量 $m$ の雨粒が速度に比例する抵抗力 $-kv$ を受けながら落下する場合を考えます。重力が $mg$，抵抗力が $-kv$ であるため，運動方程式は次の形になります。

$$
m\frac{dv}{dt} = mg - kv
$$

まず右辺が $0$ になる速度 $v_\infty = \dfrac{mg}{k}$ をおくと，運動方程式は $\dfrac{dv}{dt} = \dfrac{k}{m}(v_\infty - v)$ と整理できます。左辺に $v$，右辺に $t$ を集めて初速度 $v(0) = 0$ のもとで積分すると，時刻 $t$ の速度が求まります。

$$
\begin{aligned}
\int_0^v \frac{dv'}{v_\infty - v'} &= \int_0^t \frac{k}{m}\,dt' \\
-\ln\frac{v_\infty - v}{v_\infty} &= \frac{k}{m}t
\end{aligned}
$$

両辺の指数関数をとって $v$ について解くと，速度の時間変化が得られます。

$$
v(t) = \frac{mg}{k}\left(1 - e^{-\frac{k}{m}t}\right)
$$

<figure class="problem-figure" markdown>
![速度比例抵抗を受ける落下での速度変化](../../assets/figures/mechanics/02_000-t1-light.svg#only-light)
![速度比例抵抗を受ける落下での速度変化](../../assets/figures/mechanics/02_000-t1-dark.svg#only-dark)
</figure>

上の図のように，落ち始めの $v \simeq 0$ では抵抗力が小さいため速度は傾き $g$ でほぼ直線的に増えます。やがて抵抗力が重力に近づいて加速が鈍り，十分に時間がたつと一定の**終端速度** $v_\infty = \dfrac{mg}{k}$ へ近づきます。

この終端速度 $v_\infty$ は，運動方程式で加速度 $\dfrac{dv}{dt} = 0$ とおくだけでも求めることができます。位置 $y(t)$ が必要なときは，得られた $v(t)$ を最後にもう1回時間 $t$ で積分します。

<div class="tb-box" data-title="速度比例抵抗と終端速度" markdown>
$$
\begin{aligned}
m\frac{dv}{dt} &= mg - kv \\
v(t) &= v_\infty\left(1 - e^{-\frac{k}{m}t}\right) \qquad \left(v_\infty = \frac{mg}{k}\right)
\end{aligned}
$$

速度に依存する力があるときは $v(t)$ の1階微分方程式として解き，位置はそのあとで $v(t)$ を積分して求めます。
</div>

速度比例抵抗のもとでの位置 $y(t)$ までの計算は，下の問題で確かめることができます。

<div class="textbook-problems" markdown>
- [速度比例抵抗を受ける落下](02_030.md)
</div>

## 速度の2乗に比例する抵抗力

もう少し速い落下や車の空気抵抗では，抵抗力の大きさが速度の2乗 $kv^2$ に比例するようになります。この場合も $\dfrac{dv}{dt}$ と書いて変数分離する方針は変わりません。

初速度 $v(0) = 0$ で鉛直下向きに落ちる質量 $m$ の物体について，運動方程式は次のようになります。

$$
m\frac{dv}{dt} = mg - kv^2
$$

加速度 $\dfrac{dv}{dt} = 0$ とおくと終端速度は $v_\infty = \sqrt{\dfrac{mg}{k}}$ となり，同じ抵抗係数 $k$ でも質量 $m$ が大きい物体ほど終端速度が速くなります。この $v_\infty$ を使って $k = \dfrac{mg}{v_\infty^2}$ と書き換えると，運動方程式がすっきりした形になります。

$$
\frac{dv}{dt} = g\left(1 - \frac{v^2}{v_\infty^2}\right)
$$

ここで $v = v_\infty \tanh\theta$ と置換すると，$dv = v_\infty\,\mathrm{sech}^2\theta\,d\theta$ および $1 - \tanh^2\theta = \mathrm{sech}^2\theta$ によって両辺の $\mathrm{sech}^2\theta$ が約分されます。

$$
\frac{d\theta}{dt} = \frac{g}{v_\infty} \implies v(t) = v_\infty \tanh\left(\frac{gt}{v_\infty}\right)
$$

双曲線正接 $\tanh u$ は $u \ll 1$ で $u$ に近づき，$u \to \infty$ で $1$ に近づく関数です。そのため落ち始めは自由落下 $v \simeq gt$ に一致し，時間がたつと終端速度 $v_\infty$ へなめらかに近づきます。

<aside class="rigor-note" data-summary="2乗抵抗における短時間展開と位置 x(t) の漸近形を見る" markdown>
$\tanh u = u - \dfrac{1}{3}u^3 + O(u^5)$ を用いると，落ち始めの速度は次のように展開できます。

$$
v(t) = gt - \frac{kg^2}{3m}t^3 + O(t^5)
$$

$t$ の3次の項が抵抗による最初の遅れを表します。また $v(t)$ を $x(0) = 0$ のもとで積分すると，公式 $\displaystyle\int \tanh\theta\,d\theta = \ln\cosh\theta + C$ から位置が求まります。

$$
x(t) = \frac{v_\infty^2}{g}\ln\cosh\left(\frac{gt}{v_\infty}\right)
$$

$\cosh u \simeq \dfrac{1}{2}e^u$ となる大きな $t$ では，$x(t) \simeq v_\infty t - \dfrac{v_\infty^2}{g}\ln 2$ の直線に近づきます。
</aside>

<div class="tb-box" data-title="速度の2乗に比例する抵抗力" markdown>
$$
\begin{aligned}
m\frac{dv}{dt} &= mg - kv^2 \\
v(t) &= v_\infty \tanh\left(\frac{gt}{v_\infty}\right) \qquad \left(v_\infty = \sqrt{\frac{mg}{k}}\right)
\end{aligned}
$$

終端速度 $v_\infty$ で無次元化して $v = v_\infty\tanh\theta$ とおくと，見通しよく積分することができます。
</div>

2乗抵抗における短時間展開や位置 $x(t)$ の計算は，下の問題で確かめることができます。

<div class="textbook-problems" markdown>
- [二乗抵抗を受ける運動](02_040.md)
</div>

これで時間が変わる外力と速度に依存する抵抗力の運動方程式が一通りそろいました。続く第3章では，ばねや重力のように位置によって変わる力 $F(x)$ に対して，仕事とポテンシャルエネルギーを用いた見方を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第3章 仕事とエネルギー保存則](../03/00_textbook.md){ .related__link }</li>
<li markdown>[変数分離形【微分方程式】](../../08differential_equations/01/01_010.md){ .related__link }</li>
<li markdown>[支点が振動する振り子【力学・総合問題】](../11/11_930.md){ .related__link }</li>
</ul>
</section>
