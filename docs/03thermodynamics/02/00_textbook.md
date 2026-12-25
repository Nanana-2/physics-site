---
type: textbook
---

# 熱力学第一法則と内部エネルギーの基本事項

第1章では，気体が外部にする仕事 $W$ と受け取る熱量 $Q$ がどちらも経路によって変わる量であることを確認しました。ところが，どんな経路を通って状態 A から状態 B へ変化させても，受け取った熱量から外部にした仕事を引いた差 $Q - W$ だけは途中の道筋によらず同じ値になります。

この実験事実は，系の中に状態だけで決まるエネルギーの蓄えがあることを示しています。この章では，熱を含めたエネルギー保存則である**熱力学第一法則**を出発点にして，理想気体の性質や比熱の違い，さらに実在気体を冷やすジュール・トムソン効果までを整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[状態量・状態方程式・準静的過程の基本事項【熱力学】](../01/00_textbook.md){ .related__link }</li>
<li markdown>[仕事と運動エネルギー【力学】](../../01mechanics/05/05_010.md){ .related__link }</li>
<li markdown>[偏微分と全微分【微積分】](../../14calculus/05/05_010.md){ .related__link }</li>
</ul>
</section>

## 熱力学第一法則と符号の約束

系が状態 A から状態 B へ変化するとき，外部から吸収した熱量を $Q$，気体が外部にした仕事を $W$ とおきます。経路に依存する $Q$ と $W$ の差は常に始状態と終状態だけで決まるため，状態量である**内部エネルギー** $U$ を導入して次のように表すことができます。

$$
\Delta U = Q - W
$$

これが熱現象を含めたエネルギー保存則を表す**熱力学第一法則**です。仕事には気体が外部にする仕事と外部から気体にされる仕事の2通りの流儀があり，本書では気体が外部にする仕事を正ととるため $W$ の前に負符号が付きます。

微小な準静的変化では，外部にする微小仕事が $d'W = P\,dV$ となるため，第一法則の微分形は次のようになります。

$$
dU = d'Q - P\,dV
$$

$d'Q$ や $d'W$ は個別に状態量ではありませんが，その差である $dU$ は全微分になります。そのため，温度 $T$ と体積 $V$ のような2つの状態変数を独立変数に選ぶと，定積熱容量 $C_V = \left(\dfrac{\partial U}{\partial T}\right)_V$ や内部圧力に関する係数 $\left(\dfrac{\partial U}{\partial V}\right)_T$ を使って熱の出入りを系統的に調べることができます。

<aside class="rigor-note" data-summary="不可逆過程での仕事と $d'W = P\,dV$ の成り立つ範囲" markdown>
気体がピストンを押すときの微小仕事は，本来はピストンの外側から加わっている圧力 $P_{\mathrm{ex}}$ を用いて $d'W = P_{\mathrm{ex}}\,dV$ で決まります。準静的過程では系が各瞬間に平衡を保つため気体の圧力 $P$ と $P_{\mathrm{ex}}$ が一致し，$d'W = P\,dV$ と書くことができます。これに対して，真空への自由膨張のように $P_{\mathrm{ex}} = 0$ のもとで急激に広がる不可逆過程では，気体の圧力 $P$ が正であっても外部にする仕事は $W = 0$ になります。
</aside>

<div class="tb-box" data-title="熱力学第一法則" markdown>
$$
\begin{aligned}
\Delta U &= Q - W \\
dU &= d'Q - d'W = d'Q - P\,dV
\end{aligned}
$$

ここで $Q$ は系が外部から吸収した熱量，$W$ は系が外部にした仕事です。
</div>

<div class="textbook-problems" markdown>
- [熱力学第一法則の基本](02_010.md)
- [気体のする仕事と P-V 図](02_030.md)
</div>

## 理想気体の内部エネルギーとマイヤーの関係式

内部エネルギー $U(T, V)$ が体積 $V$ に依存するかどうかを調べるために，断熱壁で囲まれた容器の中で気体を真空へ広げる**ジュールの自由膨張**を考えます。

<figure class="problem-figure" markdown>
![ジュールの自由膨張による断熱容器内での膨張](../../assets/figures/thermodynamics/02_000-t1-light.svg#only-light)
![ジュールの自由膨張による断熱容器内での膨張](../../assets/figures/thermodynamics/02_000-t1-dark.svg#only-dark)
</figure>

上の図のようにコックを開いて気体を体積 $V_1$ から $V_2$ へ広げると，容器は断熱されているため $Q = 0$ であり，相手が真空で押し返すものがないため外部にする仕事も $W = 0$ です。したがって熱力学第一法則から内部エネルギーの変化は $\Delta U = 0$ になります。理想気体ではこのとき温度も変化しないため，$\Delta U = 0$ かつ $\Delta T = 0$ で体積だけが増えることになり，理想気体の内部エネルギーは体積によらず温度だけの関数 $U(T)$ になります。

$$
\left(\frac{\partial U}{\partial V}\right)_T = 0
$$

この性質を使うと，定積で温める場合と定圧で温める場合の熱容量の違いがはっきりします。下の図の (a) のようにピストンを固定したまま温度を $\Delta T$ だけ上げると，仕事は $W = 0$ なので与えた熱量 $Q_V = C_V\Delta T$ はすべて内部エネルギーの増加に使われます。

<figure class="problem-figure" markdown>
![定積加熱と定圧加熱における熱量と仕事の比較](../../assets/figures/thermodynamics/02_000-t2-light.svg#only-light)
![定積加熱と定圧加熱における熱量と仕事の比較](../../assets/figures/thermodynamics/02_000-t2-dark.svg#only-dark)
</figure>

一方，図の (b) のように圧力 $P$ を一定に保ったまま温度を $\Delta T$ だけ上げると，気体は体積を $\Delta V$ だけ増やして外部へ仕事 $W = P\Delta V$ を行います。そのため同じ温度上昇 $\Delta T$ を起こすには，内部エネルギーの増加分 $\Delta U = C_V\Delta T$ に加えて仕事 $P\Delta V = nR\Delta T$ のぶんだけ余分に熱を与える必要があります。この関係から物質量 $n$ の理想気体の定圧熱容量 $C_P$ と定積熱容量 $C_V$ を結ぶ**マイヤーの関係式**が導かれます。

$$
C_P - C_V = nR
$$

なお，定圧過程の熱のやり取りを整理する際には**エンタルピー** $H = U + PV$ を導入すると見通しがよくなります。定圧では $dH = dU + P\,dV = d'Q$ となるため，$C_P = \left(\dfrac{\partial H}{\partial T}\right)_P$ と書くことができ，理想気体では $H = U(T) + nRT$ も温度だけの関数になります。また単原子分子の理想気体では並進の自由度 3 に対してエネルギー等分配則から $U = \dfrac{3}{2}nRT$ となるため，$C_V = \dfrac{3}{2}nR$，比熱比は $\gamma = \dfrac{C_P}{C_V} = \dfrac{5}{3}$ になります。2原子分子や多原子分子では回転や振動の自由度が加わるため $C_V$ は大きくなり，$\gamma$ は $1$ へ近づきます。

<div class="tb-box" data-title="理想気体の内部エネルギーと比熱" markdown>
$$
\begin{aligned}
\left(\frac{\partial U}{\partial V}\right)_T &= 0 \\
dU &= C_V\,dT \\
C_P - C_V &= nR
\end{aligned}
$$

自由度 $f$ が等分配則に従う理想気体では，系全体の熱容量は $C_V = \dfrac{f}{2}nR$，比熱比は $\gamma = 1 + \dfrac{2}{f}$ となります。
</div>

<div class="textbook-problems" markdown>
- [理想気体の内部エネルギー](02_020.md)
- [比熱の関係式](02_040.md)
- [多原子分子気体の比熱](02_050.md)
- [ジュールの自由膨張](02_060.md)
</div>

## 実在気体の内部エネルギーとジュール・トムソン効果

分子間力がはたらく実在気体では，体積が広がって分子どうしの平均距離が離れると分子間のポテンシャルエネルギーが増えます。そのため自由膨張でも運動エネルギーの一部がポテンシャルエネルギーへ移り変わり，$\left(\dfrac{\partial U}{\partial V}\right)_T > 0$ となって温度がわずかに下がります。熱力学第5章で導く一般的な関係式を使うと，この体積微分は状態方程式から次のように表すことができます。

$$
\left(\frac{\partial U}{\partial V}\right)_T = T\left(\frac{\partial P}{\partial T}\right)_V - P
$$

この性質を利用して気体を連続的に冷却し，液化にまで結びつける方法が**ジュール・トムソン効果**です。断熱された管の途中にある多孔質栓の両側をそれぞれ一定の圧力 $P_1$ と $P_2$ に保ち，ただし $P_1 > P_2$ のもとで，気体をゆっくりと定常的に通過させます。

このとき上流側では気体が $P_1 V_1$ の仕事をされて押し出され，下流側では $P_2 V_2$ の仕事をして外を押し広げます。断熱条件 $Q = 0$ のもとで熱力学第一法則 $\Delta U = -(P_2 V_2 - P_1 V_1)$ を整理すると，通過の前後でエンタルピーが等しく保たれます。

$$
U_1 + P_1 V_1 = U_2 + P_2 V_2 \iff H_1 = H_2
$$

等エンタルピー変化のもとで圧力を下げたときの温度変化の割合 $\mu_{\mathrm{J}} = \left(\dfrac{\partial T}{\partial P}\right)_H$ を**ジュール・トムソン係数**といいます。理想気体では $H$ が温度だけの関数なので $\mu_{\mathrm{J}} = 0$ となり温度変化が起きませんが，実在気体では分子間引力と排除体積の競合によって符号が変わります。

<figure class="problem-figure" markdown>
![ジュール・トムソン膨張における等エンタルピー曲線と逆転曲線](../../assets/figures/thermodynamics/02_000-t3-light.svg#only-light)
![ジュール・トムソン膨張における等エンタルピー曲線と逆転曲線](../../assets/figures/thermodynamics/02_000-t3-dark.svg#only-dark)
</figure>

上の図のように，$(T, P)$ 平面上で等エンタルピー曲線が極大となる点を結んだ破線の**逆転曲線**の内側では $\mu_{\mathrm{J}} > 0$ となり，圧力を下げると温度も下がって気体を冷却することができます。逆に逆転温度 $T_{\mathrm{i}}$ を超えた外側では $\mu_{\mathrm{J}} < 0$ となって膨張させるとかえって温度が上がります。

<div class="textbook-problems" markdown>
- [ジュール・トムソン効果](02_070.md)
</div>

ここまで 1 回の膨張や加熱における熱と仕事・エネルギーの収支を見てきました。続く第3章では，気体の変化をぐるりと1周させて元の状態へ戻すことで連続的に仕事を取り出す**熱機関**の仕組みと効率の上限を調べます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第3章 熱機関と熱力学サイクルの基本事項【熱力学】](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 熱力学ポテンシャルとマクスウェルの関係式の基本事項【熱力学】](../05/00_textbook.md){ .related__link }</li>
<li markdown>[古典極限と等分配則【統計力学】](../../05statistical_mechanics/03/03_070.md){ .related__link }</li>
</ul>
</section>
