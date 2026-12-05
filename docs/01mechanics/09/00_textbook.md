---
type: textbook
---

# 剛体の力学の基本事項

これまでは大きさをもたない質点，あるいは第4章で質点系の重心運動だけを取り出して考えてきました。しかし実際の円柱やコマのように大きさをもった物体，すなわち変形しない**剛体**が運動するときは，重心が移動する**並進**だけでなく，重心まわりに向きを変える**回転**も同時に起こります。

この章では，剛体の運動を**重心の並進運動**と**重心まわりの回転運動**に分解して扱う枠組みを学びます。そのとき並進の質量にあたる回転のしにくさが**慣性モーメント**であり，斜面を滑らずに転がる条件や撃力・コマの歳差運動までを統一した式で追えるようになります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第4章 運動量保存則と重心運動](../04/00_textbook.md){ .related__link }</li>
<li markdown>[第7章 中心力場と軌道運動](../07/00_textbook.md){ .related__link }</li>
<li markdown>[重心と慣性モーメント【微積分】](../../14calculus/06/06_050.md){ .related__link }</li>
</ul>
</section>

## 固定軸まわりの回転と慣性モーメント

最初に，剛体が1本の固定された $z$ 軸のまわりを角速度 $\omega$ で回転している場合を考えます。剛体を小さな質点 $m_i$ の集まりとみなすと，$z$ 軸から距離 $\rho_i = \sqrt{x_i^2 + y_i^2}$ の場所にある質点 $m_i$ は速さ $v_i = \rho_i \omega$ で等速円運動しています。したがって剛体全体の運動エネルギー $T$ と $z$ 軸まわりの角運動量 $L_z$ は次のように書けます。

$$
\begin{aligned}
T &= \sum_i \frac{1}{2}m_i(\rho_i\omega)^2 = \frac{1}{2}I\omega^2 \\
L_z &= \sum_i m_i\rho_i(\rho_i\omega) = I\omega
\end{aligned}
$$

ここで現れた量 $I = \sum_i m_i \rho_i^2$ が**慣性モーメント**です。連続体では各部分の質量要素 $\mathrm{d}m$ を用いて積分で計算します。

$$
I = \int \rho^2\,\mathrm{d}m
$$

同じ質量 $M$，同じ半径 $R$ の物体でも，質量が回転軸からどれだけ離れた場所に分布しているかによって $I$ の大きさは大きく変わります。たとえば円環はすべての質量が半径 $R$ の外周にあるため $I = MR^2$ であるのに対し，中心までぎっしり詰まった一様な薄い円盤では $I = \dfrac{1}{2}MR^2$，球はさらに軸の近くに質量が集まるため $I = \dfrac{2}{5}MR^2$ へと小さくなります。

同じ物体でも回転軸の位置を変えると慣性モーメントは変わりますが，重心を通る軸まわりの値 $I_G$ がわかっていれば，それと平行に距離 $d$ だけずらした軸まわりの値 $I$ は積分からやり直すことなく**平行軸の定理**で直ちに求められます。

$$
I = I_G + M d^2
$$

たとえば長さ $L$ の一様な細い棒について，中心を通る垂直軸まわりの慣性モーメントは $I_G = \dfrac{1}{12}ML^2$ です。これを距離 $d = L/2$ だけ端へずらすと，一端まわりの慣性モーメントは $I = \dfrac{1}{12}ML^2 + M\left(\dfrac{L}{2}\right)^2 = \dfrac{1}{3}ML^2$ と暗算でも求まります。

<figure class="problem-figure" markdown>
![平行軸の定理の幾何学](../../assets/figures/mechanics/09_000-t1-light.svg#only-light)
![平行軸の定理の幾何学](../../assets/figures/mechanics/09_000-t1-dark.svg#only-dark)
</figure>

<aside class="rigor-note" data-summary="一般の3次元回転における慣性テンソルを見る" markdown>
対称軸のまわりを回るだけでなく，一般の角速度ベクトル $\boldsymbol{\omega} = (\omega_x, \omega_y, \omega_z)$ で3次元回転する剛体では，角運動量ベクトル $\boldsymbol{L}$ は**慣性テンソル**と呼ばれる $3\times 3$ 行列 $\boldsymbol{I}$ を用いて次のように表されます。

$$
\boldsymbol{L} = \boldsymbol{I}\boldsymbol{\omega}
$$

ここで各成分は $I_{xx} = \int (y^2 + z^2)\,\mathrm{d}m$，$I_{xy} = -\int xy\,\mathrm{d}m$ などと定まります。実対称行列 $\boldsymbol{I}$ を対角化する直交座標軸を**主軸**といい，この軸を選べば $\boldsymbol{L}$ と $\boldsymbol{\omega}$ が平行になるため，対称コマなどでは主軸を使って運動を整理します。
</aside>

<div class="tb-box" data-title="剛体の並進・回転の方程式と平行軸の定理" markdown>
$$
\begin{aligned}
M\frac{\mathrm{d}\boldsymbol{v}_G}{\mathrm{d}t} &= \boldsymbol{F}_{\mathrm{ext}} \\
I\frac{\mathrm{d}\omega}{\mathrm{d}t} &= N_G \\
I &= I_G + Md^2
\end{aligned}
$$

ここで $\boldsymbol{v}_G$ は重心の速度，$\boldsymbol{F}_{\mathrm{ext}}$ は外力の合力，$I$ と $N_G$ は重心を通る回転軸まわりの慣性モーメントと外力のモーメント，$d$ は平行軸間の距離です。
</div>

<div class="textbook-problems" markdown>
- [慣性モーメントの導出](09_010.md)
- [平行軸の定理](09_020.md)
</div>

## 並進と回転が結びつく運動と歳差運動

軸が固定された運動から一歩進めて，重心そのものが動きながら回転もする場面を考えます。このとき外力の合力は重心の並進加速度を決め，重心まわりの力のモーメントは回転の角加速度を決めます。

代表的な例が，傾角 $\theta$ の斜面を半径 $R$，質量 $M$ の円柱が滑らずに転がり落ちる運動です。接触点で滑らないため，重心の速度 $v_G$ と角速度 $\omega$ のあいだには幾何学的な拘束条件 $v_G = R\omega$ が成り立ちます。斜面に沿った静止摩擦力を $f$ とすると，並進と回転の方程式は次の2本になります。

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

拘束条件 $\ddot{x} = R\ddot{\phi}$ を用いて $f$ を消去すると，並進加速度は $a = \dfrac{g\sin\theta}{1 + I/(MR^2)}$ となります。摩擦なしで滑り降りる質点（$I/(MR^2) = 0$）では $g\sin\theta$ ですが，円柱（$I = \dfrac{1}{2}MR^2$）では $\dfrac{2}{3}g\sin\theta$，一様な球（$I = \dfrac{2}{5}MR^2$）では $\dfrac{5}{7}g\sin\theta$ となり，慣性モーメントが大きいほど回転にエネルギーが回って並進の加速が緩やかになります。なお純粋な転がり運動では接触点の瞬間速度が $0$ のため，静止摩擦力 $f$ は仕事をせず，並進と回転の運動エネルギーの和 $T = \dfrac{1}{2}Mv_G^2 + \dfrac{1}{2}I_G\omega^2$ と位置エネルギーの和が保存します。

さらに同じ分解は，床の上の球を水平に突く撃力の問題や，傾いたまま倒れずに首を振るコマの運動にもそのまま使えます。重心より高さ $h$ だけ上を水平力積 $J$ で打てば，並進運動量 $Mv_0 = J$ と重心まわりの角運動量 $I\omega_0 = Jh$ が同時に変化するため，$h = I/(MR)$ を選ぶと打った直後から滑らずに転がり始めます。また速く自転する対称コマでは，大きな角運動量 $\boldsymbol{L}$ に対して重力による力のモーメント $\boldsymbol{N} = \boldsymbol{r}_G \times (M\boldsymbol{g})$ が常に $\boldsymbol{L}$ と水平方向に直交するため，角運動量の変化 $\mathrm{d}\boldsymbol{L} = \boldsymbol{N}\,\mathrm{d}t$ は $\boldsymbol{L}$ の大きさではなく向きだけを鉛直軸まわりに回し続け，一定の角速度 $\Omega = \dfrac{Mgl}{I_3\omega_3}$ による**歳差運動**が起こります。

<figure class="problem-figure" markdown>
![対称コマの定常歳差運動](../../assets/figures/mechanics/09_000-t3-light.svg#only-light)
![対称コマの定常歳差運動](../../assets/figures/mechanics/09_000-t3-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [転がり運動](09_040.md)
- [回転運動とエネルギー](09_050.md)
- [撃力と角運動量](09_060.md)
- [コマの歳差運動](09_070.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[慣性テンソルの主軸【線形代数】](../../07linear_algebra/06/06_020.md){ .related__link }</li>
<li markdown>[東大理物 平成10年度 一般教育科目 物理学 第1問：斜面を転がり落ちる剛体の運動と石球・トロッコの衝突判定【院試過去問】](../../pastexam/todai-ributsu/H10_ippan_butsuri_1.md){ .related__link }</li>
<li markdown>[東大理物 平成29年度 数学 第2問：外積行列とロドリゲスの回転公式【院試過去問】](../../pastexam/todai-ributsu/H29_sugaku_2.md){ .related__link }</li>
</ul>
</section>
