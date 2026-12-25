---
type: textbook
---

# カノニカル分布の基本事項

第2章で学んだミクロカノニカル分布は，孤立系の基本法則ですが，計算の上ではエネルギーの合計を $E = \displaystyle\sum_i \varepsilon_i$ の一定値に縛る必要があるため，相互作用のない系でも状態数を数えるのが大変です。

一方，実際の系は室温や恒温槽のような大きな熱浴に接していて，温度 $T$ が一定に保たれている場面がほとんどです。この温度一定の統計集団が**カノニカル分布**，あるいは正準集団です。エネルギー一定の縛りが外れるため，独立な粒子の和が積に分解して計算が大幅に軽くなります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 ミクロカノニカル分布](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 自由エネルギーと熱力学ポテンシャル【熱力学】](../../03thermodynamics/05/00_textbook.md){ .related__link }</li>
</ul>
</section>

## ボルツマン因子と分配関数

温度 $T$，体積 $V$，粒子数 $N$ が定まった系を考え，逆温度を $\beta = \dfrac{1}{k_{\mathrm{B}}T}$ とおきます。第2章で熱浴との接触から導いたように，系がエネルギー $E_i$ の微視的状態 $i$ をとる確率 $P_i$ は**ボルツマン因子** $e^{-\beta E_i}$ に比例します。

$$
P_i = \frac{e^{-\beta E_i}}{Z}
$$

分母の $Z$ は，全確率の和を $\displaystyle\sum_i P_i = 1$ にそろえる規格化定数であり，**分配関数**といいます。

$$
Z(T, V, N) = \sum_i e^{-\beta E_i}
$$

<figure class="problem-figure" markdown>
![高温と低温におけるボルツマン因子の減衰の比較](../../assets/figures/statistical-mechanics/03_000-t1-light.svg#only-light)
![高温と低温におけるボルツマン因子の減衰の比較](../../assets/figures/statistical-mechanics/03_000-t1-dark.svg#only-dark)
</figure>

ここで注意したいのは，和 $\displaystyle\sum_i$ はエネルギー固有値ではなく，**すべての微視的状態**にわたってとる点です。同じエネルギー $E$ をもつ状態が $g(E)$ 個だけ縮退しているときは，エネルギーごとにまとめて $Z = \displaystyle\sum_E g(E)e^{-\beta E}$ と書くことができます。

カノニカル分布が計算の上で強力な理由は，互いに独立な部分系へ分けられるときに分配関数が積に分解するからです。$N$ 個の独立な粒子からなり全エネルギーが $E = \varepsilon^{(1)} + \cdots + \varepsilon^{(N)}$ の和で表されるなら，指数法則から次のように変形できます。

$$
\begin{aligned}
Z &= \sum_{i_1, \dots, i_N} e^{-\beta(\varepsilon_{i_1}^{(1)} + \cdots + \varepsilon_{i_N}^{(N)})} \\
&= \left(\sum_{i_1} e^{-\beta\varepsilon_{i_1}^{(1)}}\right) \cdots \left(\sum_{i_N} e^{-\beta\varepsilon_{i_N}^{(N)}}\right) \\
&= Z_1^N
\end{aligned}
$$

ミクロカノニカル分布のように全体のエネルギーを固定する必要がないため，1粒子や1サイトの分配関数 $Z_1$ を計算すれば全体の性質を求めることができます。なお同種で区別できない粒子からなる気体では，重複を消すため $Z = \dfrac{Z_1^N}{N!}$ とします。

<div class="tb-box" data-title="カノニカル分布と分配関数" markdown>
$$
\begin{aligned}
P_i &= \frac{e^{-\beta E_i}}{Z} \\
Z &= \sum_i e^{-\beta E_i}
\end{aligned}
$$

ここで $\beta = \dfrac{1}{k_{\mathrm{B}}T}$ です。独立で区別できる $N$ 個の部分系なら $Z = Z_1^N$ に分解します。
</div>

<div class="textbook-problems" markdown>
- [ボルツマン因子と状態の縮退](03_010.md)
- [分配関数の基本](03_020.md)
- [二準位系のカノニカル分布](03_030.md)
- [量子調和振動子の分配関数](03_040.md)
</div>

## 自由エネルギーと熱力学量の計算

分配関数 $Z$ は単なる規格化定数ではなく，計算したい熱力学量をすべて取り出せる出発点の関数です。その橋渡しとなるのが，熱力学の**ヘルムホルツ自由エネルギー** $F(T, V, N) = U - TS$ との次の関係です。

$$
F = -k_{\mathrm{B}}T \ln Z
$$

この式が成り立つ理由は，確率が等しくない一般の場合のエントロピー公式 $S = -k_{\mathrm{B}}\displaystyle\sum_i P_i\ln P_i$ から確認できます。等確率 $P_i = \dfrac{1}{\Omega}$ を入れればボルツマンエントロピー $k_{\mathrm{B}}\ln\Omega$ に一致するこの式へ，$P_i = \dfrac{e^{-\beta E_i}}{Z}$ を代入します。

$\ln P_i = -\beta E_i - \ln Z$ より $S = k_{\mathrm{B}}(\beta\langle E\rangle + \ln Z)$ となるため，$\langle E\rangle - TS = -k_{\mathrm{B}}T\ln Z$ が得られます。

一度 $Z$ から $F$ を求めれば，熱力学の関係 $dF = -S\,dT - p\,dV + \mu\,dN$ によって，圧力 $p = -\left(\dfrac{\partial F}{\partial V}\right)_{T, N}$ やエントロピー $S = -\left(\dfrac{\partial F}{\partial T}\right)_{V, N}$ を偏微分だけで取り出すことができます。

平均エネルギー $\langle E \rangle$ も，$Z$ を $\beta$ で微分することでそのまま現れます。

$$
\begin{aligned}
\langle E \rangle &= \sum_i E_i \frac{e^{-\beta E_i}}{Z} \\
&= -\frac{1}{Z}\frac{\partial Z}{\partial \beta} \\
&= -\frac{\partial \ln Z}{\partial \beta}
\end{aligned}
$$

このようにカノニカル分布での仕事は，まず分配関数 $Z$ を計算し，あとは $\ln Z$ を微分する作業へと整理されます。具体例として2準位系の熱容量を温度に対して描くと，低温で励起が抑えられたあとに $k_{\mathrm{B}}T/\epsilon \simeq 0.42$ 付近で山が現れ，高温では $T^{-2}$ で下がっていきます。

<figure class="problem-figure" markdown>
![2準位系の熱容量におけるショットキー型のピーク](../../assets/figures/statistical-mechanics/03_000-t2-light.svg#only-light)
![2準位系の熱容量におけるショットキー型のピーク](../../assets/figures/statistical-mechanics/03_000-t2-dark.svg#only-dark)
</figure>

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

$C_V$ は粒子数 $N$ に比例するため，相対的な揺らぎ $\dfrac{\sqrt{\langle \Delta E^2 \rangle}}{\langle E \rangle}$ は $\dfrac{1}{\sqrt{N}}$ で小さくなります。つまりエネルギーが熱浴との間で揺らぐのを許しても，巨視的な系では実質的にエネルギーが固定されたミクロカノニカル分布と同じ結果が得られます。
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
- [相互作用する2個のスピンの磁化率](03_080.md)
- [三角形に並んだ3個のイジングスピン](03_090.md)
- [張力を受ける鎖状分子の長さ](03_100.md)
</div>

## 古典極限とエネルギー等分配則

ここまで離散的な量子状態の和で $Z$ を書きましたが，温度が十分に高くエネルギー準位の間隔が熱エネルギー $k_{\mathrm{B}}T$ よりずっと小さいときは，和を古典力学の位相空間での積分で近似することができます。

第2章と同じく1自由度あたり面積 $h$ を1状態とみなすと，1次元の座標 $q$ と運動量 $p$ をもつ1粒子の古典分配関数は次の形になります。

$$
Z_1 = \int \frac{dq\,dp}{h}\,e^{-\beta H(q, p)}
$$

<figure class="problem-figure" markdown>
![量子的な離散準位の和と古典極限の積分の比較](../../assets/figures/statistical-mechanics/03_000-t3-light.svg#only-light)
![量子的な離散準位の和と古典極限の積分の比較](../../assets/figures/statistical-mechanics/03_000-t3-dark.svg#only-dark)
</figure>

ここでハミルトニアンに $\dfrac{p^2}{2m}$ や $\dfrac{1}{2}kx^2$ のように変数の2乗で表される項があると，ガウス積分 $\displaystyle\int_{-\infty}^\infty e^{-a\beta x^2}\,dx = \sqrt{\dfrac{\pi}{a\beta}}$ によって，分配関数に $\beta^{-1/2}$ という因子が現れます。

この因子を $-\dfrac{\partial\ln Z}{\partial\beta}$ で微分すると，2乗の項の係数 $a$ によらず $\dfrac{1}{2\beta} = \dfrac{1}{2}k_{\mathrm{B}}T$ だけ平均エネルギーに加わります。このように独立な2乗の項1つにつき $\dfrac{1}{2}k_{\mathrm{B}}T$ が割り当てられる規則を**エネルギー等分配則**といいます。

3次元空間を自由に動く単原子分子なら運動エネルギーに $p_x^2, p_y^2, p_z^2$ の3項があるため，1粒子あたりの平均エネルギーはすぐに $\dfrac{3}{2}k_{\mathrm{B}}T$ とわかるのがこの規則の強みです。なお量子調和振動子のように準位が離散的な系では，低温では熱エネルギーが足りず比熱が $0$ へ落ち込み，高温極限で初めて古典的な等分配則の値 $k_{\mathrm{B}}$ へ近づきます。

<figure class="problem-figure" markdown>
![1次元量子調和振動子の熱容量と古典極限](../../assets/figures/statistical-mechanics/03_000-t4-light.svg#only-light)
![1次元量子調和振動子の熱容量と古典極限](../../assets/figures/statistical-mechanics/03_000-t4-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="古典分配関数と等分配則" markdown>
$$
Z_1 = \int \frac{dq\,dp}{h}\,e^{-\beta H(q, p)}
$$

ハミルトニアンに含まれる独立な2乗の項1つにつき，平均エネルギーに $\dfrac{1}{2}k_{\mathrm{B}}T$ が寄与します。
</div>

<div class="textbook-problems" markdown>
- [古典極限と等分配則](03_070.md)
- [2原子分子の回転の分配関数と比熱](03_110.md)
- [オルソ水素とパラ水素](03_120.md)
</div>

これで温度一定の系を扱うカノニカル分布の枠組みがそろいました。続く第4章では，エネルギーだけでなく粒子数も外部環境とやり取りする系を扱う**グランドカノニカル分布**を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第4章 グランドカノニカル分布](../04/00_textbook.md){ .related__link }</li>
<li markdown>[ばね付きピストン内の古典気体とフェルミ気体【統計力学・総合問題】](../17/17_940.md){ .related__link }</li>
<li markdown>[東大理物 令和8年度 第2問：1次元高分子と1次元イジング模型【院試過去問】](../../pastexam/todai-ributsu/R8_2.md){ .related__link }</li>
</ul>
</section>
