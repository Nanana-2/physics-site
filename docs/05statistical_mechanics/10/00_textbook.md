---
type: textbook
---

# 相転移とイジング模型の基本事項

氷が水に溶けたり，磁石を強く熱すると突然磁力を失ったりするように，温度などのパラメータを連続的に変えていくと，ある値で物質の性質が急に切り替わる現象を**相転移**といいます。

不思議なことに，ミクロなハミルトニアンや有限系の分配関数は温度の滑らかな関数であり，そこには折れ目も段差もありません。それにもかかわらず，粒子数 $N \to \infty$ の**熱力学極限**をとったときにだけ鋭い特異性が現れます。この章では，相転移の分類から始めて，強磁性の最小模型である**イジング模型**を1次元の厳密解と**平均場近似**の両面から調べ，最後に**ランダウ自由エネルギー**による統一的な見方まで進みます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第3章 カノニカル分布](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第9章 揺らぎと応答](../09/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 秩序変数と相転移の分類

相転移の前と後で何がどう変わったのかを数で表す量を**秩序変数**といいます。強磁性体では，1スピンあたりの平均磁化 $m = \dfrac{1}{N}\displaystyle\sum_{i=1}^N \langle s_i\rangle$ が秩序変数になります。高温ではスピンがばらばらな向きをとるため $m = 0$ ですが，転移温度 $T_c$ より低温ではスピンが一方向へそろい $m \neq 0$ になります。

外場がゼロのとき，ハミルトニアンはすべてのスピンを反転させる変換 $s_i \to -s_i$ に対して形を変えません。それなのに低温相で $m > 0$ か $m < 0$ のどちらか一方だけが選ばれる現象を**自発的対称性の破れ**といいます。

相転移は，自由エネルギー $F(T)$ の何階微分に不連続が現れるかで大きく2種類に分けられます。

- **一次相転移**：$F(T)$ 自体は連続ですが，1階微分のエントロピー $S = -\dfrac{\partial F}{\partial T}$ が $T_c$ で飛びます。その飛び $\Delta S$ に伴って**潜熱** $L = T_c \Delta S$ を吸収または放出します。氷の融解や水の沸騰が代表例です。
- **二次相転移**：$F(T)$ とエントロピー $S(T)$ は連続ですが，2階微分の定積熱容量 $C_V = -T\dfrac{\partial^2 F}{\partial T^2}$ に飛びや発散が現れます。潜熱はゼロであり，秩序変数 $m$ も $T_c$ で $0$ から連続的に立ち上がります。

<figure class="problem-figure" markdown>
![一次相転移におけるエントロピーの跳びと二次相転移における熱容量の跳びの比較](../../assets/figures/statistical-mechanics/10_000-t1-light.svg#only-light)
![一次相転移におけるエントロピーの跳びと二次相転移における熱容量の跳びの比較](../../assets/figures/statistical-mechanics/10_000-t1-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [相転移と秩序変数](10_010.md)
- [一次相転移と二次相転移](10_020.md)
</div>

## 一次元イジング模型と相転移が起きない理由

相互作用がある多体系を調べる最も基本的な模型が**イジング模型**です。各格子点に $s_i = \pm 1$ の変数だけを置き，隣り合うスピンどうしに強磁性的相互作用 $J > 0$ を働かせます。

$$
H = -J \sum_{\langle i, j\rangle} s_i s_j - B \sum_i s_i
$$

まず最も単純な1次元の輪に並べた場合，すなわち周期境界条件 $s_{N+1} = s_1$ のもとでは，**転送行列**を使って分配関数を厳密に計算することができます。隣接する2つのスピン $(s_i, s_{i+1})$ ごとの重みを $2 \times 2$ 行列 $T$ にまとめると，全分配関数は行列の積のトレースになります。

$$
T = \begin{pmatrix}
e^{\beta(J + B)} & e^{-\beta J} \\
e^{-\beta J} & e^{\beta(J - B)}
\end{pmatrix}
$$

$$
Z = \mathrm{Tr}\bigl(T^N\bigr) = \lambda_+^N + \lambda_-^N
$$

ここで $\lambda_+ > \lambda_-$ は $T$ の固有値です。熱力学極限 $N \to \infty$ では大きい方の固有値 $\lambda_+$ だけが残り，1スピンあたりの自由エネルギーは $f = -k_{\mathrm{B}}T\ln\lambda_+$ と書かれます。

$\lambda_+ = e^{\beta J}\cosh(\beta B) + \sqrt{e^{2\beta J}\sinh^2(\beta B) + e^{-2\beta J}}$ の根号の中身は，どんな有限温度 $T > 0$ でも必ず正のままです。したがって $f$ は滑らかな関数になり，1次元イジング模型では有限温度で**相転移は起こりません**。

この結果は，自由エネルギーの綱引きを考えると直感的に理解できます。すべてそろった状態に1か所だけ反転の境目，すなわち**磁壁**を入れると，エネルギーは $+2J$ だけ増えます。ところがその境目を置く場所は $N$ 通りもあるため，エントロピーが $k_{\mathrm{B}}\ln N$ だけ増えて自由エネルギーは $\Delta F = 2J - k_{\mathrm{B}}T\ln N$ だけ変化します。どんなに低い正の温度でも $N \to \infty$ ではエントロピー項が勝ってしまうため，長い秩序は保たれません。

<figure class="problem-figure" markdown>
![1次元イジング鎖における磁壁の導入とエネルギー上昇の模式図](../../assets/figures/statistical-mechanics/10_000-t2-light.svg#only-light)
![1次元イジング鎖における磁壁の導入とエネルギー上昇の模式図](../../assets/figures/statistical-mechanics/10_000-t2-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [一次元イジング模型](10_030.md)
</div>

## 平均場近似とキュリー温度

2次元や3次元のイジング模型では，磁壁が点ではなく長さや面積をもつためエネルギー損が大きくなり，有限温度で相転移が起こります。しかし3次元の厳密解は知られていないため，最も広く使われる近似が**平均場近似**です。

1つのスピン $s_i$ のまわりにある $z$ 個の隣接スピン $s_j$ を，それぞれ揺らぎのない平均値 $\langle s_j\rangle = m$ で置き換えます。すると中心スピン $s_i$ は，外場 $B$ に隣接スピンからの平均的な影響 $zJm$ を足した**有効磁場** $B_{\mathrm{eff}} = B + zJm$ を感じる独立なスピンとみなすことができます。

1つの独立スピンが有効磁場 $B_{\mathrm{eff}}$ のなかでとる平均値は $\tanh(\beta B_{\mathrm{eff}})$ なので，これが仮定した平均値 $m$ と一致するという自己無撞着条件が得られます。

$$
m = \tanh\bigl\{\beta(B + zJm)\bigr\}
$$

特に外場がない $B = 0$ の場合，**キュリー温度** $T_c = \dfrac{zJ}{k_{\mathrm{B}}}$ を導入すると，平均場方程式は次の簡潔な形になります。

$$
m = \tanh\left(\frac{T_c}{T}m\right)
$$

直線 $y = m$ と曲線 $y = \tanh\left(\dfrac{T_c}{T}m\right)$ の交点を比べると，原点での傾き $\dfrac{T_c}{T}$ が $1$ より小さいか大きいかで様子が一変します。

<figure class="problem-figure" markdown>
![平均場方程式m=tanh((Tc/T)m)の図解法による高温相と低温相の交点の変化](../../assets/figures/statistical-mechanics/10_000-t3-light.svg#only-light)
![平均場方程式m=tanh((Tc/T)m)の図解法による高温相と低温相の交点の変化](../../assets/figures/statistical-mechanics/10_000-t3-dark.svg#only-dark)
</figure>

- $T > T_c$ では原点 $m = 0$ しか交点がなく，自発磁化はゼロです。
- $T < T_c$ では原点に加えて $\pm m_0$ の2つの安定解が現れ，自発磁化が生まれます。

$T_c$ のすぐ下で $\tanh x \simeq x - \dfrac{1}{3}x^3$ と展開すると，$m^2 \simeq 3\dfrac{T_c - T}{T_c}$ が求まり，自発磁化が $m \propto (T_c - T)^{1/2}$ のべき乗で立ち上がることがわかります。

<figure class="problem-figure" markdown>
![キュリー温度Tc以下で自発磁化mが連続的に立ち上がる様子](../../assets/figures/statistical-mechanics/10_000-t4-light.svg#only-light)
![キュリー温度Tc以下で自発磁化mが連続的に立ち上がる様子](../../assets/figures/statistical-mechanics/10_000-t4-dark.svg#only-dark)
</figure>

この同じ平均場近似は，磁性体だけでなく2種類の原子A，Bが規則的に並ぶかばらばらに混ざるかを決める**2元合金の秩序・無秩序転移**など，まったく異なる物理系にもそのまま使うことができます。

<div class="tb-box" data-title="イジング模型の平均場方程式" markdown>
$$
m = \tanh\left(\frac{T_c}{T}m\right)
$$

外場 $B = 0$ のとき，キュリー温度は $T_c = \dfrac{zJ}{k_{\mathrm{B}}}$ です。転移点直下では $m \propto (T_c - T)^{1/2}$ に従って立ち上がります。
</div>

<div class="textbook-problems" markdown>
- [平均場近似](10_040.md)
- [キュリー温度と自発磁化](10_050.md)
- [2元合金の相転移](10_060.md)
</div>

## ランダウ自由エネルギー

平均場近似から見えてきた秩序変数が連続的に立ち上がり，自由エネルギーの底が1つから2つへ割れるという振る舞いは，細かな模型によらない普遍的な形をしています。

その構造を最も簡潔に書いたのが**ランダウ自由エネルギー**です。符号反転 $m \to -m$ の対称性があり，転移点付近で $m$ が小さいとすれば，自由エネルギー密度を $m$ の偶数乗で展開することができます。

$$
F(T, m) = F_0(T) + \frac{a_0(T - T_c)}{2}m^2 + \frac{b}{4}m^4
$$

ここで $a_0 > 0$ であり，大きな $|m|$ で自由エネルギーが下へ落ちないように $b > 0$ とします。極小条件 $\dfrac{\partial F}{\partial m} = m\bigl\{a_0(T - T_c) + bm^2\bigr\} = 0$ を解くと，温度によって地形が滑らかに変わります。

<figure class="problem-figure" markdown>
![ランダウ自由エネルギーがTcを境に単一井戸から二重井戸へ変化する様子](../../assets/figures/statistical-mechanics/10_000-t5-light.svg#only-light)
![ランダウ自由エネルギーがTcを境に単一井戸から二重井戸へ変化する様子](../../assets/figures/statistical-mechanics/10_000-t5-dark.svg#only-dark)
</figure>

- $T > T_c$ では $m^2$ の係数が正なので，$m = 0$ が唯一の安定点になります。
- $T < T_c$ では $m^2$ の係数が負になり，$m = 0$ は不安定な山になって，左右の2つの谷 $m = \pm\sqrt{\dfrac{a_0(T_c - T)}{b}}$ が安定になります。

平衡状態の自由エネルギー $F_{\mathrm{eq}}(T)$ を計算すると，$T > T_c$ では $F_0(T)$，$T < T_c$ では $F_0(T) - \dfrac{a_0^2(T - T_c)^2}{4b}$ になります。1階微分は $T_c$ で連続ですが，2階微分から得られる定積熱容量には $\Delta C_V = \dfrac{a_0^2 T_c}{2b}$ の飛びが生じ，二次相転移の性質が鮮やかに再現されます。

<div class="tb-box" data-title="ランダウ自由エネルギーと二次相転移" markdown>
$$
F(T, m) = F_0(T) + \frac{a_0(T - T_c)}{2}m^2 + \frac{b}{4}m^4
$$

安定解は $T > T_c$ で $m = 0$，$T < T_c$ で $m = \pm\sqrt{\dfrac{a_0(T_c - T)}{b}}$ となり，熱容量は $T_c$ で $\Delta C_V = \dfrac{a_0^2 T_c}{2b}$ だけ飛びます。
</div>

<div class="textbook-problems" markdown>
- [ランダウ自由エネルギー](10_070.md)
</div>

ここまでで，熱平衡状態における統計力学の柱が一通りそろいました。しかし現実の世界では，インクが水に広がったり熱い物体が冷めたりと，時間がたつにつれて状態が変化していきます。続く第11章では，時間変化と平衡への緩和を扱う**非平衡統計力学**の基本を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第11章 非平衡統計力学の基本](../11/00_textbook.md){ .related__link }</li>
<li markdown>[横磁場イジング模型の平均場近似【統計力学・総合問題】](../17/17_910.md){ .related__link }</li>
</ul>
</section>
