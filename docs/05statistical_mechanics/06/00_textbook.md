---
type: textbook
---

# 量子統計の基礎の基本事項

第5章の古典理想気体は，粒子1個1個を小さな玉とみなして扱いました。ところが温度が下がったり密度が高くなったりすると，熱的ド・ブロイ波長 $\lambda = \dfrac{h}{\sqrt{2\pi m k_{\mathrm{B}}T}}$ が粒子どうしの平均間隔 $\rho^{-1/3}$ に近づき，粒子の波が重なり合い始めます。

この領域では古典力学の補正因子 $\dfrac{1}{N!}$ だけでは足りず，同種粒子が量子力学的にまったく区別できない性質を正面から扱う必要があります。この章では，**ボース粒子**と**フェルミ粒子**の違いから2つの量子分布を導き，連続計算の土台となる**状態密度**を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第4章 グランドカノニカル分布](../04/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 古典理想気体とマクスウェル分布](../05/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 同種粒子の対称性と占有数表示

空間座標とスピンをまとめた粒子の変数を $x_1, x_2$ とし，2つの同種粒子からなる系の波動関数を $\Psi(x_1, x_2)$ とします。2つの粒子を入れ替える置換演算子 $\hat{P}_{12}$ を働かせても，同じ物理状態であるなら元の波動関数に位相因子 $\lambda$ を掛けただけになります。

$$
\hat{P}_{12}\Psi(x_1, x_2) = \Psi(x_2, x_1) = \lambda\Psi(x_1, x_2)
$$

粒子を2回入れ替えると元の状態に戻るため $\lambda^2 = 1$ であり，固有値は $\lambda = +1$ または $\lambda = -1$ の2通りに限られます。

- **ボース粒子**，$\lambda = +1$：入れ替えで符号が変わらない対称な波動関数をもちます。光子やフォノン，スピンが整数の粒子が該当し，1つの1粒子状態に**何個でも**入ることができます。
- **フェルミ粒子**，$\lambda = -1$：入れ替えで符号が反転する反対称な波動関数をもちます。電子や陽子などスピンが半整数の粒子が該当し，2つの粒子を同じ状態に置くと $\Psi(x, x) = -\Psi(x, x) = 0$ となるため，1つの状態に**最大1個**しか入ることができません。これが**パウリの排他原理**です。

粒子を番号で区別できないため，どの1粒子状態 $k$ に何個の粒子が入っているかという組 $(n_1, n_2, n_3, \dots)$ で微視的状態を指定するのが自然です。この書き方を**占有数表示**といいます。ボース粒子では $n_k = 0, 1, 2, \dots$，フェルミ粒子では $n_k = 0, 1$ だけが許されます。

<figure class="problem-figure" markdown>
![ボース粒子とフェルミ粒子の占有数の違い](../../assets/figures/statistical-mechanics/06_000-t1-light.svg#only-light)
![ボース粒子とフェルミ粒子の占有数の違い](../../assets/figures/statistical-mechanics/06_000-t1-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [同種粒子と波動関数の対称性](06_010.md)
- [占有数表示](06_020.md)
</div>

## 量子理想気体の大分配関数と分布関数

相互作用のない量子理想気体の全粒子数と全エネルギーは，占有数を使って $N = \displaystyle\sum_k n_k$，$E = \displaystyle\sum_k \epsilon_k n_k$ と書くことができます。

カノニカル分布では $\displaystyle\sum_k n_k = N$ の制限がつくため，和を計算するのが非常に難しくなります。そこで第4章の**グランドカノニカル分布**に切り替えて粒子数一定の制限を外すと，大分配関数が1粒子状態 $k$ ごとの積にきれいに分解します。

$$
\begin{aligned}
\Xi &= \sum_{\{n_k\}} \exp\left\{-\beta\sum_k (\epsilon_k - \mu)n_k\right\} \\
&= \prod_k \left\{\sum_{n_k} e^{-\beta(\epsilon_k - \mu)n_k}\right\} \\
&= \prod_k \Xi_k
\end{aligned}
$$

各準位 $k$ の和 $\Xi_k$ は，許される占有数 $n_k$ についてそのまま計算することができます。

- **フェルミ粒子**，$n_k = 0, 1$：項が2つだけなので $\Xi_k = 1 + e^{-\beta(\epsilon_k - \mu)}$ になります。平均占有数 $\langle n_k\rangle = \dfrac{1}{\beta}\dfrac{\partial\ln\Xi_k}{\partial\mu}$ を計算すると，第4章の吸着模型と同じ形の**フェルミ・ディラック分布**が得られます。

$$
f_{\mathrm{FD}}(\epsilon_k) = \frac{1}{e^{\beta(\epsilon_k - \mu)} + 1}
$$

- **ボース粒子**，$n_k = 0, 1, 2, \dots$：無限等比級数の和をとります。級数が収束するには $e^{-\beta(\epsilon_k - \mu)} < 1$，すなわちすべての準位で **$\mu < \epsilon_k$** が成り立つ必要があり，$\Xi_k = \dfrac{1}{1 - e^{-\beta(\epsilon_k - \mu)}}$ から**ボース・アインシュタイン分布**が得られます。

$$
f_{\mathrm{BE}}(\epsilon_k) = \frac{1}{e^{\beta(\epsilon_k - \mu)} - 1}
$$

分母の $+1$ と $-1$ の違いだけが，2つの統計の大きな性質の差を生み出します。フェルミ分布はつねに $0 \le f_{\mathrm{FD}} \le 1$ に収まりますが，ボース分布は $\epsilon_k \to \mu^+$ で発散するほど大きくなり得ます。

一方，高温・低密度で $e^{\beta(\epsilon_k - \mu)} \gg 1$ となるときは，分母の $\pm 1$ を無視することができます。このとき両方の分布が古典的な**マクスウェル・ボルツマン分布** $e^{-\beta(\epsilon_k - \mu)}$ に一致し，量子効果が消える条件は数密度と熱的ド・ブロイ波長を使って $\rho\lambda^3 \ll 1$ と表されます。

<figure class="problem-figure" markdown>
![フェルミ・ディラック分布とボース・アインシュタイン分布と古典極限の比較](../../assets/figures/statistical-mechanics/06_000-t2-light.svg#only-light)
![フェルミ・ディラック分布とボース・アインシュタイン分布と古典極限の比較](../../assets/figures/statistical-mechanics/06_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="量子分布関数と大分配関数" markdown>
$$
\begin{aligned}
\Xi_k &= \left(1 \pm e^{-\beta(\epsilon_k - \mu)}\right)^{\pm 1} \\
\langle n_k \rangle &= \frac{1}{e^{\beta(\epsilon_k - \mu)} \pm 1}
\end{aligned}
$$

複号は上がフェルミ粒子，下がボース粒子です。ボース粒子では $\mu < \epsilon_k$ が必要です。
</div>

<div class="textbook-problems" markdown>
- [フェルミ・ディラック分布](06_030.md)
- [ボース・アインシュタイン分布](06_040.md)
- [古典極限とマクスウェル・ボルツマン分布](06_050.md)
- [量子理想気体の大分配関数](06_060.md)
</div>

## 状態密度と連続積分への置き換え

平均粒子数 $N = \displaystyle\sum_k \langle n_k\rangle$ やエネルギー $U = \displaystyle\sum_k \epsilon_k \langle n_k\rangle$ を計算する際，巨視的な容器では準位の間隔が極めて細かいため，離散的な和をエネルギーの積分で置き換えます。

そのときエネルギー $\epsilon$ と $\epsilon + d\epsilon$ のあいだに何個の1粒子状態があるかを表す重みが**状態密度** $D(\epsilon)$ です。

一辺 $L$，体積 $V = L^3$ の立方体に閉じ込められた質量 $m$ の自由粒子では，正の整数 $(n_x, n_y, n_z)$ でエネルギー準位が

$$
\epsilon_{\boldsymbol{n}} = \frac{h^2}{8mL^2}\left(n_x^2 + n_y^2 + n_z^2\right)
$$

と与えられます。

エネルギーが $\epsilon$ 以下となる状態の個数 $N(\epsilon)$ は，$n_x, n_y, n_z$ がすべて正の領域で半径 $R = \dfrac{2L}{h}\sqrt{2m\epsilon}$ の球の $\dfrac{1}{8}$ の体積にあたります。

<figure class="problem-figure" markdown>
![波数空間の正の領域にある半径Rの球の8分の1](../../assets/figures/statistical-mechanics/06_000-t3-light.svg#only-light)
![波数空間の正の領域にある半径Rの球の8分の1](../../assets/figures/statistical-mechanics/06_000-t3-dark.svg#only-dark)
</figure>

スピン自由度 $g$ を掛けない1成分あたりの総数関数 $N(\epsilon)$ は

$$
N(\epsilon) = \frac{1}{8}\cdot\frac{4\pi}{3}R^3 = \frac{4\pi V}{3h^3}(2m\epsilon)^{3/2}
$$

であり，その微分である状態密度 $D(\epsilon) = \dfrac{dN}{d\epsilon}$ は

$$
D(\epsilon) = \frac{dN}{d\epsilon} = \frac{2\pi V}{h^3}(2m)^{3/2}\sqrt{\epsilon}
$$

となります。

スピン自由度がある粒子では，この式に $g$ を掛けます。3次元自由粒子の状態密度は $\sqrt{\epsilon}$ に比例するため，低エネルギーの $\epsilon = 0$ で $0$ になり，エネルギーが高いほど状態が密に詰まっています。

<figure class="problem-figure" markdown>
![3次元自由粒子の状態密度D(epsilon)](../../assets/figures/statistical-mechanics/06_000-t4-light.svg#only-light)
![3次元自由粒子の状態密度D(epsilon)](../../assets/figures/statistical-mechanics/06_000-t4-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="3次元自由粒子の状態密度" markdown>
$$
D(\epsilon) = g\frac{2\pi V}{h^3}(2m)^{3/2}\sqrt{\epsilon}
$$

$g$ はスピンなどの内部自由度の数であり，和 $\displaystyle\sum_k (\cdots)$ を積分 $\displaystyle\int_0^\infty (\cdots)D(\epsilon)\,d\epsilon$ に置き換えます。
</div>

<div class="textbook-problems" markdown>
- [状態密度](06_070.md)
</div>

これで量子統計の基本道具がそろいました。続く第7章では，パウリの排他原理によって金属の性質や低温比熱を支配する**フェルミ気体**の振る舞いを見ます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第7章 フェルミ気体](../07/00_textbook.md){ .related__link }</li>
<li markdown>[第8章 ボース気体・光子・フォノン](../08/00_textbook.md){ .related__link }</li>
</ul>
</section>
