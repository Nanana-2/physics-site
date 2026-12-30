---
type: textbook
---

# 確率過程の入口の基本事項

これまでの章では，互いに独立な試行や固定された時点の確率分布を主に扱ってきました。しかし自然界の多くの現象では，系の状態が時間とともにランダムに変化し，次の時刻の確率分布がいま現在どの状態にいるかに依存しています。時間発展する確率変数の族を**確率過程**と呼び，非平衡統計力学やブラウン運動，待ち行列や情報理論の基礎を形作ります。

この第5章では，離散時間の状態遷移を表すマルコフ連鎖，連続時間の遷移を扱うマスター方程式，ランダムな到着を数えるポアソン過程，揺らぎと散逸が共存するランジュバン方程式，そして確率分布の不確かさを測るシャノン情報エントロピーまでを順に整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[極限定理とランダムウォークの基本事項](../03/00_textbook.md){ .related__link }</li>
<li markdown>[固有値問題と対角化の基本事項【線形代数】](../../07linear_algebra/03/00_textbook.md){ .related__link }</li>
<li markdown>[物理への応用の基本事項【線形代数】](../../07linear_algebra/06/00_textbook.md){ .related__link }</li>
</ul>
</section>

## マルコフ連鎖とマスター方程式

過去の履歴すべてではなく，現在の状態だけによって次の時刻の状態の確率が決まる性質を**マルコフ性**といいます。状態数が有限の離散時間マルコフ連鎖では，ステップ $n$ において系が各状態にいる確率を並べた状態確率ベクトル $\boldsymbol{p}_n$ が，**遷移確率行列** $P$ を左から掛けることで順次更新されます。

$$
\boldsymbol{p}_{n+1} = P \boldsymbol{p}_n = P^{n+1} \boldsymbol{p}_0
$$

各列の和が $1$ となる非負行列 $P$ を対角化したり固有値を調べたりすると，固有値 $1$ に対応する固有ベクトルとして時間が経っても確率分布が変わらない**定常分布** $\boldsymbol{\pi} = P \boldsymbol{\pi}$ が現れ，他の固有値の絶対値が $1$ 未満であれば初期状態によらず系は $\boldsymbol{\pi}$ へ緩和していきます。

<figure class="problem-figure" markdown>
![2状態マルコフ連鎖の遷移図](../../assets/figures/probability-statistics/05_000-t1-light.svg#only-light)
![2状態マルコフ連鎖の遷移図](../../assets/figures/probability-statistics/05_000-t1-dark.svg#only-dark)
</figure>

時間の刻みを連続にしたものが**マスター方程式**です。時刻 $t$ に系が状態 $i$ にある確率を $p_i(t)$ とし，状態 $j$ から状態 $i$ への単位時間あたりの遷移率を $w_{j \to i} \ge 0$ とおきます。状態 $i$ に入る流れと出ていく流れの収支をとることで

$$
\frac{d p_i(t)}{dt} = \sum_{j \neq i} \left( w_{j \to i} p_j(t) - w_{i \to j} p_i(t) \right)
$$

が得られます。

とくに定常状態で各項が個別に釣り合う

$$
w_{j \to i} p_j^{\mathrm{st}} - w_{i \to j} p_i^{\mathrm{st}} = 0
$$

という関係がすべてのペア $(i, j)$ について成り立つとき，**詳細つり合い条件**が満たされているといい，平衡状態の統計力学でも重要な役割を果たします。

<div class="tb-box" data-title="マルコフ連鎖とマスター方程式" markdown>
$$
\begin{aligned}
\boldsymbol{p}_{n+1} &= P \boldsymbol{p}_n, & P \boldsymbol{\pi} &= \boldsymbol{\pi} \\
\frac{d p_i(t)}{dt} &= \sum_{j \neq i} \left(w_{j \to i} p_j(t) - w_{i \to j} p_i(t)\right)
\end{aligned}
$$

マルコフ性をもつ確率過程では，離散時間は遷移行列 $P$ の累乗，連続時間は流入と流出の収支を表すマスター方程式が時間発展を決めます。
</div>

<div class="textbook-problems" markdown>
- [マルコフ連鎖](05_010.md)
- [マスター方程式](05_020.md)
</div>

## ポアソン過程とランジュバン方程式

連続時間の中で，互いに重ならない時間区間の発生回数が独立であり，単位時間あたり一定の平均回数 $\lambda > 0$ で突発的に起こる事象の累積回数 $N(t)$ を**ポアソン過程**と呼びます。時刻 $0$ から時刻 $t$ までの間に発生する回数 $N(t)$ は平均 $\lambda t$ のポアソン分布に従い，事象間の待ち時間は第2章で学んだパラメータ $\lambda$ の指数分布に従います。計数プロセスとしてのポアソン分布と，連続時間の待ち時間としての指数分布は，同じ現象の表裏一体の見方です。

一方，空間中を連続的に運動する粒子が多数の周囲分子と絶えず衝突する運動を捉えるのが**ランジュバン方程式**です。質量 $m$ の微粒子の速度 $v(t)$ は，流体からの粘性抵抗力 $-\gamma v(t)$ と，溶媒分子の不規則な衝突を表すランダム力である**白色雑音** $R(t)$ の和によって

$$
m \frac{dv(t)}{dt} = -\gamma v(t) + R(t)
$$

のように駆動されます。

ここでランダム力 $R(t)$ は異なる時刻のあいだに相関がないほど速く変動すると理想化され，アンサンブル平均 $\langle \cdot \rangle$ に関して

$$
\langle R(t) \rangle = 0, \qquad \langle R(t) R(t') \rangle = 2 D_v \delta(t - t')
$$

という統計的性質が課されます。

ランジュバン方程式は $R(t)$ を外力項とみなした線形1階微分方程式であるため，初期速度 $v(0)$ と $R(t')$ の積分で形式解を書き下せます。その後 $R(t')$ に関するアンサンブル平均をとると，速度の平均 $\langle v(t) \rangle$ は緩和時間 $\tau = m/\gamma$ で減衰する一方で，2次モーメント $\langle v(t)^2 \rangle$ は散逸係数 $\gamma$ と雑音強度 $D_v$ のつり合いから有限の値へ落ち着きます。これが統計力学における**揺動散逸定理**の最も簡単な姿です。

<div class="tb-box" data-title="ランジュバン方程式と白色雑音" markdown>
$$
\begin{aligned}
m \frac{dv(t)}{dt} &= -\gamma v(t) + R(t) \\
\langle R(t) \rangle &= 0, \qquad \langle R(t) R(t') \rangle = 2 D_v \delta(t - t')
\end{aligned}
$$

粘性による減衰とランダム力による加熱の競合により，長時間後の速度の2乗平均は有限な熱平衡値へ近づきます。
</div>

<div class="textbook-problems" markdown>
- [ポアソン過程](05_030.md)
- [ランジュバン方程式](05_040.md)
</div>

## 情報エントロピー

添字 $i = 1, \dots, n$ と規格化条件 $\sum_{i=1}^n p_i = 1$ を満たす確率分布 $\{p_i\}$ が与えられたとき，次にどの状態が実現するかの予測のつきにくさや，事象を知ったときに得られる平均情報量を1つの実数で表したのが**シャノン情報エントロピー**です。

$$
S = -\sum_{i=1}^n p_i \ln p_i
$$

ある1つの状態 $k$ が確率 $p_k = 1$ で起こり，他の $i \neq k$ がすべて $p_i = 0$ であるとき，$0\ln 0 = 0$ の約束のもとでエントロピーは最小値 $S = 0$ をとります。逆に，どの状態が起きてもまったく見当がつかないほど分布が一様に広がるほど $S$ は大きくなります。

さらに，規格化条件 $\sum_{i=1}^n p_i = 1$ のもとで，あるいはエネルギー期待値 $\sum_{i=1}^n E_i p_i = \bar{E}$ のような追加の拘束条件を課したうえで**ラグランジュの未定乗数法**を用いて $S$ を最大化すると，統計力学における等重率の原理やカノニカル分布の重み $p_i \propto e^{-\beta E_i}$ がそのまま導かれます。このように情報理論のエントロピーと物理のエントロピーは，確率分布の不確かさを測る同じ数学的枠組みで結ばれています。

<div class="tb-box" data-title="シャノン情報エントロピーと最大エントロピー" markdown>
$$
S = -\sum_{i=1}^n p_i \ln p_i
$$

規格化条件のもとでは一様分布 $p_i = 1/n$ が $S = \ln n$ で最大になり，平均値などの拘束条件を加えると指数型分布が導かれます。
</div>

<div class="textbook-problems" markdown>
- [情報エントロピー](05_050.md)
</div>
