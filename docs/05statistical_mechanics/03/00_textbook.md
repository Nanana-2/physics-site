---
type: textbook
---

# カノニカル分布の基本事項

第2章のミクロカノニカル分布は，エネルギーが一定の孤立系を扱う基本の枠組みです。ただ，状態数 $W(E)$ を厳密に数える計算は，$E = \sum_i \varepsilon_i$ という和の制限があるため，相互作用がない系でも意外と手間がかかります。

実際の系では，周囲の大きな熱浴とエネルギーをやり取りして温度 $T$ が一定に保たれている場面がほとんどです。この状況を扱う**カノニカル分布**に乗り換えると，エネルギー一定の縛りが外れるため，独立な粒子の和が積に分解できて計算がずっと軽くなります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[等重率の原理【統計力学】](../02/02_010.md){ .related__link }</li>
<li markdown>[ミクロカノニカル分布からカノニカル分布への導出【統計力学】](../02/02_080.md){ .related__link }</li>
<li markdown>[ヘルムホルツ自由エネルギー【熱力学】](../../03thermodynamics/05/05_020.md){ .related__link }</li>
</ul>
</section>

## ボルツマン因子と分配関数

温度 $T$ の巨大な熱浴に接した系を考えます。逆温度を $\beta = \dfrac{1}{k_{\mathrm{B}}T}$ と書きます。系が微視的状態 $i$（エネルギー $E_i$）をとる確率 $P_i$ は，指数関数で重み付けされた**ボルツマン因子** $e^{-\beta E_i}$ に比例します。

$$
P_i = \frac{e^{-\beta E_i}}{Z}
$$

分母の $Z$ は全確率の和を $1$ にするための規格化定数であり，**分配関数**とよびます。

$$
Z = \sum_i e^{-\beta E_i}
$$

ここで注意したいのは，和 $\sum_i$ はエネルギー固有値ではなく「すべての微視的状態」にわたってとる点です。エネルギー $E$ をもつ状態が $g(E)$ 個だけ縮退している場合は，同じエネルギーごとにまとめて $Z = \sum_E g(E)e^{-\beta E}$ と書けます。

さらに，互いに独立な $N$ 個の部分系からなり全エネルギーが $E = \varepsilon^{(1)} + \cdots + \varepsilon^{(N)}$ と和で書けるときは，指数法則から分配関数が積に分解します。

$$
\begin{aligned}
Z &= \sum_{i_1, \dots, i_N} e^{-\beta(\varepsilon_{i_1}^{(1)} + \cdots + \varepsilon_{i_N}^{(N)})} \\
&= \left(\sum_{i_1} e^{-\beta\varepsilon_{i_1}^{(1)}}\right) \cdots \left(\sum_{i_N} e^{-\beta\varepsilon_{i_N}^{(N)}}\right) \\
&= Z_1^N
\end{aligned}
$$

ミクロカノニカル分布のように全体のエネルギーを固定せずに済むため，1粒子や1サイトの分配関数 $Z_1$ さえ計算できれば全体の性質が求まります。

<div class="tb-box" data-title="カノニカル分布と分配関数" markdown>
$$
\begin{aligned}
P_i &= \frac{e^{-\beta E_i}}{Z} \\
Z &= \sum_i e^{-\beta E_i}
\end{aligned}
$$

ここで $\beta = \dfrac{1}{k_{\mathrm{B}}T}$ であり，独立な $N$ 粒子が区別できるときは $Z = Z_1^N$ になります。
</div>

<div class="textbook-problems" markdown>
- [ボルツマン因子と状態の縮退](03_010.md)
- [分配関数の基本](03_020.md)
- [二準位系のカノニカル分布](03_030.md)
- [量子調和振動子の分配関数](03_040.md)
</div>

## 自由エネルギーと熱力学量の計算

分配関数 $Z$ は確率をそろえるための定数に見えますが，熱力学への橋渡しをする関数でもあります。$Z$ と熱力学のヘルムホルツ自由エネルギー $F$ は次の1本で結ばれます。

$$
F = -k_{\mathrm{B}}T \ln Z
$$

一度 $Z$ を計算して $\ln Z$ をとれば，熱力学第5章の関係から圧力 $p$ やエントロピー $S$ を偏微分だけで求めることができます。また平均エネルギー $\langle E \rangle$ も，$Z$ を $\beta$ で微分するとそのまま出てきます。

$$
\begin{aligned}
\langle E \rangle &= \sum_i E_i \frac{e^{-\beta E_i}}{Z} \\
&= -\frac{1}{Z}\frac{\partial Z}{\partial \beta} \\
&= -\frac{\partial \ln Z}{\partial \beta}
\end{aligned}
$$

つまり統計力学の計算は，まず分配関数 $Z$ を求め，あとは $\ln Z$ を微分する作業に整理できます。

<aside class="rigor-note" data-summary="分配関数からエネルギー揺らぎと比熱の関係を導く" markdown>
$\langle E \rangle = -\dfrac{\partial \ln Z}{\partial \beta}$ をもう一度 $\beta$ で微分します。

$$
\begin{aligned}
-\frac{\partial \langle E \rangle}{\partial \beta} &= \frac{\partial}{\partial \beta}\left(\frac{1}{Z}\frac{\partial Z}{\partial \beta}\right) \\
&= \frac{1}{Z}\frac{\partial^2 Z}{\partial \beta^2} - \left(\frac{1}{Z}\frac{\partial Z}{\partial \beta}\right)^2 \\
&= \langle E^2 \rangle - \langle E \rangle^2
\end{aligned}
$$

ここで $\beta = \dfrac{1}{k_{\mathrm{B}}T}$ から $\dfrac{\partial}{\partial \beta} = -k_{\mathrm{B}}T^2\dfrac{\partial}{\partial T}$ を使うと，熱容量 $C_V = \dfrac{\partial \langle E \rangle}{\partial T}$ を用いて次のように書けます。

$$
\langle (E - \langle E \rangle)^2 \rangle = k_{\mathrm{B}}T^2 C_V
$$

熱容量が粒子数 $N$ に比例するため，エネルギーの標準偏差 $\sqrt{\langle \Delta E^2 \rangle}$ は $\sqrt{N}$ の大きさになります。相対的な揺らぎ $\sqrt{\langle \Delta E^2 \rangle}/\langle E \rangle$ は $1/\sqrt{N}$ で小さくなるため，巨視的な系ではカノニカル分布とミクロカノニカル分布が一致します。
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

ここまで離散的な量子状態の和で $Z$ を書きましたが，温度が十分に高くエネルギー準位の間隔が $k_{\mathrm{B}}T$ よりずっと小さいときは，古典力学の位相空間での積分で近似できます。

1次元の座標 $q$ と運動量 $p$ をもつ粒子が $1$ 個あるとき，古典的な分配関数は位相空間の面積をプランク定数 $h$ で割って積分した形になります。

$$
Z_1 = \int \frac{\mathrm{d}q\,\mathrm{d}p}{h}\,e^{-\beta H(q, p)}
$$

ハミルトニアンが $p^2/(2m)$ や $\dfrac{1}{2}kx^2$ のように変数の2乗で表される項は，ガウス積分によって温度依存性が $T^{1/2}$ に決まります。そこから $-\dfrac{\partial \ln Z}{\partial \beta}$ を計算すると，2乗の自由度1つあたり平均エネルギー $\dfrac{1}{2}k_{\mathrm{B}}T$ が割り当てられる**エネルギー等分配則**が得られます。

<div class="tb-box" data-title="古典分配関数と等分配則" markdown>
$$
Z_1 = \int \frac{\mathrm{d}q\,\mathrm{d}p}{h}\,e^{-\beta H(q, p)}
$$

ハミルトニアンに含まれる独立な2乗の項1つにつき，平均エネルギーに $\dfrac{1}{2}k_{\mathrm{B}}T$ が寄与します。
</div>

<div class="textbook-problems" markdown>
- [古典極限と等分配則](03_070.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[ばね付きピストン内の古典気体とフェルミ気体【統計力学・総合問題】](../17/17_940.md){ .related__link }</li>
<li markdown>[東大理物 令和8年度 第2問：1次元高分子と1次元イジング模型【院試過去問】](../../pastexam/todai-ributsu/R8_2.md){ .related__link }</li>
</ul>
</section>
