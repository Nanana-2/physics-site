---
type: textbook
---

# 揺らぎと応答の基本事項

ここまでの章では，エネルギーや粒子数，磁化といった巨視的な物理量の**平均値**を計算してきました。では，実際の系ではそれらの量がいつも平均値にぴったり貼り付いているのでしょうか。熱浴とエネルギーや粒子をやり取りする限り，微視的にはつねにわずかな増減，すなわち**揺らぎ**が生じています。

揺らぎの大きさを調べてみると，単なる誤差として捨てられる量ではないことがわかります。熱容量や圧縮率，磁化率といった外から変化を加えたときに系がどれだけ反応するかを表す**応答係数**と，揺らぎの分散が厳密な等式で結ばれているからです。この章では，平均値のまわりでの揺らぎを定量的に扱い，相転移の予兆となる**相関関数**までを整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第3章 カノニカル分布](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第4章 グランドカノニカル分布](../04/00_textbook.md){ .related__link }</li>
</ul>
</section>

## エネルギー揺らぎ・粒子数揺らぎと応答係数

カノニカル分布では，系は温度 $T$ の熱浴とエネルギーだけをやり取りし，体積 $V$ と粒子数 $N$ は固定されています。グランドカノニカル分布では，さらに粒子もやり取りするため，全粒子数 $N$ も揺らぎます。

<figure class="problem-figure" markdown>
![カノニカル系におけるエネルギー交換とグランドカノニカル系におけるエネルギー・粒子数交換の模式図](../../assets/figures/statistical-mechanics/09_000-t4-light.svg#only-light)
![カノニカル系におけるエネルギー交換とグランドカノニカル系におけるエネルギー・粒子数交換の模式図](../../assets/figures/statistical-mechanics/09_000-t4-dark.svg#only-dark)
</figure>

分配関数 $Z(\beta) = \displaystyle\sum_s e^{-\beta E_s}$ を $\beta = \dfrac{1}{k_{\mathrm{B}}T}$ で2回微分すると，エネルギーの平均値 $\langle E\rangle$ と分散 $\langle(\Delta E)^2\rangle = \langle E^2\rangle - \langle E\rangle^2$ がそのまま出てきます。

$$
\begin{aligned}
\langle E \rangle &= -\frac{\partial\ln Z}{\partial\beta} \\
\langle (\Delta E)^2 \rangle &= \frac{\partial^2\ln Z}{\partial\beta^2} = -\frac{\partial\langle E\rangle}{\partial\beta}
\end{aligned}
$$

ここで $\dfrac{\partial}{\partial\beta} = -k_{\mathrm{B}}T^2\dfrac{\partial}{\partial T}$ を使うと，右辺に定積熱容量 $C_V = \left(\dfrac{\partial\langle E\rangle}{\partial T}\right)_{V, N}$ が現れます。

$$
\langle (\Delta E)^2 \rangle = k_{\mathrm{B}}T^2 C_V
$$

この等式は2つの重要な事実を教えてくれます。1つ目は，左辺が分散で必ず $0$ 以上なので，$C_V \ge 0$ という熱力学の安定性条件が統計力学から自動的に導かれることです。

2つ目は，相対的な揺らぎの大きさです。示量変数である $\langle E\rangle$ と $C_V$ はどちらも粒子数 $N$ に比例するため，相対標準偏差は次のように小さくなります。

$$
\frac{\sqrt{\langle(\Delta E)^2\rangle}}{\langle E\rangle} = \frac{\sqrt{k_{\mathrm{B}}T^2 C_V}}{\langle E\rangle} \propto \frac{1}{\sqrt{N}}
$$

アボガドロ数 $N \sim 10^{23}$ 程度の巨視的な物質では，相対揺らぎは $10^{-11}$ ほどにすぎません。だからこそ，エネルギーが厳密には一定でないカノニカル分布でも，ミクロカノニカル分布と同じ鋭い平均値が観測され，熱力学が精密に成り立ちます。

<figure class="problem-figure" markdown>
![粒子数Nが大きくなるにつれてエネルギーの相対揺らぎが1/sqrt(N)で鋭くなる様子](../../assets/figures/statistical-mechanics/09_000-t1-light.svg#only-light)
![粒子数Nが大きくなるにつれてエネルギーの相対揺らぎが1/sqrt(N)で鋭くなる様子](../../assets/figures/statistical-mechanics/09_000-t1-dark.svg#only-dark)
</figure>

まったく同じ微分をグランドカノニカル分布の大分配関数 $\Xi(\beta, V, \mu)$ について $\mu$ で2回行うと，全粒子数 $N$ の平均と分散が得られます。

$$
\begin{aligned}
\langle N \rangle &= \frac{1}{\beta}\frac{\partial\ln\Xi}{\partial\mu} \\
\langle (\Delta N)^2 \rangle &= \frac{1}{\beta^2}\frac{\partial^2\ln\Xi}{\partial\mu^2} = k_{\mathrm{B}}T\left(\frac{\partial\langle N\rangle}{\partial\mu}\right)_{T, V}
\end{aligned}
$$

右辺の $\left(\dfrac{\partial\langle N\rangle}{\partial\mu}\right)_{T, V}$ は等温圧縮率 $\kappa_T = -\dfrac{1}{V}\left(\dfrac{\partial V}{\partial p}\right)_{T, N}$ に比例するため，粒子数が大きく揺らぐところほど気体や液体は外から圧縮しやすくなります。こちらも通常の状態では $\dfrac{\sqrt{\langle(\Delta N)^2\rangle}}{\langle N\rangle} \propto \dfrac{1}{\sqrt{N}}$ に従って非常に小さくなります。

<div class="tb-box" data-title="エネルギーと粒子数の揺らぎ" markdown>
$$
\begin{aligned}
\langle (\Delta E)^2 \rangle &= k_{\mathrm{B}}T^2 C_V \\
\langle (\Delta N)^2 \rangle &= k_{\mathrm{B}}T\left(\frac{\partial\langle N\rangle}{\partial\mu}\right)_{T, V}
\end{aligned}
$$

通常の巨視的な系では，相対揺らぎはいずれも $\dfrac{1}{\sqrt{N}}$ に比例して非常に小さくなります。
</div>

<div class="textbook-problems" markdown>
- [エネルギー揺らぎ](09_010.md)
- [粒子数揺らぎ](09_020.md)
</div>

## 磁化揺らぎ・磁化率と揺動散逸関係の初歩

エネルギーや粒子数で見つかった分散と応答係数の比例関係は，外場とそれに共役な量なら何でも成り立ちます。外部磁場 $B$ のなかにあるスピン系では，微視的状態 $s$ のエネルギーが $E_s = E_{s, 0} - M_s B$ と書かれるため，分配関数 $Z(\beta, B) = \displaystyle\sum_s e^{-\beta(E_{s, 0} - M_s B)}$ を $B$ で2回微分すると総磁化 $M$ の分散が現れます。

$$
\begin{aligned}
\langle M \rangle &= \frac{1}{\beta}\frac{\partial\ln Z}{\partial B} \\
\langle (\Delta M)^2 \rangle &= \frac{1}{\beta^2}\frac{\partial^2\ln Z}{\partial B^2} = k_{\mathrm{B}}T\left(\frac{\partial\langle M\rangle}{\partial B}\right)_T
\end{aligned}
$$

ここで磁化率を $\chi = \left(\dfrac{\partial\langle M\rangle}{\partial B}\right)_T$ と定義すると，次のように簡潔な関係が成り立ちます。

$$
\chi = \frac{\langle (\Delta M)^2 \rangle}{k_{\mathrm{B}}T}
$$

とりわけ $B \to 0$ の極限では，**外場をかけたときの応答**である零磁場磁化率 $\chi_0$ が，**外場ゼロの熱平衡における自発的な揺らぎ** $\langle(\Delta M)^2\rangle_0$ だけで決まります。

<figure class="problem-figure" markdown>
![外場Bに対する磁化の傾きである磁化率とゼロ磁場での磁化揺らぎの関係](../../assets/figures/statistical-mechanics/09_000-t2-light.svg#only-light)
![外場Bに対する磁化の傾きである磁化率とゼロ磁場での磁化揺らぎの関係](../../assets/figures/statistical-mechanics/09_000-t2-dark.svg#only-dark)
</figure>

たとえば互いに独立なスピン $1/2$ が $N$ 個あり，各スピンの磁気モーメントが $\mu_0$ のとき，零磁場では $\langle s_i\rangle = 0$ かつ $i \neq j$ で $\langle s_i s_j\rangle = 0$ となるため，分散は $\langle M^2\rangle_0 = N\mu_0^2$ になります。この値を上の式へ代入するだけで，$\chi_0 = \dfrac{N\mu_0^2}{k_{\mathrm{B}}T}$ というキュリーの法則が磁場をかけた分配関数を解かずに得られます。

このように平衡状態の揺らぎと外場への応答や散逸が同じ比率で結ばれる構造を一般に**揺動散逸関係**といいます。第11章で扱うブラウン運動でも，ランダムな力による揺らぎと流体による摩擦がまったく同じ機構で結び付くことを学びます。

<div class="tb-box" data-title="磁化揺らぎと磁化率の関係" markdown>
$$
\chi = \left(\frac{\partial\langle M\rangle}{\partial B}\right)_T = \frac{\langle(\Delta M)^2\rangle}{k_{\mathrm{B}}T}
$$

分散はつねに非負なので，熱平衡での磁化率は必ず $\chi \ge 0$ を満たします。
</div>

<div class="textbook-problems" markdown>
- [磁化揺らぎと磁化率](09_030.md)
- [揺動散逸関係の初歩](09_040.md)
</div>

## 空間相関関数と相関長

上の独立スピンの例では，異なる位置のスピンどうしが無相関だったので，揺らぎは粒子数 $N$ にしか比例せず相対揺らぎは $\dfrac{1}{\sqrt{N}}$ に収まりました。しかし現実の磁性体では，スピン間に相互作用が働くため，ある場所のスピンが上向きなら隣のスピンも上向きになりやすくなります。

2つの位置 $\boldsymbol{r}_1$ と $\boldsymbol{r}_2$ にあるスピンがどれくらい連動しているかを測る量が，**二点相関関数**です。

$$
G(\boldsymbol{r}_1, \boldsymbol{r}_2) = \langle s(\boldsymbol{r}_1) s(\boldsymbol{r}_2) \rangle - \langle s(\boldsymbol{r}_1) \rangle \langle s(\boldsymbol{r}_2) \rangle
$$

単純な積 $\langle s(\boldsymbol{r}_1)s(\boldsymbol{r}_2)\rangle$ から平均の積 $\langle s(\boldsymbol{r}_1)\rangle\langle s(\boldsymbol{r}_2)\rangle$ を引いているのは，全体が一様にそろっている成分を除いて揺らぎどうしのつながりだけを抜き出すためです。一様な系では $G$ は距離 $r = |\boldsymbol{r}_1 - \boldsymbol{r}_2|$ だけで書かれ，通常の相では特徴的な長さ $\xi$ で指数関数的に減衰します。

$$
G(r) \propto e^{-r/\xi}
$$

この $\xi$ を**相関長**といいます。$\xi$ は1つのスピンの揺らぎが周囲にどれくらい遠くまで伝わるかを表す物差しです。

全磁化 $M = \mu_0\displaystyle\sum_{\boldsymbol{r}} s(\boldsymbol{r})$ の分散を展開すると，実はこの相関関数の空間全体にわたる和になっています。

$$
\langle (\Delta M)^2 \rangle = \mu_0^2 \sum_{\boldsymbol{r}_1, \boldsymbol{r}_2} G(\boldsymbol{r}_1, \boldsymbol{r}_2)
$$

したがって相関長 $\xi$ が通常の微視的な大きさのあいだは，和はほぼ粒子数 $N$ 倍に収まります。ところが温度が**相転移点 $T_c$** に近づくと，遠く離れたスピンどうしまで一斉にそろい始めて $\xi \to \infty$ と発散し，それに伴って磁化率 $\chi$ や揺らぎが異常に大きくなります。

<figure class="problem-figure" markdown>
![高温相での指数減衰する相関関数と転移温度付近で相関長が伸びる様子](../../assets/figures/statistical-mechanics/09_000-t3-light.svg#only-light)
![高温相での指数減衰する相関関数と転移温度付近で相関長が伸びる様子](../../assets/figures/statistical-mechanics/09_000-t3-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [相関関数](09_050.md)
</div>

ここまでで，揺らぎが単なる雑音ではなく応答係数や空間相関を通じて物質の性質を映す鏡になっていることがわかりました。続く第10章では，相関長が発散し物質の状態が劇的に切り替わる**相転移**と，それを最も簡潔に表す**イジング模型**を扱います。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第10章 相転移とイジング模型](../10/00_textbook.md){ .related__link }</li>
<li markdown>[第11章 非平衡統計力学の基本](../11/00_textbook.md){ .related__link }</li>
</ul>
</section>
