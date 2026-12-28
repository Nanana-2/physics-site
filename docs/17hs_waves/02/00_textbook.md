---
type: textbook
---

# 弦と気柱の振動の基本事項

両端を固定した弦をはじいたり，管に息を吹き込んだりすると，限られた高さの音だけが強く響きます。第1章で学んだ定常波に境界での制約が加わることで，空間的に許される波長が飛び飛びの値に制限されるためです。

この章では，弦と気柱の**固有振動**および**共鳴・共振**の仕組みを整理します。さらに振動数の近い 2 つの音が作る**うなり**や，複数の倍音が重なって音色が生まれる仕組みを学びます。この境界条件と固有値の考え方は，大学で学ぶ固有モード展開やフーリエ級数，さらには量子力学の束縛状態へそのままつながります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 波の表し方と重ね合わせ](../01/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 弦の固有振動と共振

弦を張力 $S$ で張り，単位長さあたりの質量すなわち線密度を $\rho$ とします。この弦を伝わる横波の速さ $v$ は次式で与えられます。

$$
v = \sqrt{\frac{S}{\rho}}
$$

張力 $S$ が大きいほど復元力が強くなり，線密度 $\rho$ が小さいほど弦の要素が軽いため速さ $v$ は大きくなります。

長さ $L$ の弦の両端が固定されているとき，両端は常に動かない**固定端**，すなわち定常波の**節**になります。隣り合う節と節の間隔は半波長 $\dfrac{\lambda}{2}$ です。そのため弦の長さ $L$ の中に半波長の整数倍がちょうど収まる条件 $L = m \cdot \dfrac{\lambda_m}{2}$ が成り立つときにのみ，定常波が安定に存在することができます。$m = 1, 2, 3, \dots$ に対して波長 $\lambda_m$ と固有振動数 $f_m$ は次のように表されます。

$$
\lambda_m = \frac{2L}{m}
$$

$$
\begin{aligned}
f_m &= \frac{v}{\lambda_m} \\
&= \frac{m}{2L}\sqrt{\frac{S}{\rho}}
\end{aligned}
$$

<figure class="problem-figure" markdown>
![両端固定の弦に生じる基本振動・2倍振動・3倍振動の定常波](../../assets/figures/hs-waves/02_000-t1-light.svg#only-light)
![両端固定の弦に生じる基本振動・2倍振動・3倍振動の定常波](../../assets/figures/hs-waves/02_000-t1-dark.svg#only-dark)
</figure>

$m = 1$ の振動を**基本振動**といいます。$m = 2, 3, \dots$ の振動を**2倍振動**，**3倍振動**といいます。弦におんさなどの振動源を近づけたとき，振動源の振動数が弦のいずれかの固有振動数 $f_m$ と一致すると振幅が大きく成長する**共振**が起こります。

<div class="tb-box" data-title="弦の固有振動" markdown>
正の整数 $m = 1, 2, 3, \dots$ に対して，弦を伝わる波の速さと固有振動の波長・振動数は次のように表されます。

$$
\begin{aligned}
v &= \sqrt{\frac{S}{\rho}} \\
\lambda_m &= \frac{2L}{m} \\
f_m &= \frac{m}{2L}\sqrt{\frac{S}{\rho}}
\end{aligned}
$$
</div>

<aside class="rigor-note" data-summary="弦の波動方程式の変数分離と連続体の固有モード" markdown>
大学の物理学では，弦の微小横振動は境界条件 $y(0, t) = 0$，$y(L, t) = 0$ を課した次の波動方程式の境界値問題として解かれます。

$$
\frac{\partial^2 y}{\partial t^2} = v^2\frac{\partial^2 y}{\partial x^2}
$$

変数分離 $y(x, t) = X(x)T(t)$ を行うと，固有関数 $X(x) = \sin\left(\dfrac{m\pi x}{L}\right)$ と固有振動数 $f_m = \dfrac{mv}{2L}$ が導かれます。また $v = \sqrt{\dfrac{S}{\rho}}$ 自体は多数の質点とばねの連続極限から導くことができます。外部振動数との一致による振幅増大は強制振動の共鳴現象に相当します。詳しくは [連続体への極限](../../01mechanics/06/06_050.md)，[強制振動と共鳴](../../01mechanics/05/05_060.md)，[弦の振動と変数分離](../../08differential_equations/05/05_030.md) で扱います。
</aside>

<div class="textbook-problems" markdown>
- [弦を伝わる波の速さと固有振動数](02_010.md)
- [おもりで張力を与えた弦の共振](02_020.md)
- [2本の弦の連結と反射・透過](02_080.md)
</div>

## 気柱の固有振動と音の現象

管の中の空気柱を**気柱**といいます。気柱に生じる音波の定常波では，端の状態によって境界条件が変わります。**閉口端**では空気が壁に妨げられて振動できないため変位の**節**になり，**開口端**では空気が外気へ向かって自由に振動できるため変位の**腹**になります。

実際の管では，開口端のわずかに外側に腹ができます。このはみ出しの距離を**開口端補正** $\Delta L$ といいます。音速を $V$ として，長さ $L$ の開管と閉管の固有振動を整理すると，下図のように許される整数 $m$ が異なります。開管は両端が開口端であり，閉管は一端が開口端で他端が閉口端です。

<figure class="problem-figure" markdown>
![開管の固有振動と閉管の固有振動における腹・節の位置と開口端補正](../../assets/figures/hs-waves/02_000-t2-light.svg#only-light)
![開管の固有振動と閉管の固有振動における腹・節の位置と開口端補正](../../assets/figures/hs-waves/02_000-t2-dark.svg#only-dark)
</figure>

- **開管**：実効的な長さ $L + 2\Delta L$ の両端が腹となります。すべての自然数 $m = 1, 2, 3, \dots$ に対して $L + 2\Delta L = m\dfrac{\lambda_m}{2}$ が成り立ち，固有振動数は $f_m = \dfrac{mV}{2(L + 2\Delta L)}$ です。
- **閉管**：実効的な長さ $L + \Delta L$ の一端が節となり他端が腹となります。奇数 $m = 1, 3, 5, \dots$ に対してのみ $L + \Delta L = m\dfrac{\lambda_m}{4}$ が成り立ち，固有振動数は $f_m = \dfrac{mV}{4(L + \Delta L)}$ となって**偶数倍音は現れません**。

また振動数がわずかに異なる 2 つの音 $f_1$，$f_2$ を同時に鳴らすと，周期的に音の強弱が繰り返される**うなり**が生じます。三角関数の和積公式から次式が成り立ちます。

$$
A\cos(2\pi f_1 t) + A\cos(2\pi f_2 t) = 2A\cos\!\left(2\pi\frac{f_1 - f_2}{2}t\right)\cos\!\left(2\pi\frac{f_1 + f_2}{2}t\right)
$$

包絡線 $\cos\!\left(\pi(f_1 - f_2)t\right)$ が 1 周する間に絶対値は 2 回最大になります。そのため 1 秒あたりのうなりの回数すなわちうなりの振動数は次式になります。

$$
f_{\mathrm{beat}} = |f_1 - f_2|
$$

<div class="tb-box" data-title="気柱の固有振動とうなり" markdown>
- **開管**，$m = 1, 2, 3, \dots$：

$$
L + 2\Delta L = m\frac{\lambda_m}{2}
$$

$$
f_m = \frac{mV}{2(L + 2\Delta L)}
$$

- **閉管**，$m = 1, 3, 5, \dots$：

$$
L + \Delta L = m\frac{\lambda_m}{4}
$$

$$
f_m = \frac{mV}{4(L + \Delta L)}
$$

- **うなりの振動数**：$f_{\mathrm{beat}} = |f_1 - f_2|$
</div>

<aside class="rigor-note" data-summary="音色の重ね合わせからフーリエ級数とパーセバルの等式へ" markdown>
実際の楽器の弦や管では，基本振動に 2 倍音や 3 倍音などの倍音がさまざまな振幅の比で重なり合って固有の音色が作られます。両端固定の弦の任意の波形 $y(x)$ が無限個の固有モードの和で表されるという事実は，大学の積分変換における**フーリエ級数展開**そのものです。

$$
y(x) = \sum_{n=1}^{\infty} a_n \sin\left(\frac{n\pi x}{L}\right)
$$

各倍音は空間上で互いに直交するため，弦の全エネルギーは各倍音がもつエネルギーの単純な和になります。この関係は数学では**パーセバルの等式**として定式化されます。詳しくは [フーリエ級数の計算](../../10integral_transforms/01/01_010.md) と [パーセバルの等式](../../10integral_transforms/01/01_040.md) で扱います。
</aside>

<div class="textbook-problems" markdown>
- [開管の固有振動と開口端補正](02_030.md)
- [閉管の固有振動と奇数倍音](02_040.md)
- [気柱共鳴管による音速の測定](02_050.md)
- [うなりの振動数と未知振動数の特定](02_060.md)
- [クントの実験と棒の中の音速](02_070.md)
- [音速の温度変化と気柱の共鳴のずれ](02_090.md)
- [フーリエ級数と音色の重ね合わせ](02_100.md)
</div>
