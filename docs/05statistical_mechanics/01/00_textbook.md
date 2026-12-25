---
type: textbook
---

# 確率・状態数・エントロピーの基本事項

熱力学では，気体や固体を温度 $T$ や圧力 $p$ といった少数の量だけで表します。しかしミクロに見れば，容器の中には $N \sim 10^{23}$ 個もの分子があり，それぞれが力学の法則に従って激しく飛び回っています。

すべての分子の運動方程式を1個ずつ解くことは不可能ですし，仮に解けたとしても人間の知りたい温度や圧力は直接出てきません。**統計力学**は，分子の細かな配置を確率と数え上げで扱うことで，ミクロな法則からマクロな熱力学の性質を取り出す学問です。

この第1章は統計力学の最初の入り口です。なぜ確率を使うのに温度や圧力が安定した値になるのか，そして微視的な状態の数がどのようにしてエントロピーや温度につながるのかを順を追って整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[テイラー展開と近似【微積分】](../../14calculus/03/03_060.md){ .related__link }</li>
<li markdown>[第5章 自由エネルギーと熱力学ポテンシャル【熱力学】](../../03thermodynamics/05/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 微視的状態・巨視的状態と確率を使う理由

容器の中のすべての分子について位置と速度を指定した1つの配置を，**微視的状態**といいます。これに対して，圧力や温度や左右の粒子数のように外から観測できる状態が**巨視的状態**です。

たとえば箱の中を左右に仕切り，気体分子が左側に何個いるかを考えます。分子がすべて左側に集まる巨視的状態に対応する微視的状態は1通りしかありませんが，左右に半分ずつ分かれる巨視的状態には莫大な数の微視的状態が対応します。

<figure class="problem-figure" markdown>
![左右に分けた箱での微視的状態数の違い](../../assets/figures/statistical-mechanics/01_000-t4-light.svg#only-light)
![左右に分けた箱での微視的状態数の違い](../../assets/figures/statistical-mechanics/01_000-t4-dark.svg#only-dark)
</figure>

統計力学では，この微視的状態の集まりに確率を与えて物理量を予測します。ここで最初に抱きやすい疑問は，確率で扱うのになぜ現実の気体の圧力や左右の分子数の比がほとんどふらつかずに決まった値に見えるのか，という点です。

その答えを確かめる道具が，確率分布の**平均**と**分散**です。とりうる値 $x_i$ が確率 $p_i$ で出るとき，期待される中心が平均，そこからの散らばり具合が分散です。

$$
\begin{aligned}
\langle x \rangle &= \sum_i x_i p_i \\
\sigma^2 &= \langle (x - \langle x \rangle)^2 \rangle = \langle x^2 \rangle - \langle x \rangle^2
\end{aligned}
$$

独立な $N$ 個の分子それぞれが確率 $p$ で左側に入る場合，左側の分子数 $n$ は**二項分布**に従います。各分子が入れば $1$，入らなければ $0$ をとる変数の和として書くと，平均と分散は1分子分の $N$ 倍になります。

$$
\begin{aligned}
\langle n \rangle &= Np \\
\sigma^2 &= Np(1 - p)
\end{aligned}
$$

分子数が増えるほど散らばりの大きさ $\sigma$ は $\sqrt{N}$ に比例して増えますが，平均 $\langle n \rangle$ は $N$ に比例して増えます。したがって平均値に対する揺らぎの割合である**相対揺らぎ**は次のようになります。

$$
\frac{\sigma}{\langle n \rangle} = \sqrt{\frac{1 - p}{Np}}
$$

$N$ が $10^{23}$ 程度になると，この相対揺らぎは $10^{-11}$ ほどまで縮みます。つまり分子1個1個がランダムに動いていても，全体を集めて平均をとればほとんど1つの決まった値しか観測されないことになります。これが**大数の法則**であり，確率論を使って決定論的な熱力学を説明できる根拠です。

<figure class="problem-figure" markdown>
![試行回数Nが増えるにつれて鋭くなる二項分布](../../assets/figures/statistical-mechanics/01_000-t1-light.svg#only-light)
![試行回数Nが増えるにつれて鋭くなる二項分布](../../assets/figures/statistical-mechanics/01_000-t1-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="二項分布の平均・分散と相対揺らぎ" markdown>
$$
\begin{aligned}
\langle n \rangle &= Np \\
\sigma^2 &= Np(1 - p) \\
\frac{\sigma}{\langle n \rangle} &= \sqrt{\frac{1 - p}{Np}}
\end{aligned}
$$

$N$ が大きくなるほど相対揺らぎは $\dfrac{1}{\sqrt{N}}$ で小さくなり，観測される値は平均値のまわりからほとんど動かなくなります。
</div>

<div class="textbook-problems" markdown>
- [離散確率分布の平均と分散](01_010.md)
- [二項分布と大数の法則](01_020.md)
</div>

## 状態数の数え上げとスターリングの公式

確率を比べるには，ある巨視的状態に対応する微視的状態の個数である**状態数** $\Omega$ を数える必要があります。ところが $N$ 個の分子を並べる組み合わせには $N!$ という階乗が現れるため，$N \sim 10^{23}$ ではそのまま計算することも微分することもできません。

そこで大きな $N$ の階乗を扱いやすい連続関数へ置き換える道具が**スターリングの公式**です。

$$
N! \simeq \sqrt{2\pi N}\left(\frac{N}{e}\right)^N
$$

両辺の対数をとり，$N \gg 1$ で主要項を残すと次の近似が得られます。

$$
\ln N! \simeq N\ln N - N
$$

これは和 $\ln N! = \displaystyle\sum_{k=1}^N \ln k$ を積分 $\displaystyle\int_1^N \ln x\,dx = N\ln N - N + 1$ で近似した形と一致します。

<figure class="problem-figure" markdown>
![和ln N!を積分で近似する図](../../assets/figures/statistical-mechanics/01_000-t2-light.svg#only-light)
![和ln N!を積分で近似する図](../../assets/figures/statistical-mechanics/01_000-t2-dark.svg#only-dark)
</figure>

実際にこの公式を使って，状態数がどう分布するかを2準位系で見ます。エネルギー $0$ か $\epsilon$ のいずれかをとる独立な $N$ 個の粒子があり，そのうち $M$ 個がエネルギー $\epsilon$ にある状態数は $\Omega(N, M) = \dfrac{N!}{M!(N - M)!}$ です。

割合を $x = \dfrac{M}{N}$ とおいて対数とスターリングの公式を使うと，次の形になります。

$$
\ln\Omega(N, M) \simeq -N\bigl\{x\ln x + (1 - x)\ln(1 - x)\bigr\}
$$

この関数は $x = \dfrac{1}{2}$ で最大になります。さらに $x = \dfrac{1}{2} + \delta$ とおいて2次まで展開すると $\ln\Omega(N, M) \simeq N\ln 2 - 2N\delta^2$ となり，状態数の比は次のガウス分布で抑えられます。

$$
\frac{\Omega(N, M)}{\Omega_{\max}} \simeq \exp\left(-2N\delta^2\right)
$$

ここで重要なのは，$N = 10^{20}$ の系で割合がほんの $\delta = 10^{-8}$ だけずれただけでも指数の中身が $-2 \times 10^4$ になり，状態数の比が $e^{-20000}$ と事実上 $0$ に潰れてしまうことです。

つまり状態数が $x = \dfrac{1}{2}$ の狭い領域に集中するというのは，単にそこにピークがあるという話ではありません。**もしすべての微視的状態が等しく実現するなら，自然界で実際に目にする巨視的状態は事実上このピークの1点だけであり，それ以外の状態から始めても必ずこのピークへ向かって進んでいく**ということを表しています。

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

## ボルツマンエントロピーと温度

前節で見たように，孤立した系は圧倒的に状態数 $\Omega$ が大きい巨視的状態へ自然に向かい，そこで落ち着きます。この振る舞いは，孤立系ではエントロピー $S$ が増大して最大になった状態で熱平衡に達するという熱力学第2法則とそっくりです。

では，状態数 $\Omega$ そのものではなく，なぜその対数 $\ln\Omega$ をエントロピーと結ぶのでしょうか。理由は独立な2つの系を合わせたときの性質にあります。

系1と系2が独立なら，全体の微視的状態数は積 $\Omega = \Omega_1\Omega_2$ になります。一方，熱力学のエントロピーは物質の量に比例して足し算される和 $S = S_1 + S_2$ の性質をもちます。積を和に変える連続関数は対数だけであるため，次の**ボルツマンエントロピー**を定義します。

$$
S = k_{\mathrm{B}}\ln\Omega
$$

<figure class="problem-figure" markdown>
![独立な系を合わせたときの状態数の積とエントロピーの和](../../assets/figures/statistical-mechanics/01_000-t5-light.svg#only-light)
![独立な系を合わせたときの状態数の積とエントロピーの和](../../assets/figures/statistical-mechanics/01_000-t5-dark.svg#only-dark)
</figure>

比例定数 $k_{\mathrm{B}}$ は**ボルツマン定数**です。この定数を入れておくことで，$S$ が熱力学と同じ単位をもち，第2章で計算する理想気体から $pV = Nk_{\mathrm{B}}T$ がそのまま出てくるようになります。

なお $\Omega$ は非常に大きくても対数をとれば $N$ に比例する扱いやすい大きさになり，$\Omega$ を最大にすることと $S = k_{\mathrm{B}}\ln\Omega$ を最大にすることは同じです。こうして最も実現しやすい巨視的状態を選ぶという統計力学の原理が，**エントロピー最大原理**として熱力学第2法則と一致します。

さらに熱力学では孤立した定積系で $\dfrac{1}{T} = \left(\dfrac{\partial S}{\partial E}\right)_{V, N}$ が成り立ちます。これに対応させて，統計力学でも**温度** $T$ と**逆温度** $\beta$ を次のように定義します。

$$
\beta = \frac{1}{k_{\mathrm{B}}T} = \frac{\partial\ln\Omega}{\partial E}
$$

ふつうの気体ではエネルギーを増やすほど選べる速度の幅が広がって状態数 $\Omega$ が増えるため，$T > 0$ です。しかし2準位系のように1粒子のエネルギーに上限がある系では，半分を超える粒子が上準位に集まると状態数がかえって減り始め，$\dfrac{\partial S}{\partial E} < 0$ すなわち**負温度**が現れます。

負温度の状態は粒子が高エネルギー側に偏っているため，エネルギー的には $T = +\infty$ よりさらに高い状態です。正温度の系と接触させると，エントロピーを増やす向きである負温度側から正温度側へとエネルギーが流れます。

<figure class="problem-figure" markdown>
![2準位系のエントロピーと正温度・負温度の領域](../../assets/figures/statistical-mechanics/01_000-t3-light.svg#only-light)
![2準位系のエントロピーと正温度・負温度の領域](../../assets/figures/statistical-mechanics/01_000-t3-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="ボルツマンエントロピーと逆温度" markdown>
$$
\begin{aligned}
S &= k_{\mathrm{B}}\ln\Omega \\
\beta &= \frac{1}{k_{\mathrm{B}}T} = \frac{1}{k_{\mathrm{B}}}\frac{\partial S}{\partial E}
\end{aligned}
$$

状態数 $\Omega$ の対数をとることで，独立な系に対するエントロピーの加法性が成り立ちます。
</div>

<div class="textbook-problems" markdown>
- [ボルツマンエントロピー](01_040.md)
- [エントロピー最大原理](01_060.md)
- [負温度をもつ二準位系](01_070.md)
</div>

これで状態数を数えてエントロピーや温度につなげる基本の道筋が見えました。続く第2章では，孤立系のすべての微視的状態が等確率で現れるという**ミクロカノニカル分布**をきちんと定義し，熱平衡条件や理想気体の性質，さらには温度一定の系への橋渡しを導きます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第2章 ミクロカノニカル分布](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 自由エネルギーと熱力学ポテンシャル【熱力学】](../../03thermodynamics/05/00_textbook.md){ .related__link }</li>
</ul>
</section>
