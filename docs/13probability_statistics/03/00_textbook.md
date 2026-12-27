---
type: textbook
---

# 極限定理とランダムウォークの基本事項

1回の測定や1個の粒子の動きは完全にランダムであっても，同じ試行を多数回繰り返したり，膨大な回数だけ微視的な衝突が積み重なったりすると，その背後から驚くほど規則的な法則が姿を現します。実験の平均値が真の値へ収束すること，測定誤差が普遍的にガウス分布へ近づくこと，そして微粒子の不規則な酔歩が巨視的な拡散方程式へつながることは，いずれも独立な確率変数の和がもつ極限的性質から生まれます。

この第3章では，大数の法則・中心極限定理・ランダムウォークという3つの柱を通じて，微視的な偶然から巨視的な秩序と拡散現象がどのように導かれるのかを確かめます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[確率の基礎の基本事項](../01/00_textbook.md){ .related__link }</li>
<li markdown>[確率・状態数・エントロピーの基本事項【統計力学】](../../05statistical_mechanics/01/00_textbook.md){ .related__link }</li>
</ul>
</section>

## チェビシェフの不等式と大数の法則

観測データの平均をとれば真の値に近づくことは経験的によく知られていますが，分布の具体的な形を知らないまま，平均から大きく外れる確率がどれほど小さいかを上から抑える道具が**チェビシェフの不等式**です。

期待値 $\mu$，有限の分散 $\sigma^2$ をもつ確率変数 $X$ に対して，任意の $\epsilon > 0$ をとると，平均から $\epsilon$ 以上離れた領域における積分や和を標準偏差で上から評価することで次の不等式が得られます。

$$
P(|X - \mu| \ge \epsilon) \le \frac{\sigma^2}{\epsilon^2}
$$

ここで同じ確率分布から互いに独立に抽出した $n$ 個の確率変数 $X_1, X_2, \dots, X_n$ の**標本平均**

$$
\bar{X}_n = \frac{1}{n}\sum_{i=1}^n X_i
$$

を考えます。期待値の線形性より $E[\bar{X}_n] = \mu$，独立性より $V[\bar{X}_n] = \sigma^2/n$ となるため，$\bar{X}_n$ にチェビシェフの不等式を用いると次が成り立ちます。

$$
P(|\bar{X}_n - \mu| \ge \epsilon) \le \frac{\sigma^2}{n\epsilon^2}
$$

どんなに小さい誤差幅 $\epsilon > 0$ を指定しても，$n \to \infty$ で右辺は $0$ に収束します。すなわち試行回数を増やすほど標本平均が真の平均 $\mu$ から外れる確率は $0$ に近づいていきます。これが**弱大数の法則**であり，経験的な頻度や平均が安定した値に収束する数学的な根拠です。

<div class="tb-box" data-title="チェビシェフの不等式と弱大数の法則" markdown>
$$
\begin{aligned}
P(|X - \mu| \ge \epsilon) &\le \frac{\sigma^2}{\epsilon^2} \\
\lim_{n \to \infty} P(|\bar{X}_n - \mu| \ge \epsilon) &= 0
\end{aligned}
$$

母集団分布の詳細を知らなくても，期待値と分散さえ有限であれば，標本平均 $\bar{X}_n$ はサンプル数の増加に伴って母平均 $\mu$ へ確率収束します。
</div>

<div class="textbook-problems" markdown>
- [チェビシェフの不等式と大数の法則](03_010.md)
</div>

## 中心極限定理

大数の法則は $\bar{X}_n$ が $\mu$ に近づくことを保証しますが，有限の $n$ において $\bar{X}_n - \mu$ がどの程度の広がりでどんな形の分布に従って揺らいでいるかまでは教えません。期待値 $\mu$ と正の分散 $\sigma^2$ をもち独立同分布に従う $X_j$ の和から平均を引き，標準偏差 $\sqrt{n}\sigma$ で割ってスケールを揃えた**規格化和**

$$
Z_n = \frac{\sum_{j=1}^n (X_j - \mu)}{\sqrt{n}\sigma} = \frac{\bar{X}_n - \mu}{\sigma / \sqrt{n}}
$$

の分布を調べるのが**中心極限定理**です。

<figure class="problem-figure" markdown>
![サンプル数nの増加に伴う標本平均の分布の集中](../../assets/figures/probability-statistics/03_000-t1-light.svg#only-light)
![サンプル数nの増加に伴う標本平均の分布の集中](../../assets/figures/probability-statistics/03_000-t1-dark.svg#only-dark)
</figure>

第1章で導入した特性関数を使うと，この普遍的な極限が鮮やかに見えます。原点のまわりで $X_j - \mu$ の特性関数を展開して $t$ の2次までをとると，$\phi(t/\sqrt{n}\sigma) \approx 1 - t^2/(2n)$ となります。独立性から $Z_n$ の特性関数は1個分の $n$ 乗になるため，極限 $n \to \infty$ をとると次のように標準正規分布の特性関数へ収束します。

$$
\phi_{Z_n}(t) = \left[\phi\left(\frac{t}{\sqrt{n}\sigma}\right)\right]^n \xrightarrow{n \to \infty} e^{-t^2/2}
$$

もとの確率変数 $X_j$ がサイコロの一様分布でもポアソン分布でも指数分布でも，互いに独立で同じ分布に従い，分散が正で有限であれば，多数足し合わせて規格化した変数の分布は必ず標準正規分布 $N(0, 1)$ に収束します。実験における偶然誤差が多くの場合ガウス分布に従うのは，背後に多数の独立な微小要因が足し合わされているからです。

<aside class="rigor-note" data-summary="有限の分散という条件が必要な理由" markdown>
中心極限定理が成り立つためには，各確率変数の分散 $\sigma^2$ が有限であることが欠かせません。第6章で扱うコーシー分布のように期待値や分散が発散する裾の重い分布では，標本平均をとっても分布が広がりも狭まりもせず，ガウス分布には近づきません。
</aside>

<div class="tb-box" data-title="中心極限定理" markdown>
$$
Z_n = \frac{\bar{X}_n - \mu}{\sigma / \sqrt{n}} \xrightarrow{d} N(0, 1) \quad (n \to \infty)
$$

平均 $\mu$，有限の分散 $\sigma^2$ をもつ独立同分布な確率変数の和は，$n$ が十分大きいとき平均 $n\mu$，分散 $n\sigma^2$ のガウス分布で近似できます。
</div>

<div class="textbook-problems" markdown>
- [中心極限定理](03_020.md)
</div>

## 1次元ランダムウォークと拡散方程式

中心極限定理の考え方を空間内の粒子の運動に当てはめたものが**ランダムウォーク**，いわゆる酔歩です。各ステップ $i = 1, 2, \dots, n$ ごとに確率 $p$ で $+a$，確率 $q = 1 - p$ で $-a$ だけ移動する1次元ランダムウォークでは，$n$ ステップ後の位置は独立な移動量 $S_i$ の和 $X_n = \sum_{i=1}^n S_i$ で表されます。とくに $p = q = 1/2$ の対称な場合，$E[X_n] = 0$ ですが，分散はステップ数 $n$ に比例して $V[X_n] = na^2$ となります。したがって典型的な到達距離 $\sqrt{V[X_n]}$ は経過時間の平方根 $\sqrt{n}$ に比例して広がっていきます。

<figure class="problem-figure" markdown>
![1次元ランダムウォークの軌跡と拡散の広がり](../../assets/figures/probability-statistics/03_000-t2-light.svg#only-light)
![1次元ランダムウォークの軌跡と拡散の広がり](../../assets/figures/probability-statistics/03_000-t2-dark.svg#only-dark)
</figure>

次に，空間と時間の刻みを $\Delta x, \Delta t$ として，時刻 $t$ に位置 $x$ にいる確率 $P(x, t)$ の時間発展を追ってみます。時刻 $t + \Delta t$ に位置 $x$ へ来るのは，直前の時刻 $t$ に右隣 $x + \Delta x$ か左隣 $x - \Delta x$ にいてそれぞれ確率 $1/2$ でジャンプしたときだけです。

$$
P(x, t + \Delta t) = \frac{1}{2}P(x + \Delta x, t) + \frac{1}{2}P(x - \Delta x, t)
$$

両辺から $P(x, t)$ を引き，$\Delta t$ については1次，$\Delta x$ については2次までテイラー展開して整理します。左辺は $\Delta t\, \partial P/\partial t$ となり，右辺では1階微分の項が打ち消し合って $(\Delta x^2/2)\,\partial^2 P/\partial x^2$ だけが残ります。そこで格子間隔と時間刻みを同時に $0$ へ近づける**連続極限**において比 $D = \Delta x^2 / (2\Delta t)$ を有限の**拡散係数**に保つと，次の**拡散方程式**が得られます。

$$
\frac{\partial P(x, t)}{\partial t} = D \frac{\partial^2 P(x, t)}{\partial x^2}
$$

このように，微視的な離散ジャンプの積み重ねが，巨視的な偏微分方程式である拡散方程式を自然に導きます。

<div class="tb-box" data-title="ランダムウォークと拡散極限" markdown>
$$
\begin{aligned}
V[X_n] &= n a^2 \\
D &= \lim_{\Delta x, \Delta t \to 0} \frac{\Delta x^2}{2\Delta t} \\
\frac{\partial P(x, t)}{\partial t} &= D \frac{\partial^2 P(x, t)}{\partial x^2}
\end{aligned}
$$

ランダムウォークの広がりの2乗はステップ数や経過時間に比例し，連続極限では拡散係数 $D$ の拡散方程式に従う確率密度へ移行します。
</div>

<div class="textbook-problems" markdown>
- [1次元ランダムウォーク](03_030.md)
- [ランダムウォークと拡散方程式](03_040.md)
</div>
