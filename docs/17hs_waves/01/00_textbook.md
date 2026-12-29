---
type: textbook
---

# 波の表し方と重ね合わせの基本事項

物体が移動する力学の運動とは異なり，**波**では媒質そのものはその場にとどまって振動します。振動の状態とエネルギーだけが隣から隣へ伝わっていきます。ロープの波形や水面の波紋，さらに音や光まで，同じ数学的な仕組みで統一して扱うことができます。

この章では，周期的な振動が空間を伝わっていく**進行波**の表し方を学びます。あわせて複数の波が出会うときに生じる**重ね合わせ**，**定常波**，**干渉**，**屈折**という基本現象を整理します。この章で学ぶ位相と経路差の見方は弦や気柱だけでなく，大学の波動方程式や電磁波へそのままつながります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第7章 単振動【高校力学】](../../15hs_mechanics/07/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 波の基本要素と進行波の式

空間のある 1 点を**波源**といいます。波源が周期 $T$，振動数 $f = \dfrac{1}{T}$，振幅 $A$ で単振動をすると，その振動が速さ $v$ で周囲へ伝わっていきます。1 回の振動の時間 $T$ の間に波が進む距離を**波長** $\lambda$ といいます。時間 $T$ に距離 $\lambda$ 進むことから，波の速さ $v$ について基本式

$$
\begin{aligned}
v &= \frac{\lambda}{T} \\
&= f\lambda
\end{aligned}
$$

が成り立ちます。

波の姿をグラフで描くときは，**横軸が位置 $x$ のグラフ**と**横軸が時刻 $t$ のグラフ**を明確に区別します。前者はある時刻における空間の波形を表し，後者はある位置における媒質の時間変化を表します。$y\text{-}x$ 図から媒質の動く向きを読み取るには，下の図のように波全体を進行方向へわずかに進めた破線の波形を描きます。そのうえで実線から破線への変位の向きを見ます。

<figure class="problem-figure" markdown>
![x軸正の向きに速さvで進む正弦波の時刻tと微小時間後の波形](../../assets/figures/hs-waves/01_000-t1-light.svg#only-light)
![x軸正の向きに速さvで進む正弦波の時刻tと微小時間後の波形](../../assets/figures/hs-waves/01_000-t1-dark.svg#only-dark)
<figcaption markdown="span">実線が時刻 $t$ の波形であり，破線が微小時間後の波形です。実線から破線へたどると各点の動く向きがわかります。</figcaption>
</figure>

また波には**横波**と**縦波**の 2 種類があります。横波はロープの波のように媒質の振動方向が進行方向に垂直な波であり，縦波は音波のように媒質の振動方向が進行方向に平行な波です。縦波の変位も正の向きに $90^\circ$ 回転して横波のように表示することができます。この表示では $y = 0$ で傾きが負の位置が媒質の最も集まった**密**な点であり，傾きが正の位置が最も広がった**疎**な点になります。

原点 $x = 0$ が

$$
y(0, t) = A\sin\left(2\pi\frac{t}{T}\right)
$$

で振動している場合を考えます。

$x$ 軸の正の向きに速さ $v$ で波が伝わるとき，位置 $x$ の時刻 $t$ における変位は原点より時間 $\dfrac{x}{v}$ だけ前の振動に等しくなります。波の基本式 $vT = \lambda$ を用いて $\dfrac{x}{vT}$ を $\dfrac{x}{\lambda}$ に書き換えると，**正弦進行波の式**が得られます。

$$
y(x, t) = A\sin\left\{2\pi\left(\frac{t}{T} - \frac{x}{\lambda}\right)\right\}
$$

負の向きに進む波では $\dfrac{x}{\lambda}$ の符号が逆になります。

$$
y(x, t) = A\sin\left\{2\pi\left(\frac{t}{T} + \frac{x}{\lambda}\right)\right\}
$$

<div class="tb-box" data-title="波の基本式と正弦進行波の式" markdown>
$$
\begin{aligned}
v &= f\lambda \\
&= \frac{\lambda}{T}
\end{aligned}
$$

$$
y(x, t) = A\sin\left\{2\pi\left(\frac{t}{T} - \frac{x}{\lambda}\right)\right\}
$$

波が 1 周期 $T$ の間に進む距離が波長 $\lambda$ です。$x$ 軸正の向きに進む進行波の変位は時間遅れ $t - \dfrac{x}{v}$ を通じて表されます。
</div>

<aside class="rigor-note" data-summary="波数と角振動数による表示および1次元波動方程式" markdown>
大学の物理学では，波長あたり $2\pi$ の空間周波数である**波数** $k = \dfrac{2\pi}{\lambda}$ と**角振動数** $\omega = \dfrac{2\pi}{T}$ を用います。このとき進行波を $y(x, t) = A\sin(kx - \omega t)$ と表し，実部をとる複素指数表示 $A e^{i(kx - \omega t)}$ も使います。波の速さは位相速度 $v = \dfrac{\omega}{k}$ となります。

さらに正弦波に限らず任意の関数形 $F(x - vt)$ や $G(x + vt)$ で表される波は，すべて 1 次元の**波動方程式**

$$
\frac{\partial^2 y}{\partial t^2} = v^2\frac{\partial^2 y}{\partial x^2}
$$

を満たします。

ばねでつないだ多数の質点の連続極限から波動方程式が導かれる過程は [連続体への極限](../../01mechanics/06/06_050.md) で，波動方程式と一般解は [波動方程式とダランベールの解](../../08differential_equations/05/05_020.md) で扱います。
</aside>

<div class="textbook-problems" markdown>
- [波の基本要素と基本式](01_010.md)
- [波形グラフと媒質の振動グラフ](01_020.md)
- [横波と縦波の表現](01_030.md)
- [正弦進行波の式](01_040.md)
- [波動方程式と進行波の一般解](01_120.md)
</div>

## 重ね合わせの原理・定常波・波の伝わり方

2 つの波が同じ空間で出会うとき，ある時刻およびある位置における合成波の変位 $y$ はそれぞれの波が単独で作る変位 $y_1$ と $y_2$ の単純な和 $y = y_1 + y_2$ になります。これを**重ね合わせの原理**といいます。2 つの波は重なり合ったあとも，互いに何の影響も受けることなくもとの形と速さを保ったまま通り過ぎていきます。

同じ振幅，同じ波長，同じ速さをもち，互いに逆向きに進む 2 つの正弦波

$$
\begin{aligned}
y_1 &= A\sin\left\{2\pi\left(\frac{t}{T} - \frac{x}{\lambda}\right)\right\} \\
y_2 &= A\sin\left\{2\pi\left(\frac{t}{T} + \frac{x}{\lambda}\right)\right\}
\end{aligned}
$$

が重なる場合を考えます。

三角関数の和積の公式から波形が空間を移動しない**定常波**が生じます。

$$
\begin{aligned}
y &= y_1 + y_2 \\
&= 2A\cos\left(2\pi\frac{x}{\lambda}\right)\sin\left(2\pi\frac{t}{T}\right)
\end{aligned}
$$

位置 $x$ に依存する係数 $2A\cos\left(2\pi\dfrac{x}{\lambda}\right)$ が $0$ になる場所は常に動かず，ここを**節**といいます。振幅が最大値 $2A$ になる場所は大きく振動し，ここを**腹**といいます。隣り合う節と節の間隔，および腹と腹の間隔はともに $\dfrac{\lambda}{2}$ です。

<figure class="problem-figure" markdown>
![逆向きに進む2つの正弦波の重ね合わせで生じる定常波と節の間隔λ/2](../../assets/figures/hs-waves/01_000-t2-light.svg#only-light)
![逆向きに進む2つの正弦波の重ね合わせで生じる定常波と節の間隔λ/2](../../assets/figures/hs-waves/01_000-t2-dark.svg#only-dark)
</figure>

壁や境界での反射では，端が自由に動ける**自由端反射**なら位相が変わらずに折り返します。一方，端が動けない**固定端反射**なら位相が $\pi$ だけ反転して変位の符号が逆になって折り返します。

また平面上に同位相の 2 つの波源 $\mathrm{S_1}$，$\mathrm{S_2}$ があり，各波源からの距離を $r_1$，$r_2$ とします。経路差 $|r_1 - r_2|$ が波長の整数倍 $m\lambda$ になるとき波は強め合います。経路差が $\left(m + \dfrac{1}{2}\right)\lambda$ になるときは弱め合います。波源が逆位相のときは強め合いと弱め合いの条件が入れ替わります。

波がすき間の後ろへ回り込む現象を**回折**といい，波面の各点が新しい球面波の波源になるという**ホイヘンスの原理**によって説明されます。異なる速さの媒質の境界へ波が入射するときも振動数 $f$ は変わりません。速さ $v$ に比例して波長 $\lambda$ が変化するため進行方向が曲がる**屈折**が起こり，入射角 $i$ と屈折角 $r$ の間に屈折の法則が成り立ちます。

$$
\begin{aligned}
\frac{\sin i}{\sin r} &= \frac{v_1}{v_2} \\
&= \frac{\lambda_1}{\lambda_2} \\
&= n_{12}
\end{aligned}
$$

<div class="tb-box" data-title="定常波・干渉・屈折の基本条件" markdown>
- **定常波の節の間隔と腹の間隔**：$\dfrac{\lambda}{2}$
- **同位相の 2 波源の干渉**：負でない整数 $m$ に対して強め合いは $|r_1 - r_2| = m\lambda$，弱め合いは

    $$
    |r_1 - r_2| = \left(m + \frac{1}{2}\right)\lambda
    $$

    で与えられます。

- **屈折の法則**：振動数 $f$ は不変であり，

    $$
    \begin{aligned}
    \frac{\sin i}{\sin r} &= \frac{v_1}{v_2} \\
    &= \frac{\lambda_1}{\lambda_2} \\
    &= n_{12}
    \end{aligned}
    $$

    が成り立ちます。
</div>

<aside class="rigor-note" data-summary="境界条件による位相変化と波動方程式の変数分離" markdown>
固定端反射で位相が $\pi$ 反転する性質は，大学の波動方程式や電磁気学では境界面での連続条件から導かれます。たとえば屈折率 $n_1$ の媒質から屈折率 $n_2$ の媒質へ電磁波が垂直に入射するとき，振幅反射率は $r = \dfrac{n_1 - n_2}{n_1 + n_2}$ となります。$n_2 > n_1$ となる密な媒質との境界では $r < 0$ すなわち位相の反転が必然的に生じます。詳しくは [境界面での垂直入射と反射率](../../02electromagnetism/07/07_080.md) で扱います。

また両端を固定された弦に立つ定常波は，偏微分方程式を空間と時間に分解して解く [弦の振動と変数分離](../../08differential_equations/05/05_030.md) における固有モードそのものです。媒質によって位相速度と群速度が分かれる現象は [分散関係と波の伝播](../../01mechanics/06/06_060.md) へつながります。
</aside>

<div class="textbook-problems" markdown>
- [波の重ね合わせの原理とパルス波](01_050.md)
- [自由端反射と固定端反射の作図](01_060.md)
- [定常波の式と節・腹の位置](01_070.md)
- [2波源による平面上の干渉](01_080.md)
- [水面波の回折とホイヘンスの原理](01_090.md)
- [波の屈折と屈折の法則](01_100.md)
- [位相差を含む2波源の干渉条件](01_110.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[波動方程式とダランベールの解【微分方程式】](../../08differential_equations/05/05_020.md){ .related__link }</li>
<li markdown>[弦の振動と変数分離【微分方程式】](../../08differential_equations/05/05_030.md){ .related__link }</li>
<li markdown>[連続体への極限【力学】](../../01mechanics/06/06_050.md){ .related__link }</li>
<li markdown>[分散関係と波の伝播【力学】](../../01mechanics/06/06_060.md){ .related__link }</li>
</ul>
</section>
