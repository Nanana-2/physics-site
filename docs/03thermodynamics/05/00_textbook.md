---
type: textbook
---

# 熱力学ポテンシャルとマクスウェルの関係式の基本事項

第4章までに，状態量である内部エネルギー $U$ とエントロピー $S$ がそろいました。これらを合わせると，平衡状態どうしの変化は次の関係式でまとめられます。

$$
\mathrm{d}U = T\,\mathrm{d}S - p\,\mathrm{d}V
$$

この式だけを見ると，内部エネルギーは自然変数として $(S, V)$ をもつ関数 $U(S, V)$ とみなすのが素直です。ただ，実験室ではエントロピー $S$ を一定に保つよりも，恒温槽や大気圧のもとで温度 $T$ や圧力 $p$ を一定に保つほうがずっと自然です。そこで，制御しやすい変数に合わせてエネルギーの関数を取り替える方法を用意します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[熱力学第二法則の表現【熱力学】](../04/04_010.md){ .related__link }</li>
<li markdown>[クラウジウスの不等式【熱力学】](../04/04_020.md){ .related__link }</li>
</ul>
</section>

## ルジャンドル変換と4つの熱力学ポテンシャル

関数 $U(S, V)$ の変数を $(S, V)$ から $(T, V)$ や $(T, p)$ へ移したいとき，単純に代入で置き換えるだけでは一部の情報が失われます。そこで用いるのが**ルジャンドル変換**です。微分係数を新しい変数にしながら，もとの関数の情報を落とさずに別の関数をつくります。

$\mathrm{d}U = T\,\mathrm{d}S - p\,\mathrm{d}V$ から出発して，$V$ の代わりに $p$ を変数にした**エンタルピー** $H$，$S$ の代わりに $T$ を変数にした**ヘルムホルツ自由エネルギー** $F$，両方を替えた**ギブズ自由エネルギー** $G$ の3つを定義します。

$$
\begin{aligned}
H &= U + pV \\
F &= U - TS \\
G &= U - TS + pV
\end{aligned}
$$

<figure class="problem-figure" markdown>
![4つの熱力学ポテンシャルとルジャンドル変換](../../assets/figures/thermodynamics/05_000-t1-light.svg#only-light)
![4つの熱力学ポテンシャルとルジャンドル変換](../../assets/figures/thermodynamics/05_000-t1-dark.svg#only-dark)
</figure>

それぞれの全微分を計算してみます。たとえば $F = U - TS$ を微分すると，$T\,\mathrm{d}S$ が打ち消し合って $\mathrm{d}T$ と $\mathrm{d}V$ の式になります。

$$
\begin{aligned}
\mathrm{d}F &= \mathrm{d}U - T\,\mathrm{d}S - S\,\mathrm{d}T \\
&= (T\,\mathrm{d}S - p\,\mathrm{d}V) - T\,\mathrm{d}S - S\,\mathrm{d}T \\
&= -S\,\mathrm{d}T - p\,\mathrm{d}V
\end{aligned}
$$

同じ計算を $H$ と $G$ にも行うと，それぞれどの変数を一定に保つと使いやすい関数になるかがわかります。また，等温・定積で自発変化が進むと $F$ が最小になり，等温・定圧では $G$ が最小になるという平衡条件にもそのまま結びつきます。

<div class="tb-box" data-title="4つの熱力学ポテンシャルと全微分" markdown>
$$
\begin{aligned}
\mathrm{d}U(S, V) &= T\,\mathrm{d}S - p\,\mathrm{d}V \\
\mathrm{d}H(S, p) &= T\,\mathrm{d}S + V\,\mathrm{d}p \\
\mathrm{d}F(T, V) &= -S\,\mathrm{d}T - p\,\mathrm{d}V \\
\mathrm{d}G(T, p) &= -S\,\mathrm{d}T + V\,\mathrm{d}p
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [エンタルピー](05_010.md)
- [ヘルムホルツ自由エネルギー](05_020.md)
- [ギブズ自由エネルギー](05_030.md)
- [熱力学ポテンシャルの自然変数](05_040.md)
</div>

## マクスウェルの関係式と応答関数

4つの全微分の式が手に入ると，2階偏微分の順序を入れ替えても等しいという性質から，一見すると無関係に見える熱力学量の関係を導けます。

たとえば $\mathrm{d}F = -S\,\mathrm{d}T - p\,\mathrm{d}V$ を偏微分の形で見ると，次の関係が読み取れます。

$$
\begin{aligned}
\left(\frac{\partial F}{\partial T}\right)_V &= -S \\
\left(\frac{\partial F}{\partial V}\right)_T &= -p
\end{aligned}
$$

1つ目の式を $V$ で偏微分したものと，2つ目の式を $T$ で偏微分したものはどちらも $\dfrac{\partial^2 F}{\partial T \partial V}$ に等しいため，次の等式が得られます。

$$
\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial p}{\partial T}\right)_V
$$

同じ手順を $U$，$H$，$G$ に使うと合計4本の**マクスウェルの関係式**が出ます。実験で直接測りにくいエントロピーの変化 $\left(\dfrac{\partial S}{\partial V}\right)_T$ を，圧力計と温度計で測れる $\left(\dfrac{\partial p}{\partial T}\right)_V$ に書き換えられる点が実用的です。この式を使うと，定圧比熱 $C_p$ と定積比熱 $C_V$ の差を表すマイヤーの関係式の一般化も導けます。

<aside class="rigor-note" data-summary="偏微分の変換から定圧比熱と定積比熱の差を求める" markdown>
エントロピーを $T$ と $V$ の関数 $S(T, V)$ とみて全微分を書き，$p$ 一定の条件で $T$ 微分をとると，

$$
\begin{aligned}
\mathrm{d}S &= \left(\frac{\partial S}{\partial T}\right)_V \mathrm{d}T + \left(\frac{\partial S}{\partial V}\right)_T \mathrm{d}V \\
\left(\frac{\partial S}{\partial T}\right)_p &= \left(\frac{\partial S}{\partial T}\right)_V + \left(\frac{\partial S}{\partial V}\right)_T \left(\frac{\partial V}{\partial T}\right)_p
\end{aligned}
$$

両辺に $T$ を掛けて $C_p = T\left(\dfrac{\partial S}{\partial T}\right)_p$，$C_V = T\left(\dfrac{\partial S}{\partial T}\right)_V$ とマクスウェルの関係式を入れると，次の一般式が得られます。

$$
C_p - C_V = T\left(\frac{\partial p}{\partial T}\right)_V \left(\frac{\partial V}{\partial T}\right)_p
$$
</aside>

<div class="tb-box" data-title="マクスウェルの関係式" markdown>
$$
\begin{aligned}
\left(\frac{\partial T}{\partial V}\right)_S &= -\left(\frac{\partial p}{\partial S}\right)_V \\
\left(\frac{\partial T}{\partial p}\right)_S &= \left(\frac{\partial V}{\partial S}\right)_p \\
\left(\frac{\partial S}{\partial V}\right)_T &= \left(\frac{\partial p}{\partial T}\right)_V \\
\left(\frac{\partial S}{\partial p}\right)_T &= -\left(\frac{\partial V}{\partial T}\right)_p
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [マクスウェルの関係式](05_050.md)
- [比熱・膨張率・圧縮率の関係](05_060.md)
</div>

## 粒子数の変化とギブズ・デュエムの関係式

これまでの式は粒子数 $N$ を固定していましたが，相転移や化学反応のように物質の量が変わる系では，$N$ の変化も組み込む必要があります。1粒子増えたときのエネルギー増加を**化学ポテンシャル** $\mu$ と書くと，たとえば $\mathrm{d}G$ は次のように広がります。

$$
\mathrm{d}G = -S\,\mathrm{d}T + V\,\mathrm{d}p + \mu\,\mathrm{d}N
$$

ここで示量性の性質を使います。温度 $T$ と圧力 $p$ を変えずに系全体を $\lambda$ 倍の大きさにすると，ギブズ自由エネルギー $G(T, p, N)$ も $\lambda$ 倍になります。そのため $G$ は $N$ に比例する形 $G = \mu N$ で書けます。この両辺を微分した $\mathrm{d}G = \mu\,\mathrm{d}N + N\,\mathrm{d}\mu$ を上の $\mathrm{d}G$ と見比べると，**ギブズ・デュエムの関係式**が得られます。

$$
S\,\mathrm{d}T - V\,\mathrm{d}p + N\,\mathrm{d}\mu = 0
$$

示強変数 $T$，$p$，$\mu$ はすべて独立ではなく，3つのうち2つが決まれば残りの1つも決まることがこの式からわかります。

<div class="tb-box" data-title="ギブズ自由エネルギーとギブズ・デュエムの関係式" markdown>
$$
\begin{aligned}
G(T, p, N) &= \mu N \\
S\,\mathrm{d}T - V\,\mathrm{d}p + N\,\mathrm{d}\mu &= 0
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [ギブズ・デュエムの関係式](05_070.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[1次転移と2次転移をつなぐ自由エネルギー【熱力学・総合問題】](../07/07_940.md){ .related__link }</li>
<li markdown>[異なる比熱をもつ物体間の可逆熱機関と相転移【熱力学・総合問題】](../07/07_930.md){ .related__link }</li>
</ul>
</section>
