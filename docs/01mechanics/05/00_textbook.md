---
type: textbook
---

# 単振動・減衰振動・強制振動の基本事項

第3章で見たように，安定な平衡点のまわりではどんなポテンシャルも谷底を放物線 $U(x) \simeq \dfrac{1}{2}k(\delta x)^2$ で近似できます。そのため，ばねだけでなく振り子や分子の振動，さらには電気回路の揺れまで，平衡点のまわりの小さな運動はすべて復元力 $-kx$ をもつ同じ方程式で表されます。

この章では，最も理想的な**単振動**を出発点にして，そこに摩擦や抵抗という「エネルギーの散逸」を入れた**減衰振動**と，さらに外から周期的に揺さぶり続ける**強制振動**を加えたとき，系の振る舞いがどう変わるかを順に追っていきます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第3章 仕事とエネルギー保存則](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第2章 2階線形常微分方程式【微分方程式】](../../08differential_equations/02/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 単振動から減衰振動へ

ばね定数 $k > 0$ のばねにつながれた質量 $m$ の質点では，つり合いの位置からの変位を $x$ とすると運動方程式は $m\ddot{x} = -kx$ となります。**固有角振動数** $\omega_0 = \sqrt{\dfrac{k}{m}}$ を導入すると，次のように書けます。

$$
\ddot{x} + \omega_0^2 x = 0
$$

2回微分すると元の関数の $-\omega_0^2$ 倍になる関数は $\cos\omega_0 t$ と $\sin\omega_0 t$ なので，一般解は振幅 $A$ と初期位相 $\phi$ を用いて $x(t) = A\cos(\omega_0 t - \phi)$ と表せます。単振り子のように角度が大きいと $\sin\theta$ が入って非線形になる系でも，振れ角が小さい範囲では $\sin\theta \simeq \theta$ と近似できるため，$\omega_0 = \sqrt{g/\ell}$ の単振動として同じ式で扱えます。

ところが実際の振動では空気抵抗や摩擦が働くため，放っておけばやがて止まります。図のように速度に比例する抵抗力 $-\gamma\dot{x}$（$\gamma > 0$）を加えると運動方程式は $m\ddot{x} = -kx - \gamma\dot{x}$ となり，$\gamma_0 = \dfrac{\gamma}{2m}$ とおいて両辺を $m$ で割ると次の式になります。

<figure class="problem-figure" markdown>
![ばね定数kと抵抗を受ける1次元振動子のモデル](../../assets/figures/mechanics/05_000-t1-light.svg#only-light)
![ばね定数kと抵抗を受ける1次元振動子のモデル](../../assets/figures/mechanics/05_000-t1-dark.svg#only-dark)
</figure>

$$
\ddot{x} + 2\gamma_0 \dot{x} + \omega_0^2 x = 0
$$

微分方程式で学んだとおり $x(t) = e^{\lambda t}$ とおくと，特性方程式 $\lambda^2 + 2\gamma_0\lambda + \omega_0^2 = 0$ から $\lambda = -\gamma_0 \pm \sqrt{\gamma_0^2 - \omega_0^2}$ が求まります。根号の中 $\gamma_0^2 - \omega_0^2$ の符号が正・零・負のいずれになるかで，運動の様子が3通りに切り替わります。

下の図で減衰比 $\gamma_0 / \omega_0$ を動かしてみると，抵抗の強さによって振動と戻りの速さがどう変わるかを確かめることができます。

<div class="tb-widget" data-tb-widget="damped-oscillation"></div>

- $\gamma_0 < \omega_0$（**不足減衰**）：$\omega = \sqrt{\omega_0^2 - \gamma_0^2}$ とおくと，$e^{-\gamma_0 t}\cos(\omega t - \phi)$ のように振幅が指数関数で減りながら振動します。
- $\gamma_0 = \omega_0$（**臨界減衰**）：重解になり，$(C_1 + C_2 t)e^{-\gamma_0 t}$ と振動せずに最も速くつり合いの位置へ戻ります。ドアがバタンと閉まらず素早く止まるように調整したいときに使われる条件です。
- $\gamma_0 > \omega_0$（**過減衰**）：2つの負の実解をもち，粘り気が強すぎるためかえってゆっくりと戻ります。

また不足減衰でエネルギーがどう減るかを見ると，仕事率 $\mathrm{d}E/\mathrm{d}t = (-\gamma\dot{x})\dot{x} = -\gamma\dot{x}^2$ から，抵抗が負の仕事をする分だけ力学的エネルギーが $e^{-2\gamma_0 t}$ に比例して減っていくことが確かめられます。

<div class="tb-box" data-title="単振動と減衰振動" markdown>
$$
\begin{aligned}
\ddot{x} + 2\gamma_0 \dot{x} + \omega_0^2 x &= 0 \\
\lambda &= -\gamma_0 \pm \sqrt{\gamma_0^2 - \omega_0^2}
\end{aligned}
$$

$\gamma_0 = 0$ のとき固有角振動数 $\omega_0 = \sqrt{\dfrac{k}{m}}$ の単振動になります。
</div>

<div class="textbook-problems" markdown>
- [単振動の基本](05_010.md)
- [単振り子の微小振動](05_020.md)
- [減衰振動の分類](05_040.md)
- [振動エネルギーの減衰](05_050.md)
</div>

## 強制振動と共鳴

減衰振動に周期的な外力 $F(t) = F_0\cos\omega t$ を加え続けると，最初は初期条件の影響が残りますが，十分に時間が経つとその成分は減衰して消えてしまいます。その結果，系は外力と同じ角振動数 $\omega$ で揺れ続ける定常状態に落ち着きます。

$f_0 = F_0 / m$ とおくと，運動方程式は次の非同次方程式になります。

$$
\ddot{x} + 2\gamma_0\dot{x} + \omega_0^2 x = f_0\cos\omega t
$$

定常解を $x(t) = A\cos(\omega t - \phi)$ とおいて代入すると，振幅 $A$ と外力に対する位相の遅れ $\phi$ が外力の角振動数 $\omega$ の関数として求まります。

$$
\begin{aligned}
A(\omega) &= \frac{f_0}{\sqrt{(\omega_0^2 - \omega^2)^2 + (2\gamma_0\omega)^2}} \\
\tan\phi &= \frac{2\gamma_0\omega}{\omega_0^2 - \omega^2}
\end{aligned}
$$

外力の角振動数 $\omega$ を変えると，揺れ方だけでなく「外力とタイミングが合っているか」を表す位相の遅れ $\phi$ も大きく変わります。

- $\omega \ll \omega_0$（ゆっくり揺らすとき）：ばねの力が釣り合いを保つため，物体は外力にほぼ遅れず同じ向きに動きます（$\phi \simeq 0$）。
- $\omega = \omega_0$（**共鳴**付近）：分母の $(\omega_0^2 - \omega^2)^2$ が消えて振幅が最大近くまで跳ね上がります。このとき $\phi = \pi/2$ となり，外力と速度 $\dot{x}$ が同じ向きにそろうため，外力が常に正の仕事をして最も効率よくエネルギーが流れ込みます。
- $\omega \gg \omega_0$（速く揺らしすぎるとき）：質量 $m$ の慣性がついていけず，振幅は急激に小さくなり，動きは外力と逆向きになります（$\phi \to \pi$）。

この共鳴の鋭さを表す無次元量が**品質係数** $Q = \dfrac{\omega_0}{2\gamma_0}$ です。減衰 $\gamma_0$ が弱いほど $Q$ が大きくなり，共鳴の山が鋭く尖るとともに，1周期あたりに失われるエネルギーの割合も $\dfrac{2\pi}{Q}$ と小さくなります。

<aside class="rigor-note" data-summary="複素表示で振幅と位相の遅れを求める手順を見る" markdown>
外力 $\mathrm{Re}(f_0 e^{i\omega t})$ に対応する複素解を $z(t) = \tilde{A} e^{i\omega t}$ とおいて運動方程式に代入します。

$$
\begin{aligned}
\left(-\omega^2 + 2i\gamma_0\omega + \omega_0^2\right)\tilde{A} &= f_0 \\
\tilde{A} &= \frac{f_0}{(\omega_0^2 - \omega^2) + 2i\gamma_0\omega}
\end{aligned}
$$

複素振幅 $\tilde{A} = A e^{-i\phi}$ の絶対値と偏角をとると，振幅 $A = |\tilde{A}|$ と位相の遅れ $\tan\phi = \dfrac{2\gamma_0\omega}{\omega_0^2 - \omega^2}$ が一度に求まります。
</aside>

<div class="tb-box" data-title="強制振動の定常振幅とQ値" markdown>
$$
\begin{aligned}
A(\omega) &= \frac{f_0}{\sqrt{(\omega_0^2 - \omega^2)^2 + (2\gamma_0\omega)^2}} \\
Q &= \frac{\omega_0}{2\gamma_0}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [強制振動と共鳴](05_060.md)
- [Q値と共鳴特性](05_070.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[共振【微分方程式】](../../08differential_equations/02/02_060.md){ .related__link }</li>
<li markdown>[支点が振動する振り子【力学・総合問題】](../11/11_930.md){ .related__link }</li>
</ul>
</section>
