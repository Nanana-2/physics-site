---
type: textbook
---

# 単振動の基本事項

ばねにつながれたおもりや小さく揺れる振り子のように，つり合いの位置のまわりを規則正しく行ったり来たりする往復運動を**単振動**といいます。

単振動は，第6章で学んだ等速円運動を一直線である真横へ正射影した影の動きと一致しています。この章では円運動の射影から単振動の位置・速度・加速度を導き，ばね振り子や単振り子，浮力などさまざまな系に現れる復元力 $F = -Kx$ の見抜き方を学びます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第4章 仕事と力学的エネルギー](../04/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 慣性力と円運動](../06/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 単振動の表し方と運動方程式

半径 $A$ の円周上を角速度 $\omega$ で等速円運動する点を $x$ 軸上へ垂直に射影すると，その点の位置は $x(t) = A\cos(\omega t)$，あるいは初期位相 $\phi$ を含めて $x(t) = A\cos(\omega t - \phi)$ で表されます。この $A$ を**振幅**，$\omega$ を**角振動数**といい，1往復にかかる**周期** $T$ と1秒あたりの振動回数である**振動数** $f$ は次の関係で結ばれます。

$$
T = \frac{2\pi}{\omega}
$$

$$
\begin{aligned}
f &= \frac{1}{T} \\
&= \frac{\omega}{2\pi}
\end{aligned}
$$

等速円運動の大きさ $A\omega$ の速度と大きさ $A\omega^2$ の向心加速度をそれぞれ $x$ 軸に射影すると，単振動の速度 $v(t)$ と加速度 $a(t)$ が得られます。特に加速度は常に振動中心を向き，位置に比例する $a = -\omega^2 x$ という式を満たします。

<figure class="problem-figure" markdown>
![等速円運動の正射影と単振動のx-tグラフ](../../assets/figures/hs-mechanics/07_000-t1-light.svg#only-light)
![等速円運動の正射影と単振動のx-tグラフ](../../assets/figures/hs-mechanics/07_000-t1-dark.svg#only-dark)
</figure>

したがって質量 $m$ の物体に，振動中心 $x_0$ に向かう向きに大きさ $K|x - x_0|$ の**復元力**が働いて運動方程式 $ma = -K(x - x_0)$ が成り立つとき，物体は $x_0$ を中心とする角振動数 $\omega = \sqrt{\dfrac{K}{m}}$ の単振動を行います。周期と振動の最大値は次の式で決まります。

$$
T = 2\pi\sqrt{\frac{m}{K}}
$$

$$
v_{\max} = A\omega
$$

$$
a_{\max} = A\omega^2
$$

<div class="tb-box" data-title="単振動の運動方程式と周期" markdown>
$$
ma = -K(x - x_0)
$$

$$
\omega = \sqrt{\frac{K}{m}}
$$

$$
T = 2\pi\sqrt{\frac{m}{K}}
$$

振動中心は合力が $0$ になるつり合いの位置であり，変位 $(x - x_0)$ の比例定数 $K$ と質量 $m$ から角振動数と周期が一意に定まります。
</div>

<aside class="rigor-note" data-summary="運動方程式を2階微分方程式として解き初期条件から形を定める" markdown>
円運動の正射影から得られた $x(t) = A\cos(\omega t - \phi)$ が復元力 $F = -Kx$ の働く運動のすべてを尽くしている理由は，運動方程式が2階線形常微分方程式になるためです。$\omega = \sqrt{\dfrac{K}{m}}$ とおくと次のように表されます。

$$
\frac{d^2 x}{dt^2} + \omega^2 x = 0
$$

2階の微分方程式の解は独立な2つの関数 $\cos\omega t$ と $\sin\omega t$ の線形結合 $x(t) = C_1\cos\omega t + C_2\sin\omega t$ として過不足なく表されます。時刻 $t = 0$ の位置 $x_0$ と初速度 $v_0$ を代入すると $C_1 = x_0$，$C_2 = \dfrac{v_0}{\omega}$ と2つの定数が一意に決まり，三角関数の合成によって $A = \sqrt{x_0^2 + (v_0/\omega)^2}$ をもつ $x(t) = A\cos(\omega t - \phi)$ へと必ずまとめられます。
</aside>

<div class="textbook-problems" markdown>
- [等速円運動の正射影と単振動の式](07_010.md)
- [単振動の式の読み取りとグラフの作図](07_130.md)
- [水平ばね振り子の周期・最大速度・加速度](07_020.md)
- [微分方程式として解く単振動](07_120.md)
</div>

## いろいろな単振動とエネルギー保存

単振動は水平のばね振り子に限らず，つり合い位置のまわりに位置に比例する復元力が働く系すべてに現れます。

- **鉛直・斜面上のばね振り子**：重力や斜面成分という一定力が加わっても，振動中心が自然長からつり合いの位置 $x_0$ へずれるだけで，復元力の比例定数はばね定数 $k$ のまま変わりません。そのため周期は水平の場合と同じ $2\pi\sqrt{\dfrac{m}{k}}$ です。
- **単振り子の微小振動**：長さ $l$ の振り子の振れ角 $\theta$ が十分小さいときは $\sin\theta \approx \theta = \dfrac{x}{l}$ と近似することができるため，接線方向の復元力は $-\dfrac{mg}{l}x$ となり，周期 $T = 2\pi\sqrt{\dfrac{l}{g}}$ の単振動になります。
- **浮力による振動**：水面に浮かぶ断面積 $S$ の物体が深さ $x$ だけ余分に沈むと，浮力が $\rho S g x$ だけ増えて復元力として働きます。

<figure class="problem-figure" markdown>
![鉛直ばね振り子のつり合い中心と単振り子の復元力](../../assets/figures/hs-mechanics/07_000-t2-light.svg#only-light)
![鉛直ばね振り子のつり合い中心と単振り子の復元力](../../assets/figures/hs-mechanics/07_000-t2-dark.svg#only-dark)
</figure>

また保存力による単振動では，つり合いの位置 $x_0$ を基準にすれば，重力と弾性力の和も単純な2次式 $\dfrac{1}{2}K(x - x_0)^2$ にまとめることができます。したがって任意の点での速さは次の力学的エネルギー保存則で計算することができます。

$$
\frac{1}{2}mv^2 + \frac{1}{2}K(x - x_0)^2 = \frac{1}{2}KA^2
$$

<div class="tb-box" data-title="代表的な単振動の周期とエネルギー保存" markdown>
$$
T_{\mathrm{s}} = 2\pi\sqrt{\frac{m}{k}}
$$

$$
T_{\mathrm{p}} = 2\pi\sqrt{\frac{l}{g}}
$$

$$
\frac{1}{2}mv^2 + \frac{1}{2}K(x - x_0)^2 = \frac{1}{2}KA^2
$$

ここで $T_{\mathrm{s}}$ はばね振り子の周期，$T_{\mathrm{p}}$ は単振り子の周期です。一定の重力や垂直抗力が加わっても周期 $2\pi\sqrt{m/K}$ は変わらず，振動中心だけが力のつり合い点へ移動します。
</div>

<aside class="rigor-note" data-summary="抵抗や複数質点との連結が加わった場合の運動方程式の扱い" markdown>
速度に比例する抵抗力 $-\gamma\dot{x}$ が加わると，運動方程式は $\gamma_0 = \dfrac{\gamma}{2m}$ として $\ddot{x} + 2\gamma_0\dot{x} + \omega_0^2 x = 0$ の形になります。線形性は保たれるため同じ定数係数微分方程式の枠組みで解くことができ，$\gamma_0 < \omega_0$ では振幅が $e^{-\gamma_0 t}$ で減りながら振動します。

また2つの物体をばねで結んだ系では互いの位置が運動方程式に混ざりますが，重心座標と相対座標 $u = x_2 - x_1 - l_0$ へ組み替えると，重心の等速運動と換算質量 $\mu = \dfrac{m_1 m_2}{m_1 + m_2}$ による1体の単振動 $\mu\ddot{u} = -ku$ に分離することができます。3個以上の質点をつないだ場合も，変位の線形結合をとって独立な単振動へ分解する同じ考え方が土台になります。
</aside>

<div class="textbook-problems" markdown>
- [鉛直ばね振り子とつり合い中心](07_030.md)
- [斜面上のばね振り子](07_040.md)
- [単振り子の周期と微小振動の近似](07_050.md)
- [浮力の復元力による単振動](07_060.md)
- [ばねから物体が離れる条件](07_070.md)
- [重ねた二物体の単振動と滑らない条件](07_080.md)
- [摩擦のある面上の半周期ごとの単振動](07_090.md)
- [1本のばねで結ばれた二物体の相対単振動](07_100.md)
- [加速度系における単振り子](07_110.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[単振動・減衰振動・強制振動の基本事項【力学】](../../01mechanics/05/00_textbook.md){ .related__link }</li>
<li markdown>[単振動の基本【力学】](../../01mechanics/05/05_010.md){ .related__link }</li>
<li markdown>[単振り子の微小振動【力学】](../../01mechanics/05/05_020.md){ .related__link }</li>
<li markdown>[二つの質点の連成振動【力学】](../../01mechanics/06/06_010.md){ .related__link }</li>
<li markdown>[2階線形常微分方程式の基本事項【微分方程式】](../../08differential_equations/02/00_textbook.md){ .related__link }</li>
</ul>
</section>
