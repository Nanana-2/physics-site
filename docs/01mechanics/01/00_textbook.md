---
type: textbook
---

# 運動学と座標系の基本事項

高校の物理では，等加速度直線運動や等速円運動のように，力の条件ごとに決まった公式を使っていました。ただ，時刻や位置で力が変わるばねや空気抵抗の運動には，定数の公式を使えません。

大学では，まず位置・速度・加速度の関係を微分の極限と積分で定義しておきます。さらに運動の対称性に合わせて便利な座標系を選べるようにしておくと，どんな力が働く場合でも同じ手順で式を立てて解くことができます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[合成関数と逆関数の微分【微積分】](../../14calculus/03/03_010.md){ .related__link }</li>
<li markdown>[置換積分と部分積分【微積分】](../../14calculus/04/04_010.md){ .related__link }</li>
<li markdown>[変数分離形【微分方程式】](../../08differential_equations/01/01_010.md){ .related__link }</li>
</ul>
</section>

## 位置・速度・加速度の定義と微積分

時刻 $t$ における質点の位置ベクトルを $\boldsymbol{r}(t)$ と書きます。時刻が $t$ から $t + \Delta t$ へ少し進むと，位置ベクトルは $\Delta\boldsymbol{r} = \boldsymbol{r}(t + \Delta t) - \boldsymbol{r}(t)$ だけ変化します。

この変位 $\Delta\boldsymbol{r}$ を経過時間 $\Delta t$ で割り，$\Delta t \to 0$ の極限をとったものが**速度** $\boldsymbol{v}(t)$ です。同じように，速度の変化 $\Delta\boldsymbol{v} = \boldsymbol{v}(t + \Delta t) - \boldsymbol{v}(t)$ を $\Delta t$ で割って極限をとったものが**加速度** $\boldsymbol{a}(t)$ になります。

$$
\begin{aligned}
\boldsymbol{v}(t) &= \lim_{\Delta t \to 0} \frac{\boldsymbol{r}(t + \Delta t) - \boldsymbol{r}(t)}{\Delta t} \\
&= \frac{d\boldsymbol{r}}{dt} \\
\boldsymbol{a}(t) &= \lim_{\Delta t \to 0} \frac{\boldsymbol{v}(t + \Delta t) - \boldsymbol{v}(t)}{\Delta t} \\
&= \frac{d\boldsymbol{v}}{dt} \\
&= \frac{d^2\boldsymbol{r}}{dt^2}
\end{aligned}
$$

<figure class="problem-figure" markdown>
![位置の変化Δrによる速度の定義と速度の変化Δv](../../assets/figures/mechanics/01_000-t3-light.svg#only-light)
![位置の変化Δrによる速度の定義と速度の変化Δv](../../assets/figures/mechanics/01_000-t3-dark.svg#only-dark)
</figure>

時間幅 $\Delta t$ を小さくするにつれて，2点を結ぶ割線 $\Delta\boldsymbol{r}$ は軌道の接線に近づいていきます。そのため速度ベクトル $\boldsymbol{v}(t)$ はつねに軌道の接線方向を向き，その大きさ $|\boldsymbol{v}(t)|$ が速さになります。

一方，加速度 $\boldsymbol{a}(t)$ は速度ベクトルの変化率です。したがって速さ $|\boldsymbol{v}|$ が一定であっても，進む向きが曲がれば $\Delta\boldsymbol{v} \neq \boldsymbol{0}$ となり，軌道の内側へ向かう加速度が生じます。

一直線上を動く運動では成分 $x(t)$ だけを取り出せばよく，$v(t) = \dfrac{dx}{dt}$，$a(t) = \dfrac{dv}{dt} = \dfrac{d^2 x}{dt^2}$ となります。微分でつないでおく利点は，逆向きの計算がそのまま積分になることです。

次の章で学ぶ運動方程式から加速度 $a(t)$ が決まれば，時刻で1回積分して速度 $v(t)$ を求め，もう1回積分して位置 $x(t)$ を求められます。

<figure class="problem-figure" markdown>
![速度のグラフと変位の積分](../../assets/figures/mechanics/01_000-t1-light.svg#only-light)
![速度のグラフと変位の積分](../../assets/figures/mechanics/01_000-t1-dark.svg#only-dark)
</figure>

$$
\begin{aligned}
v(t) &= v(t_0) + \int_{t_0}^{t} a(t')\,dt' \\
x(t) &= x(t_0) + \int_{t_0}^{t} v(t')\,dt'
\end{aligned}
$$

グラフでいえば，$v(t)$ のグラフと時間軸の間の符号付きの面積が変位 $\Delta x$ です。実際に加速度が定数 $a(t') = a_0$ の場合を $t_0 = 0$，$x(0) = x_0$，$v(0) = v_0$ として積分すると，高校の公式が出てきます。

$$
\begin{aligned}
v(t) &= v_0 + \int_{0}^{t} a_0\,dt' \\
&= v_0 + a_0 t
\end{aligned}
$$

$$
\begin{aligned}
x(t) &= x_0 + \int_{0}^{t} (v_0 + a_0 t')\,dt' \\
&= x_0 + v_0 t + \frac{1}{2}a_0 t^2
\end{aligned}
$$

時間を含まない公式 $v^2 - v_0^2 = 2a_0\Delta x$ も，合成関数の微分で変数 $t$ を消すだけで得られます。

<aside class="rigor-note" data-summary="高校の公式 v² - v₀² = 2a₀Δx の導出を見る" markdown>
速度を位置 $x$ の関数とみなすと，加速度 $a = \dfrac{dv}{dt}$ は合成関数の微分を使って次のように書き換えることができます。

$$
\begin{aligned}
a &= \frac{dv}{dt} \\
&= \frac{dv}{dx}\frac{dx}{dt} \\
&= v\frac{dv}{dx} \\
&= \frac{d}{dx}\left(\frac{1}{2}v^2\right)
\end{aligned}
$$

両辺を $x_0$ から $x$ まで積分します。

$$
\frac{1}{2}v^2 - \frac{1}{2}v_0^2 = \int_{x_0}^{x} a\,dx'
$$

一定の加速度 $a = a_0$ を代入すれば $v^2 - v_0^2 = 2a_0(x - x_0)$ になります。のちに第3章で学ぶ運動エネルギーと仕事の定理も同じ変形から得られます。
</aside>

<div class="tb-box" data-title="位置・速度・加速度の定義と微積分" markdown>
$$
\begin{aligned}
\boldsymbol{v}(t) &= \lim_{\Delta t \to 0}\frac{\boldsymbol{r}(t+\Delta t)-\boldsymbol{r}(t)}{\Delta t} \\
&= \frac{d\boldsymbol{r}}{dt} \\
\boldsymbol{a}(t) &= \lim_{\Delta t \to 0}\frac{\boldsymbol{v}(t+\Delta t)-\boldsymbol{v}(t)}{\Delta t} \\
&= \frac{d\boldsymbol{v}}{dt} \\
&= \frac{d^2\boldsymbol{r}}{dt^2}
\end{aligned}
$$

$$
\begin{aligned}
v(t) &= v(t_0) + \int_{t_0}^{t} a(t')\,dt' \\
x(t) &= x(t_0) + \int_{t_0}^{t} v(t')\,dt'
\end{aligned}
$$
</div>

基本的な微分・積分の計算や相対速度は，次の問題で手を動かして確かめます。

<div class="textbook-problems" markdown>
- [等加速度運動の一般解](01_010.md)
- [相対運動と相対速度](01_020.md)
- [放物運動と到達距離](01_050.md)
- [拘束条件つき運動](01_060.md)
</div>

## 座標系の選び方と平面極座標

空間の中の点の位置を表す方法は1通りではありません。座標系は位置を説明するために人間が便宜上設定するものなので，問題の対称性や軌道に合わせて最も説明しやすい系を選ぶのが基本です。

たとえば平面上の運動をすべてデカルト座標 $(x, y)$ で追うと，円運動や惑星運動のように中心からの距離が大事な問題では $x$ と $y$ が三角関数で絡み合って計算が煩雑になります。そこで原点からの距離 $r$ と角度 $\theta$ を使う**平面極座標** $(r, \theta)$ に乗り換えます。

たとえば円運動では $r = R$ が一定になるため，動く変数が $\theta$ だけになります。極座標では，動径方向を向く単位ベクトル $\boldsymbol{e}_r$ と反時計回りに $\theta$ が増える向きを向く単位ベクトル $\boldsymbol{e}_\theta$ を用います。

$$
\begin{aligned}
\boldsymbol{e}_r &= \boldsymbol{i}\cos\theta + \boldsymbol{j}\sin\theta \\
\boldsymbol{e}_\theta &= -\boldsymbol{i}\sin\theta + \boldsymbol{j}\cos\theta
\end{aligned}
$$

ここで困りやすいのが，単位ベクトルの向きです。$\boldsymbol{i}$ と $\boldsymbol{j}$ は空間に固定されていますが，$\boldsymbol{e}_r$ と $\boldsymbol{e}_\theta$ は質点が動くと向きが回転します。

そのため位置ベクトル $\boldsymbol{r} = r\boldsymbol{e}_r$ を時間微分するときは，$\boldsymbol{e}_r$ と $\boldsymbol{e}_\theta$ の時間微分も計算しておく必要があります。

$$
\begin{aligned}
\frac{d\boldsymbol{e}_r}{dt} &= \frac{d\boldsymbol{e}_r}{d\theta}\frac{d\theta}{dt} \\
&= (-\boldsymbol{i}\sin\theta + \boldsymbol{j}\cos\theta)\dot{\theta} \\
&= \dot{\theta}\,\boldsymbol{e}_\theta
\end{aligned}
$$

$$
\begin{aligned}
\frac{d\boldsymbol{e}_\theta}{dt} &= \frac{d\boldsymbol{e}_\theta}{d\theta}\frac{d\theta}{dt} \\
&= (-\boldsymbol{i}\cos\theta - \boldsymbol{j}\sin\theta)\dot{\theta} \\
&= -\dot{\theta}\,\boldsymbol{e}_r
\end{aligned}
$$

下の図で角度 $\theta$ や角速度 $\dot{\theta}$ と動径速度 $\dot{r}$ を動かすと，基底ベクトルの回転に伴って速度や向心加速度の向きがどう現れるかを確かめることができます。

<div class="tb-widget" data-tb-widget="polar-kinematics"></div>

これらを使って $\boldsymbol{r} = r\boldsymbol{e}_r$ を時間 $t$ で微分します。まず速度ベクトル $\boldsymbol{v}$ を求めます。

$$
\begin{aligned}
\boldsymbol{v} &= \frac{d}{dt}(r\boldsymbol{e}_r) \\
&= \dot{r}\,\boldsymbol{e}_r + r\frac{d\boldsymbol{e}_r}{dt} \\
&= \dot{r}\,\boldsymbol{e}_r + r\dot{\theta}\,\boldsymbol{e}_\theta
\end{aligned}
$$

もう一度時間 $t$ で微分すると加速度ベクトル $\boldsymbol{a}$ が得られます。第1項と第2項のそれぞれに積の微分を使います。

$$
\begin{aligned}
\boldsymbol{a} &= \frac{d}{dt}\left(\dot{r}\,\boldsymbol{e}_r + r\dot{\theta}\,\boldsymbol{e}_\theta\right) \\
&= \ddot{r}\,\boldsymbol{e}_r + \dot{r}\frac{d\boldsymbol{e}_r}{dt} + \dot{r}\dot{\theta}\,\boldsymbol{e}_\theta + r\ddot{\theta}\,\boldsymbol{e}_\theta + r\dot{\theta}\frac{d\boldsymbol{e}_\theta}{dt} \\
&= \ddot{r}\,\boldsymbol{e}_r + \dot{r}\dot{\theta}\,\boldsymbol{e}_\theta + \dot{r}\dot{\theta}\,\boldsymbol{e}_\theta + r\ddot{\theta}\,\boldsymbol{e}_\theta - r\dot{\theta}^2\,\boldsymbol{e}_r \\
&= \left(\ddot{r} - r\dot{\theta}^2\right)\boldsymbol{e}_r + \left(r\ddot{\theta} + 2\dot{r}\dot{\theta}\right)\boldsymbol{e}_\theta
\end{aligned}
$$

この式に $r = R$ かつ $\dot{\theta} = \omega$ を一定として代入すると $\boldsymbol{v} = R\omega\,\boldsymbol{e}_\theta$ および $\boldsymbol{a} = -R\omega^2\,\boldsymbol{e}_r$ が得られ，等速円運動の向心加速度がそのまま出てきます。

<div class="tb-box" data-title="平面極座標の速度と加速度" markdown>
$$
\begin{aligned}
\boldsymbol{v} &= \dot{r}\,\boldsymbol{e}_r + r\dot{\theta}\,\boldsymbol{e}_\theta \\
\boldsymbol{a} &= \left(\ddot{r} - r\dot{\theta}^2\right)\boldsymbol{e}_r + \left(r\ddot{\theta} + 2\dot{r}\dot{\theta}\right)\boldsymbol{e}_\theta
\end{aligned}
$$

ここで単位ベクトルの時間微分は $\dfrac{d\boldsymbol{e}_r}{dt} = \dot{\theta}\,\boldsymbol{e}_\theta$，$\dfrac{d\boldsymbol{e}_\theta}{dt} = -\dot{\theta}\,\boldsymbol{e}_r$ です。
</div>

基底ベクトルの微分から速度や向心加速度を導く計算は，次の2題で練習します。

<div class="textbook-problems" markdown>
- [円運動の速度と加速度](01_040.md)
- [極座標における速度と加速度](01_030.md)
</div>

## 円筒座標と球座標

3次元の運動でも同じように，問題の対称性に合った座標系を選ぶと見通しがよくなります。

回転軸の周りに巻き付くらせん運動や軸対称な問題では，**円筒座標** $(\rho, \varphi, z)$ が便利です。$xy$ 平面の極座標 $(\rho, \varphi)$ に高さ $z$ をそのまま組み合わせた座標系になります。

一方，中心からの距離だけで力が決まる万有引力などの系では**球座標** $(r, \theta, \varphi)$ が向いています。原点からの距離 $r$，$z$ 軸から測った極角 $\theta$，$xy$ 平面内の方位角 $\varphi$ で位置を指定します。

<figure class="problem-figure" markdown>
![円筒座標と球座標の定義](../../assets/figures/mechanics/01_000-t4-light.svg#only-light)
![円筒座標と球座標の定義](../../assets/figures/mechanics/01_000-t4-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="円筒座標・球座標と直交座標の関係" markdown>
円筒座標 $(\rho, \varphi, z)$ は次の式で直交座標と結びつきます。

$$
\begin{aligned}
x &= \rho\cos\varphi \\
y &= \rho\sin\varphi \\
z &= z
\end{aligned}
$$

球座標 $(r, \theta, \varphi)$ は次の式で直交座標と結びつきます。

$$
\begin{aligned}
x &= r\sin\theta\cos\varphi \\
y &= r\sin\theta\sin\varphi \\
z &= r\cos\theta
\end{aligned}
$$
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[極座標での速度と加速度【ベクトル解析】](../../09vector_analysis/01/01_040.md){ .related__link }</li>
<li markdown>[円筒座標の勾配と発散【ベクトル解析】](../../09vector_analysis/03/03_010.md){ .related__link }</li>
<li markdown>[球座標のラプラシアン【ベクトル解析】](../../09vector_analysis/03/03_020.md){ .related__link }</li>
<li markdown>[穴を通した糸で結ばれた2質点の運動【力学・総合問題】](../11/11_910.md){ .related__link }</li>
</ul>
</section>
