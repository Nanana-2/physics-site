---
type: textbook
---

# 熱力学ポテンシャルとマクスウェルの関係式の基本事項

第4章までに，状態量である内部エネルギー $U$ とエントロピー $S$ がそろいました。可逆過程では $d'Q_{\mathrm{rev}} = T\,dS$，$d'W = P\,dV$ となるため，平衡状態どうしの微小変化は**熱力学の基本関係式**でまとめることができます。

$$
dU = T\,dS - P\,dV
$$

この式だけを見ると，内部エネルギーは自然変数として $(S, V)$ をもつ関数 $U(S, V)$ とみなすのが素直です。ただ，実験室ではエントロピー $S$ を一定に保つよりも，恒温槽や大気圧のもとで温度 $T$ や圧力 $P$ を一定に保つほうがずっと自然です。そこで，制御しやすい変数に合わせてエネルギーの関数を取り替える方法を用意します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[熱力学第二法則の表現【熱力学】](../04/04_010.md){ .related__link }</li>
<li markdown>[クラウジウスの不等式【熱力学】](../04/04_020.md){ .related__link }</li>
<li markdown>[偏微分と全微分【微積分】](../../14calculus/05/05_010.md){ .related__link }</li>
</ul>
</section>

## ルジャンドル変換と4つの熱力学ポテンシャル

関数 $U(S, V)$ の変数を $(S, V)$ から $(T, V)$ や $(T, P)$ へ移したいとき，単純に代入で置き換えるだけでは関数の情報が失われます。そこで用いるのが**ルジャンドル変換**です。図形的にも，下の図のように下に凸の曲線 $U(S)$ に対して傾き $T = (\partial U/\partial S)_V$ の接線を引き，その縦軸切片 $F = U - TS$ を新しい関数とみなせば，接線の包絡線から元の曲線 $U(S)$ の情報を落とさずに変数を $S$ から $T$ へ切り替えることができます。

<figure class="problem-figure" markdown>
![ルジャンドル変換による接線切片としての自由エネルギー](../../assets/figures/thermodynamics/05_000-t2-light.svg#only-light)
![ルジャンドル変換による接線切片としての自由エネルギー](../../assets/figures/thermodynamics/05_000-t2-dark.svg#only-dark)
</figure>

同じ考え方を用いて $dU = T\,dS - P\,dV$ から出発し，$V$ の代わりに $P$ を変数にした**エンタルピー** $H$，$S$ の代わりに $T$ を変数にした**ヘルムホルツ自由エネルギー** $F$，両方を替えた**ギブズ自由エネルギー** $G$ を定義します。

$$
\begin{aligned}
H &= U + PV \\
F &= U - TS \\
G &= H - TS = U - TS + PV
\end{aligned}
$$

<figure class="problem-figure" markdown>
![4つの熱力学ポテンシャルとルジャンドル変換](../../assets/figures/thermodynamics/05_000-t1-light.svg#only-light)
![4つの熱力学ポテンシャルとルジャンドル変換](../../assets/figures/thermodynamics/05_000-t1-dark.svg#only-dark)
</figure>

それぞれの全微分を計算してみます。たとえば $F = U - TS$ を微分すると，$T\,dS$ が打ち消し合って $dT$ と $dV$ の式になります。

$$
\begin{aligned}
dF &= dU - T\,dS - S\,dT \\
&= (T\,dS - P\,dV) - T\,dS - S\,dT \\
&= -S\,dT - P\,dV
\end{aligned}
$$

同じ計算を $H$ と $G$ にも行うと，どの変数を一定に保つと使いやすい関数になるかがはっきりします。さらに，第4章のエントロピー増大の原理を外部の熱浴や圧力源まで含めた全体に使うと，各条件での平衡条件が自然に導かれます。たとえば温度 $T_0$・体積 $V$ 一定の系では仕事が $0$ で熱浴のエントロピー変化が $-\Delta U/T_0$ となるため，$\Delta S_{\mathrm{total}} = \Delta S - \Delta U/T_0 = -\Delta F/T_0 \ge 0$ から $\Delta F \le 0$ となり，**等温・定積では $F$ が最小のときに平衡に達します**。同様に温度 $T_0$・圧力 $P_0$ 一定の系では仕事 $P_0\Delta V$ を考慮した全エントロピー増大から $\Delta G \le 0$ となり，**等温・定圧では $G$ が最小のときに平衡に達します**。

<div class="tb-box" data-title="4つの熱力学ポテンシャルと全微分" markdown>
$$
\begin{aligned}
dU(S, V) &= T\,dS - P\,dV \\
dH(S, P) &= T\,dS + V\,dP \\
dF(T, V) &= -S\,dT - P\,dV \\
dG(T, P) &= -S\,dT + V\,dP
\end{aligned}
$$

- 等温・定積の自発変化では $F$ が減少し，極小で平衡に達します。
- 等温・定圧の自発変化では $G$ が減少し，極小で平衡に達します。
</div>

<div class="textbook-problems" markdown>
- [エンタルピー](05_010.md)
- [ヘルムホルツ自由エネルギー](05_020.md)
- [ギブズ自由エネルギー](05_030.md)
- [熱力学ポテンシャルの自然変数](05_040.md)
</div>

## マクスウェルの関係式と応答関数

4つの全微分の式が手に入ると，2階偏微分の順序を入れ替えても等しいという性質から，一見すると無関係に見える熱力学量の関係を導くことができます。

たとえば $dF = -S\,dT - P\,dV$ を偏微分の形で見ると

$$
\begin{aligned}
\left(\frac{\partial F}{\partial T}\right)_V &= -S \\
\left(\frac{\partial F}{\partial V}\right)_T &= -P
\end{aligned}
$$

という関係が読み取れます。

1つ目の式を $V$ で偏微分したものと，2つ目の式を $T$ で偏微分したものはどちらも $\dfrac{\partial^2 F}{\partial T \partial V}$ に等しいため

$$
\left(\frac{\partial S}{\partial V}\right)_T = \left(\frac{\partial P}{\partial T}\right)_V
$$

が得られます。

同じ手順を $U$，$H$，$G$ に使うと合計4本の**マクスウェルの関係式**が得られます。実験で直接測りにくいエントロピーの変化 $\left(\dfrac{\partial S}{\partial V}\right)_T$ を，圧力計と温度計で測れる $\left(\dfrac{\partial P}{\partial T}\right)_V$ に書き換えることができるため，きわめて実用的です。この式を使うと，定圧熱容量 $C_P$ と定積熱容量 $C_V$ の差を表すマイヤーの関係式の一般化や，体積膨張率 $\alpha = \dfrac{1}{V}\left(\dfrac{\partial V}{\partial T}\right)_P$・等温圧縮率 $\kappa_T = -\dfrac{1}{V}\left(\dfrac{\partial V}{\partial P}\right)_T$ との関係式を導くことができます。

<aside class="rigor-note" data-summary="偏微分の変換から定圧熱容量と定積熱容量の差を求める" markdown>
エントロピーを $T$ と $V$ の関数 $S(T, V)$ とみて全微分を書き，$P$ 一定の条件で $T$ 微分をとると，

$$
\begin{aligned}
dS &= \left(\frac{\partial S}{\partial T}\right)_V dT + \left(\frac{\partial S}{\partial V}\right)_T dV \\
\left(\frac{\partial S}{\partial T}\right)_P &= \left(\frac{\partial S}{\partial T}\right)_V + \left(\frac{\partial S}{\partial V}\right)_T \left(\frac{\partial V}{\partial T}\right)_P
\end{aligned}
$$

両辺に $T$ を掛けて $C_P = T\left(\dfrac{\partial S}{\partial T}\right)_P$，$C_V = T\left(\dfrac{\partial S}{\partial T}\right)_V$ とマクスウェルの関係式を入れると

$$
C_P - C_V = T\left(\frac{\partial P}{\partial T}\right)_V \left(\frac{\partial V}{\partial T}\right)_P = \frac{TV\alpha^2}{\kappa_T}
$$

という一般式が得られます。
</aside>

<div class="tb-box" data-title="マクスウェルの関係式" markdown>
$$
\begin{aligned}
\left(\frac{\partial T}{\partial V}\right)_S &= -\left(\frac{\partial P}{\partial S}\right)_V \\
\left(\frac{\partial T}{\partial P}\right)_S &= \left(\frac{\partial V}{\partial S}\right)_P \\
\left(\frac{\partial S}{\partial V}\right)_T &= \left(\frac{\partial P}{\partial T}\right)_V \\
\left(\frac{\partial S}{\partial P}\right)_T &= -\left(\frac{\partial V}{\partial T}\right)_P
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [マクスウェルの関係式](05_050.md)
- [比熱・膨張率・圧縮率の関係](05_060.md)
</div>

## 粒子数の変化とギブズ・デュエムの関係式

これまでの式は物質量 $n$ を固定していましたが，相転移や化学反応のように物質の量が変わる系では，$n$ の変化も組み込む必要があります。温度と圧力を一定にして1モル増えたときのギブズ自由エネルギーの増加を**化学ポテンシャル** $\mu$ と書くと，たとえば $dG$ は

$$
dG = -S\,dT + V\,dP + \mu\,dn
$$

のように広がります。

ここで示量性の性質を使います。温度 $T$ と圧力 $P$ を変えずに系全体を $\lambda$ 倍の大きさにすると，ギブズ自由エネルギー $G(T, P, n)$ も $\lambda$ 倍になります。そのため $G$ は $n$ に比例する形 $G = \mu n$ で書くことができます。この両辺を微分した $dG = \mu\,dn + n\,d\mu$ を上の $dG$ と見比べると，**ギブズ・デュエムの関係式**が得られます。

$$
S\,dT - V\,dP + n\,d\mu = 0
$$

多成分系では成分 $i$ の物質量 $n_i$ と化学ポテンシャル $\mu_i$ を用いて $G = \displaystyle\sum_i \mu_i n_i$ となり，同様に $S\,dT - V\,dP + \displaystyle\sum_i n_i\,d\mu_i = 0$ が成り立ちます。示強変数 $T$，$P$，$\mu$ はすべて独立ではなく，3つのうち2つが決まれば残りの1つも決まることがこの式からわかります。

<div class="tb-box" data-title="ギブズ自由エネルギーとギブズ・デュエムの関係式" markdown>
$$
\begin{aligned}
G(T, P, n) &= \mu n \\
S\,dT - V\,dP + n\,d\mu &= 0
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [ギブズ・デュエムの関係式](05_070.md)
</div>

これで熱力学の基本的な道具である4つの熱力学ポテンシャルと化学ポテンシャルがそろいました。続く第6章では，等温・定圧で最小となるギブズ自由エネルギーと化学ポテンシャルを手がかりに，物質が固体・液体・気体の間で姿を変える**相平衡と相転移**の法則を調べます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第6章 相平衡と相転移の基本事項【熱力学】](../06/00_textbook.md){ .related__link }</li>
<li markdown>[1次転移と2次転移をつなぐ自由エネルギー【熱力学・総合問題】](../07/07_940.md){ .related__link }</li>
<li markdown>[異なる比熱をもつ物体間の可逆熱機関と相転移【熱力学・総合問題】](../07/07_930.md){ .related__link }</li>
<li markdown>[自由エネルギーと熱力学量【統計力学】](../../05statistical_mechanics/03/03_050.md){ .related__link }</li>
</ul>
</section>
