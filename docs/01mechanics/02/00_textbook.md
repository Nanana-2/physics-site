---
type: textbook
---

# 第2章 運動方程式と力学の基本

第1章では，位置を微分して速度と加速度を定義しました。ただ運動学の式だけでは，物体がこれからどう動くかは決まりません。物体に働く力を与えて加速度を決めるのが**運動方程式**です。

$$
m\frac{\mathrm{d}^2\boldsymbol{r}}{\mathrm{d}t^2} = \boldsymbol{F}
$$

高校までは加速度が一定の場面が中心でしたが，大学では右辺の力 $\boldsymbol{F}$ に応じてこれを微分方程式として解きます。そのとき大切なのは，力には重力やばねの力のようにあらかじめ式が決まっている力と，垂直抗力や張力のように「面から離れない」といった条件からあとで決まる**束縛力**の2種類があることです。この2つを区別して式を立て，力の決まり方に合わせて解いていきます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 運動学と座標系](../01/00_textbook.md){ .related__link }</li>
<li markdown>[変数分離形【微分方程式】](../../08differential_equations/01/01_010.md){ .related__link }</li>
<li markdown>[1階線形微分方程式【微分方程式】](../../08differential_equations/01/01_030.md){ .related__link }</li>
</ul>
</section>

## 束縛力と運動方程式の立て方

たとえば傾角 $\theta$ の粗い斜面の上にある質量 $m$ の物体を考えてみます。斜面に沿って下向きに $x$ 軸，斜面に垂直な上向きに $y$ 軸をとります。物体に働くのは重力 $mg$，斜面からの垂直抗力 $N$，斜面に沿った摩擦力 $f$ の3つです。

<figure class="problem-figure" markdown>
![粗い斜面上の物体に働く力と座標軸](../../assets/figures/mechanics/02_000-t2-light.svg#only-light)
![粗い斜面上の物体に働く力と座標軸](../../assets/figures/mechanics/02_000-t2-dark.svg#only-dark)
</figure>

このうち重力は最初から $mg$ と決まっていますが，垂直抗力 $N$ は勝手に値が決まっているわけではありません。物体が斜面にめり込んだり浮いたりしない条件から，動かない $y$ 方向の加速度が $a_y = 0$ になるように $N$ の大きさが決まります。

$$
0 = N - mg\cos\theta \implies N = mg\cos\theta
$$

垂直抗力 $N$ が定まれば，摩擦力の大きさが決まります。静止している間は $f$ は動き出さないように釣り合うだけの値しかとらず，最大静止摩擦力 $\mu N$ を超えたとき，すなわち $mg\sin\theta > \mu mg\cos\theta$ つまり $\tan\theta > \mu$ になったときに初めて滑り出します。滑り出したあとは動摩擦力 $f = \mu' N$ が働くため，$x$ 方向の運動方程式は次のようになります。

$$
m\frac{\mathrm{d}^2 x}{\mathrm{d}t^2} = mg\sin\theta - \mu' mg\cos\theta
$$

このように「接触して動かない方向の加速度を $0$ とおいて束縛力を決め，それを運動方向の式へ入れる」のが立式の基本です。

また外力が時間だけの関数 $\boldsymbol{F}(t)$ として決まっているときは，右辺が時間 $t$ しか含まないため，第1章と同じようにそのまま時間 $t$ で2回積分するだけで速度と位置が求まります。

$$
\begin{aligned}
\boldsymbol{v}(t) &= \boldsymbol{v}(t_0) + \frac{1}{m}\int_{t_0}^{t} \boldsymbol{F}(t')\,\mathrm{d}t' \\
\boldsymbol{r}(t) &= \boldsymbol{r}(t_0) + \int_{t_0}^{t} \boldsymbol{v}(t')\,\mathrm{d}t'
\end{aligned}
$$

<div class="textbook-problems" markdown>
- [斜面上の束縛運動と摩擦](02_010.md)
- [時間に依存する外力を受ける運動](02_050.md)
</div>

## 速度で決まる抵抗力と微分方程式

外力が時刻 $t$ で決まる場合は上の積分で終わりますが，空気や液体の中を進む物体では，抵抗力がその瞬間の速度 $v$ に応じて変化します。右辺に未知の速度 $v(t)$ が入ってしまうため，そのまま時間 $t$ で積分することができません。

このようなときは，加速度を $\dfrac{\mathrm{d}^2 y}{\mathrm{d}t^2}$ ではなく速度の1階微分 $\dfrac{\mathrm{d}v}{\mathrm{d}t}$ と書き直します。すると運動方程式は，速度 $v(t)$ を未知関数とする1階の微分方程式になります。

たとえば下向きを $y$ 軸の正として，質量 $m$ の雨粒が速度に比例する空気抵抗 $-kv$ を受けながら落下する場合を考えます。重力が $mg$，上向きの抵抗力が $-kv$ なので，運動方程式は次のようになります。

$$
m\frac{\mathrm{d}v}{\mathrm{d}t} = mg - kv
$$

この式は左辺に $v$，右辺に $t$ を集める変数分離形で解くことができます。初速度 $v(0) = 0$ のもとで解くと，時刻 $t$ に対する速度が得られます。

$$
v(t) = \frac{mg}{k}\left(1 - e^{-\frac{k}{m}t}\right)
$$

<figure class="problem-figure" markdown>
![速度比例抵抗を受ける落下での速度変化](../../assets/figures/mechanics/02_000-t1-light.svg#only-light)
![速度比例抵抗を受ける落下での速度変化](../../assets/figures/mechanics/02_000-t1-dark.svg#only-dark)
</figure>

落下を始めた直後は $v \simeq 0$ なので抵抗力がほとんど働かず，速度は重力加速度 $g$ の傾きで増えていきます。やがて速度が大きくなると抵抗力 $kv$ が重力に近づき，十分に時間が経つと加速度が $0$ になって一定の**終端速度** $v_\infty = \dfrac{mg}{k}$ に落ち着きます。この極限値は運動方程式で $\dfrac{\mathrm{d}v}{\mathrm{d}t} = 0$ とおくだけでもすぐに出ます。

もう少し速い落下や車の空気抵抗では，抵抗力が速度の2乗 $-kv^2$ に比例するようになります。この場合も加速度を $\dfrac{\mathrm{d}v}{\mathrm{d}t}$ と書いて変数分離する手順は同じで，$\mathrm{d}v/\mathrm{d}t = 0$ から終端速度は $v_\infty = \sqrt{\dfrac{mg}{k}}$ となります。たとえば同じ形でも質量 $m$ が大きい重い雨粒ほど終端速度が速くなることが式から読み取れます。位置 $y(t)$ がほしいときは，求まった $v(t)$ を最後にもう1回時間 $t$ で積分します。

<aside class="rigor-note" data-summary="変数分離形の積分計算を見る" markdown>
$m\dfrac{\mathrm{d}v}{\mathrm{d}t} = mg - kv$ を $v < \dfrac{mg}{k}$ の範囲で変数分離します。

$$
\begin{aligned}
\frac{1}{\frac{mg}{k} - v}\,\mathrm{d}v &= \frac{k}{m}\,\mathrm{d}t \\
\int_0^v \frac{1}{\frac{mg}{k} - v'}\,\mathrm{d}v' &= \int_0^t \frac{k}{m}\,\mathrm{d}t' \\
-\ln\frac{\frac{mg}{k} - v}{\frac{mg}{k}} &= \frac{k}{m}t
\end{aligned}
$$

両辺の指数関数をとって $v$ について解くと，$v(t) = \dfrac{mg}{k}\left(1 - e^{-\frac{k}{m}t}\right)$ が得られます。
</aside>

<div class="tb-box" data-title="速度に依存する力に対する基本形" markdown>
$$
\begin{aligned}
m\frac{\mathrm{d}v}{\mathrm{d}t} &= F(v) \\
v_\infty &= \frac{mg}{k} \quad \left(F(v) = mg - kv\right)
\end{aligned}
$$

右辺に速度が含まれるときは $v(t)$ の1階微分方程式として解き，位置が必要ならそのあとで $v(t)$ を時間積分します。
</div>

<div class="textbook-problems" markdown>
- [速度比例抵抗を受ける落下](02_030.md)
- [二乗抵抗を受ける運動](02_040.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[変数分離形【微分方程式】](../../08differential_equations/01/01_010.md){ .related__link }</li>
<li markdown>[支点が振動する振り子【力学・総合問題】](../11/11_930.md){ .related__link }</li>
</ul>
</section>
