---
type: textbook
---

# 剛体の力学の基本事項

これまでは大きさをもたない質点，あるいは質点系の重心運動だけを取り出して考えてきました。しかし円柱やコマのように変形しない大きさのある物体，すなわち**剛体**が動くときは，重心の**並進**だけでなく重心まわりの**回転**も同時に起こります。

この章では，剛体の運動を重心の並進運動と重心まわりの回転運動に分解する見方を整理します。並進の質量にあたる回転のしにくさとして**慣性モーメント**を導入し，転がり運動や撃力，対称コマの歳差運動までを同じ枠組みで追います。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第4章 運動量保存則と重心運動](../04/00_textbook.md){ .related__link }</li>
<li markdown>[第7章 中心力場と軌道運動](../07/00_textbook.md){ .related__link }</li>
<li markdown>[重心と慣性モーメント【微積分】](../../14calculus/06/06_050.md){ .related__link }</li>
</ul>
</section>

## 固定軸まわりの回転と慣性モーメント

剛体が固定された $z$ 軸のまわりを角速度 $\omega$ で回転する場合を考えます。剛体を小さな質点 $m_i$ の集まりとみなすと，軸から距離 $\rho_i = \sqrt{x_i^2 + y_i^2}$ の質点は速さ $v_i = \rho_i\omega$ で円運動します。

したがって剛体全体の運動エネルギー $T$ と $z$ 軸まわりの角運動量 $L_z$ は次の形にまとまります。

$$
\begin{aligned}
T &= \sum_i \frac{1}{2}m_i(\rho_i\omega)^2 = \frac{1}{2}I\omega^2 \\
L_z &= \sum_i m_i\rho_i(\rho_i\omega) = I\omega
\end{aligned}
$$

ここで現れた $I = \displaystyle\sum_i m_i\rho_i^2$ を**慣性モーメント**といいます。連続体では質量要素 $dm$ を用いて次の積分で求めます。

$$
I = \int \rho^2\,dm
$$

同じ質量 $M$ と半径 $R$ でも，質量が軸から離れているほど $I$ は大きくなります。円環は $I = MR^2$，一様な円盤は $I = \dfrac{1}{2}MR^2$，一様な球は $I = \dfrac{2}{5}MR^2$ です。

重心を通る軸まわりの慣性モーメント $I_G$ がわかっていれば，それと平行に距離 $d$ だけずらした軸まわりの値 $I$ は**平行軸の定理**から求めることができます。

$$
I = I_G + M d^2
$$

たとえば長さ $L$ の一様な細い棒は中心まわりで $I_G = \dfrac{1}{12}ML^2$ です。$d = \dfrac{L}{2}$ だけ端へずらすと，一端まわりでは $I = \dfrac{1}{12}ML^2 + M\left(\dfrac{L}{2}\right)^2 = \dfrac{1}{3}ML^2$ になります。

<figure class="problem-figure" markdown>
![平行軸の定理の幾何学](../../assets/figures/mechanics/09_000-t1-light.svg#only-light)
![平行軸の定理の幾何学](../../assets/figures/mechanics/09_000-t1-dark.svg#only-dark)
</figure>

<aside class="rigor-note" data-summary="一般の3次元回転における慣性テンソルを見る" markdown>
一般の角速度ベクトル $\boldsymbol{\omega} = (\omega_x, \omega_y, \omega_z)$ で回転する剛体では，角運動量ベクトル $\boldsymbol{L}$ は $3 \times 3$ 行列である**慣性テンソル** $\boldsymbol{I}$ を用いて次のように表されます。

$$
\boldsymbol{L} = \boldsymbol{I}\boldsymbol{\omega}
$$

各成分は $I_{xx} = \displaystyle\int (y^2 + z^2)\,dm$，$I_{xy} = -\displaystyle\int xy\,dm$ などと定まります。実対称行列 $\boldsymbol{I}$ を対角化する直交座標軸を**主軸**といい，角速度 $\boldsymbol{\omega}$ が主軸の1つに沿うとき，$\boldsymbol{L}$ と $\boldsymbol{\omega}$ は平行になります。
</aside>

<div class="tb-box" data-title="剛体の並進・回転の方程式と平行軸の定理" markdown>
$$
\begin{aligned}
M\frac{d\boldsymbol{v}_G}{dt} &= \boldsymbol{F}_{\mathrm{ext}} \\
I_G\frac{d\omega}{dt} &= N_G \\
I &= I_G + Md^2
\end{aligned}
$$

$\boldsymbol{v}_G$ は重心の速度，$\boldsymbol{F}_{\mathrm{ext}}$ は外力の合力，$N_G$ は重心軸まわりの外力のモーメント，$I_G$ は重心軸まわりの慣性モーメント，$I$ は重心軸から $d$ 離れた平行な軸まわりの慣性モーメントです。
</div>

<div class="textbook-problems" markdown>
- [慣性モーメントの導出](09_010.md)
- [平行軸の定理](09_020.md)
- [剛体振り子の周期](09_030.md)
</div>

## 並進と回転が結びつく転がり運動

重心が動きながら回転もする場面では，外力の合力が重心の並進加速度を決め，重心まわりの力のモーメントが角加速度を決めます。

傾角 $\theta$ の斜面を半径 $R$，質量 $M$ の円柱が滑らずに転がる運動を考えます。接触点で滑らないため，重心の速度 $v_G$ と角速度 $\omega$ のあいだに $v_G = R\omega$ が成り立ちます。

斜面に沿った静止摩擦力を $f$ とすると，並進と回転の方程式は次の2本になります。

$$
\begin{aligned}
M\ddot{x} &= Mg\sin\theta - f \\
I\ddot{\phi} &= fR
\end{aligned}
$$

<figure class="problem-figure" markdown>
![斜面を滑らずに転がる円柱](../../assets/figures/mechanics/09_000-t2-light.svg#only-light)
![斜面を滑らずに転がる円柱](../../assets/figures/mechanics/09_000-t2-dark.svg#only-dark)
</figure>

拘束条件 $\ddot{x} = R\ddot{\phi}$ を使って $f = \dfrac{I}{R^2}\ddot{x}$ と消すと，並進加速度が求まります。

$$
a = \frac{g\sin\theta}{1 + I/(MR^2)}
$$

慣性モーメントが大きい物体ほど回転にエネルギーが回るため，滑り降りる質点の加速度 $g\sin\theta$ より緩やかになります。また滑らない転がりでは接触点の瞬間速度が $0$ のため静止摩擦力 $f$ は仕事をせず，エネルギー $T = \dfrac{1}{2}Mv_G^2 + \dfrac{1}{2}I_G\omega^2$ と位置エネルギーの和が保存します。

<div class="textbook-problems" markdown>
- [転がり運動](09_040.md)
- [回転運動とエネルギー](09_050.md)
</div>

## 撃力と対称コマの歳差運動

並進と回転の分解は，短い時間に大きな力を受ける撃力や，回転しながら首を振るコマの運動にも使うことができます。

床の上の球の重心より高さ $h$ だけ上を水平な力積 $J$ で打つと，並進運動量と重心まわりの角運動量が同時に変わります。

$$
\begin{aligned}
Mv_0 &= J \\
I\omega_0 &= Jh
\end{aligned}
$$

直後から滑らずに転がり始める条件は $v_0 = R\omega_0$ であるため，$h = \dfrac{I}{MR}$ を選べば打撃の瞬間から滑りのない転がりになります。

また速く自転する対称コマでは，大きな角運動量 $\boldsymbol{L}$ に対して重力による力のモーメント $\boldsymbol{N} = \boldsymbol{r}_G \times (M\boldsymbol{g})$ がつねに $\boldsymbol{L}$ と水平方向に直交します。

<figure class="problem-figure" markdown>
![対称コマの定常歳差運動](../../assets/figures/mechanics/09_000-t3-light.svg#only-light)
![対称コマの定常歳差運動](../../assets/figures/mechanics/09_000-t3-dark.svg#only-dark)
</figure>

角運動量の変化 $d\boldsymbol{L} = \boldsymbol{N}\,dt$ は $\boldsymbol{L}$ の大きさではなく向きだけを鉛直軸まわりに回し続けます。重心までの長さを $l$，自転角速度を $\omega_3$ とすると，水平成分の関係 $L\sin\theta\,\Omega = Mgl\sin\theta$ から一定の角速度 $\Omega = \dfrac{Mgl}{I_3\omega_3}$ による**歳差運動**が生じます。

<div class="textbook-problems" markdown>
- [撃力と角運動量](09_060.md)
- [コマの歳差運動](09_070.md)
</div>

これで質点から剛体までのニュートン力学の枠組みがそろいました。続く第10章では，力のベクトルではなくエネルギーを主役に据えた解析力学を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第10章 解析力学](../10/00_textbook.md){ .related__link }</li>
<li markdown>[慣性テンソルの主軸【線形代数】](../../07linear_algebra/06/06_020.md){ .related__link }</li>
<li markdown>[東大理物 平成10年度 一般教育科目 物理学 第1問：斜面を転がり落ちる剛体の運動と石球・トロッコの衝突判定【院試過去問】](../../pastexam/todai-ributsu/H10_ippan_butsuri_1.md){ .related__link }</li>
<li markdown>[東大理物 平成29年度 数学 第2問：外積行列とロドリゲスの回転公式【院試過去問】](../../pastexam/todai-ributsu/H29_sugaku_2.md){ .related__link }</li>
</ul>
</section>
