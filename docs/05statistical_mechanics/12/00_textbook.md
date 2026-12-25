---
type: textbook
---

# 密度行列の基本事項

量子力学では，系の状態を状態ベクトル $|\psi\rangle$ で表します。ところが実際の実験や熱統計力学では，どの純粋状態にいるかが古典的な確率 $p_i$ でしかわからないという状況や，2つの粒子がもつれた全体から片方だけを取り出して見るという状況が必ず現れます。

こうした古典的な不確かさと量子的な重ね合わせの両方を1つの演算子で統一的に扱う道具が**密度行列**です。この章では，密度行列の定義と基本性質，スピン $1/2$ におけるブロッホ球での表示，部分系の**縮約密度行列**，そして時間発展と熱平衡状態を順に整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第3章 カノニカル分布](../03/00_textbook.md){ .related__link }</li>
<li markdown>[量子力学 スピンと二準位系](../../04quantum_mechanics/07/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 密度行列の定義と純粋状態・混合状態

規格化された量子状態 $|\psi_i\rangle$ が古典的な確率 $p_i$ で実現するとき，ただし $p_i \ge 0$ かつ $\displaystyle\sum_i p_i = 1$ です，物理量 $\hat{A}$ の期待値は $\langle\hat{A}\rangle = \displaystyle\sum_i p_i \langle\psi_i|\hat{A}|\psi_i\rangle$ になります。

この計算から測定する量 $\hat{A}$ と系の状態の情報を切り分けるために，**密度行列** $\rho$ を定義します。

$$
\rho = \sum_i p_i |\psi_i\rangle\langle\psi_i|
$$

これを使うと，あらゆる物理量の期待値はトレースを使った1つの式で書くことができます。

$$
\langle\hat{A}\rangle = \mathrm{Tr}(\rho\hat{A})
$$

密度行列 $\rho$ は必ず次の3つの性質を満たします。

- **規格化**：$\mathrm{Tr}(\rho) = \displaystyle\sum_i p_i = 1$
- **エルミート性**：$\rho^\dagger = \rho$，そのため固有値はすべて実数
- **半正定値性**：任意の状態 $|\phi\rangle$ について $\langle\phi|\rho|\phi\rangle \ge 0$，そのためすべての固有値が $0$ 以上

さらに $\mathrm{Tr}(\rho^2) \le 1$ がつねに成り立ち，単一の純粋状態 $|\psi\rangle$ で書けるときだけ等号 $\mathrm{Tr}(\rho^2) = 1$ が成り立ちます。$\mathrm{Tr}(\rho^2) < 1$ となる状態は**混合状態**と呼ばれます。

<figure class="problem-figure" markdown>
![スピン1/2における古典混合状態Aと量子重ね合わせ状態Bの密度行列と期待値の違い](../../assets/figures/statistical-mechanics/12_000-t1-light.svg#only-light)
![スピン1/2における古典混合状態Aと量子重ね合わせ状態Bの密度行列と期待値の違い](../../assets/figures/statistical-mechanics/12_000-t1-dark.svg#only-dark)
</figure>

スピン $1/2$ 系で比べるとその違いが一目でわかります。確率 $\dfrac{1}{2}$ ずつで $|+\rangle$ と $|-\rangle$ を混ぜた状態Aと，重ね合わせ状態 $|+x\rangle = \dfrac{1}{\sqrt{2}}(|+\rangle + |-\rangle)$ の状態Bは，$z$ 方向を測定するとどちらも $\dfrac{1}{2}$ の確率で上下が出ます。しかし密度行列は次のようにはっきり違います。

$$
\begin{aligned}
\rho_A &= \frac{1}{2}\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} \\
\rho_B &= \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}
\end{aligned}
$$

**非対角成分**が状態Aでは $0$，状態Bでは $\dfrac{1}{2}$ です。この非対角成分こそが量子的な位相関係，すなわち**コヒーレンス**の有無を表しており，$\sigma_x$ の期待値を測ると状態Aでは $0$，状態Bでは $+1$ となって明確に見分けることができます。

また任意のスピン $1/2$ 系の密度行列は，**ブロッホベクトル** $\boldsymbol{P} = (P_x, P_y, P_z)$ とパウリ行列を使って $\rho = \dfrac{1}{2}(I + \boldsymbol{P}\cdot\boldsymbol{\sigma})$ と展開できます。$|\boldsymbol{P}| = 1$ が球面上の純粋状態，$|\boldsymbol{P}| < 1$ が球の内部の混合状態，原点 $\boldsymbol{P} = \boldsymbol{0}$ が最大混合状態 $\dfrac{1}{2}I$ に対応します。

<figure class="problem-figure" markdown>
![ブロッホ球の断面図と純粋状態・混合状態・最大混合状態の対応](../../assets/figures/statistical-mechanics/12_000-t2-light.svg#only-light)
![ブロッホ球の断面図と純粋状態・混合状態・最大混合状態の対応](../../assets/figures/statistical-mechanics/12_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="密度行列の基本式" markdown>
$$
\begin{aligned}
\rho &= \sum_i p_i |\psi_i\rangle\langle\psi_i| \\
\langle\hat{A}\rangle &= \mathrm{Tr}(\rho\hat{A})
\end{aligned}
$$

純粋状態では $\mathrm{Tr}(\rho^2) = 1$，混合状態では $\mathrm{Tr}(\rho^2) < 1$ となります。
</div>

<div class="textbook-problems" markdown>
- [密度行列の性質](12_010.md)
- [密度行列の基本：スピン1/2系](12_020.md)
</div>

## 部分系の縮約密度行列

密度行列が不可欠になるもう一つの場面が，2つの部分系AとBからなる合成系です。合成系全体が純粋なもつれ状態 $|\Psi\rangle = \dfrac{1}{\sqrt{2}}\bigl(|0\rangle_A|0\rangle_B + |1\rangle_A|1\rangle_B\bigr)$ にあるとします。

系Aだけを測定する観測者にとっては，系Bの状態をすべて足し合わせた**部分トレース** $\rho_A = \mathrm{Tr}_B(\rho)$ が有効な状態になります。これを**縮約密度行列**といいます。

$$
\rho_A = \mathrm{Tr}_B\bigl(|\Psi\rangle\langle\Psi|\bigr) = \frac{1}{2}\bigl(|0\rangle_A\langle 0| + |1\rangle_A\langle 1|\bigr) = \frac{1}{2}I_A
$$

合成系全体は $\mathrm{Tr}(\rho^2) = 1$ の純粋状態だったのに，片方だけを見ると $\mathrm{Tr}(\rho_A^2) = \dfrac{1}{2}$ の**最大混合状態**になってしまいます。量子もつれがあるときには，部分系を1つの状態ベクトル $|\psi\rangle_A$ で表すことができず，密度行列を使わざるを得ません。

<figure class="problem-figure" markdown>
![最大量子もつれ状態から部分系Bをトレースアウトすると系Aが最大混合状態になる模式図](../../assets/figures/statistical-mechanics/12_000-t3-light.svg#only-light)
![最大量子もつれ状態から部分系Bをトレースアウトすると系Aが最大混合状態になる模式図](../../assets/figures/statistical-mechanics/12_000-t3-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [部分系の密度行列](12_030.md)
</div>

## 時間発展と熱平衡状態の密度行列

ハミルトニアン $\hat{H}$ が時間に依存せず，各状態 $|\psi_k(t)\rangle$ がシュレーディンガー方程式 $i\hbar\dfrac{d}{dt}|\psi_k\rangle = \hat{H}|\psi_k\rangle$ に従うとき，$\rho(t) = \displaystyle\sum_k p_k |\psi_k(t)\rangle\langle\psi_k(t)|$ を時間で微分すると次の**フォン・ノイマン方程式**が得られます。

$$
i\hbar\frac{d\rho}{dt} = [\hat{H}, \rho]
$$

ハイゼンベルクの運動方程式と似ていますが，右辺の交換子の順序が逆になっているため符号に注意が必要です。このユニタリー時間発展のもとでは，$\mathrm{Tr}(\rho^2)$ や固有値は時間によらず一定に保たれるため，孤立系では純粋状態が自然に混合状態へ変わることはありません。

一方，温度 $T$ の熱浴と平衡にある量子系は，**カノニカル密度行列**で表されます。

$$
\begin{aligned}
\rho &= \frac{1}{Z}e^{-\beta\hat{H}} \\
Z &= \mathrm{Tr}\bigl(e^{-\beta\hat{H}}\bigr)
\end{aligned}
$$

エネルギー固有状態 $|n\rangle$ の基底で表示すると対角成分が $\dfrac{e^{-\beta E_n}}{Z}$ になり，第3章のボルツマン分布を演算子の形でそのまま一般化したものになっています。またエントロピーは**フォン・ノイマンエントロピー** $S = -k_{\mathrm{B}}\mathrm{Tr}(\rho\ln\rho)$ で定義され，内部エネルギー $U = \mathrm{Tr}(\rho\hat{H}) = -\dfrac{\partial\ln Z}{\partial\beta}$ やヘルムホルツ自由エネルギー $F = -k_{\mathrm{B}}T\ln Z$ とのあいだに $F = U - TS$ がそのまま成り立ちます。

例として二準位系 $\hat{H} = \epsilon\sigma_z$，固有値 $\pm\epsilon$，が逆温度 $\beta$ の熱平衡にあるとき，分配関数は $Z = 2\cosh(\beta\epsilon)$ になり，密度行列はブロッホベクトル $P_x = P_y = 0$，$P_z = -\tanh(\beta\epsilon)$ で表されます。

<figure class="problem-figure" markdown>
![熱平衡にある二準位系のブロッホベクトルPzの温度依存性](../../assets/figures/statistical-mechanics/12_000-t4-light.svg#only-light)
![熱平衡にある二準位系のブロッホベクトルPzの温度依存性](../../assets/figures/statistical-mechanics/12_000-t4-dark.svg#only-dark)
</figure>

絶対零度 $T \to 0$ では $P_z \to -1$ となって下の準位 $-\epsilon$ の純粋状態へ落ち，高温 $T \to \infty$ では $P_z \to 0$ となって上下が等確率で混ざる最大混合状態へ近づきます。

<div class="tb-box" data-title="フォン・ノイマン方程式とカノニカル密度行列" markdown>
$$
\begin{aligned}
i\hbar\frac{d\rho}{dt} &= [\hat{H}, \rho] \\
\rho &= \frac{1}{Z}e^{-\beta\hat{H}}
\end{aligned}
$$

熱平衡状態では $[\hat{H}, \rho] = 0$ となるため，$\rho$ は時間に依存しません。
</div>

<div class="textbook-problems" markdown>
- [密度行列のユニタリー時間発展](12_040.md)
- [熱平衡状態の密度行列](12_050.md)
- [二準位系の密度行列](12_060.md)
</div>

これで量子統計状態を扱うための最も基本的な枠組みである密度行列がそろいました。続く第13章では，この密度行列を位置と運動量の2次元平面の上へ写し出して視覚的に捉える**位相空間表示**，ウィグナー関数と伏見関数を学びます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第13章 位相空間表示とウィグナー関数](../13/13_010.md){ .related__link }</li>
<li markdown>[第15章 密度行列のエントロピー](../15/15_010.md){ .related__link }</li>
</ul>
</section>
