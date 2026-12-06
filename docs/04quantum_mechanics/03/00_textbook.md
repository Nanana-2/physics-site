---
type: textbook
---

# 1次元束縛問題の基本事項

第1章では時間独立シュレーディンガー方程式 $\hat{H}\psi(x) = E\psi(x)$ を得ました。しかしポテンシャルに閉じ込められた粒子を解いてみると，古典力学のようにどんなエネルギーでも許されるわけではなく，特定の離散的なエネルギーだけしか存在できないことがわかります。

この**エネルギーの量子化**は，遠くで波動関数が発散せず規格化できるという**境界条件**から必然的に現れます。この章では無限井戸と有限井戸の比較から始めて，対称性を活かす**パリティ**や**二重井戸の準位分裂**まで整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 波動関数とシュレーディンガー方程式](../01/00_textbook.md){ .related__link }</li>
<li markdown>[定数係数の同次方程式【微分方程式】](../../08differential_equations/02/02_010.md){ .related__link }</li>
</ul>
</section>

## 井戸型ポテンシャルと量子化の仕組み

はじめに，幅 $L$ の両端に無限に高い壁を立てた**無限に深い井戸型ポテンシャル**を考えます。壁の外ではポテンシャルが無限大なので粒子は存在できず，両端 $x = 0$ と $x = L$ で波動関数が $\psi(0) = \psi(L) = 0$ になる必要があります。

内部 $0 < x < L$ で $-\dfrac{\hbar^2}{2m}\dfrac{d^2\psi}{dx^2} = E\psi$ を解くと，一般解は $k = \sqrt{\dfrac{2mE}{\hbar^2}}$ を使って $A\sin kx + B\cos kx$ になります。両端で $0$ にする条件から $B = 0$ と $kL = n\pi$ が課され，エネルギーは離散的な値 $E_n = \dfrac{n^2\pi^2\hbar^2}{2mL^2}$ に限られます。

次に壁の高さが有限の深さ $V_0$ である**有限に深い井戸型ポテンシャル**を見てみます。エネルギーが壁より低い $-V_0 < E < 0$ の状態では，古典力学なら壁に跳ね返されて外へ出られません。

ところが量子力学では，壁の外の $E < V(x)$ の領域でも波動関数はすぐには $0$ になりません。外側のシュレーディンガー方程式 $\dfrac{d^2\psi}{dx^2} = \kappa^2\psi$ は指数関数 $e^{\pm\kappa x}$ を解にもち，無限遠で発散しない側の $e^{-\kappa|x|}$ として壁の中へ指数関数的に**しみ出し**ます。

<figure class="problem-figure" markdown>
![無限井戸と有限井戸における波動関数の境界条件としみ出し](../../assets/figures/quantum-mechanics/03_000-t1-light.svg#only-light)
![無限井戸と有限井戸における波動関数の境界条件としみ出し](../../assets/figures/quantum-mechanics/03_000-t1-dark.svg#only-dark)
</figure>

有限の壁の境界では，波動関数 $\psi(x)$ だけでなくその微分 $\psi'(x)$ も滑らかにつながる必要があります。これは確率流密度や運動量が境界で不自然に飛び跳ねないようにするためです。

こうして壁の外まで波動関数がしみ出す分，実質的な波長が無限井戸より長くなるため，同じ幅の井戸でも有限井戸の方が基底エネルギーは低く抑えられます。

<aside class="rigor-note" data-summary="デルタ関数ポテンシャルでの微分 ψ'(x) の跳びを確認する" markdown>
ポテンシャルが $V(x) = -\alpha\delta(x)$ のように無限大の尖りを一点だけもつ場合，波動関数 $\psi(x)$ 自体は連続ですが，傾き $\psi'(x)$ は原点で不連続に折れ曲がります。

シュレーディンガー方程式 $-\dfrac{\hbar^2}{2m}\psi''(x) - \alpha\delta(x)\psi(x) = E\psi(x)$ を原点の周り $[-\epsilon, +\epsilon]$ で積分し $\epsilon \to 0$ とすると，跳びの大きさ $\psi'(+0) - \psi'(-0) = -\dfrac{2m\alpha}{\hbar^2}\psi(0)$ が得られます。
</aside>

<div class="tb-box" data-title="1次元束縛問題の解き方" markdown>
領域ごとに定数係数の2階微分方程式を立て，$E$ と $V$ の大小で解の形を選びます。

$$
\begin{aligned}
\frac{d^2\psi}{dx^2} &= -k^2\psi \quad (E > V) \\
\frac{d^2\psi}{dx^2} &= +\kappa^2\psi \quad (E < V)
\end{aligned}
$$

無限遠で発散する項を落とし，有限な境界では $\psi(x)$ と $\psi'(x)$ の連続性からエネルギー固有値を決めます。
</div>

無限井戸と有限井戸に加えて，デルタ関数井戸や半無限井戸で境界条件の立て方を練習するのが次の4題です。

<div class="textbook-problems" markdown>
- [無限に深い井戸型ポテンシャル](03_010.md)
- [有限に深い井戸型ポテンシャル](03_020.md)
- [デルタ関数ポテンシャルの束縛状態](03_040.md)
- [半無限井戸と境界条件](03_060.md)
</div>

## 対称性とパリティ・二重井戸の準位分裂

ポテンシャルが左右対称 $V(-x) = V(x)$ であるときは，境界条件の計算を半分に減らす見方があります。座標を反転させる**パリティ演算子** $\hat{P}f(x) = f(-x)$ を導入します。

同じ操作を2回繰り返すと元に戻るため $\hat{P}^2 = \hat{I}$ が成り立ち，固有値は $+1$ と $-1$ に限られます。固有値 $+1$ の状態は**偶関数**，$-1$ の状態は**奇関数**です。

ポテンシャルが左右対称であればハミルトニアンとパリティ演算子は交換し，$[\hat{H}, \hat{P}] = 0$ が成り立ちます。そのためエネルギー固有状態は最初から偶関数か奇関数のどちらかに分けて探すことができます。

さらにこの考え方を発展させると，左右に並んだ2つの同じ井戸をもつ**二重井戸ポテンシャル**が見通しよく理解できます。もし2つの井戸の間の壁が無限に厚ければ，右の井戸の基底状態 $\phi_R(x)$ と左の井戸の基底状態 $\phi_L(x)$ は同じエネルギー $E_0$ に縮退しています。

壁が有限で波動関数がしみ出して重なり合うと，2つは対称な重ね合わせ $\psi_+ \propto \phi_R + \phi_L$ と反対称な重ね合わせ $\psi_- \propto \phi_R - \phi_L$ に組み替わります。

<figure class="problem-figure" markdown>
![二重井戸ポテンシャルにおける対称状態・反対称状態と準位分裂](../../assets/figures/quantum-mechanics/03_000-t2-light.svg#only-light)
![二重井戸ポテンシャルにおける対称状態・反対称状態と準位分裂](../../assets/figures/quantum-mechanics/03_000-t2-dark.svg#only-dark)
</figure>

真ん中に節をもたない偶状態 $\psi_+$ は曲率が緩やかなためエネルギー $E_+$ が下がり，原点で $0$ を横切る奇状態 $\psi_-$ は曲率がきつくなるためエネルギー $E_-$ が上がります。この結果，元は同じだった準位が2本に分裂します。

<div class="tb-box" data-title="パリティの固有値と対称・反対称状態" markdown>
$$
\begin{aligned}
\hat{P}\psi(x) &= \psi(-x) = \pm\psi(x) \\
\psi_\pm(x) &= C_\pm\bigl[\phi_R(x) \pm \phi_L(x)\bigr]
\end{aligned}
$$

対称なポテンシャル $V(-x) = V(x)$ では $[\hat{H}, \hat{P}] = 0$ となり，二重井戸では節のない $\psi_+$ のエネルギーが低くなります。
</div>

パリティ演算子の性質と二重井戸のエネルギー分裂は，次の2題で手を動かして確認します。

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
