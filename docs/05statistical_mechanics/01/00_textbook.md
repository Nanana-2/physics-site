---
type: textbook
---

# 確率・状態数・エントロピーの基本事項

気体や固体は $10^{23}$ 個もの原子や分子からできています。すべての粒子の運動方程式を1個ずつ解くことはできませんが，圧力や温度といった巨視的な量は非常に安定した値を示します。

統計力学では，微視的な状態を数え上げて確率で扱うことで，この巨視的な性質を取り出します。この章では，**大数の法則**と**スターリングの公式**を出発点にして，**ボルツマンエントロピー**と温度の統計力学的な定義を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[テイラー展開と近似【微積分】](../../14calculus/03/03_060.md){ .related__link }</li>
<li markdown>[第5章 自由エネルギーと熱力学ポテンシャル【熱力学】](../../03thermodynamics/05/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 確率分布の平均・分散と大数の法則

とりうる結果 $x_i$ が確率 $p_i$ で起こるとき，**平均**と**分散**は次のように定義されます。

$$
\begin{aligned}
\langle x \rangle &= \sum_i x_i p_i \\
\sigma^2 &= \langle (x - \langle x \rangle)^2 \rangle = \langle x^2 \rangle - \langle x \rangle^2
\end{aligned}
$$

独立な $N$ 回の試行で，各回に確率 $p$ で成功する回数 $n$ は**二項分布**に従います。成功と失敗を表す $1, 0$ の変数の和 $n = \displaystyle\sum_{k=1}^N X_k$ を使うと，平均と分散は1回の平均 $p$ と分散 $p(1 - p)$ の $N$ 倍になります。

$$
\begin{aligned}
\langle n \rangle &= Np \\
\sigma^2 &= Np(1 - p)
\end{aligned}
$$

ここで重要なのは，平均値に対する標準偏差 $\sigma$ の比である**相対揺らぎ**です。

$$
\frac{\sigma}{\langle n \rangle} = \sqrt{\frac{1 - p}{Np}}
$$

試行回数 $N$ が増えるほど相対揺らぎは $\dfrac{1}{\sqrt{N}}$ に比例して小さくなります。$N \sim 10^{23}$ の物質では相対揺らぎが $10^{-11}$ 程度になるため，確率的な量であってもほとんど決まった値のように振る舞います。これが**大数の法則**の物理的な中身です。

<div class="tb-box" data-title="二項分布の平均・分散と相対揺らぎ" markdown>
$$
\begin{aligned}
\langle n \rangle &= Np \\
\sigma^2 &= Np(1 - p) \\
\frac{\sigma}{\langle n \rangle} &= \sqrt{\frac{1 - p}{Np}}
\end{aligned}
$$

$N$ が大きくなるほど分布は平均値のまわりに鋭く集中します。
</div>

<div class="textbook-problems" markdown>
- [離散確率分布の平均と分散](01_010.md)
- [二項分布と大数の法則](01_020.md)
</div>

## スターリングの公式と状態数の鋭いピーク

粒子が $N$ 個あると，微視的状態の数には階乗 $N!$ が何度も現れます。大きな $N$ の階乗を微分や積分とつなぐために使うのが**スターリングの公式**です。

$$
N! \simeq \sqrt{2\pi N}\left(\frac{N}{e}\right)^N
$$

両辺の対数をとって $N \gg 1$ で主要項を残すと，次の近似式が得られます。

$$
\ln N! \simeq N\ln N - N
$$

この形は，和 $\ln N! = \displaystyle\sum_{k=1}^N \ln k$ を積分 $\displaystyle\int_1^N \ln x\,dx = N\ln N - N + 1$ で近似した式と一致します。

例として，エネルギー $0$ か $\epsilon$ のいずれかをとる独立な $N$ 個の2準位粒子を考えます。そのうち $M$ 個が励起状態にある微視的状態の数は $\Omega(N, M) = \dfrac{N!}{M!(N - M)!}$ です。

割合を $x = \dfrac{M}{N}$ としてスターリングの公式を使うと，次の形になります。

$$
\ln\Omega(N, M) \simeq -N\bigl\{x\ln x + (1 - x)\ln(1 - x)\bigr\}
$$

$x = \dfrac{1}{2}$ のまわりで $x = \dfrac{1}{2} + \delta$ と2次まで展開すると，$\Omega \propto \exp(-2N\delta^2)$ となります。粒子数 $N$ が大きいほど，状態数のほとんどが $x = \dfrac{1}{2}$ のごく狭い領域に集中します。

<div class="tb-box" data-title="スターリングの公式" markdown>
$$
\begin{aligned}
N! &\simeq \sqrt{2\pi N}\left(\frac{N}{e}\right)^N \\
\ln N! &\simeq N\ln N - N
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [スターリングの公式](01_030.md)
- [二準位系の状態数とエントロピー](01_050.md)
</div>

## ボルツマンエントロピーと温度の定義

互いに独立な2つの系を合わせると，全体の微視的状態数は積 $\Omega = \Omega_1\Omega_2$ になります。一方，熱力学のエントロピーは和 $S = S_1 + S_2$ で足し算される量です。

積を和に変える関数は対数だけであるため，状態数 $\Omega$ とエントロピー $S$ を次の**ボルツマンエントロピー**で結びます。

$$
S = k_{\mathrm{B}}\ln\Omega
$$

ここで $k_{\mathrm{B}}$ はボルツマン定数です。すべての微視的状態が等しい確率で現れるなら，もっとも多くの微視的状態に対応する巨視的状態が現実には観測されます。これが**エントロピー最大原理**の統計力学的な意味です。

さらに熱力学の関係に合わせて，統計力学でも**温度** $T$ と**逆温度** $\beta$ をエントロピーのエネルギー微分で定義します。

$$
\beta = \frac{1}{k_{\mathrm{B}}T} = \frac{\partial\ln\Omega}{\partial E}
$$

ふつうの気体ではエネルギーを増やすほど状態数 $\Omega$ が増えるため，$T > 0$ です。しかし2準位系のようにエネルギーに上限がある系では，半分を超える粒子が上準位に集まると状態数が減り始め，$\dfrac{\partial S}{\partial E} < 0$ すなわち**負温度**が現れます。

負温度の状態は正温度の状態よりエネルギーが高く，正温度の系と接触させると熱は負温度側から正温度側へ流れます。

<div class="tb-box" data-title="ボルツマンエントロピーと逆温度" markdown>
$$
\begin{aligned}
S &= k_{\mathrm{B}}\ln\Omega \\
\beta &= \frac{1}{k_{\mathrm{B}}T} = \frac{1}{k_{\mathrm{B}}}\frac{\partial S}{\partial E}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [ボルツマンエントロピー](01_040.md)
- [エントロピー最大原理](01_060.md)
- [負温度をもつ二準位系](01_070.md)
</div>

これで微視的状態を数えてエントロピーと温度を定義する土台がそろいました。続く第2章では，孤立系に対するミクロカノニカル分布を組み立て，熱平衡条件やカノニカル分布への橋渡しを見ます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第2章 ミクロカノニカル分布](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 自由エネルギーと熱力学ポテンシャル【熱力学】](../../03thermodynamics/05/00_textbook.md){ .related__link }</li>
</ul>
</section>
