---
type: textbook
---

# 1次元束縛問題の基本事項

第1章で見た自由空間の粒子は，どんな運動量 $p$ やエネルギー $E = \dfrac{p^2}{2m}$ でもとれる連続な平面波でした。ところが原子の中の電子のようにポテンシャルの谷に閉じ込められると，とつぜん飛び飛びのエネルギーだけしか許されなくなります。

なぜシュレーディンガー方程式に閉じ込めを加えるだけで**エネルギーの量子化**が起きるのでしょうか。その答えは，波動関数が遠くで発散せず存在確率を有限に保てるという**境界条件**にあります。

この章では無限井戸と有限井戸の境界接続を実際に計算しながら量子化の仕組みを追い，後半では対称性を活かす**パリティ**と分子の結合にも通じる**二重井戸の準位分裂**を扱います。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 波動関数とシュレーディンガー方程式](../01/00_textbook.md){ .related__link }</li>
<li markdown>[定数係数の同次方程式【微分方程式】](../../08differential_equations/02/02_010.md){ .related__link }</li>
</ul>
</section>

## 閉じ込めと境界条件が生むエネルギーの量子化

現実の原子がつくるクーロンポテンシャルや，分子・結晶の中で電子が感じるポテンシャルは形が複雑なため，シュレーディンガー方程式をそのまま厳密に解くことはほとんどできません。

そもそも微分方程式を立てた段階では一般解に未定の定数や任意のエネルギー $E$ が残っており，**境界条件**を与えて初めて物理的に許される状態が選び出されます。

そこで量子力学では，ある範囲の内側に粒子を引き留めて外側に高い壁をおく**井戸型ポテンシャル**という単純な骨格だけで複雑な系をモデル化します。

たとえば原子の中で電子が離散的な準位しかもてない理由をはじめ，$\mathrm{CO_2}$ のような分子の中の電子状態や半導体の量子井戸でも，まず有限の深さをもつ井戸に置き換えて境界条件を課すだけで準位の並び方や壁へのしみ出しの性質をはっきりとつかめます。

両端を固定されたギターの弦が特定の振動数の音しか出せないのと同じように，井戸に閉じ込められた物質波も境界条件を満たす波長のものだけしか生き残れません。

その仕組みを最も単純な系で確かめるため，幅 $L$ の両端に無限に高い壁を立てた**無限に深い井戸型ポテンシャル**を考えます。区間 $0 < x < L$ では $V(x) = 0$，外側では $V(x) = \infty$ です。

壁の外側ではポテンシャルが無限大なので粒子は一歩も外へ出られず，波動関数は恒等的に $0$ になります。波動関数が境界で不連続に飛び跳ねないため，両端で $\psi(0) = \psi(L) = 0$ が課されます。

井戸の内部 $0 < x < L$ における時間独立シュレーディンガー方程式を整理すると，正のエネルギー $E > 0$ に対して単振動と同じ形の微分方程式になります。

$$
-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} = E\psi \implies \frac{d^2\psi}{dx^2} = -k^2\psi
$$

ここで波数を $k = \sqrt{\dfrac{2mE}{\hbar^2}}$ とおきました。一般解は $\psi(x) = A\sin(kx) + B\cos(kx)$ です。

まず左端の条件 $\psi(0) = 0$ を代入すると $\cos 0 = 1$ より $B = 0$ が決まります。次に右端の条件 $\psi(L) = A\sin(kL) = 0$ を課します。

もし $A = 0$ にしてしまうと全空間で $\psi(x) = 0$ となり粒子が存在しない解になってしまうため，$\sin(kL) = 0$ すなわち $kL = n\pi$ が必要になります。ここから許されるエネルギーと波動関数が定まります。

$$
\begin{aligned}
E_n &= \frac{\hbar^2 k^2}{2m} = \frac{n^2\pi^2\hbar^2}{2mL^2} \\
\psi_n(x) &= \sqrt{\frac{2}{L}}\sin\left(\frac{n\pi x}{L}\right)
\end{aligned}
$$

ここで量子数 $n$ は $1, 2, 3, \dots$ の正の整数であり，係数 $\sqrt{\dfrac{2}{L}}$ は $\int_0^L |\psi_n(x)|^2\,dx = 1$ の規格化条件から求まります。

注目したいのは $n = 0$ が許されないため，最低エネルギー $E_1 = \dfrac{\pi^2\hbar^2}{2mL^2}$ が必ず正の値をとる点です。幅 $L$ に閉じ込めた時点で第1章の不確定性関係 $\Delta x\,\Delta p \ge \dfrac{\hbar}{2}$ により運動量の広がりが $0$ になれず，**零点エネルギー**が残ります。

## 有限井戸のしみ出しと接続条件

現実の量子井戸は壁の高さが無限大ではなく，有限の深さ $V_0 > 0$ をもちます。$-a < x < a$ で $V = -V_0$，外側 $|x| \ge a$ で $V = 0$ となる幅 $2a$ の左右対称な井戸で，エネルギー $-V_0 < E < 0$ の束縛状態を考えます。

古典力学の粒子であれば，$V(x) > E$ となる壁の外側では運動エネルギーが負になるため絶対に外へ出られません。しかし量子力学では，外側 $|x| \ge a$ のシュレーディンガー方程式は次の形をとります。

$$
-\frac{\hbar^2}{2m}\frac{d^2\psi_{\mathrm{out}}}{dx^2} = E\psi_{\mathrm{out}} \implies \frac{d^2\psi_{\mathrm{out}}}{dx^2} = \kappa^2\psi_{\mathrm{out}}
$$

ここで $E < 0$ なので $\kappa = \sqrt{\dfrac{2m(-E)}{\hbar^2}}$ は正の実数です。右辺の符号がプラスであるため解は振動せず，指数関数 $C e^{-\kappa x} + D e^{\kappa x}$ になります。

遠く $x \to +\infty$ で波動関数が発散して規格化できなくなるのを防ぐには $D = 0$ とおくしかなく，$x \ge a$ の領域には $\psi_{\mathrm{out}}(x) = C e^{-\kappa x}$ が残ります。つまり壁の高さが有限であれば，粒子は壁の外側へ指数関数的に**しみ出し**ます。

<figure class="problem-figure" markdown>
![無限井戸と有限井戸における波動関数の境界条件としみ出し](../../assets/figures/quantum-mechanics/03_000-t1-light.svg#only-light)
![無限井戸と有限井戸における波動関数の境界条件としみ出し](../../assets/figures/quantum-mechanics/03_000-t1-dark.svg#only-dark)
</figure>

壁の外へ波がしみ出せる分，井戸の中に無理やり押し込められた無限井戸よりも波動関数の実質的な波長が長くなります。波長が長いほど運動量と曲率が緩やかになるため，同じ幅でも有限井戸の方が基底エネルギーは低くなります。

では許されるエネルギー $E$ はどうやって決まるでしょうか。有限の壁の境界 $x = a$ では，波動関数 $\psi(x)$ だけでなくその微分 $\psi'(x)$ も連続につながる必要があります。

2階微分 $\psi''$ を含むシュレーディンガー方程式において，もし傾き $\psi'$ が跳び跳ねると $\psi''$ に無限大の尖りが生じ，有限なポテンシャルの段差と釣り合わなくなるからです。

$k = \sqrt{\dfrac{2m(E + V_0)}{\hbar^2}}$ とおいて，左右対称な偶関数 $\psi_{\mathrm{in}}(x) = A\cos(kx)$ と外側の $\psi_{\mathrm{out}}(x) = C e^{-\kappa x}$ を $x = a$ で接続してみます。

$$
\begin{aligned}
A\cos(ka) &= C e^{-\kappa a} \\
-Ak\sin(ka) &= -C\kappa e^{-\kappa a}
\end{aligned}
$$

下の式を上の式で辺々割ると未知係数 $A$ と $C e^{-\kappa a}$ がきれいに消え，$\kappa = k\tan(ka)$ という条件式が残ります。奇関数 $\psi_{\mathrm{in}}(x) = B\sin(kx)$ で同じ計算を行えば $\kappa = -k\cot(ka)$ になります。

この式は式変形だけで $E$ について解くことができません。そこで無次元変数 $\xi = ka$，$\eta = \kappa a$ を導入すると $\xi^2 + \eta^2 = \dfrac{2ma^2V_0}{\hbar^2} \equiv R_0^2$ という円の方程式になり，許されるエネルギーは第1象限の円と2本の曲線との交点として決まります。

$$
\begin{aligned}
\eta &= \xi\tan\xi \\
\eta &= -\xi\cot\xi
\end{aligned}
$$

<figure class="problem-figure" markdown>
![有限井戸型ポテンシャルにおける量子化条件のグラフ解](../../assets/figures/quantum-mechanics/03_000-t3-light.svg#only-light)
![有限井戸型ポテンシャルにおける量子化条件のグラフ解](../../assets/figures/quantum-mechanics/03_000-t3-dark.svg#only-dark)
</figure>

このグラフから，1次元量子力学の大切な性質が2つ一目で読み取れます。

1つ目は，**左右対称な1次元井戸ではどれだけ浅く狭い井戸でも必ず最低1つは束縛状態が存在する**ことです。偶状態の曲線 $\eta = \xi\tan\xi$ が原点 $(0, 0)$ から出発するため，半径 $R_0$ がどれだけ小さくても必ず1回は交わるからです。

2つ目は，2つ目以降の準位や奇状態は井戸が十分に深くないと現れないことです。$\eta = -\xi\cot\xi$ は $\xi = \dfrac{\pi}{2}$ から始まるため，奇状態が存在するには $R_0 > \dfrac{\pi}{2}$ が必要になります。

片側を無限の壁 $x \le 0$ で塞いだ**半無限井戸**には，対称な井戸の奇関数の解だけが残ります。この事実から，半無限井戸では，ある深さ以上でないと束縛状態が生まれないことがわかります。

<aside class="rigor-note" data-summary="デルタ関数ポテンシャルでの微分 ψ'(x) の跳びを確認する" markdown>
ポテンシャルが $V(x) = -\alpha\delta(x)$ のように無限大の尖りを1点だけもつ場合は，$\psi''$ にデルタ関数が現れるため $\psi'(x)$ に一定の跳びが許されます。

時間独立シュレーディンガー方程式を原点の周り $[-\epsilon, +\epsilon]$ で積分して $\epsilon \to 0$ の極限をとります。

$$
-\frac{\hbar^2}{2m}\bigl[\psi'(+0) - \psi'(-0)\bigr] - \alpha\psi(0) = 0
$$

$\psi(x) = A e^{-\kappa|x|}$ を代入すると $\psi'(+0) - \psi'(-0) = -2\kappa A$ となるため，$2\kappa = \dfrac{2m\alpha}{\hbar^2}$ からただ1つの束縛状態エネルギー $E = -\dfrac{m\alpha^2}{2\hbar^2}$ が求まります。
</aside>

<div class="tb-box" data-title="1次元束縛状態の境界条件と量子化" markdown>
$$
\begin{aligned}
\psi_{\mathrm{in}}(a) &= \psi_{\mathrm{out}}(a) \\
\psi_{\mathrm{in}}'(a) &= \psi_{\mathrm{out}}'(a) \\
\xi\tan\xi &= \eta \\
-\xi\cot\xi &= \eta
\end{aligned}
$$

ここで無次元変数は $\xi = ka$，$\eta = \kappa a$ であり，$\xi^2 + \eta^2 = \dfrac{2ma^2V_0}{\hbar^2}$ を満たします。
</div>

各井戸での境界条件の立て方とエネルギーの計算は，次の4題で練習できます。

<div class="textbook-problems" markdown>
- [無限に深い井戸型ポテンシャル](03_010.md)
- [有限に深い井戸型ポテンシャル](03_020.md)
- [デルタ関数ポテンシャルの束縛状態](03_040.md)
- [半無限井戸と境界条件](03_060.md)
</div>

## 対称性とパリティ・二重井戸の準位分裂

前節の有限井戸では，最初から波動関数を偶関数 $\cos(kx)$ と奇関数 $\sin(kx)$ に分けて計算しました。この見通しを可能にしているのが空間の対称性です。

座標を反転させる**パリティ演算子** $\hat{P}f(x) = f(-x)$ を考えます。同じ操作を2回繰り返すと元の位置へ戻るため $\hat{P}^2 f(x) = f(x)$ すなわち $\hat{P}^2 = \hat{I}$ が成り立ちます。

したがって固有値方程式 $\hat{P}\psi = p\psi$ の両辺にもう一度 $\hat{P}$ を掛けると $p^2\psi = \psi$ となり，固有値は $+1$ と $-1$ に限られます。固有値 $+1$ の固有関数が**偶関数**，$-1$ の固有関数が**奇関数**です。

ここでポテンシャルが左右対称 $V(-x) = V(x)$ を満たすとき，任意の関数 $f(x)$ に $\hat{H}\hat{P}$ と $\hat{P}\hat{H}$ をそれぞれ作用させると結果が一致します。

$$
\begin{aligned}
\hat{H}\bigl(\hat{P}f(x)\bigr) &= -\frac{\hbar^2}{2m}\frac{d^2 f(-x)}{dx^2} + V(x)f(-x) \\
\hat{P}\bigl(\hat{H}f(x)\bigr) &= -\frac{\hbar^2}{2m}f''(-x) + V(-x)f(-x)
\end{aligned}
$$

つまり $[\hat{H}, \hat{P}] = 0$ であり，対称なポテンシャルではハミルトニアンとパリティ演算子が交換します。さらに1次元の束縛状態には縮退がないため，すべての束縛固有状態は自動的に偶関数か奇関数のどちらかになり，境界条件を片側 $x \ge 0$ だけで解けるようになります。

この対称性の見方がさらに威力を発揮するのが，左右に同じ形の深い井戸が2つ並んだ**二重井戸ポテンシャル**です。

間の障壁が無限に厚いとき，右の井戸の基底状態 $\phi_R(x)$ と左の井戸の基底状態 $\phi_L(x) = \phi_R(-x)$ は互いに独立で，同じエネルギー期待値 $\alpha = \langle\phi_R|\hat{H}|\phi_R\rangle = \langle\phi_L|\hat{H}|\phi_L\rangle$ に縮退しています。

ところが障壁が有限になると，左右の波動関数が障壁の中へしみ出してわずかに重なり合います。その結果，ハミルトニアンの非対角な**トンネル積分** $\beta = \langle\phi_L|\hat{H}|\phi_R\rangle = \langle\phi_R|\hat{H}|\phi_L\rangle$ が $0$ でなくなり，左右が混ざった状態へ組み替わります。

全系のハミルトニアンも左右対称なので，固有状態はパリティの固有状態である対称状態 $\psi_+$ と反対称状態 $\psi_-$ になります。$\phi_R$ と $\phi_L$ の重なりが小さくほぼ直交しているとして規格化すると $\psi_\pm(x) = \dfrac{1}{\sqrt{2}}\bigl[\phi_R(x) \pm \phi_L(x)\bigr]$ となり，エネルギー期待値は次のように展開できます。

$$
\begin{aligned}
E_\pm &= \langle\psi_\pm|\hat{H}|\psi_\pm\rangle \\
&= \frac{1}{2}\Bigl(\langle\phi_R|\hat{H}|\phi_R\rangle + \langle\phi_L|\hat{H}|\phi_L\rangle \pm \langle\phi_R|\hat{H}|\phi_L\rangle \pm \langle\phi_L|\hat{H}|\phi_R\rangle\Bigr) \\
&= \alpha \pm \beta
\end{aligned}
$$

<figure class="problem-figure" markdown>
![二重井戸ポテンシャルにおける対称状態・反対称状態と準位分裂](../../assets/figures/quantum-mechanics/03_000-t2-light.svg#only-light)
![二重井戸ポテンシャルにおける対称状態・反対称状態と準位分裂](../../assets/figures/quantum-mechanics/03_000-t2-dark.svg#only-dark)
</figure>

通常の基底状態では $\beta < 0$ となるため，真ん中に節をもたない対称状態 $\psi_+$ のエネルギー $E_+ = \alpha + \beta$ が下がり，原点で $0$ を横切る反対称状態 $\psi_-$ のエネルギー $E_- = \alpha - \beta$ が上がります。

こうして元は1つに縮退していた準位が $\Delta E = E_- - E_+ = 2|\beta|$ だけ2本に分かれます。この**準位分裂**は，2つの原子が近づいて結合状態と反結合状態をつくる共有結合や，結晶の中でエネルギー帯が広がっていく仕組みの原型になっています。

<div class="tb-box" data-title="パリティと二重井戸の準位分裂" markdown>
$$
\begin{aligned}
[\hat{H}, \hat{P}] &= 0 \\
\psi_\pm(x) &= \frac{1}{\sqrt{2}}\bigl[\phi_R(x) \pm \phi_L(x)\bigr] \\
E_\pm &= \alpha \pm \beta
\end{aligned}
$$

対称状態 $\psi_+$ は節をもたないため反対称状態 $\psi_-$ よりエネルギーが低くなります。
</div>

パリティの性質と二重井戸の準位分裂は，次の2題で手を動かして確かめます。

<div class="textbook-problems" markdown>
- [パリティと固有状態の分類](03_030.md)
- [二重井戸ポテンシャルと準位分裂](03_050.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第4章 ポテンシャル障壁とトンネル効果](../04/00_textbook.md){ .related__link }</li>
<li markdown>[調和振動子の基底状態【量子力学】](../05/05_020.md){ .related__link }</li>
<li markdown>[東大理物 令和8年度 第1問：1次元周期ポテンシャル【院試過去問】](../../pastexam/todai-ributsu/R8_1.md){ .related__link }</li>
</ul>
</section>
