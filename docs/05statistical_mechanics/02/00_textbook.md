---
type: textbook
---

# ミクロカノニカル分布の基本事項

第1章では，微視的状態の数 $\Omega$ の対数からボルツマンエントロピーと温度を定義しました。この考え方を孤立系の統計的なルールとして明確にした枠組みが**ミクロカノニカル分布**です。

この章では，**等重率の原理**から熱平衡条件と理想気体のエントロピーを導きます。さらに小さな系を大きな熱浴と接触させることで，次章の**カノニカル分布**へつなげます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 確率・状態数・エントロピー](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 自由エネルギーと熱力学ポテンシャル【熱力学】](../../03thermodynamics/05/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 等重率の原理と熱平衡条件

エネルギー $E$，体積 $V$，粒子数 $N$ が一定の孤立系では，許される微視的状態がどれも同じ確率で実現すると仮定します。これを**等重率の原理**といいます。

微視的状態の総数を $\Omega(E, V, N)$ とすると，各状態 $i$ が現れる確率は $P_i = \dfrac{1}{\Omega(E, V, N)}$ です。エントロピーは第1章と同じく $S(E, V, N) = k_{\mathrm{B}}\ln\Omega(E, V, N)$ で定義します。

孤立した容器の中を熱を通す壁で仕切り，系1と系2が全エネルギー $E_1 + E_2 = E_{\mathrm{tot}}$ を分け合う状況を考えます。全体の状態数は $\Omega_{\mathrm{tot}}(E_1) = \Omega_1(E_1)\Omega_2(E_{\mathrm{tot}} - E_1)$ です。

全体のエントロピー $S_{\mathrm{tot}} = S_1(E_1) + S_2(E_{\mathrm{tot}} - E_1)$ が最大になる条件を $E_1$ で微分すると，次の熱平衡条件が得られます。

$$
\frac{\partial S_1}{\partial E_1} - \frac{\partial S_2}{\partial E_2} = 0 \implies \beta_1 = \beta_2
$$

逆温度 $\beta = \dfrac{1}{k_{\mathrm{B}}T}$ を通じて，2つの系の温度が等しくなる $T_1 = T_2$ がそのまま導かれます。また $\beta_1 > \beta_2$ すなわち $T_1 < T_2$ のときは，$dS_{\mathrm{tot}} = k_{\mathrm{B}}(\beta_1 - \beta_2)\,dE_1 > 0$ よりエネルギーは高温側から低温側へ流れます。

<div class="tb-box" data-title="ミクロカノニカル分布と熱平衡条件" markdown>
$$
\begin{aligned}
P_i &= \frac{1}{\Omega(E, V, N)} \\
S(E, V, N) &= k_{\mathrm{B}}\ln\Omega(E, V, N) \\
\frac{\partial S_1}{\partial E_1} &= \frac{\partial S_2}{\partial E_2}
\end{aligned}
$$

孤立した2つの系は，全体のエントロピーが最大になる $T_1 = T_2$ の状態で平衡に達します。
</div>

<div class="textbook-problems" markdown>
- [等重率の原理](02_010.md)
- [ミクロカノニカル分布のエントロピー](02_020.md)
- [二つの系の熱平衡条件](02_030.md)
</div>

## 古典理想気体の状態数と示量性

古典力学の系では，位置と運動量からなる位相空間の体積から状態数を数えます。3次元の1粒子につきプランク定数の3乗 $h^3$ が1状態分の体積にあたり，$N$ 粒子では $h^{3N}$ で割ります。

さらに同種粒子は互いに区別できないため，粒子の入れ替え $N!$ 通りを重複して数えないよう $\dfrac{1}{N!}$ を掛けます。

エネルギー $E = \displaystyle\sum_{i=1}^{3N} \dfrac{p_i^2}{2m}$ 以下の領域の体積は，位置空間の $V^N$ と半径 $\sqrt{2mE}$ の $3N$ 次元超球の体積の積になります。スターリングの公式で整理すると，**サッカー・テトロード方程式**が得られます。

$$
S(E, V, N) = Nk_{\mathrm{B}}\left[\ln\left\{\frac{V}{N}\left(\frac{4\pi m E}{3N h^2}\right)^{3/2}\right\} + \frac{5}{2}\right]
$$

ここで重要なのは，対数の中身が $\dfrac{V}{N}$ と $\dfrac{E}{N}$ の形になっている点です。粒子数 $N$，体積 $V$，エネルギー $E$ をまとめて $\lambda$ 倍するとエントロピーも $\lambda$ 倍になり，熱力学が求める**示量性**が満たされます。

もし $\dfrac{1}{N!}$ を落とすと $\ln V$ が残ってしまい，同じ気体を仕切りで分けて混ぜただけでエントロピーが増えてしまう矛盾が起きます。なお，ゴム紐のように伸ばすと向きがそろう状態が減る系では，エントロピーの減少そのものが復元力を生み出します。

<div class="tb-box" data-title="古典理想気体の状態数とエントロピー" markdown>
$$
\begin{aligned}
\Omega(E, V, N) &\simeq \frac{1}{N! h^{3N}}\,\Delta\Gamma(E, V, N) \\
S(E, V, N) &= Nk_{\mathrm{B}}\left[\ln\left\{\frac{V}{N}\left(\frac{4\pi m E}{3N h^2}\right)^{3/2}\right\} + \frac{5}{2}\right]
\end{aligned}
$$

$\dfrac{1}{N!}$ の因子によって，エントロピーの示量性が保たれます。
</div>

<div class="textbook-problems" markdown>
- [理想気体の状態数](02_040.md)
- [サッカー・テトロード方程式](02_050.md)
- [古典的理想気体のエントロピーと示量性](02_060.md)
- [ゴム紐の統計力学とフックの法則](02_070.md)
</div>

## 熱浴との接触からカノニカル分布へ

ミクロカノニカル分布では，小さな系を直接調べるために全体系の状態数 $\Omega$ を数える必要があります。そこで全エネルギー $E_{\mathrm{tot}}$ の孤立系を，注目する小さな系と十分に大きな**熱浴** B に分けます。

小さな系がエネルギー $E_r$ の特定の微視的状態 $r$ にあるとき，熱浴に残るエネルギーは $E_{\mathrm{B}} = E_{\mathrm{tot}} - E_r$ です。全体系への等重率の原理より，状態 $r$ が現れる確率 $P_r$ は熱浴の状態数 $\Omega_{\mathrm{B}}$ に比例します。

$$
P_r \propto \Omega_{\mathrm{B}}(E_{\mathrm{tot}} - E_r) = \exp\left\{\frac{S_{\mathrm{B}}(E_{\mathrm{tot}} - E_r)}{k_{\mathrm{B}}}\right\}
$$

熱浴が十分に大きく $E_r \ll E_{\mathrm{tot}}$ であるため，エントロピーを $E_r = 0$ のまわりで1次までテイラー展開します。

$$
S_{\mathrm{B}}(E_{\mathrm{tot}} - E_r) \simeq S_{\mathrm{B}}(E_{\mathrm{tot}}) - \frac{\partial S_{\mathrm{B}}}{\partial E_{\mathrm{B}}}E_r = S_{\mathrm{B}}(E_{\mathrm{tot}}) - \frac{E_r}{T}
$$

定数因子 $\exp\left(\dfrac{S_{\mathrm{B}}(E_{\mathrm{tot}})}{k_{\mathrm{B}}}\right)$ を規格化定数にまとめると，確率がエネルギーの指数関数で重み付けされた**ボルツマン因子** $e^{-\beta E_r}$ に比例する関係が導かれます。

$$
P_r \propto e^{-\beta E_r}
$$

<div class="textbook-problems" markdown>
- [ミクロカノニカル分布からカノニカル分布への導出](02_080.md)
</div>

これで孤立系のミクロカノニカル分布から，温度 $T$ の熱浴と接した系の分布を導くことができました。続く第3章では，この**カノニカル分布**と分配関数を使って熱力学量を計算する枠組みを整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第3章 カノニカル分布](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第4章 グランドカノニカル分布](../04/00_textbook.md){ .related__link }</li>
</ul>
</section>
