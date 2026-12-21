---
type: textbook
---

# 相対論的量子力学の基本事項

第1章から第14章までは，原子や結晶の中の電子のように光速 $c$ に比べて十分ゆっくり動く粒子を，非相対論的なシュレーディンガー方程式で扱ってきました。そこではエネルギー $E = \dfrac{\boldsymbol{p}^2}{2m}$ が運動量の2次式であるため，時間に1階・空間に2階という非対称な形の方程式が成り立っています。

ところが粒子が光速に近づくと，時間と空間を対等に扱う特殊相対性理論の要請から，エネルギーと運動量の関係式 $E^2 = \boldsymbol{p}^2 c^2 + m^2 c^4$ を満たす波動方程式が必要になります。さらに静止エネルギー $mc^2$ 以上の高エネルギーでは粒子の生成や消滅も起こり得るため，1粒子の波動関数という前提そのものが問い直されます。

この章では相対論的量子力学の入口として**クライン・ゴルドン方程式**と**ディラック方程式**を導き，相対論の要請から粒子の**スピン**や反粒子，さらに質量ゼロの極限の性質がどのように現れるかを見ていきます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 波動関数とシュレーディンガー方程式](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第7章 スピンと2準位系](../07/00_textbook.md){ .related__link }</li>
<li markdown>[第9章 電磁場中の荷電粒子](../09/00_textbook.md){ .related__link }</li>
</ul>
</section>

## クライン・ゴルドン方程式と保存流の符号

質量 $m$ の自由粒子がもつ相対論的なエネルギーと運動量の関係 $E^2 = \boldsymbol{p}^2 c^2 + m^2 c^4$ に対し，第1章と同じ量子化の規則 $E \to i\hbar\dfrac{\partial}{\partial t}$ と $\boldsymbol{p} \to -i\hbar\boldsymbol{\nabla}$ を代入して波動関数 $\psi(\boldsymbol{r}, t)$ に作用させます。

左辺は $-\hbar^2 \dfrac{\partial^2\psi}{\partial t^2}$，右辺は $-\hbar^2 c^2 \boldsymbol{\nabla}^2\psi + m^2 c^4\psi$ となるため，両辺を $\hbar^2 c^2$ で割って左辺へ移し，ダランベール演算子 $\Box = \dfrac{1}{c^2}\dfrac{\partial^2}{\partial t^2} - \boldsymbol{\nabla}^2$ を用いると**クライン・ゴルドン方程式**が得られます。

$$
\left(\Box + \kappa^2\right)\psi(\boldsymbol{r}, t) = 0 \qquad \left(\kappa = \frac{mc}{\hbar}\right)
$$

ここで定数 $\kappa$ の逆数 $\dfrac{\hbar}{mc}$ はコンプトン波長とよばれる長さの尺度です。

次に，この方程式がどのような連続の式を満たすかを確かめます。元の方程式に左から $\psi^*$ を掛けた式から，複素共役をとった式に左から $\psi$ を掛けた式を引くと，実数の質量項 $\kappa^2\psi^*\psi$ がちょうど打ち消し合います。

$$
\frac{1}{c^2}\left(\psi^*\frac{\partial^2\psi}{\partial t^2} - \psi\frac{\partial^2\psi^*}{\partial t^2}\right) - \bigl(\psi^*\boldsymbol{\nabla}^2\psi - \psi\boldsymbol{\nabla}^2\psi^*\bigr) = 0
$$

積の微分を使うと前者は $\dfrac{\partial}{\partial t}\bigl(\psi^*\partial_t\psi - \psi\partial_t\psi^*\bigr)$，後者は $\boldsymbol{\nabla}\cdot\bigl(\psi^*\boldsymbol{\nabla}\psi - \psi\boldsymbol{\nabla}\psi^*\bigr)$ へまとまります。非相対論極限で第1章の確率流密度に一致するよう全体に $\dfrac{i\hbar}{2m}$ を掛けると，連続の式 $\dfrac{\partial\rho}{\partial t} + \boldsymbol{\nabla}\cdot\boldsymbol{j} = 0$ が成り立ちます。

<div class="tb-box" data-title="クライン・ゴルドン方程式と保存流" markdown>
$$
\left[\frac{1}{c^2}\frac{\partial^2}{\partial t^2} - \boldsymbol{\nabla}^2 + \left(\frac{mc}{\hbar}\right)^2\right]\psi = 0
$$

$$
\rho = \frac{i\hbar}{2mc^2}\left(\psi^*\frac{\partial\psi}{\partial t} - \psi\frac{\partial\psi^*}{\partial t}\right), \qquad \boldsymbol{j} = -\frac{i\hbar}{2m}\left(\psi^*\boldsymbol{\nabla}\psi - \psi\boldsymbol{\nabla}\psi^*\right)
$$

方程式が時間について2階微分であるため，保存密度 $\rho$ に波動関数の時間微分が含まれます。
</div>

ここで自由粒子の平面波解 $\psi(\boldsymbol{r}, t) = N e^{i(\boldsymbol{p}\cdot\boldsymbol{r} - Et)/\hbar}$ を代入して保存密度 $\rho$ を計算してみます。時間微分は $\partial_t\psi = -\dfrac{iE}{\hbar}\psi$ と $\partial_t\psi^* = \dfrac{iE}{\hbar}\psi^*$ になるため，次の結果が得られます。

$$
\rho = \frac{i\hbar}{2mc^2}\left(-\frac{2iE}{\hbar}|N|^2\right) = \frac{E}{mc^2}|N|^2
$$

相対論的分散関係 $E^2 = \boldsymbol{p}^2 c^2 + m^2 c^4$ は正の解だけでなく負のエネルギー解 $E = -\sqrt{\boldsymbol{p}^2 c^2 + m^2 c^4}$ も許すため，$E < 0$ の解では $\rho < 0$ となります。また 2階微分方程式なので初期時刻で $\psi$ と $\partial_t\psi$ を独立に選べば $\rho$ を任意に負にもでき，1粒子の確率密度としては解釈できません。

<figure class="problem-figure" markdown>
![相対論的エネルギー分散関係における正エネルギー枝と負エネルギー枝の比較](../../assets/figures/quantum-mechanics/15_000-t1-light.svg#only-light)
![相対論的エネルギー分散関係における正エネルギー枝と負エネルギー枝の比較](../../assets/figures/quantum-mechanics/15_000-t1-dark.svg#only-dark)
</figure>

後に第16章の場の量子論では，この $\rho$ を正負の粒子・反粒子の電荷密度として再解釈し，スピン $0$ の相対論的粒子を表す方程式として使います。

クライン・ゴルドン方程式の導出と保存流の計算は，次の2題で確認します。

<div class="textbook-problems" markdown>
- [クライン・ゴルドン方程式](15_010.md)
- [クライン・ゴルドン方程式の保存流](15_020.md)
</div>

## ディラック方程式とスピン 1/2

確率密度を非負の $\Psi^\dagger\Psi \ge 0$ に保つには，シュレーディンガー方程式と同じく時間について1階の微分方程式から出発する必要があります。時間と空間を対等に扱う相対論的対称性から，空間微分についても1階の方程式を仮定します。

$$
i\hbar\frac{\partial\Psi}{\partial t} = \left(c\sum_{j=x,y,z}\alpha_j\hat{p}_j + \beta mc^2\right)\Psi
$$

ここで $\alpha_x, \alpha_y, \alpha_z, \beta$ は時空に依らない定数係数であり，右辺がエルミートなハミルトニアンとなるためエルミートでなければなりません。

この1階の方程式が特殊相対性理論のエネルギー関係を満たすには，両辺に左から演算子 $i\hbar\dfrac{\partial}{\partial t}$ をもう一度作用させて得られる2階微分の式が，クライン・ゴルドン方程式に一致する必要があります。実際に右辺を2回掛けて展開すると次のようになります。

$$
-\hbar^2\frac{\partial^2\Psi}{\partial t^2} = \left[c^2\sum_i\alpha_i^2\hat{p}_i^2 + c^2\sum_{i<j}(\alpha_i\alpha_j + \alpha_j\alpha_i)\hat{p}_i\hat{p}_j + mc^3\sum_i(\alpha_i\beta + \beta\alpha_i)\hat{p}_i + \beta^2 m^2 c^4\right]\Psi
$$

クライン・ゴルドン方程式の右辺には異なる運動量成分の積 $\hat{p}_i\hat{p}_j$ も運動量の1次の項 $\hat{p}_i$ も存在しません。単なる複素数ではこれらをゼロにしつつ 2乗を $1$ にできないため，$\alpha_i$ と $\beta$ は互いに反交換する行列でなければならないことがわかります。

では行列の大きさは最低何行何列必要でしょうか。$\alpha_i = -\beta\alpha_i\beta$ のトレースをとると $\mathrm{Tr}\,\alpha_i = -\mathrm{Tr}(\beta^2\alpha_i) = -\mathrm{Tr}\,\alpha_i = 0$ となり，固有値 $\pm 1$ が同数ずつ並ぶため行列の次元は偶数に限られます。

ところが 2次行列では反交換する独立なエルミート行列は3個のパウリ行列 $\sigma_x, \sigma_y, \sigma_z$ までしかとれず，4個目の $\beta$ を置けません。そのため最小の表現は **4行4列の行列** となり，波動関数 $\Psi$ も4成分スピノルになります。

<div class="tb-box" data-title="ディラック方程式と反交換関係" markdown>
$$
i\hbar\frac{\partial\Psi}{\partial t} = \left(c\sum_{j=x,y,z}\alpha_j\hat{p}_j + \beta mc^2\right)\Psi
$$

$$
\alpha_i^2 = \beta^2 = 1, \qquad \alpha_i\alpha_j + \alpha_j\alpha_i = 0 \quad (i\neq j), \qquad \alpha_i\beta + \beta\alpha_i = 0
$$

係数を行列へ拡張したことで時間・空間ともに1階の方程式で相対論的分散関係が保たれます。
</div>

この4つの成分が物理的に何を表すかを見るため，運動量がゼロの静止系 $\hat{\boldsymbol{p}}\Psi = \boldsymbol{0}$ で定常解 $\Psi(t) = \Psi_0 e^{-iEt/\hbar}$ を探します。ディラック方程式は $E\Psi_0 = \beta mc^2\Psi_0$ すなわち $\beta\Psi_0 = \dfrac{E}{mc^2}\Psi_0$ に簡単化されます。

2行2列の単位行列 $I$ を使った標準表現を用います。

$$
\beta = \begin{pmatrix} I & 0 \\ 0 & -I \end{pmatrix}
$$

これを代入すると4成分 $\Psi_0 = (\psi_1, \psi_2, \psi_3, \psi_4)^T$ の方程式は成分ごとに分離し，固有値 $E = +mc^2$ と $E = -mc^2$ にそれぞれ2本ずつ独立な固有ベクトルが求まります。

$$
\Psi_0^{(1)} = \begin{pmatrix} 1 \\ 0 \\ 0 \\ 0 \end{pmatrix}, \quad \Psi_0^{(2)} = \begin{pmatrix} 0 \\ 1 \\ 0 \\ 0 \end{pmatrix} \quad (E = +mc^2), \qquad
\Psi_0^{(3)} = \begin{pmatrix} 0 \\ 0 \\ 1 \\ 0 \end{pmatrix}, \quad \Psi_0^{(4)} = \begin{pmatrix} 0 \\ 0 \\ 0 \\ 1 \end{pmatrix} \quad (E = -mc^2)
$$

正エネルギー $E = +mc^2$ の解が2重に縮退しているのは，相対論的な要請だけから導かれた粒子が内部に2状態の自由度，すなわち**スピン $1/2$** をもつことを示しています。一方，$E = -mc^2$ の2つの解は陽電子のような**反粒子**に対応します。

<figure class="problem-figure" markdown>
![静止系におけるディラック方程式の4つの解と2mc^2のエネルギーギャップ](../../assets/figures/quantum-mechanics/15_000-t2-light.svg#only-light)
![静止系におけるディラック方程式の4つの解と2mc^2のエネルギーギャップ](../../assets/figures/quantum-mechanics/15_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="静止系におけるディラック方程式の4解" markdown>
$$
\beta\Psi_0 = \frac{E}{mc^2}\Psi_0 \qquad \Longrightarrow \qquad E = \pm mc^2 \quad (\text{各 } 2 \text{ 重縮退})
$$

上位2成分が正エネルギー粒子の2つのスピン状態，下位2成分が負エネルギー状態の反粒子に対応します。
</div>

ディラック方程式の導出と静止系の4成分解は，次の2題で練習します。

<div class="textbook-problems" markdown>
- [ディラック方程式の導入](15_030.md)
- [ディラック方程式とスピン](15_040.md)
</div>

## 非相対論極限と質量ゼロのワイル方程式

最後に，ディラック方程式が光速より遅い極限と質量ゼロの極限でそれぞれどのような振る舞いを見せるかを確かめます。

まず電磁場 $(\phi, \boldsymbol{A})$ の中にある電荷 $q$ の粒子を考えます。第9章の最小結合に従って $\hat{\boldsymbol{p}}$ を運動量 $\boldsymbol{\Pi} = \hat{\boldsymbol{p}} - q\boldsymbol{A}$ で置き換え，標準表現を用います。

$$
\alpha_j = \begin{pmatrix} 0 & \sigma_j \\ \sigma_j & 0 \end{pmatrix}, \qquad \beta = \begin{pmatrix} I & 0 \\ 0 & -I \end{pmatrix}
$$

非相対論極限をとる準備として，4成分スピノルから静止エネルギーの振動因子を先に抜き出し，上位2成分 $\psi$ と下位2成分 $\chi$ に分けて次のように置きます。

$$
\Psi(\boldsymbol{r}, t) = \begin{pmatrix} \psi(\boldsymbol{r}, t) \\ \chi(\boldsymbol{r}, t) \end{pmatrix} e^{-imc^2 t/\hbar}
$$

これを電磁場中のディラック方程式に代入して指数因子 $e^{-imc^2 t/\hbar}$ を消去すると，$\psi$ の方程式では $mc^2\psi$ が打ち消し合う一方，$\chi$ の方程式では左辺の $mc^2\chi$ と右辺の $-mc^2\chi$ が合算されて $2mc^2\chi$ が残ります。

$$
i\hbar\frac{\partial\psi}{\partial t} = c(\boldsymbol{\sigma}\cdot\boldsymbol{\Pi})\chi + q\phi\psi, \qquad i\hbar\frac{\partial\chi}{\partial t} + 2mc^2\chi = c(\boldsymbol{\sigma}\cdot\boldsymbol{\Pi})\psi + q\phi\chi
$$

粒子の運動エネルギーやポテンシャル $q\phi$ が静止エネルギー $2mc^2$ よりずっと小さい非相対論極限では，$\chi$ の式から $i\hbar\partial_t\chi$ と $q\phi\chi$ を落とせます。その結果，下位成分は上位成分から次の通り表され，大きさの比は $O(v/c) \ll 1$ になります。

$$
\chi \simeq \frac{1}{2mc}(\boldsymbol{\sigma}\cdot\boldsymbol{\Pi})\psi
$$

これを $\psi$ の方程式へ代入すると次の式が得られます。

$$
i\hbar\frac{\partial\psi}{\partial t} = \left[\frac{1}{2m}(\boldsymbol{\sigma}\cdot\boldsymbol{\Pi})^2 + q\phi\right]\psi
$$

ここでパウリ行列の積 $(\boldsymbol{\sigma}\cdot\boldsymbol{\Pi})^2 = \boldsymbol{\Pi}^2 I + i\boldsymbol{\sigma}\cdot(\boldsymbol{\Pi}\times\boldsymbol{\Pi})$ を計算します。同じ演算子 $\hat{\boldsymbol{p}}\times\hat{\boldsymbol{p}}$ や $\boldsymbol{A}\times\boldsymbol{A}$ はゼロですが，$\hat{\boldsymbol{p}} = -i\hbar\boldsymbol{\nabla}$ と $\boldsymbol{A}(\boldsymbol{r})$ は交換しないため次の項が残り，磁場 $\boldsymbol{B}$ とスピンが結び付きます。

$$
\hat{\boldsymbol{p}}\times\boldsymbol{A} + \boldsymbol{A}\times\hat{\boldsymbol{p}} = -i\hbar(\boldsymbol{\nabla}\times\boldsymbol{A}) = -i\hbar\boldsymbol{B}
$$

<aside class="rigor-note" data-summary="パウリ行列の積と外積 \Pi x \Pi から磁場項が出る計算を確認する" markdown>
任意のベクトルまたは演算子 $\boldsymbol{a}$ についてパウリ行列の積公式 $\sigma_j\sigma_k = \delta_{jk}I + i\sum_l \varepsilon_{jkl}\sigma_l$ を使うと次が成り立ちます。

$$
(\boldsymbol{\sigma}\cdot\boldsymbol{a})^2 = \boldsymbol{a}^2 I + i\boldsymbol{\sigma}\cdot(\boldsymbol{a}\times\boldsymbol{a})
$$

$\boldsymbol{a} = \boldsymbol{\Pi} = \hat{\boldsymbol{p}} - q\boldsymbol{A}$ を代入すると $\boldsymbol{\Pi}\times\boldsymbol{\Pi} = -q(\hat{\boldsymbol{p}}\times\boldsymbol{A} + \boldsymbol{A}\times\hat{\boldsymbol{p}})$ となります。波動関数 $\psi$ への作用で $x$ 成分を確かめると次の通りです。

$$
\bigl[(\hat{\boldsymbol{p}}\times\boldsymbol{A} + \boldsymbol{A}\times\hat{\boldsymbol{p}})\psi\bigr]_x = -i\hbar\bigl[\partial_y(A_z\psi) - \partial_z(A_y\psi) + A_y\partial_z\psi - A_z\partial_y\psi\bigr] = -i\hbar(\boldsymbol{\nabla}\times\boldsymbol{A})_x\psi
$$

よって $\boldsymbol{\Pi}\times\boldsymbol{\Pi} = iq\hbar\boldsymbol{B}$ となり，$i\boldsymbol{\sigma}\cdot(iq\hbar\boldsymbol{B}) = -q\hbar\boldsymbol{\sigma}\cdot\boldsymbol{B}$ が得られます。
</aside>

こうして上位2成分 $\psi$ は**パウリ方程式**に従います。電子のスピン演算子 $\hat{\boldsymbol{S}} = \dfrac{\hbar}{2}\boldsymbol{\sigma}$ で書くと磁場項は $-\dfrac{q}{m}\hat{\boldsymbol{S}}\cdot\boldsymbol{B}$ となり，第7章・第9章で導入したスピン磁気モーメントの $g$ 因子がちょうど $g_s = 2$ であることが理論から自然に導かれます。

<div class="tb-box" data-title="非相対論極限のパウリ方程式と g 因子" markdown>
$$
i\hbar\frac{\partial\psi}{\partial t} = \left[\frac{1}{2m}(\hat{\boldsymbol{p}} - q\boldsymbol{A})^2 - \frac{q\hbar}{2m}\boldsymbol{\sigma}\cdot\boldsymbol{B} + q\phi\right]\psi
$$

ディラック方程式の非相対論極限をとると，第2項のスピンゼーマン項が自動的に現れ，$g_s = 2$ が導かれます。
</div>

一方，質量 $m = 0$ の極限では質量項 $\beta mc^2$ が消えるため，行列 $\alpha_j$ だけをブロック対角化した表現を選べます。

$$
\alpha_j = \begin{pmatrix} \sigma_j & 0 \\ 0 & -\sigma_j \end{pmatrix}, \qquad \Psi = \begin{pmatrix} \psi_{\text{R}} \\ \psi_{\text{L}} \end{pmatrix}
$$

すると上下2成分が混ざり合わなくなり，2成分ずつ独立した2本の**ワイル方程式**へ分かれます。

$$
i\hbar\frac{\partial\psi_{\text{R}}}{\partial t} = c(\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}})\psi_{\text{R}}, \qquad i\hbar\frac{\partial\psi_{\text{L}}}{\partial t} = -c(\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}})\psi_{\text{L}}
$$

質量のある粒子なら静止系に移って固定した $z$ 軸に対するスピン成分 $S_z$ で状態を分けられますが，質量ゼロの粒子は常に光速 $c$ で進むため静止系が存在しません。そこで外部の座標軸の代わりに，粒子自身の運動方向の単位ベクトル $\hat{\boldsymbol{p}}_{\text{unit}} = \dfrac{\boldsymbol{p}}{|\boldsymbol{p}|}$ に沿ったスピン成分を基準に選びます。

スピン $\hat{\boldsymbol{S}} = \dfrac{\hbar}{2}\boldsymbol{\sigma}$ を進行方向 $\hat{\boldsymbol{p}}_{\text{unit}}$ へ射影して $\hbar$ で割った無次元量 $h = \dfrac{\hat{\boldsymbol{S}}\cdot\hat{\boldsymbol{p}}_{\text{unit}}}{\hbar} = \dfrac{1}{2}\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}}_{\text{unit}}$ を**ヘリシティ**とよびます。進行方向を向く右ねじの回転が $h = +\dfrac{1}{2}$，逆向きの左ねじの回転が $h = -\dfrac{1}{2}$ です。

ワイル方程式に正エネルギー $E = c|\boldsymbol{p}|$ の平面波 $\psi_{\text{R},\text{L}} \propto e^{-i(Et - \boldsymbol{p}\cdot\boldsymbol{r})/\hbar}$ を代入すると，右巻き成分は $c|\boldsymbol{p}|\psi_{\text{R}} = c(\boldsymbol{\sigma}\cdot\boldsymbol{p})\psi_{\text{R}}$，左巻き成分は $c|\boldsymbol{p}|\psi_{\text{L}} = -c(\boldsymbol{\sigma}\cdot\boldsymbol{p})\psi_{\text{L}}$ を満たします。両辺を $c|\boldsymbol{p}|$ で割り $\dfrac{1}{2}$ を掛けると，$\psi_{\text{R}}$ と $\psi_{\text{L}}$ がそれぞれヘリシティ $+\dfrac{1}{2}$ と $-\dfrac{1}{2}$ の固有状態になることが確かめられます。

<figure class="problem-figure" markdown>
![ワイル粒子における右巻き成分と左巻き成分の運動量とスピンの向き](../../assets/figures/quantum-mechanics/15_000-t3-light.svg#only-light)
![ワイル粒子における右巻き成分と左巻き成分の運動量とスピンの向き](../../assets/figures/quantum-mechanics/15_000-t3-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="ワイル方程式とヘリシティ固有値" markdown>
$$
i\hbar\frac{\partial\psi_{\text{R}}}{\partial t} = c(\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}})\psi_{\text{R}}, \qquad i\hbar\frac{\partial\psi_{\text{L}}}{\partial t} = -c(\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}})\psi_{\text{L}}
$$

$$
\left(\frac{1}{2}\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}}_{\text{unit}}\right)\psi_{\text{R}} = +\frac{1}{2}\psi_{\text{R}}, \qquad \left(\frac{1}{2}\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}}_{\text{unit}}\right)\psi_{\text{L}} = -\frac{1}{2}\psi_{\text{L}}
$$

右巻き成分 $\psi_{\text{R}}$ はヘリシティ $+\dfrac{1}{2}$，左巻き成分 $\psi_{\text{L}}$ はヘリシティ $-\dfrac{1}{2}$ をもちます。
</div>

ディラック方程式の非相対論極限と質量ゼロ極限のワイル方程式は，最後の2題で計算して確かめます。

<div class="textbook-problems" markdown>
- [ディラック方程式の非相対論極限](15_050.md)
- [ワイル方程式](15_060.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第7章 スピンと2準位系](../07/00_textbook.md){ .related__link }</li>
<li markdown>[第9章 電磁場中の荷電粒子](../09/00_textbook.md){ .related__link }</li>
<li markdown>[第16章 場の量子論入口](../16/00_textbook.md){ .related__link }</li>
</ul>
</section>
