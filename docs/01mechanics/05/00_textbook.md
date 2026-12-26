---
type: textbook
---

# 単振動・減衰振動・強制振動の基本事項

第3章で見たように，安定平衡点のすぐ近くではポテンシャルを放物線 $U(x) \simeq \dfrac{1}{2}k(\delta x)^2$ で近似することができます。そのためばねだけでなく振り子や分子の振動も，小さな振れでは同じ形の復元力 $-kx$ に従います。

この章では，最も基本的な**単振動**から出発し，速度に比例する抵抗を加えた**減衰振動**，さらに周期的な外力を加えた**強制振動**へと順に話を広げます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第3章 仕事とエネルギー保存則](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第2章 2階線形常微分方程式【微分方程式】](../../08differential_equations/02/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 単振動と微小振動

ばね定数 $k > 0$ のばねにつながれた質量 $m$ の質点について，自然長からの変位を $x$ とすると運動方程式は $m\ddot{x} = -kx$ です。**固有角振動数** $\omega_0 = \sqrt{\dfrac{k}{m}}$ をおくと，次の2階微分方程式になります。

$$
\ddot{x} + \omega_0^2 x = 0
$$

2回微分すると元の関数の $-\omega_0^2$ 倍になる関数は $\cos\omega_0 t$ と $\sin\omega_0 t$ です。一般解は振幅 $A$ と初期位相 $\phi$ を用いて $x(t) = A\cos(\omega_0 t - \phi)$ と表すことができます。

単振り子のように復元力に $\sin\theta$ が入る非線形な系でも，振れ角 $\theta$ が小さければ $\sin\theta \simeq \theta$ と近似できます。このとき運動方程式は $\ddot{\theta} + \dfrac{g}{\ell}\theta = 0$ になり，角振動数 $\omega_0 = \sqrt{\dfrac{g}{\ell}}$ の単振動として扱うことができます。

<div class="textbook-problems" markdown>
- [単振動の基本](05_010.md)
- [単振り子の微小振動](05_020.md)
</div>

## 減衰振動とエネルギーの減少

実際の振動には空気抵抗や摩擦が働くため，外から力を加えなければ振幅は徐々に小さくなります。速度に比例する抵抗力 $-\gamma\dot{x}$ を加えます。$\gamma > 0$ とすると，運動方程式は $m\ddot{x} = -kx - \gamma\dot{x}$ となります。

<figure class="problem-figure" markdown>
![ばね定数kと抵抗を受ける1次元振動子のモデル](../../assets/figures/mechanics/05_000-t1-light.svg#only-light)
![ばね定数kと抵抗を受ける1次元振動子のモデル](../../assets/figures/mechanics/05_000-t1-dark.svg#only-dark)
</figure>

減衰係数 $\gamma_0 = \dfrac{\gamma}{2m}$ と固有角振動数 $\omega_0 = \sqrt{\dfrac{k}{m}}$ を導入して両辺を $m$ で割ると，次の形に整理できます。

$$
\ddot{x} + 2\gamma_0\dot{x} + \omega_0^2 x = 0
$$

$x(t) = e^{\lambda t}$ を代入すると，特性方程式 $\lambda^2 + 2\gamma_0\lambda + \omega_0^2 = 0$ が得られます。これを解くと $\lambda = -\gamma_0 \pm \sqrt{\gamma_0^2 - \omega_0^2}$ となり，根号の中の符号によって運動が3通りに分かれます。

下の図で減衰比 $\gamma_0 / \omega_0$ を動かすと，抵抗の強さによって揺れ方と減衰の速さがどう変わるかを確かめることができます。

<div class="tb-widget" data-tb-widget="damped-oscillation"></div>

- $\gamma_0 < \omega_0$ の**不足減衰**：$\omega = \sqrt{\omega_0^2 - \gamma_0^2}$ とおくと，$e^{-\gamma_0 t}\cos(\omega t - \phi)$ のように振幅が減りながら振動します。
- $\gamma_0 = \omega_0$ の**臨界減衰**：重解になり，$(C_1 + C_2 t)e^{-\gamma_0 t}$ と振動せずに最も速くつり合いの位置へ近づきます。
- $\gamma_0 > \omega_0$ の**過減衰**：2つの負の実解をもち，抵抗が強いためかえってゆっくりつり合いの位置へ近づきます。

力学的エネルギー $E = \dfrac{1}{2}m\dot{x}^2 + \dfrac{1}{2}kx^2$ の時間微分をとって運動方程式を使うと，抵抗力の仕事率だけエネルギーが減る関係が現れます。

$$
\frac{dE}{dt} = \dot{x}(m\ddot{x} + kx) = -\gamma\dot{x}^2 \le 0
$$

減衰が非常に弱い $\gamma_0 \ll \omega_0$ の場合，1周期のあいだは振幅 $A(t) = A_0 e^{-\gamma_0 t}$ がほぼ一定とみなせます。このとき1周期平均では運動エネルギーと位置エネルギーがともに $\dfrac{1}{2}E$ になるため，$\langle\dot{x}^2\rangle \simeq \dfrac{\langle E\rangle}{m}$ となり，次の微分方程式が得られます。

$$
\frac{d\langle E\rangle}{dt} \simeq -\frac{\gamma}{m}\langle E\rangle = -2\gamma_0\langle E\rangle
$$

したがって1周期平均のエネルギーは $\langle E(t)\rangle \simeq E_0 e^{-2\gamma_0 t}$ と減衰します。振幅が $e^{-\gamma_0 t}$ で減るため，その2乗に比例するエネルギーは2倍の速さで減るという結果と一致します。

<div class="tb-box" data-title="単振動と減衰振動" markdown>
$$
\begin{aligned}
\ddot{x} + 2\gamma_0\dot{x} + \omega_0^2 x &= 0 \\
\lambda &= -\gamma_0 \pm \sqrt{\gamma_0^2 - \omega_0^2}
\end{aligned}
$$

$\gamma_0 = 0$ のとき，固有角振動数 $\omega_0 = \sqrt{\dfrac{k}{m}}$ の単振動になります。
</div>

<div class="textbook-problems" markdown>
- [減衰振動の分類](05_040.md)
- [振動エネルギーの減衰](05_050.md)
</div>

## 強制振動と共鳴

減衰振動子に周期的な外力 $F(t) = F_0\cos\omega t$ を加え続けます。最初は初期条件に依存する減衰振動の成分が残りますが，十分に時間がたつと消え，外力と同じ角振動数 $\omega$ の定常振動だけが残ります。

$f_0 = \dfrac{F_0}{m}$ とおくと，運動方程式は次の非同次方程式になります。

$$
\ddot{x} + 2\gamma_0\dot{x} + \omega_0^2 x = f_0\cos\omega t
$$

右辺を $f_0 e^{i\omega t}$ に置き換えた方程式に複素解 $z(t) = \bar{A}e^{i\omega t}$ を代入すると，微分が $i\omega$ の掛け算に変わります。

$$
(-\omega^2 + 2i\gamma_0\omega + \omega_0^2)\bar{A} = f_0
$$

これより複素振幅 $\bar{A}$ が次のように求まります。

$$
\bar{A} = \frac{f_0}{(\omega_0^2 - \omega^2) + 2i\gamma_0\omega}
$$

$\bar{A} = A e^{-i\phi}$ と極形式で表して実部 $x(t) = A\cos(\omega t - \phi)$ をとると，振幅 $A(\omega) = |\bar{A}|$ と外力に対する位相の遅れ $\phi$ が次の形に整理されます。

$$
\begin{aligned}
A(\omega) &= \frac{f_0}{\sqrt{(\omega_0^2 - \omega^2)^2 + (2\gamma_0\omega)^2}} \\
\tan\phi &= \frac{2\gamma_0\omega}{\omega_0^2 - \omega^2}
\end{aligned}
$$

外力の角振動数 $\omega$ を変えると，振幅だけでなく位相の遅れ $\phi$ も大きく変化します。

- $\omega \ll \omega_0$：ばねの復元力が外力とほぼ釣り合うため，変位は外力とほぼ同じ向きに動きます。
- $\omega = \omega_0$：分母の $(\omega_0^2 - \omega^2)^2$ が消えて振幅が大きくなり，位相の遅れは $\phi = \dfrac{\pi}{2}$ になります。外力と速度が同じ向きにそろうため，外力が効率よくエネルギーを与えます。
- $\omega \gg \omega_0$：質点の慣性がついていけず振幅は小さくなり，位相の遅れは $\phi \to \pi$ に近づきます。

振幅のピークが起きる現象を**共鳴**といいます。共鳴の鋭さを表す無次元量が**品質係数** $Q = \dfrac{\omega_0}{2\gamma_0}$ です。

減衰が弱い $\gamma_0 \ll \omega_0$ のとき，自由な減衰振動の1周期 $T \simeq \dfrac{2\pi}{\omega_0}$ あたりに失われるエネルギーの割合は $\dfrac{\Delta E}{E} \simeq 2\gamma_0 T = \dfrac{2\pi}{Q}$ となります。つまり $Q$ が大きい振動子ほどエネルギーが逃げにくく，共鳴の山も鋭く立ち上がります。

<div class="tb-box" data-title="強制振動の定常振幅と $Q$ 値" markdown>
$$
\begin{aligned}
A(\omega) &= \frac{f_0}{\sqrt{(\omega_0^2 - \omega^2)^2 + (2\gamma_0\omega)^2}} \\
Q &= \frac{\omega_0}{2\gamma_0}
\end{aligned}
$$

減衰が弱いほど $Q$ が大きくなり，共鳴のピークが鋭く立ち上がります。
</div>

<div class="textbook-problems" markdown>
- [強制振動と共鳴](05_060.md)
- [Q値と共鳴特性](05_070.md)
- [係数励振による振動の成長](05_080.md)
</div>

これで1つの自由度をもつ振動運動の基本がそろいました。続く第6章では，複数の質点をばねでつないだときに現れる連成振動と基準振動を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第6章 連成振動と小振動](../06/00_textbook.md){ .related__link }</li>
<li markdown>[共振【微分方程式】](../../08differential_equations/02/02_060.md){ .related__link }</li>
<li markdown>[支点が振動する振り子【力学・総合問題】](../11/11_930.md){ .related__link }</li>
</ul>
</section>
