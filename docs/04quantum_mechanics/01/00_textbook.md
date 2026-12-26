---
type: textbook
---

# 波動関数とシュレーディンガー方程式の基本事項

古典力学と電磁気学は，粒子が位置と運動量をもって軌道を描く現象と，波が空間に広がって干渉する現象を別々のものとして見事に説明してきました。

しかし20世紀の初め，光電効果や電子線の回折実験によって，光が粒のようにふるまい，逆に電子などの粒子も波のように干渉するという事実が明らかになります。

この章では，粒子と波の両方の性質をあわせもつミクロな存在をどう表すかという問いから出発します。物質波と確率解釈，複素平面波からの演算子の導入，そして**シュレーディンガー方程式**へと至る一本の流れを順に追っていきます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[合成関数と逆関数の微分【微積分】](../../14calculus/03/03_010.md){ .related__link }</li>
<li markdown>[置換積分と部分積分【微積分】](../../14calculus/04/04_010.md){ .related__link }</li>
<li markdown>[定数係数の同次方程式【微分方程式】](../../08differential_equations/02/02_010.md){ .related__link }</li>
</ul>
</section>

## 物質波から波動関数と確率解釈へ

光電効果やコンプトン散乱の研究から，振動数 $\nu$・波長 $\lambda$ の光はエネルギー $E = h\nu = \hbar\omega$，運動量 $p = h/\lambda = \hbar k$ をもつ粒のようにふるまうことが分かりました。ここで $\hbar = \dfrac{h}{2\pi}$ はディラック定数，$\omega = 2\pi\nu$ は角振動数，$k = \dfrac{2\pi}{\lambda}$ は波数です。

ド・ブロイはこれを逆向きに考え，運動量 $p$ で運動する電子などの粒子にも，波長 $\lambda = \dfrac{h}{p}$ の**物質波**が伴うと提案しました。のちに電子線でも結晶による回折や2重スリットの干渉が観測され，この考え方が確かめられます。

ここで電子を1個ずつ2重スリットへ向けて打ち出す実験を思い浮かべます。スクリーンに届く1回ごとの検出結果はいつも1つの点として現れ，電子が半分に割れて届くわけではありません。

ところが何千個も打ち出して点の分布を集計すると，古典的な粒子の足し算 $|\psi_1|^2 + |\psi_2|^2$ ではなく，波どうしが強め合ったり弱め合ったりした干渉縞 $|\psi_1 + \psi_2|^2$ が浮かび上がります。

<figure class="problem-figure" markdown>
![2重スリットによる波の重ね合わせと干渉縞](../../assets/figures/quantum-mechanics/01_000-t3-light.svg#only-light)
![2重スリットによる波の重ね合わせと干渉縞](../../assets/figures/quantum-mechanics/01_000-t3-dark.svg#only-dark)
</figure>

この事実から，ミクロな粒子のふるまいは次の2つの仕組みで理解できます。まず空間を進んでいるあいだは，粒子は**波動関数** $\Psi(x, t)$ と呼ばれる複素数の波として広がり，経路ごとの波を重ね合わせながら伝わります。

そして位置を観測した瞬間には1点で見つかり，時刻 $t$ に位置 $x$ の微小な区間 $dx$ のあいだで粒子が発見される確率が $\rho(x, t)\,dx = |\Psi(x, t)|^2\,dx$ で与えられます。$\rho(x, t) = |\Psi(x, t)|^2$ を確率密度といい，この読み替えを**ボルンの確率解釈**といいます。

干渉現象は波どうしの位相のずれによって強め合いや弱め合いが決まるため，$\Psi(x, t)$ は実数ではなく位相の情報を含む複素数でなければなりません。また粒子は全空間のどこかに必ず1個存在するので，定常な波動関数 $\psi(x)$ は次の**規格化条件**を満たす必要があります。

$$
\int_{-\infty}^{\infty} |\psi(x)|^2\,dx = 1
$$

波動関数に比例定数を掛けて全空間の積分が $1$ になるように整え，指定された領域に粒子が見つかる確率を計算する基本練習が次の問題です。

<div class="textbook-problems" markdown>
- [波動関数の規格化](01_010.md)
</div>

## 平面波から演算子とシュレーディンガー方程式を組み立てる

波動関数 $\Psi(x, t)$ の時間変化を支配する方程式は，どうやって見つかるでしょうか。最も単純な系から手掛かりを拾ってみます。

外力の働かない自由空間を，一定の運動量 $p = \hbar k$ と一定のエネルギー $E = \dfrac{p^2}{2m} = \hbar\omega$ をもって $+x$ 向きに飛ぶ粒子を考えます。ド・ブロイの関係式 $k = p/\hbar$，$\omega = E/\hbar$ をもつ複素平面波を書くと次の形になります。

$$
\Psi(x, t) = A\exp\left[\frac{i}{\hbar}(px - Et)\right]
$$

ここで $\cos(kx - \omega t)$ のような実数の波ではなく複素指数関数を使うのには理由があります。$\cos$ だと1回微分で $\sin$ に変わるうえ，$|\cos(kx - \omega t)|^2$ は空間に濃淡を作ってしまいます。

どの位置でも一様な確率密度 $|\Psi|^2 = |A|^2$ をもつ自由粒子には，複素指数関数が適しています。

この平面波 $\Psi(x, t)$ を位置 $x$ と時刻 $t$ でそれぞれ偏微分してみます。

$$
\begin{aligned}
\frac{\partial\Psi}{\partial x} &= \frac{i}{\hbar}p\Psi \\
\frac{\partial\Psi}{\partial t} &= -\frac{i}{\hbar}E\Psi
\end{aligned}
$$

両辺をそれぞれ $-i\hbar$ と $i\hbar$ で整理し直すと，次の対応関係が浮かび上がります。

$$
\begin{aligned}
-i\hbar\frac{\partial\Psi}{\partial x} &= p\Psi \\
i\hbar\frac{\partial\Psi}{\partial t} &= E\Psi
\end{aligned}
$$

つまり平面波に対して運動量 $p$ を掛けることと，$-i\hbar\dfrac{\partial}{\partial x}$ を作用させることは同じ働きをしています。同じように，エネルギー $E$ を掛けることは $i\hbar\dfrac{\partial}{\partial t}$ の作用に対応しています。

そこで古典力学のエネルギーの関係 $E = \dfrac{p^2}{2m} + V(x)$ にこの置き換えを取り入れ，$E \to i\hbar\dfrac{\partial}{\partial t}$，$p \to -i\hbar\dfrac{\partial}{\partial x}$ として波動関数 $\Psi(x, t)$ に作用させます。これが**時間依存シュレーディンガー方程式**です。

$$
i\hbar\frac{\partial\Psi}{\partial t} = \left(-\frac{\hbar^2}{2m}\frac{\partial^2}{\partial x^2} + V(x)\right)\Psi = \hat{H}\Psi
$$

右辺の演算子 $\hat{H} = -\dfrac{\hbar^2}{2m}\dfrac{\partial^2}{\partial x^2} + V(x)$ を**ハミルトニアン**と呼びます。この方程式は $\Psi$ について1次の線形方程式なので，2つの解 $\Psi_1, \Psi_2$ があればその和 $\Psi_1 + \Psi_2$ も解になり，2重スリットの重ね合わせが自然に保たれます。

ポテンシャル $V(x)$ が時刻 $t$ を含まないときは，変数分離 $\Psi(x, t) = \phi(x)T(t)$ によって解を組み立てることができます。方程式に代入して両辺を $\phi(x)T(t)$ で割ると，左辺は $t$ だけ，右辺は $x$ だけの式に分かれます。

$$
\begin{aligned}
i\hbar\,\phi(x)\frac{dT}{dt} &= T(t)\hat{H}\phi(x) \\
\frac{i\hbar}{T(t)}\frac{dT}{dt} &= \frac{\hat{H}\phi(x)}{\phi(x)} = E
\end{aligned}
$$

独立な変数 $t$ と $x$ の関数が常に等しいため，両辺は定数 $E$ に等しくなります。時間の式からは $T(t) = e^{-iEt/\hbar}$ が解け，空間の式からはエネルギー固有値方程式 $\hat{H}\phi(x) = E\phi(x)$ である**時間独立シュレーディンガー方程式**が得られます。

この形の解 $\Psi(x, t) = \phi(x)e^{-iEt/\hbar}$ では，複素数の位相だけが回転して確率密度 $|\Psi(x, t)|^2 = |\phi(x)|^2$ が時刻によって変わらないため**定常状態**と呼ばれます。

ただ，$\hat{H}\phi(x) = E\phi(x)$ は微分方程式にすぎず，方程式を立てただけではまだエネルギー $E$ も解の形も1つに定まりません。現実の複雑なポテンシャルでは解析的に解けないことも多いため，特徴を残した単純なモデルに置き換えたうえで境界条件を課し，物理的に許される状態を選び出すのが量子力学の基本的な手順です。

また一般の状態 $\Psi(x, t)$ であっても，シュレーディンガー方程式に従って時間発展するあいだは全空間の確率の和が $1$ からずれてはいけません。実際，シュレーディンガー方程式から確率密度 $\rho = |\Psi|^2$ の時間変化を計算すると，**確率流密度** $J(x, t)$ を用いた**連続の式**が成り立ちます。

$$
\frac{\partial\rho}{\partial t} + \frac{\partial J}{\partial x} = 0
$$

<figure class="problem-figure" markdown>
![区間内の確率密度と境界を横切る確率流密度](../../assets/figures/quantum-mechanics/01_000-t1-light.svg#only-light)
![区間内の確率密度と境界を横切る確率流密度](../../assets/figures/quantum-mechanics/01_000-t1-dark.svg#only-dark)
</figure>

区間 $[x_1, x_2]$ の中で確率が増減した分は，境界 $x_1, x_2$ を出入りした確率の流れに等しくなります。

<aside class="rigor-note" data-summary="シュレーディンガー方程式から連続の式を導く" markdown>
$\rho = \Psi^*\Psi$ を時間で微分し，時間依存シュレーディンガー方程式とその複素共役の方程式 $-i\hbar\dfrac{\partial\Psi^*}{\partial t} = -\dfrac{\hbar^2}{2m}\dfrac{\partial^2\Psi^*}{\partial x^2} + V(x)\Psi^*$ を代入します。

$$
\begin{aligned}
\frac{\partial\rho}{\partial t} &= \frac{\partial\Psi^*}{\partial t}\Psi + \Psi^*\frac{\partial\Psi}{\partial t} \\
&= \frac{1}{i\hbar}\left[\left(\frac{\hbar^2}{2m}\frac{\partial^2\Psi^*}{\partial x^2} - V\Psi^*\right)\Psi + \Psi^*\left(-\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V\Psi\right)\right] \\
&= -\frac{\hbar}{2mi}\frac{\partial}{\partial x}\left(\Psi^*\frac{\partial\Psi}{\partial x} - \frac{\partial\Psi^*}{\partial x}\Psi\right)
\end{aligned}
$$

ポテンシャル $V(x)$ が実数なので $V(x)\Psi^*\Psi$ は打ち消し合い，括弧内を $J(x, t) = \dfrac{\hbar}{2mi}\left(\Psi^*\dfrac{\partial\Psi}{\partial x} - \dfrac{\partial\Psi^*}{\partial x}\Psi\right)$ とおけば連続の式が得られます。
</aside>

<div class="tb-box" data-title="シュレーディンガー方程式と確率の保存" markdown>
$$
\begin{aligned}
i\hbar\frac{\partial\Psi}{\partial t} &= \left(-\frac{\hbar^2}{2m}\frac{\partial^2}{\partial x^2} + V(x)\right)\Psi \\
\hat{H}\phi(x) &= E\phi(x) \\
\frac{\partial\rho}{\partial t} + \frac{\partial J}{\partial x} &= 0
\end{aligned}
$$

時間によらない $\hat{H}$ では $\Psi(x, t) = \phi(x)e^{-iEt/\hbar}$ が定常状態を与えます。
</div>

変数分離による一般解の作り方と確率保存の連続の式の導出は，次の2題で実際に手を動かして確かめます。

<div class="textbook-problems" markdown>
- [時間依存シュレーディンガー方程式](01_040.md)
- [確率保存と連続の式](01_050.md)
</div>

## 演算子・固有値・不確定性関係

前節で見たように，量子力学では位置 $\hat{x} = x$ や運動量 $\hat{p} = -i\hbar\dfrac{d}{dx}$ などの物理量が数値ではなく波動関数に作用する**演算子**になります。その結果，測定には古典力学にはない規則が現れます。

まず同じ状態 $\psi(x)$ でも測定ごとに結果がばらつくため，多数の測定の平均である**期待値** $\langle A\rangle$ と，ばらつきの指標である**分散** $(\Delta A)^2$ を次のように定義します。

$$
\begin{aligned}
\langle A\rangle &= \int_{-\infty}^{\infty} \psi^*(x)\hat{A}\psi(x)\,dx \\
(\Delta A)^2 &= \langle (\hat{A} - \langle A\rangle)^2\rangle = \langle \hat{A}^2\rangle - \langle A\rangle^2
\end{aligned}
$$

次に，実験で測られる値が必ず実数になるためには，物理量を表す演算子 $\hat{A}$ が次の**エルミート性**を満たす必要があります。

$$
\int_{-\infty}^{\infty} f^*(x)\bigl[\hat{A}g(x)\bigr]\,dx = \int_{-\infty}^{\infty} \bigl[\hat{A}f(x)\bigr]^* g(x)\,dx
$$

実際，エルミート演算子の固有値方程式 $\hat{A}\psi(x) = a\psi(x)$ を用いると，固有値 $a$ が必ず実数になることが数式からすぐに確かめられます。

$$
\begin{aligned}
\int_{-\infty}^{\infty} \psi^*(\hat{A}\psi)\,dx &= a\int_{-\infty}^{\infty} |\psi|^2\,dx \\
\int_{-\infty}^{\infty} (\hat{A}\psi)^*\psi\,dx &= a^*\int_{-\infty}^{\infty} |\psi|^2\,dx
\end{aligned}
$$

エルミート性より左辺が等しく，規格化条件から積分は $1$ なため $a = a^*$ となり $a$ は実数です。また異なる固有値 $a_1 \neq a_2$ の固有関数 $\psi_1, \psi_2$ についても同じように計算すると $(a_2 - a_1)\int \psi_1^*\psi_2\,dx = 0$ が得られ，互いに直交することが示せます。

さらに演算子どうしには，掛ける順番を変えると結果が異なるという特徴があります。位置 $\hat{x}$ と運動量 $\hat{p}$ の積を滑らかな関数 $f(x)$ に作用させて差をとってみます。

$$
\begin{aligned}
(\hat{x}\hat{p} - \hat{p}\hat{x})f(x) &= -i\hbar x\frac{df}{dx} + i\hbar\frac{d}{dx}\bigl(xf(x)\bigr) \\
&= -i\hbar x\frac{df}{dx} + i\hbar f(x) + i\hbar x\frac{df}{dx} \\
&= i\hbar f(x)
\end{aligned}
$$

この差 $[\hat{x}, \hat{p}] = \hat{x}\hat{p} - \hat{p}\hat{x} = i\hbar$ を**交換関係**と呼びます。

もし位置と運動量を同時に確定できる共通の状態 $\psi$ があるなら，演算子の順番を入れ替えても一致して $[\hat{x}, \hat{p}]\psi = 0$ になるはずです。

しかし実際には $i\hbar \neq 0$ であるため，位置の広がり $\Delta x$ を小さく抑え込むほど様々な波数 $k$ すなわち運動量 $p = \hbar k$ の平面波を重ねる必要が生じ，運動量の広がり $\Delta p$ が大きくなります。

<figure class="problem-figure" markdown>
![波動関数の広がりΔxの違いの比較](../../assets/figures/quantum-mechanics/01_000-t2-light.svg#only-light)
![波動関数の広がりΔxの違いの比較](../../assets/figures/quantum-mechanics/01_000-t2-dark.svg#only-dark)
</figure>

このトレードオフを定量的に表す式が**不確定性関係** $\Delta x\,\Delta p \ge \dfrac{\hbar}{2}$ です。

<aside class="rigor-note" data-summary="交換関係 [x, p] = iħ から不確定性関係を導く" markdown>
$\Delta\hat{x} = \hat{x} - \langle x\rangle$，$\Delta\hat{p} = \hat{p} - \langle p\rangle$ とおき，任意の実数 $\alpha$ に対して次の非負の積分を作ります。

$$
I(\alpha) = \int_{-\infty}^{\infty} \left|(\alpha\Delta\hat{x} - i\Delta\hat{p})\psi(x)\right|^2\,dx \ge 0
$$

$\Delta\hat{x}$ と $\Delta\hat{p}$ のエルミート性および $[\Delta\hat{x}, \Delta\hat{p}] = [\hat{x}, \hat{p}] = i\hbar$ を用いて展開すると，$\alpha$ についての2次式になります。

$$
I(\alpha) = (\Delta x)^2\alpha^2 + \hbar\alpha + (\Delta p)^2 \ge 0
$$

すべての実数 $\alpha$ で $I(\alpha) \ge 0$ となる判別式が $0$ 以下の条件より $\hbar^2 - 4(\Delta x)^2(\Delta p)^2 \le 0$ が成り立ち，$\Delta x\,\Delta p \ge \dfrac{\hbar}{2}$ が得られます。
</aside>

<div class="tb-box" data-title="物理量の演算子と交換関係・不確定性関係" markdown>
$$
\begin{aligned}
\langle A\rangle &= \int_{-\infty}^{\infty} \psi^*(x)\hat{A}\psi(x)\,dx \\
\hat{x} &= x \\
\hat{p} &= -i\hbar\frac{d}{dx} \\
[\hat{x}, \hat{p}] &= i\hbar \\
\Delta x\,\Delta p &\ge \frac{\hbar}{2}
\end{aligned}
$$
</div>

演算子や不確定性関係の基本計算は，次の問題で確認できます。

<div class="textbook-problems" markdown>
- [期待値と分散](01_020.md)
- [運動量演算子と交換関係](01_030.md)
- [エルミート演算子と固有値](01_060.md)
- [不確定性関係](01_070.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第2章 ブラケット記法と量子力学の描像](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第3章 1次元束縛問題](../03/00_textbook.md){ .related__link }</li>
<li markdown>[電流密度と連続の式【電磁気学】](../../02electromagnetism/04/04_010.md){ .related__link }</li>
</ul>
</section>
