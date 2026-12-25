---
type: textbook
---

# グランドカノニカル分布の基本事項

第3章のカノニカル分布では，粒子数 $N$ が固定されていました。しかし気体の吸着や化学平衡，さらに後半で学ぶフェルミ気体やボース気体では，粒子数そのものが外部環境とやり取りされて変化します。

この章では，エネルギーと粒子の両方をやり取りする開いた系を扱う**グランドカノニカル分布**を導きます。粒子数の縛りまで外すことで，理想気体や量子統計の計算が大きく簡単になることを見ます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 ミクロカノニカル分布](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第3章 カノニカル分布](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 自由エネルギーと熱力学ポテンシャル【熱力学】](../../03thermodynamics/05/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 粒子数の揺らぎと大分配関数

全エネルギー $E_{\mathrm{tot}}$，全粒子数 $N_{\mathrm{tot}}$ の孤立系を，体積 $V$ の小さな系と巨大な外部環境 B に分けます。小さな系が粒子数 $N$，エネルギー $E_r$ の微視的状態 $r$ にあるとき，外部環境には $E_{\mathrm{tot}} - E_r$ と $N_{\mathrm{tot}} - N$ が残ります。

第2章と同じように外部環境のエントロピー $S_{\mathrm{B}}$ を1次まで展開します。熱力学の関係 $\left(\dfrac{\partial S_{\mathrm{B}}}{\partial E_{\mathrm{B}}}\right)_{V, N_{\mathrm{B}}} = \dfrac{1}{T}$ と $\left(\dfrac{\partial S_{\mathrm{B}}}{\partial N_{\mathrm{B}}}\right)_{E_{\mathrm{B}}, V} = -\dfrac{\mu}{T}$ を用いると，次の式が得られます。

$$
S_{\mathrm{B}}(E_{\mathrm{tot}} - E_r, N_{\mathrm{tot}} - N) \simeq S_{\mathrm{B}}(E_{\mathrm{tot}}, N_{\mathrm{tot}}) - \frac{E_r - \mu N}{T}
$$

ここで $\mu$ は**化学ポテンシャル**です。確率 $P_{r, N} \propto \exp(S_{\mathrm{B}}/k_{\mathrm{B}})$ を規格化すると，グランドカノニカル分布の確率と**大分配関数** $\Xi$ が定まります。

$$
P_{r, N} = \frac{e^{-\beta(E_{r, N} - \mu N)}}{\Xi}
$$

$$
\Xi(\beta, V, \mu) = \sum_{N=0}^{\infty} \sum_r e^{-\beta(E_{r, N} - \mu N)} = \sum_{N=0}^{\infty} e^{\beta\mu N} Z(N)
$$

ここで $Z(N)$ は粒子数 $N$ を固定したときのカノニカル分配関数です。$z = e^{\beta\mu}$ を**フガシティ**といい，$\Xi = \displaystyle\sum_{N=0}^{\infty} z^N Z(N)$ のように書くこともあります。

<div class="tb-box" data-title="グランドカノニカル分布と大分配関数" markdown>
$$
\begin{aligned}
P_{r, N} &= \frac{e^{-\beta(E_{r, N} - \mu N)}}{\Xi} \\
\Xi(\beta, V, \mu) &= \sum_{N=0}^{\infty} e^{\beta\mu N} Z(N)
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [粒子数が変化する系](04_010.md)
- [大分配関数](04_020.md)
</div>

## グランドポテンシャルと粒子数揺らぎ

大分配関数 $\Xi$ を熱力学と結ぶ関数が**グランドポテンシャル** $\Omega(T, V, \mu)$ です。状態数の記号と同じ文字を使いますが，変数が $(T, V, \mu)$ になっている点で見分けます。

$$
\Omega(T, V, \mu) = -k_{\mathrm{B}}T\ln\Xi
$$

熱力学の全微分 $d\Omega = -S\,dT - p\,dV - N\,d\mu$ から，エントロピー，圧力，平均粒子数を偏微分で求めることができます。また $\Omega$ が体積 $V$ に比例する示量性から，$\Omega = -pV$ すなわち $pV = k_{\mathrm{B}}T\ln\Xi$ が成り立ちます。

平均粒子数 $\langle N \rangle$ と粒子数の分散 $\langle(\Delta N)^2\rangle$ は，$\ln\Xi$ を $\mu$ で順に微分して求めます。

$$
\begin{aligned}
\langle N \rangle &= \frac{1}{\beta}\frac{\partial\ln\Xi}{\partial\mu} \\
\langle(\Delta N)^2\rangle &= \frac{1}{\beta^2}\frac{\partial^2\ln\Xi}{\partial\mu^2} = \frac{1}{\beta}\left(\frac{\partial\langle N\rangle}{\partial\mu}\right)_{T, V}
\end{aligned}
$$

ふつうの系では $\langle(\Delta N)^2\rangle$ も $\langle N\rangle$ に比例するため，相対揺らぎは $\dfrac{1}{\sqrt{\langle N\rangle}}$ で小さくなります。そのため巨視的な系では，カノニカル分布とグランドカノニカル分布は同じ結果を与えます。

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

## 独立系における大分配関数の強み

大分配関数は，粒子数 $N$ についての和を最後までまとめて計算できるときに特に威力を発揮します。代表的な2つの例を見ます。

1つ目は古典理想気体です。熱的ド・ブロイ波長を $\lambda = \dfrac{h}{\sqrt{2\pi m k_{\mathrm{B}}T}}$ とすると，1粒子分配関数は $Z_1 = \dfrac{V}{\lambda^3}$ であり，$N$ 粒子では不可区別性の因子から $Z(N) = \dfrac{Z_1^N}{N!}$ です。これを大分配関数の定義に代入すると，指数関数のマクローリン展開そのものになります。

$$
\Xi = \sum_{N=0}^{\infty} \frac{\left(e^{\beta\mu}Z_1\right)^N}{N!} = \exp\left(e^{\beta\mu}\frac{V}{\lambda^3}\right)
$$

したがって $\ln\Xi = e^{\beta\mu}\dfrac{V}{\lambda^3}$ がそのまま得られます。$\langle N\rangle = \dfrac{1}{\beta}\dfrac{\partial\ln\Xi}{\partial\mu} = \ln\Xi$ となり，$pV = k_{\mathrm{B}}T\ln\Xi$ から状態方程式 $pV = \langle N\rangle k_{\mathrm{B}}T$ が導かれます。

2つ目は，固体表面の独立な $M$ 個の吸着サイトです。各サイトに最大1個の粒子が吸着でき，空ならエネルギー $0$，吸着時は $-\epsilon$ とします。

1サイトの大分配関数は $\xi = 1 + e^{\beta(\mu + \epsilon)}$ であり，独立な $M$ サイト全体では $\Xi = \xi^M$ に分解します。1サイトあたりの平均占有数は次のように求まります。

$$
\langle n \rangle = \frac{1}{\beta}\frac{\partial\ln\xi}{\partial\mu} = \frac{e^{\beta(\mu + \epsilon)}}{1 + e^{\beta(\mu + \epsilon)}} = \frac{1}{e^{-\beta(\mu + \epsilon)} + 1}
$$

気体の圧力 $p$ と $e^{\beta\mu} \propto p$ を結びつけると**ラングミュア等温式**になり，この分数形は第6章のフェルミ・ディラック分布にもそのまま現れます。

<div class="textbook-problems" markdown>
- [理想気体の大分配関数](04_040.md)
- [吸着模型とラングミュア等温式 (1)](04_060.md)
- [吸着模型とラングミュア等温式 (2)](04_070.md)
</div>

これで統計力学の3つの統計集団がすべてそろいました。続く第5章では，カノニカル分布を古典理想気体に用いて，マクスウェル速度分布やビリアル展開を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[古典理想気体の分配関数【統計力学】](../05/05_010.md){ .related__link }</li>
<li markdown>[フェルミ・ディラック分布【統計力学】](../06/06_030.md){ .related__link }</li>
<li markdown>[ばね付きピストン内の古典気体とフェルミ気体【統計力学・総合問題】](../17/17_940.md){ .related__link }</li>
</ul>
</section>
