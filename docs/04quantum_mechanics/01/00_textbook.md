---
type: textbook
---

# 波動関数とシュレーディンガー方程式の基本事項

古典力学では，粒子の位置と速度が同じ時刻にきっちり決まり，運動方程式から軌道 $x(t)$ を求めます。しかし原子や電子のようなミクロな世界では，粒子が波のような広がりをもつため，位置と運動量を同時に1点へ絞ることができません。

そこで量子力学では，粒子の状態を複素数の波である**波動関数** $\Psi(x, t)$ で表し，その時間変化を決める**シュレーディンガー方程式**を出発点にします。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[合成関数と逆関数の微分【微積分】](../../14calculus/03/03_010.md){ .related__link }</li>
<li markdown>[置換積分と部分積分【微積分】](../../14calculus/04/04_010.md){ .related__link }</li>
<li markdown>[定数係数の同次方程式【微分方程式】](../../08differential_equations/02/02_010.md){ .related__link }</li>
</ul>
</section>

## 波動関数・期待値・不確定性関係

波動関数 $\Psi(x, t)$ の絶対値の2乗 $\rho(x, t) = |\Psi(x, t)|^2$ は，時刻 $t$ に位置 $x$ の微小区間 $dx$ のあいだに粒子が見つかる確率密度を表します。これを**ボルンの確率解釈**といいます。

粒子は空間のどこかに必ず1個存在するため，全空間にわたる確率の合計はつねに $1$ にならなければなりません。この条件 $\int_{-\infty}^{\infty} |\psi(x)|^2\,dx = 1$ を**規格化条件**と呼びます。

位置と運動量は古典的な数値ではなく，波動関数に作用する**演算子**として表されます。1次元では位置を $\hat{x} = x$，運動量を $\hat{p} = -i\hbar\dfrac{d}{dx}$ と定義します。

同じ状態 $\psi(x)$ を何度も測定したときに得られる平均値を**期待値**といい，$\langle A\rangle = \int_{-\infty}^{\infty} \psi^*(x)\hat{A}\psi(x)\,dx$ で計算します。また測定値のばらつきは分散 $(\Delta A)^2 = \langle \hat{A}^2\rangle - \langle A\rangle^2$ で表されます。

物理量に対応する演算子は，どのような測定結果も必ず実数になるように**エルミート性** $\int f^*(\hat{A}g)\,dx = \int (\hat{A}f)^* g\,dx$ を満たします。さらにエルミート演算子の異なる固有値に属する固有関数は互いに直交します。

位置と運動量の演算子は掛ける順番を入れ替えると結果が異なり，任意の滑らかな関数 $f(x)$ に作用させると次の関係が現れます。

$$
\begin{aligned}
(\hat{x}\hat{p} - \hat{p}\hat{x})f(x) &= -i\hbar x\frac{df}{dx} + i\hbar\frac{d}{dx}\bigl(xf(x)\bigr) \\
&= i\hbar f(x)
\end{aligned}
$$

このように演算子どうしの差を $[\hat{x}, \hat{p}] = i\hbar$ と書いたものを**交換関係**といいます。この非可換性から，位置の広がり $\Delta x$ と運動量の広がり $\Delta p$ を同時に $0$ へ近づけることはできないという**不確定性関係** $\Delta x\,\Delta p \ge \dfrac{\hbar}{2}$ が導かれます。

<figure class="problem-figure" markdown>
![波動関数の広がりΔxの違いの比較](../../assets/figures/quantum-mechanics/01_000-t2-light.svg#only-light)
![波動関数の広がりΔxの違いの比較](../../assets/figures/quantum-mechanics/01_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="波動関数と基本演算子" markdown>
$$
\begin{aligned}
\int_{-\infty}^{\infty} |\psi(x)|^2\,dx &= 1 \\
\langle A\rangle &= \int_{-\infty}^{\infty} \psi^*(x)\hat{A}\psi(x)\,dx \\
\hat{x} &= x \\
\hat{p} &= -i\hbar\frac{d}{dx} \\
[\hat{x}, \hat{p}] &= i\hbar
\end{aligned}
$$

標準偏差 $\Delta x$ と $\Delta p$ は不確定性関係 $\Delta x\,\Delta p \ge \dfrac{\hbar}{2}$ を満たします。
</div>

規格化と期待値の計算から演算子の交換関係，エルミート性，不確定性関係の導出までは次の問題で確かめます。

<div class="textbook-problems" markdown>
- [波動関数の規格化](01_010.md)
- [期待値と分散](01_020.md)
- [運動量演算子と交換関係](01_030.md)
- [エルミート演算子と固有値](01_060.md)
- [不確定性関係](01_070.md)
</div>

## シュレーディンガー方程式と確率の保存

波動関数 $\Psi(x, t)$ の時間発展を決める基本方程式が**時間依存シュレーディンガー方程式**です。

$$
i\hbar\frac{\partial\Psi}{\partial t} = \left(-\frac{\hbar^2}{2m}\frac{\partial^2}{\partial x^2} + V(x)\right)\Psi = \hat{H}\Psi
$$

右辺の演算子 $\hat{H}$ を**ハミルトニアン**と呼びます。ポテンシャル $V(x)$ が時間 $t$ を含まないときは，変数分離 $\Psi(x, t) = \phi(x)T(t)$ を試みると空間部分と時間部分がきれいに分かれます。

時間部分は $T(t) = e^{-iEt/\hbar}$ と解け，空間部分 $\phi(x)$ はエネルギー固有値方程式 $\hat{H}\phi(x) = E\phi(x)$ を満たします。これが**時間独立シュレーディンガー方程式**です。

この解では確率密度 $|\Psi(x, t)|^2 = |\phi(x)|^2$ が時間とともにまったく変化しないため**定常状態**と呼ばれます。

また一般の状態 $\Psi(x, t)$ でも，時間が経つにつれて全空間の確率の和が $1$ からずれてはいけません。実際，シュレーディンガー方程式から確率密度 $\rho = |\Psi|^2$ の時間変化を計算すると，**確率流密度** $J(x, t)$ と結ぶ**連続の式**が得られます。

$$
\frac{\partial\rho}{\partial t} + \frac{\partial J}{\partial x} = 0
$$

<figure class="problem-figure" markdown>
![区間内の確率密度と境界を横切る確率流密度](../../assets/figures/quantum-mechanics/01_000-t1-light.svg#only-light)
![区間内の確率密度と境界を横切る確率流密度](../../assets/figures/quantum-mechanics/01_000-t1-dark.svg#only-dark)
</figure>

区間 $[x_1, x_2]$ の中で確率が増減した分は，境界 $x_1, x_2$ を出入りした確率の流れに等しくなります。

<aside class="rigor-note" data-summary="シュレーディンガー方程式から連続の式を導く" markdown>
$\rho = \Psi^*\Psi$ を時間で微分し，シュレーディンガー方程式と複素共役の方程式を代入します。

$$
\begin{aligned}
\frac{\partial\rho}{\partial t} &= \frac{\partial\Psi^*}{\partial t}\Psi + \Psi^*\frac{\partial\Psi}{\partial t} \\
&= -\frac{\hbar}{2mi}\frac{\partial}{\partial x}\left(\Psi^*\frac{\partial\Psi}{\partial x} - \frac{\partial\Psi^*}{\partial x}\Psi\right)
\end{aligned}
$$

ポテンシャル $V(x)$ が実数なので $V(x)\Psi^*\Psi$ の項は打ち消し合い，括弧内を $J(x, t) = \dfrac{\hbar}{2mi}\left(\Psi^*\dfrac{\partial\Psi}{\partial x} - \dfrac{\partial\Psi^*}{\partial x}\Psi\right)$ とおけば連続の式が成り立ちます。
</aside>

<div class="tb-box" data-title="シュレーディンガー方程式と確率流" markdown>
$$
\begin{aligned}
i\hbar\frac{\partial\Psi}{\partial t} &= \hat{H}\Psi \\
\hat{H}\phi(x) &= E\phi(x) \\
J(x, t) &= \frac{\hbar}{2mi}\left(\Psi^*\frac{\partial\Psi}{\partial x} - \frac{\partial\Psi^*}{\partial x}\Psi\right)
\end{aligned}
$$

定常状態は $\Psi(x, t) = \phi(x)e^{-iEt/\hbar}$ の形をもちます。
</div>

時間依存解の組み立て方と連続の式の導出は，次の2題で実際に計算して確認します。

<div class="textbook-problems" markdown>
- [時間依存シュレーディンガー方程式](01_040.md)
- [確率保存と連続の式](01_050.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第2章 ブラケット記法と量子力学の描像](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第3章 1次元束縛問題](../03/00_textbook.md){ .related__link }</li>
<li markdown>[電流密度と連続の式【電磁気学】](../../02electromagnetism/04/04_010.md){ .related__link }</li>
</ul>
</section>
