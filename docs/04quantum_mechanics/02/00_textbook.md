---
type: textbook
---

# ブラケット記法と量子力学の描像の基本事項

第1章では，量子力学の状態を波動関数 $\psi(x)$ で表しました。ただ，運動量で計算したいときや，電子のスピンのようにそもそも位置をもたない自由度を扱うときは，位置の関数 $\psi(x)$ だけでは書きにくくなります。

そこで位置という特定の表し方に寄らず，状態そのものをベクトルとして扱う方法を用意します。これが**ブラケット記法**です。位置と運動量の表示の切り替えが見通しよくなるだけでなく，スピンや離散準位の系も同じ記号で扱えるようになります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[一次独立と基底【線形代数】](../../07linear_algebra/01/01_010.md){ .related__link }</li>
<li markdown>[内積とノルム【線形代数】](../../07linear_algebra/04/04_010.md){ .related__link }</li>
<li markdown>[エルミート行列の固有値【線形代数】](../../07linear_algebra/05/05_010.md){ .related__link }</li>
<li markdown>[フーリエ変換の性質【積分変換】](../../10integral_transforms/03/03_030.md){ .related__link }</li>
</ul>
</section>

## 状態ベクトルとブラケット記法

3次元空間のベクトル $\boldsymbol{v}$ は，どの向きに座標軸を引くかとは無関係に存在しています。座標軸を決めて初めて成分 $(v_x, v_y, v_z)$ が定まります。量子力学の状態も同じで，どの基底で展開するかを決める前の抽象的な状態ベクトルそのものを**ケット** $|\psi\rangle$ と書きます。

状態どうしの重なりや期待値を計算するには内積が必要です。そこでケットの相棒として，複素共役をとって横向きにした**ブラ** $\langle\phi|$ を考えます。正規直交基底 $\{|n\rangle\}$ で $|\psi\rangle = \sum_n c_n |n\rangle$ と表されるとき，対応するブラは各係数の複素共役をとって次の形になります。

$$
\langle\psi| = \sum_n c_n^* \langle n|
$$

<figure class="problem-figure" markdown>
![正規直交基底への状態ベクトルの射影](../../assets/figures/quantum-mechanics/02_000-t1-light.svg#only-light)
![正規直交基底への状態ベクトルの射影](../../assets/figures/quantum-mechanics/02_000-t1-dark.svg#only-dark)
</figure>

ブラとケットをこの順に並べた $\langle\phi|\psi\rangle$ は複素数の内積を表し，順序を入れ替えると複素共役をとった $(\langle\phi|\psi\rangle)^* = \langle\psi|\phi\rangle$ になります。逆にケットの後ろにブラを並べた $|\phi\rangle\langle\psi|$ は数ではなく，右から来たケット $|\chi\rangle$ を別の状態 $|\phi\rangle\langle\psi|\chi\rangle$ へ移す演算子です。

<div class="tb-box" data-title="ブラとケットの対応" markdown>
$$
\begin{aligned}
|\psi\rangle &= \sum_n c_n |n\rangle \\
\langle\psi| &= \sum_n c_n^* \langle n|
\end{aligned}
$$

内積は $\langle\phi|\psi\rangle^* = \langle\psi|\phi\rangle$ を満たし，外積 $|\phi\rangle\langle\psi|$ はケットに作用する演算子です。
</div>

<div class="textbook-problems" markdown>
- [ブラケット記法の基本](02_010.md)
- [演算子の行列要素](02_040.md)
</div>

## 完全性関係と表示の変換

ブラケット記法でよく使うのが，次の**完全性関係**です。

$$
\sum_n |n\rangle\langle n| = \hat{I}
$$

右辺の $\hat{I}$ は何も変えない単位演算子です。そのため，数式の途中にいつでも好きな基底の「1」を差し込むことができます。たとえば $|\psi\rangle$ の左に $\hat{I}$ を掛けると，展開係数 $c_n$ が内積 $\langle n|\psi\rangle$ であることもそのまま出てきます。

$$
\begin{aligned}
|\psi\rangle &= \hat{I}|\psi\rangle \\
&= \sum_n |n\rangle\langle n|\psi\rangle
\end{aligned}
$$

位置や運動量のように連続な値をとる基底でも，和を積分に替えるだけで同じ仕組みが使えます。

$$
\begin{aligned}
\int_{-\infty}^{\infty} |x\rangle\langle x|\,\mathrm{d}x &= \hat{I} \\
\int_{-\infty}^{\infty} |p\rangle\langle p|\,\mathrm{d}p &= \hat{I}
\end{aligned}
$$

第1章の波動関数 $\psi(x)$ は，状態 $|\psi\rangle$ を位置の基底 $|x\rangle$ で取り出した成分 $\psi(x) = \langle x|\psi\rangle$ です。運動量表示の波動関数 $\phi(p) = \langle p|\psi\rangle$ へ移りたいときは，間に位置の完全性関係を差し込んで計算します。$\langle p|x\rangle = \langle x|p\rangle^*$ と $\langle x|p\rangle = \dfrac{1}{\sqrt{2\pi\hbar}}e^{ipx/\hbar}$ を使うと，フーリエ変換の式が導かれます。

$$
\begin{aligned}
\phi(p) &= \langle p|\psi\rangle \\
&= \langle p|\hat{I}|\psi\rangle \\
&= \int_{-\infty}^{\infty} \langle p|x\rangle\langle x|\psi\rangle\,\mathrm{d}x \\
&= \frac{1}{\sqrt{2\pi\hbar}}\int_{-\infty}^{\infty} \psi(x)\,e^{-\frac{i}{\hbar}px}\,\mathrm{d}x
\end{aligned}
$$

計算しやすい基底を選んで式を変形し，最後に見たい表示へ移せるのがブラケット記法の便利な点です。

<aside class="rigor-note" data-summary="連続基底の規格化と ⟨x|p⟩ の形を確認する" markdown>
連続基底ではクロネッカーのデルタ $\delta_{mn}$ の代わりにディラックのデルタ関数を使い，$\langle x|x'\rangle = \delta(x - x')$，$\langle p|p'\rangle = \delta(p - p')$ と規格化します。

位置表示での運動量固有状態 $|p\rangle$ の固有値方程式 $-i\hbar\dfrac{\mathrm{d}}{\mathrm{d}x}\langle x|p\rangle = p\langle x|p\rangle$ を解き，デルタ関数の規格化に合わせると，$\langle x|p\rangle = \dfrac{1}{\sqrt{2\pi\hbar}}e^{ipx/\hbar}$ が定まります。
</aside>

<div class="tb-box" data-title="完全性関係と表示の対応" markdown>
$$
\begin{aligned}
\sum_n |n\rangle\langle n| &= \hat{I} \\
\int_{-\infty}^{\infty} |x\rangle\langle x|\,\mathrm{d}x &= \hat{I}
\end{aligned}
$$

展開係数と位置表示の波動関数はそれぞれ $c_n = \langle n|\psi\rangle$，$\psi(x) = \langle x|\psi\rangle$ で与えられます。
</div>

<div class="textbook-problems" markdown>
- [完全性関係と基底展開](02_020.md)
- [位置表示と運動量表示](02_030.md)
</div>

## 時間発展の3つの描像

時間に依存しないハミルトニアン $\hat{H}$ をもつ系では，時刻 $0$ の状態 $|\psi_{\mathrm{S}}(0)\rangle$ から時刻 $t$ の状態への変化は，ユニタリーな**時間発展演算子** $\hat{U}(t) = e^{-i\hat{H}t/\hbar}$ を使って書けます。

$$
|\psi_{\mathrm{S}}(t)\rangle = \hat{U}(t)|\psi_{\mathrm{S}}(0)\rangle
$$

実験で観測されるのは物理量 $\hat{A}$ の期待値です。この期待値に $\hat{U}(t)$ を代入して括弧の結び方を変えると，同じ期待値を与える2通りの見方が現れます。

$$
\begin{aligned}
\langle \psi_{\mathrm{S}}(t)|\hat{A}_{\mathrm{S}}|\psi_{\mathrm{S}}(t)\rangle &= \bigl(\langle \psi_{\mathrm{S}}(0)|\hat{U}^\dagger(t)\bigr)\hat{A}_{\mathrm{S}}\bigl(\hat{U}(t)|\psi_{\mathrm{S}}(0)\rangle\bigr) \\
&= \langle \psi_{\mathrm{S}}(0)|\Bigl(\hat{U}^\dagger(t)\hat{A}_{\mathrm{S}}\hat{U}(t)\Bigr)|\psi_{\mathrm{S}}(0)\rangle
\end{aligned}
$$

<figure class="problem-figure" markdown>
![シュレーディンガー描像とハイゼンベルク描像の対比](../../assets/figures/quantum-mechanics/02_000-t2-light.svg#only-light)
![シュレーディンガー描像とハイゼンベルク描像の対比](../../assets/figures/quantum-mechanics/02_000-t2-dark.svg#only-dark)
</figure>

1行目のように演算子 $\hat{A}_{\mathrm{S}}$ を固定して状態ベクトルを動かす立場を**シュレーディンガー描像**といいます。2行目のように状態 $|\psi_{\mathrm{H}}\rangle = |\psi_{\mathrm{S}}(0)\rangle$ を固定し，演算子の方を $\hat{A}_{\mathrm{H}}(t) = \hat{U}^\dagger(t)\hat{A}_{\mathrm{S}}\hat{U}(t)$ と動かす立場を**ハイゼンベルク描像**といいます。

ハイゼンベルク描像では演算子が次の運動方程式に従い，古典力学の運動方程式と直接比べることができます。

$$
\frac{\mathrm{d}\hat{A}_{\mathrm{H}}(t)}{\mathrm{d}t} = \frac{1}{i\hbar}[\hat{A}_{\mathrm{H}}(t), \hat{H}]
$$

さらにハミルトニアンが $\hat{H} = \hat{H}_0 + \hat{H}_{\mathrm{I}}$ に分かれるときは，よく知っている $\hat{H}_0$ の時間発展だけを演算子側へ移し，相互作用 $\hat{H}_{\mathrm{I}}$ による変化だけを状態側で追います。これを**相互作用描像**といい，のちの時間依存摂動論で用います。

<div class="tb-box" data-title="時間発展の表式" markdown>
$\hat{U}(t) = e^{-i\hat{H}t/\hbar}$ とおくと，2つの描像は次のように書けます。

$$
\begin{aligned}
|\psi_{\mathrm{S}}(t)\rangle &= \hat{U}(t)|\psi_{\mathrm{S}}(0)\rangle \\
\hat{A}_{\mathrm{H}}(t) &= \hat{U}^\dagger(t)\hat{A}_{\mathrm{S}}\hat{U}(t)
\end{aligned}
$$

ハイゼンベルク方程式は $\dfrac{\mathrm{d}\hat{A}_{\mathrm{H}}}{\mathrm{d}t} = \dfrac{1}{i\hbar}[\hat{A}_{\mathrm{H}}, \hat{H}]$ です。
</div>

<div class="textbook-problems" markdown>
- [シュレーディンガー描像](02_050.md)
- [ハイゼンベルク描像](02_060.md)
- [シュレーディンガー描像とハイゼンベルク描像の等価性](02_070.md)
- [相互作用描像](02_080.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[共振器の中の原子と光子【量子力学・総合問題】](../17/17_910.md){ .related__link }</li>
<li markdown>[東大理物 令和8年度 第1問：1次元周期ポテンシャル【院試過去問】](../../pastexam/todai-ributsu/R8_1.md){ .related__link }</li>
</ul>
</section>
