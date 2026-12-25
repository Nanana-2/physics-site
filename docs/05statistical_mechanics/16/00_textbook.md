---
type: textbook
---

# 量子もつれと開放量子系の基本事項

第12章では，2つの系がもつれた全体から片方だけを取り出すと混合状態になることを見ました。また第15章では，熱浴との相互作用から相関が生まれることで第二法則が現れることを学びました。

最終章となるこの章では，量子力学にしかない強い相関である**量子もつれ**を，**シュミット分解**・**ベル状態とベルの不等式**・**エンタングルメントエントロピー**の3つの切り口で定量化します。後半では，環境と結ばれた系がユニタリーではない時間発展をする**開放量子系**と**リンドブラッド方程式**の基本を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第12章 密度行列](../12/00_textbook.md){ .related__link }</li>
<li markdown>[第15章 情報と熱力学](../15/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 分離可能状態・シュミット分解と量子もつれ

2つの系AとBからなる合成系の状態が，単なる直積 $|\Psi\rangle = |\psi_A\rangle\otimes|\phi_B\rangle$ で書かれるとき，両者のあいだには何の相関もありません。また，純粋積状態の古典的な確率混合

$$
\rho = \sum_k p_k \rho_A^{(k)} \otimes \rho_B^{(k)}
$$

の形で書かれる状態は**分離可能状態**と呼ばれ，古典的な相関しかもちません。この形では絶対に書けない状態が**量子もつれ状態**，すなわちエンタングル状態です。

<figure class="problem-figure" markdown>
![直積状態・古典的相関をもつ分離可能状態・量子もつれ状態の概念図](../../assets/figures/statistical-mechanics/16_000-t3-light.svg#only-light)
![直積状態・古典的相関をもつ分離可能状態・量子もつれ状態の概念図](../../assets/figures/statistical-mechanics/16_000-t3-dark.svg#only-dark)
</figure>

合成系全体が純粋状態 $|\Psi\rangle$ のとき，もつれの有無を簡単に判定する強力な分解が**シュミット分解**です。系Aと系Bのそれぞれの正規直交基底 $\{|i_A\rangle\}, \{|i_B\rangle\}$ をうまく選ぶと，任意の純粋状態は次の単一の和で表すことができます。

$$
|\Psi\rangle = \sum_{i=1}^d \lambda_i |i_A\rangle\otimes|i_B\rangle
$$

ここで $d = \min(d_A, d_B)$，$\lambda_i \ge 0$ は**シュミット係数**であり，規格化から $\displaystyle\sum_i \lambda_i^2 = 1$ を満たします。この表示では部分トレースが一瞬で計算でき，縮約密度行列は $\rho_A = \displaystyle\sum_i \lambda_i^2 |i_A\rangle\langle i_A|$ と対角化された形で出てきます。

したがって0でないシュミット係数の数が $1$ 個なら直積状態，$2$ 個以上なら量子もつれ状態です。さらにその縮約密度行列のフォン・ノイマンエントロピー $E(|\Psi\rangle) = S(\rho_A) = -k_{\mathrm{B}}\displaystyle\sum_i \lambda_i^2 \ln\lambda_i^2$ を**エンタングルメントエントロピー**といいます。

たとえば2量子ビット状態 $|\Psi(\theta)\rangle = \cos\theta\,|0_A 0_B\rangle + \sin\theta\,|1_A 1_B\rangle$ では，$E(\theta) = -k_{\mathrm{B}}\bigl(\cos^2\theta\ln\cos^2\theta + \sin^2\theta\ln\sin^2\theta\bigr)$ となり，直積状態の $\theta = 0, \dfrac{\pi}{2}$ で $0$，最大もつれ状態の $\theta = \dfrac{\pi}{4}$ で最大値 $k_{\mathrm{B}}\ln 2$ をとります。

<figure class="problem-figure" markdown>
![2量子ビット純粋状態におけるエンタングルメントエントロピーのθ依存性](../../assets/figures/statistical-mechanics/16_000-t1-light.svg#only-light)
![2量子ビット純粋状態におけるエンタングルメントエントロピーのθ依存性](../../assets/figures/statistical-mechanics/16_000-t1-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="シュミット分解とエンタングルメントエントロピー" markdown>
$$
\begin{aligned}
|\Psi\rangle &= \sum_{i=1}^d \lambda_i |i_A\rangle\otimes|i_B\rangle \\
S(\rho_A) &= -k_{\mathrm{B}}\sum_{i=1}^d \lambda_i^2 \ln\lambda_i^2
\end{aligned}
$$

0でない $\lambda_i$ が1個だけなら分離可能，2個以上なら量子もつれ状態です。
</div>

<div class="textbook-problems" markdown>
- [合成系と分離可能状態](16_010.md)
- [シュミット分解](16_020.md)
- [エンタングルメントエントロピー](16_050.md)
</div>

## ベル状態とベルの不等式

2量子ビット系の最大もつれ状態の代表が，互いに正規直交基底をなす4つの**ベル状態**です。

$$
\begin{aligned}
|\Phi^\pm\rangle &= \frac{1}{\sqrt{2}}\bigl(|0_A 0_B\rangle \pm |1_A 1_B\rangle\bigr) \\
|\Psi^\pm\rangle &= \frac{1}{\sqrt{2}}\bigl(|0_A 1_B\rangle \pm |1_A 0_B\rangle\bigr)
\end{aligned}
$$

これらはいずれもシュミット係数が $\left(\dfrac{1}{\sqrt{2}}, \dfrac{1}{\sqrt{2}}\right)$ であり，片方の縮約密度行列は最大混合状態 $\dfrac{1}{2}I$ になります。

量子もつれの相関が単なるあらかじめ封筒に入れておいた情報のような古典的相関とは根本から異なることを実験で判定する道具が，**ベルの不等式**，なかでも **CHSH 不等式**です。系Aの測定方向 $\boldsymbol{a}, \boldsymbol{a}'$ と系Bの測定方向 $\boldsymbol{b}, \boldsymbol{b}'$ に対して，測定結果が局所的な隠れた変数 $\lambda$ で事前に決まっており $\pm 1$ をとると仮定すると，次の不等式が必ず成り立ちます。

$$
S_{\mathrm{CHSH}} = \bigl|E(\boldsymbol{a}, \boldsymbol{b}) - E(\boldsymbol{a}, \boldsymbol{b}') + E(\boldsymbol{a}', \boldsymbol{b}) + E(\boldsymbol{a}', \boldsymbol{b}')\bigr| \le 2
$$

ところがベル状態 $|\Psi^-\rangle$ に対して角度を適切に選ぶと，量子力学の予測は $S_{\mathrm{CHSH}} = 2\sqrt{2} \simeq 2.83$ に達して上限 $2$ を明確に破ります。数多くの実験でこの破れが確認されており，自然界が局所実在論に従わないことが実証されています。

<figure class="problem-figure" markdown>
![CHSHパラメータにおける局所実在論の上限2と量子力学の上限2sqrt(2)の比較](../../assets/figures/statistical-mechanics/16_000-t2-light.svg#only-light)
![CHSHパラメータにおける局所実在論の上限2と量子力学の上限2sqrt(2)の比較](../../assets/figures/statistical-mechanics/16_000-t2-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [ベル状態](16_030.md)
- [ベルの不等式](16_040.md)
</div>

## 開放量子系とリンドブラッド方程式

第12章で見たフォン・ノイマン方程式 $i\hbar\dfrac{d\rho}{dt} = [\hat{H}, \rho]$ は，外部から完全に孤立した系の時間発展です。そのため純粋度 $\mathrm{Tr}(\rho^2)$ は不変であり，コヒーレンスが自然に失われたり熱平衡へ緩和したりすることはありません。

しかし現実の量子系 $S$ は必ず周囲の環境 $E$ と相互作用しています。全系 $S + E$ の初期状態が $\rho_S(0)\otimes|e_0\rangle\langle e_0|$ の直積であり，全体がユニタリー演算子 $\hat{U}(t)$ で発展したあとで環境 $E$ を部分トレースすると，系 $S$ の密度行列は次のように変わります。

$$
\rho_S(t) = \mathrm{Tr}_E\!\left\{\hat{U}(t)\bigl(\rho_S(0)\otimes|e_0\rangle\langle e_0|\bigr)\hat{U}^\dagger(t)\right\} = \sum_k \hat{K}_k(t)\,\rho_S(0)\,\hat{K}_k^\dagger(t)
$$

ここで $\hat{K}_k(t) = \langle e_k|\hat{U}(t)|e_0\rangle$ は**クラウス演算子**と呼ばれ，規格化を保つための完全関係 $\displaystyle\sum_k \hat{K}_k^\dagger \hat{K}_k = I_S$ を満たします。全体はユニタリーでも，系 $S$ だけを見るとコヒーレンスが失われて純粋状態が混合状態へ変化する**非ユニタリー時間発展**になります。

<figure class="problem-figure" markdown>
![対象系Sと環境Eのユニタリー時間発展から部分トレースによって非ユニタリー発展が得られる模式図](../../assets/figures/statistical-mechanics/16_000-t4-light.svg#only-light)
![対象系Sと環境Eのユニタリー時間発展から部分トレースによって非ユニタリー発展が得られる模式図](../../assets/figures/statistical-mechanics/16_000-t4-dark.svg#only-dark)
</figure>

さらに環境が大きくて記憶効果を無視できるマルコフ的な状況では，この変化を微分方程式の形で書き下すことができます。それが**リンドブラッド方程式**です。

$$
\frac{d\rho}{dt} = -\frac{i}{\hbar}[\hat{H}, \rho] + \sum_\mu \left(\hat{L}_\mu \rho \hat{L}_\mu^\dagger - \frac{1}{2}\hat{L}_\mu^\dagger \hat{L}_\mu \rho - \frac{1}{2}\rho \hat{L}_\mu^\dagger \hat{L}_\mu\right)
$$

右辺第1項が孤立系のユニタリー発展，第2項が環境とのやり取りによる散逸やデコヒーレンスを表す項です。$\hat{L}_\mu$ はエネルギーの放出や位相緩和といった物理過程に対応する**ジャンプ演算子**であり，この形はトレース $\mathrm{Tr}(\rho) = 1$・エルミート性・半正定値性のすべてをつねに保ちます。

<div class="tb-box" data-title="開放量子系の時間発展" markdown>
$$
\begin{aligned}
\rho_S(t) &= \sum_k \hat{K}_k \rho_S(0) \hat{K}_k^\dagger \\
\frac{d\rho}{dt} &= -\frac{i}{\hbar}[\hat{H}, \rho] + \sum_\mu \left(\hat{L}_\mu \rho \hat{L}_\mu^\dagger - \frac{1}{2}\hat{L}_\mu^\dagger \hat{L}_\mu \rho - \frac{1}{2}\rho \hat{L}_\mu^\dagger \hat{L}_\mu\right)
\end{aligned}
$$

完全関係 $\displaystyle\sum_k \hat{K}_k^\dagger \hat{K}_k = I_S$ が確率の保存を保証します。
</div>

<div class="textbook-problems" markdown>
- [開放量子系の非ユニタリー時間発展](16_060.md)
- [リンドブラッド方程式](16_070.md)
</div>

これで第1章の確率とエントロピーから始まった統計力学の基礎が，量子もつれと開放量子系まで一通りつながりました。これまでの道具を組み合わせた応用演習として，総合問題にも取り組んでみてください。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[横磁場イジング模型の平均場近似【統計力学・総合問題】](../17/17_910.md){ .related__link }</li>
<li markdown>[調和トラップ中のボース凝縮【統計力学・総合問題】](../17/17_920.md){ .related__link }</li>
<li markdown>[熱による山越えの速さ【統計力学・総合問題】](../17/17_930.md){ .related__link }</li>
<li markdown>[ばね付きピストン内の古典気体とフェルミ気体【統計力学・総合問題】](../17/17_940.md){ .related__link }</li>
</ul>
</section>
