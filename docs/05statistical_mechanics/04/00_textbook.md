---
type: textbook
---

# グランドカノニカル分布の基本事項

第3章のカノニカル分布では，エネルギー一定の縛りを外したことで計算が大きく簡単になりました。しかし粒子数 $N$ はまだ固定されているため，気体が固体表面に吸着する現象や化学反応，さらに後半で学ぶフェルミ気体やボース気体のように $N$ が変わる場面では扱いにくくなります。

特に量子気体では，全粒子数が $\displaystyle\sum_k n_k = N$ になるように各準位の粒子数を足し上げる制限が残ってしまいます。この粒子数一定の縛りまで外し，エネルギーと粒子の両方を外部環境とやり取りする統計集団が**グランドカノニカル分布**，あるいは大正準集団です。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 ミクロカノニカル分布](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第3章 カノニカル分布](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 自由エネルギーと熱力学ポテンシャル【熱力学】](../../03thermodynamics/05/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 粒子数の交換と大分配関数

全エネルギー $E_{\mathrm{tot}}$，全粒子数 $N_{\mathrm{tot}}$ の孤立系を，注目する体積 $V$ の小さな系と，温度 $T$ の巨大な外部環境 B に分けます。小さな系は外部環境とエネルギーだけでなく粒子も自由に出入りさせます。

<figure class="problem-figure" markdown>
![熱浴・粒子浴Bとエネルギーおよび粒子をやり取りする開いた系](../../assets/figures/statistical-mechanics/04_000-t1-light.svg#only-light)
![熱浴・粒子浴Bとエネルギーおよび粒子をやり取りする開いた系](../../assets/figures/statistical-mechanics/04_000-t1-dark.svg#only-dark)
</figure>

熱平衡では温度 $T$ がエネルギーの出入りを決めるのと同じように，**化学ポテンシャル** $\mu$ が粒子の出入りを決めます。粒子を1個付け加えたときのエネルギー的なコストにあたる量であり，2つの系が粒子を交換して平衡に達すると $\mu$ が等しくなります。

小さな系が粒子数 $N$，エネルギー $E_r$ の微視的状態 $r$ にあるとき，外部環境にはエネルギー $E_{\mathrm{tot}} - E_r$ と粒子数 $N_{\mathrm{tot}} - N$ が残ります。第2章と同じように外部環境のエントロピー $S_{\mathrm{B}}$ を1次まで展開します。

熱力学の微分関係 $\left(\dfrac{\partial S_{\mathrm{B}}}{\partial E_{\mathrm{B}}}\right)_{V, N_{\mathrm{B}}} = \dfrac{1}{T}$ と $\left(\dfrac{\partial S_{\mathrm{B}}}{\partial N_{\mathrm{B}}}\right)_{E_{\mathrm{B}}, V} = -\dfrac{\mu}{T}$ を用いると

$$
S_{\mathrm{B}}(E_{\mathrm{tot}} - E_r, N_{\mathrm{tot}} - N) \simeq S_{\mathrm{B}}(E_{\mathrm{tot}}, N_{\mathrm{tot}}) - \frac{E_r - \mu N}{T}
$$

が得られます。

確率 $P_{r, N} \propto \exp\left(\dfrac{S_{\mathrm{B}}}{k_{\mathrm{B}}}\right)$ を全状態と全粒子数 $N = 0, 1, 2, \dots$ にわたって規格化すると，グランドカノニカル分布の確率と**大分配関数** $\Xi$ が定まります。

$$
P_{r, N} = \frac{e^{-\beta(E_{r, N} - \mu N)}}{\Xi}
$$

$$
\Xi(T, V, \mu) = \sum_{N=0}^{\infty} \sum_r e^{-\beta(E_{r, N} - \mu N)} = \sum_{N=0}^{\infty} e^{\beta\mu N} Z(N)
$$

ここで $Z(N)$ は粒子数を $N$ に固定したカノニカル分配関数です。$z = e^{\beta\mu}$ を**フガシティ**といい，$\Xi = \displaystyle\sum_{N=0}^{\infty} z^N Z(N)$ のように書くこともあります。

<div class="tb-box" data-title="グランドカノニカル分布と大分配関数" markdown>
$$
\begin{aligned}
P_{r, N} &= \frac{e^{-\beta(E_{r, N} - \mu N)}}{\Xi} \\
\Xi(T, V, \mu) &= \sum_{N=0}^{\infty} e^{\beta\mu N} Z(N)
\end{aligned}
$$

外部環境との粒子交換を許すことで，粒子数 $N$ を $0$ から $\infty$ まで独立に足し上げることができます。
</div>

<div class="textbook-problems" markdown>
- [粒子数が変化する系](04_010.md)
- [大分配関数](04_020.md)
</div>

## グランドポテンシャルと粒子数揺らぎ

カノニカル分布で $F = -k_{\mathrm{B}}T\ln Z$ が熱力学とつながったのと同じく，グランドカノニカル分布では**グランドポテンシャル** $\Omega(T, V, \mu)$ が熱力学への橋渡しになります。状態数の記号と同じ文字を使いますが，変数が $(T, V, \mu)$ になっている点で見分けます。グランドポテンシャルは

$$
\Omega(T, V, \mu) = -k_{\mathrm{B}}T\ln\Xi
$$

と定義されます。

熱力学での全微分は $d\Omega = -S\,dT - p\,dV - N\,d\mu$ です。またエネルギーや粒子数と同じように $\Omega$ も体積 $V$ に比例する示量的な量であるため，一様な系では $\Omega = -pV$ すなわち圧力と直接結びつく式 $pV = k_{\mathrm{B}}T\ln\Xi$ が成り立ちます。

実際の問題でよく使う平均粒子数 $\langle N \rangle$ は，$\ln\Xi$ を $\mu$ で1回微分して取り出します。さらにもう1回微分すると，粒子数の分散 $\langle(\Delta N)^2\rangle$ が現れます。

$$
\begin{aligned}
\langle N \rangle &= \frac{1}{\beta}\frac{\partial\ln\Xi}{\partial\mu} = -\left(\frac{\partial\Omega}{\partial\mu}\right)_{T, V} \\
\langle(\Delta N)^2\rangle &= \frac{1}{\beta^2}\frac{\partial^2\ln\Xi}{\partial\mu^2} = \frac{1}{\beta}\left(\frac{\partial\langle N\rangle}{\partial\mu}\right)_{T, V}
\end{aligned}
$$

ふつうの系では分散 $\langle(\Delta N)^2\rangle$ も平均粒子数 $\langle N\rangle$ に比例するため，相対揺らぎ $\dfrac{\sqrt{\langle(\Delta N)^2\rangle}}{\langle N\rangle}$ は $\dfrac{1}{\sqrt{\langle N\rangle}}$ で小さくなります。つまり粒子数を揺らしても，巨視的な系ではカノニカル分布やミクロカノニカル分布と同じ熱力学量が得られます。

<figure class="problem-figure" markdown>
![グランドカノニカル分布における粒子数Nの鋭いピーク](../../assets/figures/statistical-mechanics/04_000-t2-light.svg#only-light)
![グランドカノニカル分布における粒子数Nの鋭いピーク](../../assets/figures/statistical-mechanics/04_000-t2-dark.svg#only-dark)
</figure>

化学ポテンシャル $\mu$ の値そのものは，最後に $\langle N\rangle = N$ という条件を解くことで決まります。

<div class="tb-box" data-title="グランドポテンシャルと粒子数" markdown>
$$
\begin{aligned}
\Omega(T, V, \mu) &= -k_{\mathrm{B}}T\ln\Xi = -pV \\
\langle N \rangle &= -\left(\frac{\partial\Omega}{\partial\mu}\right)_{T, V} = \frac{1}{\beta}\frac{\partial\ln\Xi}{\partial\mu}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [平均粒子数と粒子数揺らぎ](04_030.md)
- [グランドポテンシャルと状態方程式](04_050.md)
</div>

## 独立系での計算とラングミュア等温式

粒子数 $N$ を $0$ から $\infty$ まで足し上げることで計算がいかに楽になるかを，2つの代表的な例で見ます。

1つ目は古典理想気体です。熱的ド・ブロイ波長を $\lambda = \dfrac{h}{\sqrt{2\pi m k_{\mathrm{B}}T}}$ とすると，1粒子分配関数は $Z_1 = \dfrac{V}{\lambda^3}$ であり，不可区別性の因子を含めると $Z(N) = \dfrac{Z_1^N}{N!}$ です。これを $\Xi$ の定義に代入すると，$N$ についての和がちょうど指数関数のマクローリン展開になります。

$$
\Xi = \sum_{N=0}^{\infty} \frac{\left(e^{\beta\mu}Z_1\right)^N}{N!} = \exp\left(e^{\beta\mu}\frac{V}{\lambda^3}\right)
$$

対数をとると $\ln\Xi = e^{\beta\mu}\dfrac{V}{\lambda^3}$ が得られます。これを $\mu$ で微分して $\beta$ で割ると $\langle N\rangle = \ln\Xi$ になり，$pV = k_{\mathrm{B}}T\ln\Xi$ と比べるだけで理想気体の状態方程式 $pV = \langle N\rangle k_{\mathrm{B}}T$ が導かれます。

2つ目は，固体表面にある独立な $M$ 個の吸着サイトです。各サイトには粒子が最大1個だけ入ることができ，空のときのエネルギーを $0$，吸着したときのエネルギーを $-\epsilon$ とします。

<figure class="problem-figure" markdown>
![気体浴と粒子を交換する独立な吸着サイトの模型](../../assets/figures/statistical-mechanics/04_000-t4-light.svg#only-light)
![気体浴と粒子を交換する独立な吸着サイトの模型](../../assets/figures/statistical-mechanics/04_000-t4-dark.svg#only-dark)
</figure>

サイトどうしは独立なので，全体の大分配関数は1サイトの大分配関数 $\xi = 1 + e^{\beta(\mu + \epsilon)}$ の $M$ 乗 $\Xi = \xi^M$ に分解します。1サイトあたりの平均占有数は

$$
\langle n \rangle = \frac{1}{\beta}\frac{\partial\ln\xi}{\partial\mu} = \frac{e^{\beta(\mu + \epsilon)}}{1 + e^{\beta(\mu + \epsilon)}} = \frac{1}{e^{-\beta(\mu + \epsilon)} + 1}
$$

と求まります。

<figure class="problem-figure" markdown>
![1サイト吸着模型の平均占有数](../../assets/figures/statistical-mechanics/04_000-t3-light.svg#only-light)
![1サイト吸着模型の平均占有数](../../assets/figures/statistical-mechanics/04_000-t3-dark.svg#only-dark)
</figure>

気体の圧力 $p$ と $e^{\beta\mu} \propto p$ を結びつけると，圧力が高くなるほど表面が埋まって $1$ に近づく**ラングミュア等温式**が得られます。そして1状態に最大1個しか入れないときに現れたこの分数形は，第6章のフェルミ・ディラック分布にそのままもう一度現れます。

<div class="textbook-problems" markdown>
- [理想気体の大分配関数](04_040.md)
- [吸着模型とラングミュア等温式 (1)](04_060.md)
- [吸着模型とラングミュア等温式 (2)](04_070.md)
</div>

これで統計力学の3つの統計集団がすべてそろいました。続く第5章では，カノニカル分布を古典理想気体へ使い，マクスウェル速度分布やビリアル展開を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[古典理想気体の分配関数【統計力学】](../05/05_010.md){ .related__link }</li>
<li markdown>[フェルミ・ディラック分布【統計力学】](../06/06_030.md){ .related__link }</li>
<li markdown>[ばね付きピストン内の古典気体とフェルミ気体【統計力学・総合問題】](../17/17_940.md){ .related__link }</li>
</ul>
</section>
