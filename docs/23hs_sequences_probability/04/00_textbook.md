---
type: textbook
---

# 確率漸化式とランダムウォークの基本事項

<section class="related related--prereq" markdown>

## 前提とする基本事項

* [数列と和・数学的帰納法の基本事項](../01/00_textbook.md)
* [確率の基本と期待値・条件付き確率の基本事項](../03/00_textbook.md)

</section>

同じ確率試行を何度も繰り返す現象では，$n$ 回目全体の経路をすべて書き出す代わりに $n$ 回目の状態から $n + 1$ 回目の状態への移り変わりを追います。
各状態の確率のあいだに関係式を立てたものを**確率漸化式**といい，第 $1$ 章で学んだ漸化式の解法を用いて遠い将来の確率や極限を求めることができます。
本章では状態遷移図による漸化式の立て方から始めて，破産問題や $1$ 次元ランダムウォーク，さらに大学物理や統計学の拡散方程式へのつながりまでを整理します。

---

## 状態遷移と確率漸化式の立て方

次の時刻の状態の確率が現在の状態の確率だけで決まる確率過程を**マルコフ連鎖**といいます。
$n + 1$ 回目に状態 $A$ にいる確率 $p_{n + 1}$ を求めるには，$n$ 回目のどの状態から $A$ へ移れるかを状態遷移図に描いて排反な場合をすべて足し合わせます。

![2状態間の遷移図と確率漸化式の構成](../../assets/figures/hs-sequences-probability/04_000-t1-light.svg#only-light){ .figure-svg }
![2状態間の遷移図と確率漸化式の構成](../../assets/figures/hs-sequences-probability/04_000-t1-dark.svg#only-dark){ .figure-svg }

全確率の和が $1$ になる関係式 $p_n + q_n = 1$ や図形の対称性を活用すると，複数の状態を含む連立漸化式も $1$ 変数だけの漸化式へ減らすことができます。
また $n \to \infty$ で確率分布が変化しなくなる極限の分布を**定常分布**といい，遷移確率行列 $P$ に対して固有値 $1$ の固有ベクトル $P\boldsymbol{\pi} = \boldsymbol{\pi}$ として求めることができます。

<div class="tb-box" data-title="確率漸化式とマルコフ遷移の基本形" markdown>

* $2$ 状態 $A, B$ の確率漸化式と全確率 $p_n + q_n = 1$

$$
p_{n + 1} = P(A \to A)p_n + P(B \to A)(1 - p_n)
$$

* 遷移確率行列 $P$ による状態ベクトルの更新と定常分布

$$
\begin{aligned}
\boldsymbol{p}_{n + 1} &= P\boldsymbol{p}_n \\
P\boldsymbol{\pi} &= \boldsymbol{\pi}
\end{aligned}
$$

</div>

<div class="textbook-problems" markdown>

* [2状態間の確率漸化式](04_010.md)
* [正多角形の頂点移動と対称性](04_020.md)
* [出た目の和の剰余と確率漸化式](04_030.md)
* [3状態遷移と吸収壁を含む漸化式](04_040.md)
* [連立確率漸化式と連勝の確率](04_060.md)
* [マルコフ連鎖の定常分布と行列の固有ベクトル](04_090.md)
* [ボールの移動と保存量・不変量](04_100.md)

</div>

---

## ランダムウォーク・吸収壁と拡散極限

数直線上を各ステップごとに確率 $p$ で $+1$，確率 $q = 1 - p$ で $-1$ だけ不規則に動く運動を**ランダムウォーク**といいます。
$n$ ステップ後の位置 $X_n$ は独立な $n$ 回の移動の和であるため，期待値の線形性と分散の加法性から $p = \dfrac{1}{2}$ のとき標準偏差が $\sqrt{n}$ に比例して広がることがわかります。

![ランダムウォークの経路と標準偏差の広がり](../../assets/figures/hs-sequences-probability/04_000-t2-light.svg#only-light){ .figure-svg }
![ランダムウォークの経路と標準偏差の広がり](../../assets/figures/hs-sequences-probability/04_000-t2-dark.svg#only-dark){ .figure-svg }

両端に到達すると動きが止まる**吸収壁**がある場合は，各出発点 $k$ からの到達確率 $u_k$ について差分方程式 $u_k = p u_{k + 1} + q u_{k - 1}$ を立てて解きます。
また鏡像の折り返しを用いると，最高到達点や負の領域を通らずに戻る確率も二項係数だけで表すことができます。

<div class="tb-box" data-title="1次元ランダムウォークの統計量" markdown>

* 確率 $p$ で $+1$，確率 $q = 1 - p$ で $-1$ 進む $n$ ステップの位置 $X_n$

$$
\begin{aligned}
E(X_n) &= n(2p - 1) \\
V(X_n) &= 4np(1 - p)
\end{aligned}
$$

</div>

時間刻み $\Delta t$ と空間刻み $\Delta x$ を微小に保ちながら比 $\dfrac{(\Delta x)^2}{2\,\Delta t} = D$ を一定にする極限をとると，離散のランダムウォークは熱伝導やブラウン運動を表す拡散方程式へとつながります。

<aside class="rigor-note" data-summary="差分方程式から拡散方程式への連続極限" markdown>

対称ランダムウォークにおいて時刻 $t + \Delta t$ に位置 $x$ にいる確率 $P(x, t + \Delta t)$ は，時刻 $t$ における左右の隣点からの流入平均として

$$
P(x, t + \Delta t) = \frac{1}{2}P(x - \Delta x, t) + \frac{1}{2}P(x + \Delta x, t)
$$

を満たします。
両辺から $P(x, t)$ を引いて $\Delta t$ で割ると右辺に $2$ 階差分が現れ，$D = \dfrac{(\Delta x)^2}{2\,\Delta t}$ を一定に保った連続極限で偏微分方程式

$$
\frac{\partial P}{\partial t} = D\frac{\partial^2 P}{\partial x^2}
$$

が導かれます。

</aside>

<div class="textbook-problems" markdown>

* [破産問題（ギャンブラーの破産）](04_050.md)
* [一次元ランダムウォークと二項分布](04_070.md)
* [ランダムウォークの最高到達点と反射原理](04_080.md)
* [ランダムウォークと拡散係数の導出（確率・統計への接続）](04_110.md)

</div>

<section class="related" markdown>

## 関連する基本事項

* [極限定理とランダムウォークの基本事項](../../13probability_statistics/03/00_textbook.md)
* [確率過程の入口の基本事項](../../13probability_statistics/05/00_textbook.md)

</section>
