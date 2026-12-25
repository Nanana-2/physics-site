---
type: textbook
---

# 密度行列の基本事項

量子力学では，孤立した系の状態を1本の状態ベクトル $|\psi\rangle$ で表します。ところが実際の実験室や熱統計力学では，この表現だけでは足りない場面が必ず現れます。たとえば高温の炉から飛び出してきた銀原子のスピンは，確率 $1/2$ で上向き，確率 $1/2$ で下向きにばらついており，1つの決まった重ね合わせ状態にはなっていません。また，2つの粒子が量子もつれを起こした合成系から片方の粒子だけを観測するときにも，その部分系を1本の状態ベクトルで表すことができなくなります。

こうした**古典的な確率の混ざり合い**と**量子的な重ね合わせ**の両方を1つの演算子で統一的に扱う道具が**密度行列**です。最初は少し抽象的に見えますが，一度この形に書き換えると，期待値の計算も熱平衡状態の表現もずっと見通しがよくなります。この章では，密度行列の定義と性質，スピン $1/2$ におけるブロッホ球での表示，部分系の**縮約密度行列**，そして時間発展と熱平衡状態を順に整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第3章 カノニカル分布](../03/00_textbook.md){ .related__link }</li>
<li markdown>[量子力学 スピンと二準位系](../../04quantum_mechanics/07/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 密度行列の定義と純粋状態・混合状態

規格化された量子状態 $|\psi_i\rangle$ がそれぞれ古典的な確率 $p_i$ で実現する集団を考えます。ここで $0 \le p_i \le 1$ かつ $\displaystyle\sum_i p_i = 1$ です。この系で物理量 $\hat{A}$ を何度も測定したときの平均値は，各状態での量子的な期待値 $\langle\psi_i|\hat{A}|\psi_i\rangle$ をさらに古典的な確率 $p_i$ で重み付けして足し合わせた量になります。

$$
\langle\hat{A}\rangle = \sum_i p_i \langle\psi_i|\hat{A}|\psi_i\rangle
$$

ここで適当な正規直交基底 $\{|n\rangle\}$ を用意して，完全関係 $\displaystyle\sum_n |n\rangle\langle n| = I$ を $\langle\psi_i|\hat{A}|\psi_i\rangle$ の右側に差し込みます。するとスカラー量どうしの積の順番を入れ替えることができます。

$$
\begin{aligned}
\langle\hat{A}\rangle &= \sum_i p_i \sum_n \langle\psi_i|\hat{A}|n\rangle\langle n|\psi_i\rangle \\
&= \sum_n \langle n|\left(\sum_i p_i |\psi_i\rangle\langle\psi_i|\right)\hat{A}|n\rangle \\
&= \mathrm{Tr}(\rho\hat{A})
\end{aligned}
$$

このようにして測定する物理量 $\hat{A}$ と系の状態の情報をきれいに切り離して取り出した演算子が**密度行列** $\rho$ です。

$$
\rho = \sum_i p_i |\psi_i\rangle\langle\psi_i|
$$

密度行列 $\rho$ は，確率の解釈と矛盾しないために必ず次の3つの性質を満たします。

- **規格化**：$\mathrm{Tr}(\rho) = \displaystyle\sum_i p_i \langle\psi_i|\psi_i\rangle = \sum_i p_i = 1$
- **エルミート性**：$\rho^\dagger = \rho$，そのため固有値はすべて実数になります
- **半正定値性**：任意の状態 $|\phi\rangle$ について $\langle\phi|\rho|\phi\rangle = \displaystyle\sum_i p_i |\langle\phi|\psi_i\rangle|^2 \ge 0$，そのため固有値はすべて $0$ 以上になります

この固有値を $\{\lambda_\alpha\}$ とすると，$0 \le \lambda_\alpha \le 1$ かつ $\displaystyle\sum_\alpha \lambda_\alpha = 1$ が成り立つため，2乗すると必ず $\lambda_\alpha^2 \le \lambda_\alpha$ になります。したがって対角和をとれば $\mathrm{Tr}(\rho^2) = \displaystyle\sum_\alpha \lambda_\alpha^2 \le 1$ が成り立ちます。等号 $\mathrm{Tr}(\rho^2) = 1$ はどれか1つの固有値だけが $1$ で残りがすべて $0$ のとき，すなわち系が単一の**純粋状態** $|\psi\rangle\langle\psi|$ で表されるときだけに成り立ちます。$\mathrm{Tr}(\rho^2) < 1$ となる状態は**混合状態**と呼ばれます。

<figure class="problem-figure" markdown>
![スピン1/2における古典混合状態Aと量子重ね合わせ状態Bの密度行列と期待値の違い](../../assets/figures/statistical-mechanics/12_000-t1-light.svg#only-light)
![スピン1/2における古典混合状態Aと量子重ね合わせ状態Bの密度行列と期待値の違い](../../assets/figures/statistical-mechanics/12_000-t1-dark.svg#only-dark)
</figure>

スピン $1/2$ 系で比べると，古典的な混合と量子的な重ね合わせの違いがはっきりと見えます。確率 $\dfrac{1}{2}$ ずつで $|+\rangle$ と $|-\rangle$ を混ぜた状態Aと，重ね合わせ状態 $|+x\rangle = \dfrac{1}{\sqrt{2}}(|+\rangle + |-\rangle)$ の状態Bは，$z$ 方向のスピン $\sigma_z$ を測るとどちらも確率 $\dfrac{1}{2}$ ずつで $+1$ と $-1$ が出ます。しかし密度行列を $|+\rangle, |-\rangle$ 基底で並べると次のようになります。

$$
\begin{aligned}
\rho_A &= \frac{1}{2}|+\rangle\langle +| + \frac{1}{2}|-\rangle\langle -| = \frac{1}{2}\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} \\
\rho_B &= |+x\rangle\langle +x| = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}
\end{aligned}
$$

対角成分はどちらも $\dfrac{1}{2}$ で同じですが，**非対角成分**が状態Aでは $0$，状態Bでは $\dfrac{1}{2}$ です。実際にパウリ行列 $\sigma_x$ について $\langle\sigma_x\rangle = \mathrm{Tr}(\rho\sigma_x)$ を計算すると，次の通り非対角成分がそのまま拾い出されます。

$$
\begin{aligned}
\mathrm{Tr}(\rho_A \sigma_x) &= 0 \\
\mathrm{Tr}(\rho_B \sigma_x) &= 1
\end{aligned}
$$

つまり非対角成分は，2つの状態 $|+\rangle$ と $|-\rangle$ のあいだに決まった量子位相関係，すなわち**コヒーレンス**が保たれているかどうかの印です。

また任意のスピン $1/2$ 系の密度行列は，**ブロッホベクトル** $\boldsymbol{P} = (P_x, P_y, P_z)$ とパウリ行列を使って $\rho = \dfrac{1}{2}(I + \boldsymbol{P}\cdot\boldsymbol{\sigma})$ と一意に展開することができます。$\mathrm{Tr}(\rho^2) = \dfrac{1}{2}(1 + |\boldsymbol{P}|^2)$ となるため，$|\boldsymbol{P}| = 1$ が球面上の純粋状態，$|\boldsymbol{P}| < 1$ が球の内部の混合状態，原点 $\boldsymbol{P} = \boldsymbol{0}$ が最大混合状態 $\dfrac{1}{2}I$ に対応します。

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

系Aだけに作用する物理量 $\hat{O}_A$ を測ると，期待値は $\mathrm{Tr}\bigl(\rho(\hat{O}_A \otimes I_B)\bigr) = \mathrm{Tr}_A\bigl(\mathrm{Tr}_B(\rho)\,\hat{O}_A\bigr)$ になります。したがって系Bの状態を観測せずに系Aだけを見る観測者にとっては，系Bの基底について対角和をとる**部分トレース** $\rho_A = \mathrm{Tr}_B(\rho)$ が有効な状態になります。これを**縮約密度行列**といいます。

$$
\rho_A = \mathrm{Tr}_B\bigl(|\Psi\rangle\langle\Psi|\bigr) = \frac{1}{2}\bigl(|0\rangle_A\langle 0| + |1\rangle_A\langle 1|\bigr) = \frac{1}{2}I_A
$$

合成系全体は $\mathrm{Tr}(\rho^2) = 1$ の純粋状態だったのに，片方だけを取り出すと $\mathrm{Tr}(\rho_A^2) = \dfrac{1}{2}$ の**最大混合状態**になってしまいます。量子もつれがあるときには，部分系を1本の状態ベクトル $|\psi\rangle_A$ で表すことができず，密度行列を使わざるを得ません。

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
