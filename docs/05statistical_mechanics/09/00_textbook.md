---
type: textbook
---

# 揺らぎと応答の基本事項

ここまでの章では，エネルギーや粒子数，磁化といった巨視的な物理量の**平均値**を計算してきました。実際の物質は熱浴とエネルギーや粒子をやり取りしているため，微視的にはつねにわずかな増減，すなわち**揺らぎ**が生じています。

通常の巨視的な熱平衡状態では，この揺らぎは平均値に比べてごくわずかであり，平均値だけを追いかければ熱力学が成り立ちます。それでも揺らぎをわざわざ調べるのは，そこに見えてくる情報が多いからです。外場を加えて測らなくても平衡状態の揺らぎから熱容量や磁化率などの**応答係数**や安定性条件がそのまま読み取れますし，相転移の近くでは揺らぎが巨視的な規模まで膨らみます。さらに，熱平衡のまわりで生じる小さな揺らぎは，そのまま拡散や緩和といった**非平衡現象**の入口でもあります。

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

分配関数 $Z(\beta) = \displaystyle\sum_s e^{-\beta E_s}$ を $\beta = \dfrac{1}{k_{\mathrm{B}}T}$ で微分すると平均エネルギー $\langle E\rangle$ が得られますが，もう1回微分すると分散 $\langle(\Delta E)^2\rangle = \langle E^2\rangle - \langle E\rangle^2$ がそのまま現れます。

$$
\begin{aligned}
\langle E \rangle &= -\frac{\partial\ln Z}{\partial\beta} \\
\langle (\Delta E)^2 \rangle &= \frac{\partial^2\ln Z}{\partial\beta^2} = -\frac{\partial\langle E\rangle}{\partial\beta}
\end{aligned}
$$

ここで $\dfrac{\partial}{\partial\beta} = -k_{\mathrm{B}}T^2\dfrac{\partial}{\partial T}$ を使うと，右辺に定積熱容量 $C_V = \left(\dfrac{\partial\langle E\rangle}{\partial T}\right)_{V, N}$ が顔を出します。

$$
\langle (\Delta E)^2 \rangle = k_{\mathrm{B}}T^2 C_V
$$

この式からまずわかるのは，通常の熱平衡で平均値だけの熱力学が成り立つ理由です。示量変数である $\langle E\rangle$ と $C_V$ はどちらも粒子数 $N$ に比例するため，エネルギーの相対的な揺らぎは

$$
\frac{\sqrt{\langle(\Delta E)^2\rangle}}{\langle E\rangle} = \frac{\sqrt{k_{\mathrm{B}}T^2 C_V}}{\langle E\rangle} \propto \frac{1}{\sqrt{N}}
$$

の大きさになります。

アボガドロ数 $N \sim 10^{23}$ 程度の巨視的な物質では，相対揺らぎは $10^{-12}$ ほどにすぎません。だからこそ，エネルギーが厳密には一定でないカノニカル分布でも，ミクロカノニカル分布と同じ鋭い平均値が観測されます。同時に，分散は定義から必ず $0$ 以上なので，$C_V \ge 0$ という熱力学の安定性条件が統計力学から自動的に導かれます。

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

右辺の $\left(\dfrac{\partial\langle N\rangle}{\partial\mu}\right)_{T, V}$ は等温圧縮率 $\kappa_T = -\dfrac{1}{V}\left(\dfrac{\partial V}{\partial p}\right)_{T, N}$ に比例します。粒子数が揺らぎやすい状態ほど外から押したときに縮みやすく，通常の相ではこちらも相対揺らぎが $\dfrac{1}{\sqrt{N}}$ で非常に小さくなります。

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

エネルギーや粒子数で見つかった分散と応答係数の比例関係は，外場と結合する量が残りのハミルトニアンと可換なら，同じように成り立ちます。外部磁場 $B$ のなかにあるスピン系では，微視的状態 $s$ のエネルギーが $E_s = E_{s, 0} - M_s B$ と書かれるため，分配関数 $Z(\beta, B) = \displaystyle\sum_s e^{-\beta(E_{s, 0} - M_s B)}$ を $B$ で2回微分すると総磁化 $M$ の分散が現れます。

$$
\begin{aligned}
\langle M \rangle &= \frac{1}{\beta}\frac{\partial\ln Z}{\partial B} \\
\langle (\Delta M)^2 \rangle &= \frac{1}{\beta^2}\frac{\partial^2\ln Z}{\partial B^2} = k_{\mathrm{B}}T\left(\frac{\partial\langle M\rangle}{\partial B}\right)_T
\end{aligned}
$$

ここで磁化率を $\chi = \left(\dfrac{\partial\langle M\rangle}{\partial B}\right)_T$ と定義すると

$$
\chi = \frac{\langle (\Delta M)^2 \rangle}{k_{\mathrm{B}}T}
$$

という簡潔な関係が成り立ちます。

とりわけ $B \to 0$ の極限では，外場をかけたときの応答である零磁場磁化率 $\chi_0$ が，外場ゼロの熱平衡における自発的な揺らぎ $\langle(\Delta M)^2\rangle_0$ だけで決まります。

<figure class="problem-figure" markdown>
![外場Bに対する磁化の傾きである磁化率とゼロ磁場での磁化揺らぎの関係](../../assets/figures/statistical-mechanics/09_000-t2-light.svg#only-light)
![外場Bに対する磁化の傾きである磁化率とゼロ磁場での磁化揺らぎの関係](../../assets/figures/statistical-mechanics/09_000-t2-dark.svg#only-dark)
</figure>

たとえば互いに独立なスピン $1/2$ が $N$ 個あり，各スピンの磁気モーメントが $\mu_0$ のとき，零磁場では $\langle s_i\rangle = 0$ かつ $i \neq j$ で $\langle s_i s_j\rangle = 0$ となるため，分散は $\langle M^2\rangle_0 = N\mu_0^2$ になります。この値を上の式へ代入するだけで，$\chi_0 = \dfrac{N\mu_0^2}{k_{\mathrm{B}}T}$ というキュリーの法則が磁場をかけた分配関数を解かずに得られます。

外から小さな力を加えたときに系がどれだけ動くかという性質が，外力ゼロのときに熱運動でどれだけ揺らいでいるかと同じ量で決まるというこの対応を**揺動散逸関係**といいます。平衡状態のまわりで自発的に起きる揺らぎは，外からの擾乱に対して系がどう応答しどう元の状態へ戻るかという非平衡の振る舞いの種そのものです。第11章のブラウン運動では，ランダムな力による揺らぎと流体による摩擦がまったく同じ機構で結び付いている様子をさらに具体的に見ます。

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

したがって相関長 $\xi$ が通常の微視的な大きさのあいだは，和はほぼ粒子数 $N$ 倍に収まります。ところが温度が**相転移点 $T_c$** に近づくと，遠く離れたスピンどうしまで一斉にそろい始めて $\xi \to \infty$ と発散します。すると揺らぎはもはや $\dfrac{1}{\sqrt{N}}$ で無視できる小さな雑音ではなくなり，磁化率 $\chi$ や応答が異常に大きくなって系全体の状態が切り替わる引き金になります。

<figure class="problem-figure" markdown>
![高温相での指数減衰する相関関数と転移温度付近で相関長が伸びる様子](../../assets/figures/statistical-mechanics/09_000-t3-light.svg#only-light)
![高温相での指数減衰する相関関数と転移温度付近で相関長が伸びる様子](../../assets/figures/statistical-mechanics/09_000-t3-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [相関関数](09_050.md)
</div>

相関長が伸びて揺らぎが系全体へ広がった先で起こるのが，物質の状態そのものが劇的に切り替わる**相転移**です。続く第10章では，統計力学の最も魅力的な題材である相転移を，強磁性の最小模型である**イジング模型**を手がかりに解きほぐしていきます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第10章 相転移とイジング模型](../10/00_textbook.md){ .related__link }</li>
<li markdown>[第11章 非平衡統計力学の基本](../11/00_textbook.md){ .related__link }</li>
</ul>
</section>
