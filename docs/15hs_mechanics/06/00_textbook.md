---
type: textbook
---

# 慣性力と円運動の基本事項

第2章までは，地面に対して静止した慣性系の観測者から運動方程式を立ててきました。しかし加速しながら走る電車の中や回転する円盤の上では，観測者自身が加速しているため，物体に実在の力だけでは説明できない見かけの力が働くように見えます。

この見かけの力である**慣性力**を使うと，加速する乗り物の中の運動を静止時の力のつり合いと同じ形で扱うことができます。この章ではまず慣性力と見かけの重力を整理し，続いて向きを変え続ける運動である**円運動**の方程式と遠心力，鉛直面内の円運動を学びます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 力のつり合いと運動方程式](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第4章 仕事と力学的エネルギー](../04/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 慣性力と等速円運動

加速度 $\boldsymbol{a}_0$ で並進する乗り物の中の観測者が質量 $m$ の物体を見ると，実在の力 $\boldsymbol{F}$ に加えて見かけの力 $-m\boldsymbol{a}_0$ が働いているように見えます。この観測者の加速度と逆向きで大きさ $ma_0$ の見かけの力を**慣性力**といい，観測者から見た物体の加速度 $\boldsymbol{a}'$ に対して運動方程式は $m\boldsymbol{a}' = \boldsymbol{F} - m\boldsymbol{a}_0$ となります。

加速する乗り物の中で物体が $\boldsymbol{a}' = \boldsymbol{0}$ で静止しているときは，重力 $m\boldsymbol{g}$ と慣性力 $-m\boldsymbol{a}_0$ を合わせた見かけの重力 $m(\boldsymbol{g} - \boldsymbol{a}_0)$ が，張力や垂直抗力と釣り合っています。

次に，半径 $r$ の円周上を一定の速さ $v$ で回る**等速円運動**を考えます。単位時間あたりの回転角を**角速度** $\omega$，1周する時間を**周期** $T$ といい，$v = r\omega$ および次の関係が成り立ちます。

$$
\begin{aligned}
T &= \frac{2\pi}{\omega} \\
&= \frac{2\pi r}{v}
\end{aligned}
$$

等速円運動では速さは一定でも速度の向きが絶えず中心向きへ変わるため，常に円の中心に向かって**向心加速度**が生じています。

$$
\begin{aligned}
a &= \frac{v^2}{r} \\
&= r\omega^2
\end{aligned}
$$

したがって中心向きの合力を**向心力** $F$ として，運動方程式は次の形になります。

$$
m\frac{v^2}{r} = F
$$

$$
mr\omega^2 = F
$$

物体と回る回転座標系から見ると物体は静止しています。そこで実在の向心力と釣り合うように，円の中心から外向きに大きさ $mr\omega^2 = \dfrac{mv^2}{r}$ の慣性力である**遠心力**が働いているように見えます。

<figure class="problem-figure" markdown>
![加速する電車内の慣性力と等速円運動の向心力・遠心力](../../assets/figures/hs-mechanics/06_000-t1-light.svg#only-light)
![加速する電車内の慣性力と等速円運動の向心力・遠心力](../../assets/figures/hs-mechanics/06_000-t1-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="慣性力と等速円運動の運動方程式" markdown>
$$
\boldsymbol{F}_{\mathrm{in}} = -m\boldsymbol{a}_0
$$

$$
\begin{aligned}
m\frac{v^2}{r} &= mr\omega^2 \\
&= F
\end{aligned}
$$

$$
v = r\omega
$$

$$
T = \frac{2\pi}{\omega}
$$

慣性系からは中心向きに運動方程式 $mr\omega^2 = F$ を立て，物体とともに動く非慣性系からは外向きの遠心力を含めた力のつり合いを立てます。
</div>

<aside class="rigor-note" data-summary="回転座標系における運動方程式と遠心力・コリオリ力" markdown>
角速度ベクトル $\boldsymbol{\omega}$ で回転する非慣性系から質量 $m$ の物体の運動を見ると，運動方程式は外積を用いて次のように表されます。

$$
m\boldsymbol{a}' = \boldsymbol{F} - 2m(\boldsymbol{\omega} \times \boldsymbol{v}') - m\boldsymbol{\omega} \times (\boldsymbol{\omega} \times \boldsymbol{r})
$$

回転座標系から見て $\boldsymbol{v}' = \boldsymbol{0}$ で静止している場合には右辺第3項の遠心力 $-m\boldsymbol{\omega} \times (\boldsymbol{\omega} \times \boldsymbol{r})$ だけが現れます。一方，回転座標系の中で物体が $\boldsymbol{v}' \neq \boldsymbol{0}$ で動いているときには，速度に直交して進路を曲げる**コリオリ力** $-2m(\boldsymbol{\omega} \times \boldsymbol{v}')$ も現れます。
</aside>

<div class="textbook-problems" markdown>
- [加速する電車内の振り子と慣性力](06_010.md)
- [加速する斜面上の物体の見かけの重力](06_020.md)
- [等速円運動の角速度・周期・向心力](06_030.md)
- [円錐振り子の周期と張力](06_040.md)
- [回転円盤上の物体と遠心力](06_050.md)
- [傾斜角のあるカーブの走行条件](06_060.md)
- [回転する管の中のばねと質点](06_100.md)
- [回転する円環に沿うビーズの平衡と安定性](06_110.md)
</div>

## 鉛直面内の円運動と極座標表示

鉛直面内で糸に結ばれたおもりや曲面上の物体が円運動するときは，高さの変化に伴って速さ $v$ が刻々と変わります。

このとき各瞬間で次の2つの条件を組み合わせて解きます。

1. 任意の2点間で**力学的エネルギー保存則**を立てて，角度と速さ $v$ の関係を求める。
2. 考える点で**円運動の中心向きの運動方程式** $m\dfrac{v^2}{r} = F_c$ を立てて，向心力 $F_c$ に含まれる張力 $T$ や垂直抗力 $N$ を求める。

糸がたるまない条件は $T \ge 0$ であり，曲面から離れない条件は $N \ge 0$ です。$T$ や $N$ が負になる必要が生じると，$0$ になった点で物体は束縛を失い，放物運動を行います。

円周上の運動を一般的に表すには，半径方向の単位ベクトル $\boldsymbol{e}_r = (\cos\theta, \sin\theta)$ と接線方向の $\boldsymbol{e}_\theta = (-\sin\theta, \cos\theta)$ を用います。位置ベクトル $\boldsymbol{r} = r\boldsymbol{e}_r$ を時刻 $t$ で微分することで，速さと加速度の接線成分・向心成分が統一的に導かれます。

<figure class="problem-figure" markdown>
![鉛直面内の円運動と極座標の単位ベクトル](../../assets/figures/hs-mechanics/06_000-t2-light.svg#only-light)
![鉛直面内の円運動と極座標の単位ベクトル](../../assets/figures/hs-mechanics/06_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="鉛直面内の円運動と離脱条件" markdown>
$$
\frac{1}{2}mv_1^2 + mgh_1 = \frac{1}{2}mv_2^2 + mgh_2
$$

$$
m\frac{v^2}{R} = F_c
$$

力学的エネルギー保存則で速さ $v$ を角度で表し，中心向きの運動方程式から張力 $T$ や垂直抗力 $N$ を求めて，束縛が保たれる条件 $T \ge 0$ および $N \ge 0$ を調べます。
</div>

<aside class="rigor-note" data-summary="極座標における速度と加速度の微分導出" markdown>
半径 $r$ が一定の円運動では，$\dot{\boldsymbol{e}}_r = \dot{\theta}\boldsymbol{e}_\theta$ かつ $\dot{\boldsymbol{e}}_\theta = -\dot{\theta}\boldsymbol{e}_r$ となります。そこで位置 $\boldsymbol{r} = r\boldsymbol{e}_r$ を2回微分すると加速度ベクトルが得られます。

$$
\boldsymbol{a} = -r\dot{\theta}^2 \boldsymbol{e}_r + r\ddot{\theta}\boldsymbol{e}_\theta
$$

第1項 $-r\dot{\theta}^2 \boldsymbol{e}_r$ が中心向きの向心加速度であり，第2項 $r\ddot{\theta}\boldsymbol{e}_\theta$ が速さを変える接線加速度です。
</aside>

<div class="textbook-problems" markdown>
- [鉛直面内の円運動と糸がたるむ条件](06_070.md)
- [滑らかな半球面を滑り落ちる物体](06_080.md)
- [円筒面内のループ運動と最小初速度](06_090.md)
- [極座標で表す円運動の速度と加速度](06_120.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[極座標における速度と加速度【力学】](../../01mechanics/01/01_030.md){ .related__link }</li>
<li markdown>[円運動の速度と加速度【力学】](../../01mechanics/01/01_040.md){ .related__link }</li>
<li markdown>[並進加速系と回転座標系の基本事項【力学】](../../01mechanics/08/00_textbook.md){ .related__link }</li>
<li markdown>[見かけの重力【力学】](../../01mechanics/08/08_020.md){ .related__link }</li>
<li markdown>[遠心力の導出【力学】](../../01mechanics/08/08_030.md){ .related__link }</li>
<li markdown>[回転座標系の運動方程式【力学】](../../01mechanics/08/08_050.md){ .related__link }</li>
</ul>
</section>
