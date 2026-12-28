---
type: textbook
---

# 熱力学第一法則と状態変化の基本事項

第2章では，気体分子の運動エネルギーの総和として内部エネルギー $U$ を導入し，理想気体の内部エネルギーが物質量 $n$ と絶対温度 $T$ だけで決まることを確かめました。しかし気体を加熱したりピストンで圧縮したりすると，内部エネルギーだけでなく外とのあいだで熱や仕事のやりとりが生じます。

この章では，熱を含めたエネルギー保存則である**熱力学第一法則**を出発点にして，定積・定圧・等温・断熱という4つの基本的な状態変化を統一的に整理します。気体が受け取った熱のうち膨張の仕事に使われる分と内部エネルギーの増加分を見分ける枠組みは，熱機関の解析だけでなく大学熱力学の根幹にそのままつながります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 熱と温度・状態方程式](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第2章 気体分子運動論](../02/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 熱力学第一法則と気体がする仕事

断面積 $S$ のピストン付きシリンダーに閉じ込められた気体が，圧力 $P$ を保ったままピストンを微小距離 $\Delta x$ だけ外向きにゆっくり押し出したとします。このとき気体がピストンを押す力は $F = PS$ であるため，気体が外部にする微小な仕事 $\Delta W$ は力の大きさ $F$ と移動距離 $\Delta x$ の積として次のように表されます。

$$
\begin{aligned}
\Delta W &= F\,\Delta x \\
&= PS\,\Delta x \\
&= P\,\Delta V
\end{aligned}
$$

ここで $\Delta V = S\,\Delta x$ は気体の体積の増加分です。膨張して $\Delta V > 0$ のときは気体が外部へ正の仕事をし，逆に外部から押し縮められて $\Delta V < 0$ になると気体が外部にする仕事は負になります。

圧力 $P$ が体積 $V$ に応じて変化する場合でも，体積変化を細かい区間 $\Delta V$ に分けて $P\,\Delta V$ を足し合わせると，状態 A から状態 B まで変化したときに気体が外部にする全仕事 $W$ は $P\text{-}V$ グラフの曲線の下の符号付き面積として求まります。

<figure class="problem-figure" markdown>
![P-Vグラフ上で状態AからBへ変化するときに気体が外部にする仕事W](../../assets/figures/hs-thermodynamics/03_000-t1-light.svg#only-light)
![P-Vグラフ上で状態AからBへ変化するときに気体が外部にする仕事W](../../assets/figures/hs-thermodynamics/03_000-t1-dark.svg#only-dark)
</figure>

次に，気体が外部から熱量 $Q$ を吸収し，同時に外部に対して仕事 $W$ を行ったとします。気体が受け取ったエネルギーの正味分 $Q - W$ が気体内部に蓄えられるため，内部エネルギーの増加 $\Delta U$ との間にエネルギー保存則が成り立ちます。

$$
\Delta U = Q - W
$$

これを**熱力学第一法則**といいます。外部に放熱した場合は $Q < 0$，外部から仕事をされた場合は $W < 0$ として符号を含めて扱います。気体が外部からされた仕事 $W' = -W$ を主役にするときは $\Delta U = Q + W'$ と書かれますが，グラフ下の面積を正の仕事としてそのまま読める点から，本教材では気体が外部にする仕事 $W$ を用います。

<div class="tb-box" data-title="熱力学第一法則と気体がする仕事" markdown>
$$
\Delta U = Q - W
$$

$$
W = \int_{V_1}^{V_2} P\,dV
$$

内部エネルギーの変化 $\Delta U$ は始状態と終状態だけで決まる状態量ですが，吸収熱量 $Q$ と気体がする仕事 $W$ はたどる経路によって変わる量です。
</div>

<aside class="rigor-note" data-summary="状態量と経路依存量および準静的過程の定義" markdown>
$P\text{-}V$ 図上で同じ状態 A から状態 B へ変わるとしても，途中でどの曲線を通るかによって面積で表される仕事 $W$ が変わり，それに伴って熱量 $Q = \Delta U + W$ も変化します。

$$
W = \int_{V_1}^{V_2} P\,dV
$$

微小変化で表すときも，状態量である内部エネルギーの微小変化は完全微分 $dU$ と書くのに対し，経路に依存する熱量と仕事の微小量は $d'Q$，$d'W$ のように区別されます。この違いは [状態量と経路依存量](../../03thermodynamics/01/01_010.md) および [熱力学第一法則の基本](../../03thermodynamics/02/02_010.md) で詳しく扱います。

また，この仕事 $W$ の積分で圧力 $P$ に気体自身の状態方程式から定まる値を用いることができるのは，ピストンを極めてゆっくり動かして系が常に熱平衡を保ちながら進む [準静的過程と可逆過程](../../03thermodynamics/01/01_030.md) の場合です。真空中への急激な膨張や重りを急に載せる非準静的過程では，気体自身の圧力ではなく外部から押す実効的な圧力で仕事が定まります。
</aside>

<div class="textbook-problems" markdown>
- [気体がする仕事と圧力体積グラフ](03_010.md)
- [熱力学第一法則の基本計算](03_020.md)
- [おもりを載せたピストンの急激な移動](03_110.md)
- [等温仕事と定積・定圧過程の比較](03_130.md)
</div>

## 4つの代表的な状態変化とモル比熱

熱力学第一法則 $\Delta U = Q - W$ と理想気体の内部エネルギー $U = nC_V T$，および状態方程式 $PV = nRT$ を組み合わせると，4つの基本的な状態変化をすべて同じ見通しで計算することができます。ここで $C_V$ は体積一定で $1\,\mathrm{mol}$ の気体の温度を $1\,\mathrm{K}$ 上げるのに必要な熱量であり，**定積モル比熱**といいます。単原子分子では $C_V = \dfrac{3}{2}R$，二原子分子の常温付近では $C_V = \dfrac{5}{2}R$ です。

体積を一定に保つ**定積変化**では $V$ が変わらないため $W = 0$ となり，加えた熱量 $Q$ はすべて内部エネルギーの増加に使われます。したがって次の関係が成り立ちます。

$$
\begin{aligned}
Q &= \Delta U \\
&= nC_V\Delta T
\end{aligned}
$$

圧力を一定に保つ**定圧変化**では体積が $\Delta V$ だけ膨張するときに気体が仕事 $W = P\Delta V$ をするため，第一法則より必要な熱量 $Q$ は仕事と内部エネルギー増加の和になります。状態方程式の差 $P\Delta V = nR\Delta T$ を用いると次のように整理できます。

$$
\begin{aligned}
Q &= \Delta U + W \\
&= nC_V\Delta T + nR\Delta T \\
&= n(C_V + R)\Delta T
\end{aligned}
$$

ここで定圧のもとで $1\,\mathrm{mol}$ の気体の温度を $1\,\mathrm{K}$ 上げるのに必要な熱量を**定圧モル比熱** $C_P$ とおくと，$Q = nC_P\Delta T$ との比較から**マイヤーの関係式**が得られます。

$$
C_P - C_V = R
$$

定圧変化では膨張仕事の分だけ余分に熱が必要になるため，$C_P$ は必ず $C_V$ より気体定数 $R$ だけ大きくなります。定圧モル比熱と定積モル比熱の比 $\gamma = \dfrac{C_P}{C_V}$ を**比熱比**といい，単原子分子理想気体では $\gamma = \dfrac{5}{3}$，二原子分子理想気体では常温付近で $\gamma = \dfrac{7}{5}$ となります。

温度を一定に保つ**等温変化**では内部エネルギーが変化しないため $\Delta U = 0$ となり，第一法則から $Q = W$ が成り立ちます。すなわち吸収した熱はすべて外部への仕事に変わります。状態方程式 $PV = nRT$ からボイルの法則を表す双曲線 $PV = \text{const.}$ を描き，体積が $V_1$ から $V_2$ に変わるときの仕事は積分で次のように求まります。

$$
W = nRT\ln\frac{V_2}{V_1}
$$

熱の出入りを断つ**断熱変化**では $Q = 0$ であるため，第一法則は $\Delta U = -W$ となります。$W > 0$ の断熱膨張では内部エネルギーを使って仕事をするため温度が下がり，同じ体積変化でも等温曲線より圧力が急激に下がります。準静的な断熱変化では次の**ポアソンの式**が成り立ちます。

$$
\begin{aligned}
PV^\gamma &= \text{const.} \\
TV^{\gamma - 1} &= \text{const.}
\end{aligned}
$$

<figure class="problem-figure" markdown>
![状態(V0,P0)から出発する定圧・等温・断熱・定積変化のP-V曲線](../../assets/figures/hs-thermodynamics/03_000-t2-light.svg#only-light)
![状態(V0,P0)から出発する定圧・等温・断熱・定積変化のP-V曲線](../../assets/figures/hs-thermodynamics/03_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="4つの状態変化とモル比熱のまとめ" markdown>
- **マイヤーの関係と比熱比**：$C_P - C_V = R$，$\gamma = \dfrac{C_P}{C_V}$ です。単原子分子では $C_V = \dfrac{3}{2}R$，$C_P = \dfrac{5}{2}R$，$\gamma = \dfrac{5}{3}$ となります。
- **定積変化**：$W = 0$，$Q = \Delta U$，$\Delta U = nC_V\Delta T$
- **定圧変化**：$W = P\Delta V$，$P\Delta V = nR\Delta T$，$Q = nC_P\Delta T$
- **等温変化**：$\Delta U = 0$，$PV = \text{const.}$，$Q = W$，$W = nRT\ln\dfrac{V_2}{V_1}$
- **断熱変化**：$Q = 0$，$W = -\Delta U$，$W = -nC_V\Delta T$，$PV^\gamma = \text{const.}$，$TV^{\gamma-1} = \text{const.}$
</div>

<aside class="rigor-note" data-summary="エンタルピーによる定圧過程とポアソン式の微分方程式からの導出" markdown>
定圧過程で吸収される熱量 $Q = \Delta U + P\Delta V$ は，$H = U + PV$ で定義される新しい状態量**エンタルピー**を用いると $Q = \Delta H$ と1つの状態量の差だけで表すことができます。大学の熱力学では $dH = (C_V + nR)\,dT$ の微分から定圧熱容量が $C_P = \left(\dfrac{\partial H}{\partial T}\right)_P$ として定義され，[エンタルピー](../../03thermodynamics/05/05_010.md) や [比熱の関係式](../../03thermodynamics/02/02_040.md) へつながります。

またポアソンの式 $PV^\gamma = \text{const.}$ は，準静的な断熱変化の微小第一法則 $nC_V\,dT = -P\,dV$ に状態方程式 $P = \dfrac{nRT}{V}$ を代入して変数分離することで導かれます。両辺を積分すると $\ln T + (\gamma - 1)\ln V = \text{const.}$ が得られ，詳しい計算は [理想気体の断熱過程](../../03thermodynamics/01/01_060.md) で扱います。
</aside>

<div class="textbook-problems" markdown>
- [定積変化と定積モル比熱](03_030.md)
- [定圧変化とマイヤーの関係](03_040.md)
- [等温変化とボイルの曲線](03_050.md)
- [断熱変化とポアソンの式](03_060.md)
- [断熱自由膨張と温度不変](03_070.md)
- [断熱容器内の混合気体の状態変化](03_080.md)
- [ばね付きピストンをもつ気体の加熱](03_090.md)
- [2種類の気体の混合と実効モル比熱](03_100.md)
- [微小変化からのポアソン式の導出](03_120.md)
- [大気の温度減率と気塊の断熱膨張](03_140.md)
- [圧力体積グラフと温度体積グラフの変換](03_150.md)
- [等温曲線と断熱曲線の描き分け](03_160.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[熱力学第一法則と内部エネルギーの基本事項【熱力学】](../../03thermodynamics/02/00_textbook.md){ .related__link }</li>
<li markdown>[理想気体の等温過程【熱力学】](../../03thermodynamics/01/01_040.md){ .related__link }</li>
<li markdown>[理想気体の断熱過程【熱力学】](../../03thermodynamics/01/01_060.md){ .related__link }</li>
<li markdown>[ジュールの自由膨張【熱力学】](../../03thermodynamics/02/02_060.md){ .related__link }</li>
<li markdown>[エンタルピー【熱力学】](../../03thermodynamics/05/05_010.md){ .related__link }</li>
<li markdown>[重力場中の理想気体と対流の安定性【熱力学・総合問題】](../../03thermodynamics/07/07_910.md){ .related__link }</li>
</ul>
</section>
