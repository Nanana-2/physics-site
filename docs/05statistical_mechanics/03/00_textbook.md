---
type: textbook
---

# カノニカル分布の基本事項

第2章のミクロカノニカル分布は，エネルギーが一定の孤立系を扱う基本の枠組みです。ただ，状態数 $\Omega(E)$ を数える計算は $E = \displaystyle\sum_i \varepsilon_i$ の制限があるため，相互作用がない系でも手間がかかります。

実際の系では，周囲の大きな熱浴とエネルギーをやり取りして温度 $T$ が一定に保たれている場面がほとんどです。この状況を扱う**カノニカル分布**を使うと，エネルギー一定の縛りが外れて独立な粒子の和が積に分解され，計算が大きく見通しよくなります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 ミクロカノニカル分布](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 自由エネルギーと熱力学ポテンシャル【熱力学】](../../03thermodynamics/05/00_textbook.md){ .related__link }</li>
</ul>
</section>

## ボルツマン因子と分配関数

温度 $T$ の巨大な熱浴に接した系を考え，逆温度を $\beta = \dfrac{1}{k_{\mathrm{B}}T}$ とおきます。系がエネルギー $E_i$ の微視的状態 $i$ をとる確率 $P_i$ は，第2章で導いたように**ボルツマン因子** $e^{-\beta E_i}$ に比例します。

$$
P_i = \frac{e^{-\beta E_i}}{Z}
$$

分母の $Z$ は全確率の和を $1$ にするための規格化定数であり，**分配関数**といいます。

$$
Z = \sum_i e^{-\beta E_i}
$$

和 $\displaystyle\sum_i$ はエネルギー固有値ではなく，すべての微視的状態にわたってとります。エネルギー $E$ をもつ状態が $g(E)$ 個だけ縮退しているときは，同じエネルギーごとにまとめて $Z = \displaystyle\sum_E g(E)e^{-\beta E}$ と書くことができます。

互いに独立な $N$ 個の部分系からなり全エネルギーが $E = \varepsilon^{(1)} + \cdots + \varepsilon^{(N)}$ の和で表されるときは，指数法則から分配関数が積に分解します。

$$
\begin{aligned}
Z &= \sum_{i_1, \dots, i_N} e^{-\beta(\varepsilon_{i_1}^{(1)} + \cdots + \varepsilon_{i_N}^{(N)})} \\
&= \left(\sum_{i_1} e^{-\beta\varepsilon_{i_1}^{(1)}}\right) \cdots \left(\sum_{i_N} e^{-\beta\varepsilon_{i_N}^{(N)}}\right) \\
&= Z_1^N
\end{aligned}
$$

エネルギーを固定する制限がないため，1粒子や1サイトの分配関数 $Z_1$ を計算するだけで系全体の性質を求めることができます。なお同種で区別できない粒子気体では，重複を消すため $Z = \dfrac{Z_1^N}{N!}$ とします。

<div class="tb-box" data-title="カノニカル分布と分配関数" markdown>
$$
\begin{aligned}
P_i &= \frac{e^{-\beta E_i}}{Z} \\
Z &= \sum_i e^{-\beta E_i}
\end{aligned}
$$

ここで $\beta = \dfrac{1}{k_{\mathrm{B}}T}$ です。独立で区別できる $N$ 個の部分系なら $Z = Z_1^N$ になります。
</div>

<div class="textbook-problems" markdown>
- [ボルツマン因子と状態の縮退](03_010.md)
- [分配関数の基本](03_020.md)
- [二準位系のカノニカル分布](03_030.md)
- [量子調和振動子の分配関数](03_040.md)
</div>

## 自由エネルギーと熱力学量の計算

分配関数 $Z$ は，熱力学のヘルムホルツ自由エネルギー $F$ と次の1本で結ばれます。

$$
F = -k_{\mathrm{B}}T \ln Z
$$

この対応は，エントロピーの一般式 $S = -k_{\mathrm{B}}\displaystyle\sum_i P_i\ln P_i$ に $P_i = \dfrac{e^{-\beta E_i}}{Z}$ を代入すると確認できます。$\ln P_i = -\beta E_i - \ln Z$ より $S = k_{\mathrm{B}}(\beta\langle E\rangle + \ln Z)$ となり，$\langle E\rangle - TS = -k_{\mathrm{B}}T\ln Z$ が得られます。

一度 $Z$ から $F$ を求めれば，圧力 $p = -\left(\dfrac{\partial F}{\partial V}\right)_T$ やエントロピー $S = -\left(\dfrac{\partial F}{\partial T}\right)_V$ を偏微分だけで取り出すことができます。平均エネルギー $\langle E \rangle$ も $\ln Z$ の $\beta$ 微分でそのまま求まります。

$$
\begin{aligned}
\langle E \rangle &= \sum_i E_i \frac{e^{-\beta E_i}}{Z} \\
&= -\frac{1}{Z}\frac{\partial Z}{\partial \beta} \\
&= -\frac{\partial \ln Z}{\partial \beta}
\end{aligned}
$$

<aside class="rigor-note" data-summary="分配関数からエネルギー揺らぎと熱容量の関係を導く" markdown>
$\langle E \rangle = -\dfrac{\partial \ln Z}{\partial \beta}$ をもう一度 $\beta$ で微分します。

$$
\begin{aligned}
-\frac{\partial \langle E \rangle}{\partial \beta} &= \frac{\partial}{\partial \beta}\left(\frac{1}{Z}\frac{\partial Z}{\partial \beta}\right) \\
&= \frac{1}{Z}\frac{\partial^2 Z}{\partial \beta^2} - \left(\frac{1}{Z}\frac{\partial Z}{\partial \beta}\right)^2 \\
&= \langle E^2 \rangle - \langle E \rangle^2
\end{aligned}
$$

$\dfrac{\partial}{\partial \beta} = -k_{\mathrm{B}}T^2\dfrac{\partial}{\partial T}$ と熱容量 $C_V = \dfrac{\partial \langle E \rangle}{\partial T}$ を使うと，次の関係が得られます。

$$
\langle (E - \langle E \rangle)^2 \rangle = k_{\mathrm{B}}T^2 C_V
$$

$C_V$ が粒子数 $N$ に比例するため，相対的な揺らぎ $\dfrac{\sqrt{\langle \Delta E^2 \rangle}}{\langle E \rangle}$ は $\dfrac{1}{\sqrt{N}}$ で小さくなります。そのため巨視的な系では，カノニカル分布とミクロカノニカル分布が一致します。
</aside>

<div class="tb-box" data-title="分配関数と熱力学量の対応" markdown>
$$
\begin{aligned}
F &= -k_{\mathrm{B}}T \ln Z \\
\langle E \rangle &= -\frac{\partial \ln Z}{\partial \beta} \\
\langle \Delta E^2 \rangle &= k_{\mathrm{B}}T^2 C_V
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [自由エネルギーと熱力学量](03_050.md)
- [エネルギー揺らぎと熱容量](03_060.md)
</div>

## 古典極限とエネルギー等分配則

温度が十分に高くエネルギー準位の間隔が $k_{\mathrm{B}}T$ よりずっと小さいときは，量子状態の和を位相空間の積分で近似することができます。

1次元の座標 $q$ と運動量 $p$ をもつ1粒子の古典分配関数は，位相空間の面積をプランク定数 $h$ で割って積分した形になります。

$$
Z_1 = \int \frac{dq\,dp}{h}\,e^{-\beta H(q, p)}
$$

ハミルトニアンに $\dfrac{p^2}{2m}$ や $\dfrac{1}{2}kx^2$ のように変数の2乗の項が含まれると，ガウス積分 $\displaystyle\int_{-\infty}^\infty e^{-a\beta x^2}\,dx = \sqrt{\dfrac{\pi}{a\beta}}$ から $\beta^{-1/2}$ の因子が現れます。

これを $-\dfrac{\partial\ln Z}{\partial\beta}$ で微分すると，2乗の項1つにつき $\dfrac{1}{2\beta} = \dfrac{1}{2}k_{\mathrm{B}}T$ が平均エネルギーに寄与する**エネルギー等分配則**が得られます。

<div class="tb-box" data-title="古典分配関数と等分配則" markdown>
$$
Z_1 = \int \frac{dq\,dp}{h}\,e^{-\beta H(q, p)}
$$

ハミルトニアンに含まれる独立な2乗の項1つにつき，平均エネルギーに $\dfrac{1}{2}k_{\mathrm{B}}T$ が寄与します。
</div>

<div class="textbook-problems" markdown>
- [古典極限と等分配則](03_070.md)
</div>

これで温度一定の系を扱うカノニカル分布の枠組みがそろいました。続く第4章では，エネルギーだけでなく粒子数も外部とやり取りする系のためのグランドカノニカル分布を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第4章 グランドカノニカル分布](../04/00_textbook.md){ .related__link }</li>
<li markdown>[ばね付きピストン内の古典気体とフェルミ気体【統計力学・総合問題】](../17/17_940.md){ .related__link }</li>
<li markdown>[東大理物 令和8年度 第2問：1次元高分子と1次元イジング模型【院試過去問】](../../pastexam/todai-ributsu/R8_2.md){ .related__link }</li>
</ul>
</section>
