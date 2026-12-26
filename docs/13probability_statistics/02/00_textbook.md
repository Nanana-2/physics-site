---
type: textbook
---

# 代表的な確率分布の基本事項

実験データのばらつきや粒子の計数，あるいは気体分子の速さの分布など，自然現象の背後にはいくつかの典型的な生成メカニズムが繰り返し現れます。コイン投げのように成功か失敗かを数えれば二項分布になり，まれな事象を長い時間で観測すればポアソン分布に近づき，微小な誤差が足し合わさればガウス分布が現れます。

この第2章では，統計力学や実験データ解析で頻繁に登場する代表的な確率分布の成り立ちと基本性質を整理し，さらに確率変数を別の変数へ変換したときに確率密度関数がどう移り変わるかを学びます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[確率の基礎の基本事項](../01/00_textbook.md){ .related__link }</li>
<li markdown>[変数変換とヤコビアン【微積分】](../../14calculus/06/06_030.md){ .related__link }</li>
</ul>
</section>

## 二項分布とポアソン分布

1回の試行で注目する事象が確率 $p$ で起こり，起こらない確率が $q = 1 - p$ であるような単純な試行を**ベルヌーイ試行**と呼びます。ただし $0 < p < 1$ とします。この試行を独立に $n$ 回繰り返したとき，事象が起こる回数 $X$ が $k$ 回になる確率は，どの $k$ 回で起こるかの選び方 $\binom{n}{k}$ に確率 $p^k (1-p)^{n-k}$ を掛けて得られます。これが**二項分布** $B(n, p)$ です。

$$
P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}
$$

非負整数値のみをとる確率変数では，モーメント母関数の変数を $s = e^t$ と書き換えた**確率母関数** $G(s) = E[s^X] = \sum_{k=0}^\infty P(X=k)s^k$ を用いると見通しがよくなることが多くあります。二項分布の期待値と分散は，各回の成否を表す独立な変数の和として見ても，確率母関数を $s = 1$ で微分して見ても，次のように求まります。

$$
E[X] = np, \qquad V[X] = np(1 - p)
$$

ここで，試行回数 $n$ は非常に大きいものの，1回あたりの生起確率 $p$ は非常に小さいという状況を考えてみましょう。たとえば単位時間あたり平均 $\lambda$ 個の放射性原子核が崩壊するとき，微小時間ごとに分割して $n$ 回の試行とみなすと，$\lambda = np$ を一定に保ったまま $n \to \infty$ かつ $p = \lambda/n \to 0$ とする極限が現れます。この極限のもとで二項分布は次の**ポアソン分布** $\mathrm{Po}(\lambda)$ へ収束します。

$$
P(X = k) = \frac{\lambda^k e^{-\lambda}}{k!} \quad (k = 0, 1, 2, \dots)
$$

<figure class="problem-figure" markdown>
![離散確率分布の棒グラフと平均値の役割](../../assets/figures/probability-statistics/02_000-t1-light.svg#only-light)
![離散確率分布の棒グラフと平均値の役割](../../assets/figures/probability-statistics/02_000-t1-dark.svg#only-dark)
</figure>

ポアソン分布では $p \to 0$ により $1 - p \to 1$ となるため，期待値と分散がともに $\lambda$ に等しくなります。したがって計数実験で $N$ カウント観測したときの標準偏差は $\sqrt{N}$ 程度になるという目安が得られます。

<div class="tb-box" data-title="二項分布とポアソン分布" markdown>
$$
\begin{aligned}
P(X = k) &= \binom{n}{k} p^k (1-p)^{n-k}, & E[X] &= np, & V[X] &= np(1-p) \\
P(X = k) &= \frac{\lambda^k e^{-\lambda}}{k!}, & E[X] &= \lambda, & V[X] &= \lambda
\end{aligned}
$$

まれな事象を多数回観測する極限 $\lambda = np$ 一定のもとで，二項分布はポアソン分布に一致します。
</div>

<div class="textbook-problems" markdown>
- [二項分布](02_010.md)
- [ポアソン分布と二項分布の極限](02_020.md)
</div>

## ガウス分布と指数分布

連続型確率分布のなかで最も重要なのが**ガウス分布**，すなわち正規分布 $N(\mu, \sigma^2)$ です。平均 $\mu$ のまわりに左右対称な釣鐘型を描き，広がりを標準偏差 $\sigma > 0$ で制御する確率密度関数は次のように書かれます。

$$
f(x) = \frac{1}{\sqrt{2\pi}\sigma} \exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right) \quad (-\infty < x < \infty)
$$

前係数の $1/(\sqrt{2\pi}\sigma)$ はガウス積分によって定まる規格化定数であり，標準化された変数 $Z = (X - \mu)/\sigma$ に移ると平均 $0$，分散 $1$ の**標準正規分布** $N(0, 1)$ になります。また指数の中が $x$ の2次式であるため，モーメント母関数や特性関数も同じく指数関数に2次式が載った形となり，独立な正規確率変数の線形結合がふたたび正規分布に従うという**再生性**が成り立ちます。

一方，ポアソン分布のように一定の平均発生率 $\lambda > 0$ で起こる事象に対して，次の事象が起こるまでの待ち時間 $T$ が従う連続分布が**指数分布**です。確率密度関数は $t \ge 0$ に対して次のように定義され，$t < 0$ では $0$ とします。

$$
f(t) = \lambda e^{-\lambda t} \quad (t \ge 0)
$$

<figure class="problem-figure" markdown>
![ガウス分布と指数分布の確率密度関数の比較](../../assets/figures/probability-statistics/02_000-t2-light.svg#only-light)
![ガウス分布と指数分布の確率密度関数の比較](../../assets/figures/probability-statistics/02_000-t2-dark.svg#only-dark)
</figure>

時刻 $t$ まで事象が起こらない確率は密度関数を $[t, \infty)$ で積分することで求まり，次の指数関数的減衰を示します。

$$
P(T > t) = \int_t^\infty \lambda e^{-\lambda \tau}\,d\tau = e^{-\lambda t}
$$

この指数法則によって，時刻 $s$ まで待っても事象が起きなかったという条件のもとでさらに時間 $t$ 以上待つ確率は，最初から時間 $t$ 以上待つ確率とまったく同じになります。これを指数分布の**無記憶性**と呼びます。

<div class="tb-box" data-title="ガウス分布と指数分布" markdown>
$$
\begin{aligned}
f(x) &= \frac{1}{\sqrt{2\pi}\sigma}\exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right), & E[X] &= \mu, & V[X] &= \sigma^2 \\
f(t) &= \lambda e^{-\lambda t} \quad (t \ge 0), & E[T] &= \frac{1}{\lambda}, & V[T] &= \frac{1}{\lambda^2}
\end{aligned}
$$

指数分布は，原子核の崩壊や粒子の衝突のように一定の割合でランダムに起きる事象の待ち時間や平均自由行程のモデルに現れます。
</div>

<div class="textbook-problems" markdown>
- [ガウス分布](02_030.md)
- [指数分布と待ち時間](02_040.md)
</div>

## 確率変数の変換とマクスウェル速度分布

測定では直接観測しやすい量 $X$ の確率密度 $f_X(x)$ がわかっていて，そこから関係式 $Y = g(X)$ で結ばれる別の物理量 $Y$ の確率密度 $f_Y(y)$ を知りたいことがよくあります。このとき確率密度関数の値をそのまま $f_X(g^{-1}(y))$ としてしまっては誤りです。確率とは密度そのものではなく，確率密度に微小幅を掛けた面積 $f_X(x)\,dx$ が保たれる量だからです。

たとえば $g(x)$ が狭義単調増加で微分可能であれば，$Y \le y$ という事象は $X \le g^{-1}(y)$ と同じであるため，累積分布関数 $F_Y(y) = P(Y \le y) = F_X(g^{-1}(y))$ を $y$ で微分することで密度の変換則が得られます。単調減少の場合も含めて絶対値をとれば，一般の1対1微分可能変換に対して次式が成り立ちます。

$$
f_Y(y) = f_X(x)\left|\frac{dx}{dy}\right|, \qquad x = g^{-1}(y)
$$

多変数への変換 $(X_1, \dots, X_n) \mapsto (Y_1, \dots, Y_n)$ に拡張すると，微小面積の伸縮率 $|dx/dy|$ の役目は多変数微積分で学ぶ**ヤコビアン**の絶対値が担います。

その代表例が気体分子運動論における**マクスウェル速度分布**です。熱平衡状態で温度 $T$ にある質量 $m$ の気体分子では，速度の3成分 $(v_x, v_y, v_z)$ が互いに独立に平均 $0$，分散 $k_B T/m$ の1次元ガウス分布に従います。したがって速度空間の微小体積 $dv_x\,dv_y\,dv_z$ に分子を見いだす確率は3つの密度の積で与えられます。ここから方向を気にせず**速さ** $v = \sqrt{v_x^2 + v_y^2 + v_z^2}$ だけの分布へ移るには，速度空間で球座標変換を行い，立体角について積分すればよいのです。体積要素が $4\pi v^2\,dv$ となるため，速さ $v$ の確率密度には球殻の表面積に由来する因子 $4\pi v^2$ が掛かります。

<div class="tb-box" data-title="確率密度関数の変数変換則" markdown>
$$
\begin{aligned}
f_Y(y)\,|dy| &= f_X(x)\,|dx| \\
f_Y(y) &= f_X(g^{-1}(y))\left|\frac{d}{dy}g^{-1}(y)\right|
\end{aligned}
$$

確率密度関数は座標の伸び縮みを打ち消す因子 $|dx/dy|$，あるいは多変数におけるヤコビアンを伴って変換され，全空間の確率保存が保たれます。
</div>

<div class="textbook-problems" markdown>
- [確率変数の変換](02_050.md)
- [マクスウェル速度分布](02_060.md)
</div>
