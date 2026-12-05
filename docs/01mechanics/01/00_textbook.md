---
type: textbook
---

# 運動学と座標系の基本事項

高校の物理では，等加速度直線運動や等速円運動のように，力の条件ごとに決まった公式を使っていました。ただ，ばねの力や空気抵抗のように時刻や位置によって力が変わる運動では，定数の公式をそのまま当てはめることができません。

大学では，位置・速度・加速度の関係を最初から微分と積分で結びつけておきます。こうしておくと，力が一定の場合も変化する場合も同じ手順で式を立てて解けるようになります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[合成関数と逆関数の微分【微積分】](../../14calculus/03/03_010.md){ .related__link }</li>
<li markdown>[置換積分と部分積分【微積分】](../../14calculus/04/04_010.md){ .related__link }</li>
<li markdown>[変数分離形【微分方程式】](../../08differential_equations/01/01_010.md){ .related__link }</li>
</ul>
</section>

## 位置・速度・加速度の定義と微積分

一直線上を動く質点の時刻 $t$ における位置を $x(t)$ と書きます。短い時間 $\Delta t$ のあいだの位置の変化を $\Delta t$ で割って極限をとったものが速度 $v(t)$ です。同じように，速度の変化の割合をとったものが加速度 $a(t)$ になります。

$$
\begin{aligned}
v(t) &= \frac{\mathrm{d}x}{\mathrm{d}t} \\
a(t) &= \frac{\mathrm{d}v}{\mathrm{d}t} = \frac{\mathrm{d}^2 x}{\mathrm{d}t^2}
\end{aligned}
$$

微分でつないでおく利点は，逆向きの計算がそのまま積分になることです。次の章で学ぶ運動方程式 $ma = F$ を立てると加速度 $a(t)$ が決まるため，時刻で1回積分すれば速度 $v(t)$ が求まり，もう1回積分すれば位置 $x(t)$ が求まります。

<figure class="problem-figure" markdown>
![速度のグラフと変位の積分](../../assets/figures/mechanics/01_000-t1-light.svg#only-light)
![速度のグラフと変位の積分](../../assets/figures/mechanics/01_000-t1-dark.svg#only-dark)
</figure>

$$
\begin{aligned}
v(t) &= v(t_0) + \int_{t_0}^{t} a(t')\,\mathrm{d}t' \\
x(t) &= x(t_0) + \int_{t_0}^{t} v(t')\,\mathrm{d}t'
\end{aligned}
$$

グラフでいえば，$v(t)$ の下にできる面積が変位 $\Delta x$ です。実際に加速度が定数 $a(t') = a_0$ の場合を $t_0 = 0$，$x(0) = x_0$，$v(0) = v_0$ として積分すると，高校の公式が出てきます。

$$
\begin{aligned}
v(t) &= v_0 + \int_{0}^{t} a_0\,\mathrm{d}t' \\
&= v_0 + a_0 t
\end{aligned}
$$

$$
\begin{aligned}
x(t) &= x_0 + \int_{0}^{t} (v_0 + a_0 t')\,\mathrm{d}t' \\
&= x_0 + v_0 t + \frac{1}{2}a_0 t^2
\end{aligned}
$$

時間を含まない公式 $v^2 - v_0^2 = 2a_0\Delta x$ も，合成関数の微分で変数 $t$ を消すだけで得られます。

<aside class="rigor-note" data-summary="高校の公式 v² - v₀² = 2a₀Δx の導出を見る" markdown>
速度を位置 $x$ の関数とみなすと，加速度 $a = \dfrac{\mathrm{d}v}{\mathrm{d}t}$ は合成関数の微分を使って次のように書き換えることができます。

$$
\begin{aligned}
a &= \frac{\mathrm{d}v}{\mathrm{d}t} \\
&= \frac{\mathrm{d}v}{\mathrm{d}x}\frac{\mathrm{d}x}{\mathrm{d}t} \\
&= v\frac{\mathrm{d}v}{\mathrm{d}x} \\
&= \frac{\mathrm{d}}{\mathrm{d}x}\left(\frac{1}{2}v^2\right)
\end{aligned}
$$

両辺を $x_0$ から $x$ まで積分します。

$$
\frac{1}{2}v^2 - \frac{1}{2}v_0^2 = \int_{x_0}^{x} a\,\mathrm{d}x'
$$

一定の加速度 $a = a_0$ を代入すれば $v^2 - v_0^2 = 2a_0(x - x_0)$ になります。のちに第3章で学ぶ運動エネルギーと仕事の定理も同じ変形から得られます。
</aside>

<div class="tb-box" data-title="1次元の位置・速度・加速度" markdown>
$$
\begin{aligned}
v(t) &= \frac{\mathrm{d}x}{\mathrm{d}t} \\
a(t) &= \frac{\mathrm{d}v}{\mathrm{d}t} = \frac{\mathrm{d}^2 x}{\mathrm{d}t^2}
\end{aligned}
$$

$$
\begin{aligned}
v(t) &= v(t_0) + \int_{t_0}^{t} a(t')\,\mathrm{d}t' \\
x(t) &= x(t_0) + \int_{t_0}^{t} v(t')\,\mathrm{d}t'
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [等加速度運動の一般解](01_010.md)
- [相対運動と相対速度](01_020.md)
- [放物運動と到達距離](01_050.md)
</div>

## 平面極座標での速度と加速度

平面上の運動をすべてデカルト座標 $(x, y)$ で追うと，円運動や惑星運動のように中心からの距離が大事な問題では $x$ と $y$ が三角関数で絡み合って計算が煩雑になります。そこで原点からの距離 $r$ と角度 $\theta$ を使う**平面極座標** $(r, \theta)$ に乗り換えます。たとえば円運動では $r = R$ が一定になるため，動く変数が $\theta$ だけになります。

極座標では，動径方向を向く単位ベクトル $\boldsymbol{e}_r$ と反時計回りに $\theta$ が増える向きを向く単位ベクトル $\boldsymbol{e}_\theta$ を用います。

$$
\begin{aligned}
\boldsymbol{e}_r &= \boldsymbol{i}\cos\theta + \boldsymbol{j}\sin\theta \\
\boldsymbol{e}_\theta &= -\boldsymbol{i}\sin\theta + \boldsymbol{j}\cos\theta
\end{aligned}
$$

ここで困りやすいのが，単位ベクトルの向きです。$\boldsymbol{i}$ と $\boldsymbol{j}$ は空間に固定されていますが，$\boldsymbol{e}_r$ と $\boldsymbol{e}_\theta$ は質点が動くと向きが回転します。そのため位置ベクトル $\boldsymbol{r} = r\boldsymbol{e}_r$ を時間微分するときは，$\boldsymbol{e}_r$ と $\boldsymbol{e}_\theta$ の時間微分も計算しておく必要があります。

$$
\begin{aligned}
\frac{\mathrm{d}\boldsymbol{e}_r}{\mathrm{d}t} &= \frac{\mathrm{d}\boldsymbol{e}_r}{\mathrm{d}\theta}\frac{\mathrm{d}\theta}{\mathrm{d}t} \\
&= (-\boldsymbol{i}\sin\theta + \boldsymbol{j}\cos\theta)\dot{\theta} \\
&= \dot{\theta}\,\boldsymbol{e}_\theta
\end{aligned}
$$

$$
\begin{aligned}
\frac{\mathrm{d}\boldsymbol{e}_\theta}{\mathrm{d}t} &= \frac{\mathrm{d}\boldsymbol{e}_\theta}{\mathrm{d}\theta}\frac{\mathrm{d}\theta}{\mathrm{d}t} \\
&= (-\boldsymbol{i}\cos\theta - \boldsymbol{j}\sin\theta)\dot{\theta} \\
&= -\dot{\theta}\,\boldsymbol{e}_r
\end{aligned}
$$

下の図で角度 $\theta$ や角速度 $\dot{\theta}$ と動径速度 $\dot{r}$ を動かすと，基底ベクトルの回転に伴って速度や向心加速度の向きがどう現れるかを確かめることができます。

<div class="tb-widget" data-tb-widget="polar-kinematics"></div>

これらを使って $\boldsymbol{r} = r\boldsymbol{e}_r$ を時間 $t$ で微分します。まず速度ベクトル $\boldsymbol{v}$ を求めます。

$$
\begin{aligned}
\boldsymbol{v} &= \frac{\mathrm{d}}{\mathrm{d}t}(r\boldsymbol{e}_r) \\
&= \dot{r}\,\boldsymbol{e}_r + r\frac{\mathrm{d}\boldsymbol{e}_r}{\mathrm{d}t} \\
&= \dot{r}\,\boldsymbol{e}_r + r\dot{\theta}\,\boldsymbol{e}_\theta
\end{aligned}
$$

もう一度時間 $t$ で微分すると加速度ベクトル $\boldsymbol{a}$ が得られます。第1項と第2項のそれぞれに積の微分を使います。

$$
\begin{aligned}
\boldsymbol{a} &= \frac{\mathrm{d}}{\mathrm{d}t}\left(\dot{r}\,\boldsymbol{e}_r + r\dot{\theta}\,\boldsymbol{e}_\theta\right) \\
&= \ddot{r}\,\boldsymbol{e}_r + \dot{r}\frac{\mathrm{d}\boldsymbol{e}_r}{\mathrm{d}t} + \dot{r}\dot{\theta}\,\boldsymbol{e}_\theta + r\ddot{\theta}\,\boldsymbol{e}_\theta + r\dot{\theta}\frac{\mathrm{d}\boldsymbol{e}_\theta}{\mathrm{d}t} \\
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

ここで単位ベクトルの時間微分は $\dfrac{\mathrm{d}\boldsymbol{e}_r}{\mathrm{d}t} = \dot{\theta}\,\boldsymbol{e}_\theta$，$\dfrac{\mathrm{d}\boldsymbol{e}_\theta}{\mathrm{d}t} = -\dot{\theta}\,\boldsymbol{e}_r$ です。
</div>

<div class="textbook-problems" markdown>
- [円運動の速度と加速度](01_040.md)
- [極座標における速度と加速度](01_030.md)
</div>

## 拘束条件

滑車や糸で結ばれた複数の物体では，位置や速度が互いに独立ではありません。このような動きの制限を**拘束条件**といいます。

動滑車が複数絡む問題では，どの物体がどれだけ動くかを頭の中だけで追うと符号や係数を見落としやすくなります。そこで図のように固定された天井を基準 $x = 0$ にして下向きに座標軸をとり，各物体の位置 $x_1, x_2$ を使って糸の長さの合計が一定という式を書きます。

<figure class="problem-figure" markdown>
![定滑車と動滑車による拘束条件](../../assets/figures/mechanics/01_000-t2-light.svg#only-light)
![定滑車と動滑車による拘束条件](../../assets/figures/mechanics/01_000-t2-dark.svg#only-dark)
</figure>

たとえばこの配置なら $x_1 + 2x_2 = \text{const.}$ と書けるため，時間 $t$ で2回微分すると $\ddot{x}_1 + 2\ddot{x}_2 = 0$ となり，運動方程式を立てる前の段階で加速度どうしの関係式を確実に得ることができます。

<div class="textbook-problems" markdown>
- [拘束条件つき運動](01_060.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[極座標での速度と加速度【ベクトル解析】](../../09vector_analysis/01/01_040.md){ .related__link }</li>
<li markdown>[穴を通した糸で結ばれた2質点の運動【力学・総合問題】](../11/11_910.md){ .related__link }</li>
</ul>
</section>
