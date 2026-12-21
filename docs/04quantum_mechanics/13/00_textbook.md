---
type: textbook
---

# 電磁場の量子化の基本事項

第10章では時間に依存する外部摂動によって原子が準位間を遷移する仕組みを扱いましたが，そこでの電磁場は古典的な波として外から与えるものでした。この扱いでは光の吸収や誘導放出は説明できても，外部に光がまったくない真空中で励起状態の原子がひとりでに光を放つ**自然放出**を導けません。

原子と光がやり取りするエネルギーを対等に扱うには，電磁場そのものを量子力学の系として書き直す必要があります。空間に広がる電磁場も，周期的な箱の中で平面波のモードへ分解すると，各モードの振幅が第5章で学んだ1次元**調和振動子**とまったく同じ方程式に従います。

この章では古典電磁場のモード展開と**クーロンゲージ**による横波条件から出発し，各モードの正準量子化によって**光子数状態**を構成したうえで，最小結合を通じた光と物質の相互作用と遷移行列要素の導出までを順に追います。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第5章 調和振動子](../05/00_textbook.md){ .related__link }</li>
<li markdown>[第9章 電磁場中の荷電粒子](../09/00_textbook.md){ .related__link }</li>
<li markdown>[第10章 摂動論・変分法・WKB近似](../10/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 古典電磁場のモード展開とクーロンゲージ

電荷密度も電流密度もない自由空間では，スカラーポテンシャルを $\phi = 0$ と選べば，ベクトルポテンシャル $\boldsymbol{A}(\boldsymbol{r}, t)$ は次の波動方程式に従います。

$$
\nabla^2 \boldsymbol{A} - \frac{1}{c^2}\frac{\partial^2 \boldsymbol{A}}{\partial t^2} = 0
$$

離散的なモードの組を扱いやすくするため，一辺の長さが $L$ の立方体領域に周期境界条件を課し，$\boldsymbol{k} \neq \boldsymbol{0}$ の放射モードを波数ベクトル $\boldsymbol{k}$ の平面波で展開します。

$$
\boldsymbol{A}(\boldsymbol{r}, t) = \sum_{\boldsymbol{k}} \boldsymbol{\mathcal{A}}_{\boldsymbol{k}}(t) e^{i\boldsymbol{k}\cdot\boldsymbol{r}}
$$

この展開を波動方程式へ代入すると，$\nabla^2 e^{i\boldsymbol{k}\cdot\boldsymbol{r}} = -k^2 e^{i\boldsymbol{k}\cdot\boldsymbol{r}}$ となるため，異なる波数の成分どうしは混ざらず，各モードの振幅 $\boldsymbol{\mathcal{A}}_{\boldsymbol{k}}(t)$ が独立な単振動の方程式を満たします。

$$
\frac{d^2 \boldsymbol{\mathcal{A}}_{\boldsymbol{k}}(t)}{dt^2} + \omega_{\boldsymbol{k}}^2 \boldsymbol{\mathcal{A}}_{\boldsymbol{k}}(t) = 0 \qquad (\omega_{\boldsymbol{k}} = ck = c|\boldsymbol{k}|)
$$

ここで実測されるベクトルポテンシャルは実数 $\boldsymbol{A} = \boldsymbol{A}^*$ でなければなりません。右辺の複素共役をとって和の変数 $\boldsymbol{k}$ を $-\boldsymbol{k}$ へ読み替えると，対になるモードの間に実数条件 $\boldsymbol{\mathcal{A}}_{\boldsymbol{k}}(t) = \boldsymbol{\mathcal{A}}_{-\boldsymbol{k}}^*(t)$ が課されます。

さらに第9章で見た通り，ベクトルポテンシャルには電場と磁場を変えないゲージ変換の自由度が残っています。物理的な自由度だけを抜き出して量子化するため，次の**クーロンゲージ**条件を課します。

$$
\boldsymbol{\nabla}\cdot\boldsymbol{A}(\boldsymbol{r}, t) = 0
$$

平面波展開でこの条件を直接微分すると，発散は $i\boldsymbol{k}\cdot\boldsymbol{\mathcal{A}}_{\boldsymbol{k}}$ に比例するため，進行方向 $\boldsymbol{k}$ に垂直な成分だけが残ります。

そこで各波数 $\boldsymbol{k}$ に対して互いに直交する2つの単位実偏極ベクトル $\boldsymbol{\epsilon}_{\boldsymbol{k}, \lambda}$ を選び，実数条件 $\boldsymbol{\mathcal{A}}_{-\boldsymbol{k}} = \boldsymbol{\mathcal{A}}_{\boldsymbol{k}}^*$ も見やすい形へまとめます。

<div class="tb-box" data-title="クーロンゲージによるモード展開と偏極条件" markdown>
$$
\boldsymbol{A}(\boldsymbol{r}, t) = \sum_{\boldsymbol{k}}\sum_{\lambda=1}^{2} C_{\boldsymbol{k}}\Bigl(a_{\boldsymbol{k},\lambda}(t)\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}e^{i\boldsymbol{k}\cdot\boldsymbol{r}} + a_{\boldsymbol{k},\lambda}^*(t)\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}e^{-i\boldsymbol{k}\cdot\boldsymbol{r}}\Bigr)
$$

$$
\boldsymbol{k}\cdot\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda} = 0, \qquad \boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}\cdot\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda'} = \delta_{\lambda,\lambda'}, \qquad \boldsymbol{\epsilon}_{-\boldsymbol{k},\lambda} = \boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}
$$

クーロンゲージのもとでは進行方向に沿う縦波成分が消え，各波数 $\boldsymbol{k}$ ごとに2つの独立な偏極状態 $\lambda = 1, 2$ だけが残ります。
</div>

この展開式から電場 $\boldsymbol{E} = -\dfrac{\partial\boldsymbol{A}}{\partial t}$ と磁場 $\boldsymbol{B} = \boldsymbol{\nabla}\times\boldsymbol{A}$ を計算すると，各モード $\boldsymbol{k}, \lambda$ の電場と磁場は次の向きをもちます。

$$
\boldsymbol{E}_{\boldsymbol{k},\lambda} \propto \boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}, \qquad \boldsymbol{B}_{\boldsymbol{k},\lambda} \propto \boldsymbol{k}\times\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}
$$

したがって $\boldsymbol{k}\cdot\boldsymbol{E}_{\boldsymbol{k},\lambda} = 0$ であり，外積の性質から $\boldsymbol{k}\cdot\boldsymbol{B}_{\boldsymbol{k},\lambda} = 0$ も同時に成り立ちます。電磁波が進行方向に垂直に振動する横波である性質が，この展開にそのまま表れています。

<figure class="problem-figure" markdown>
![クーロンゲージの横波モードにおける波数ベクトル・電場・磁場の直交関係](../../assets/figures/quantum-mechanics/13_000-t1-light.svg#only-light)
![クーロンゲージの横波モードにおける波数ベクトル・電場・磁場の直交関係](../../assets/figures/quantum-mechanics/13_000-t1-dark.svg#only-dark)
</figure>

モード展開とクーロンゲージによる横波条件の導出は，次の2題で手を動かして確かめます。

<div class="textbook-problems" markdown>
- [古典電磁場のモード展開](13_010.md)
- [クーロンゲージと横波条件](13_020.md)
</div>

## 正準量子化と光子数状態

各モードの複素振幅 $a_{\boldsymbol{k},\lambda}(t)$ は角振動数 $\omega_{\boldsymbol{k}}$ の調和振動子と同じ時間変化をするため，第5章の昇降演算子と同様に，これらを消滅演算子 $\hat{a}_{\boldsymbol{k},\lambda}$ と生成演算子 $\hat{a}_{\boldsymbol{k},\lambda}^\dagger$ へ置き換えて電磁場を**正準量子化**します。

$$
[\hat{a}_{\boldsymbol{k},\lambda}, \hat{a}_{\boldsymbol{k}',\lambda'}^\dagger] = \delta_{\boldsymbol{k},\boldsymbol{k}'}\delta_{\lambda,\lambda'}, \qquad [\hat{a}_{\boldsymbol{k},\lambda}, \hat{a}_{\boldsymbol{k}',\lambda'}] = [\hat{a}_{\boldsymbol{k},\lambda}^\dagger, \hat{a}_{\boldsymbol{k}',\lambda'}^\dagger] = 0
$$

古典調和振動子の係数とエネルギーの対応に合わせて電場・磁場の展開係数を $C_{\boldsymbol{k}} = \sqrt{\dfrac{\hbar\omega_{\boldsymbol{k}}}{2\epsilon_0 L^3}}$ とおくと，電場演算子 $\hat{\boldsymbol{E}}(\boldsymbol{r})$ と磁場演算子 $\hat{\boldsymbol{B}}(\boldsymbol{r})$ が得られます。

$$
\begin{aligned}
\hat{\boldsymbol{E}}(\boldsymbol{r}) &= i\sum_{\boldsymbol{k},\lambda} C_{\boldsymbol{k}}\Bigl(\hat{a}_{\boldsymbol{k},\lambda}\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}e^{i\boldsymbol{k}\cdot\boldsymbol{r}} - \hat{a}_{\boldsymbol{k},\lambda}^\dagger\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}e^{-i\boldsymbol{k}\cdot\boldsymbol{r}}\Bigr) \\
\hat{\boldsymbol{B}}(\boldsymbol{r}) &= i\sum_{\boldsymbol{k},\lambda} \frac{C_{\boldsymbol{k}}}{c}\Bigl(\hat{a}_{\boldsymbol{k},\lambda}(\boldsymbol{n}_{\boldsymbol{k}}\times\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda})e^{i\boldsymbol{k}\cdot\boldsymbol{r}} - \hat{a}_{\boldsymbol{k},\lambda}^\dagger(\boldsymbol{n}_{\boldsymbol{k}}\times\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda})e^{-i\boldsymbol{k}\cdot\boldsymbol{r}}\Bigr)
\end{aligned}
$$

ここで $\boldsymbol{n}_{\boldsymbol{k}} = \dfrac{\boldsymbol{k}}{k}$ は進行方向の単位ベクトルです。これらを電磁場全体のエネルギーの積分へ代入します。

$$
\hat{H} = \frac{1}{2}\int_V \left(\epsilon_0\hat{\boldsymbol{E}}^2 + \frac{1}{\mu_0}\hat{\boldsymbol{B}}^2\right)dV
$$

平面波の直交性 $\int_V e^{i(\boldsymbol{k}-\boldsymbol{k}')\cdot\boldsymbol{r}}\,dV = L^3\delta_{\boldsymbol{k},\boldsymbol{k}'}$ を使うと異なる波数どうしが整理され，$\hat{\boldsymbol{E}}^2$ の計算で現れる $\hat{a}_{\boldsymbol{k},\lambda}\hat{a}_{-\boldsymbol{k},\lambda}$ のような非対角項も，$\hat{\boldsymbol{B}}^2$ 側の符号が逆になる項と打ち消し合います。

さらに交換関係を使って $\hat{a}_{\boldsymbol{k},\lambda}\hat{a}_{\boldsymbol{k},\lambda}^\dagger = \hat{a}_{\boldsymbol{k},\lambda}^\dagger\hat{a}_{\boldsymbol{k},\lambda} + 1$ と並べ替えると，全体のハミルトニアンは各モードの調和振動子の和にまとまります。

<aside class="rigor-note" data-summary="電場と磁場の空間積分で交差項が打ち消し合う計算を確認する" markdown>
$\hat{\boldsymbol{E}}^2$ を空間積分すると，$e^{i(\boldsymbol{k}+\boldsymbol{k}')\cdot\boldsymbol{r}}$ の項から $\boldsymbol{k}' = -\boldsymbol{k}$ が残り，次のようにまとまります。

$$
\int_V \hat{\boldsymbol{E}}^2\,dV = L^3\sum_{\boldsymbol{k},\lambda} C_{\boldsymbol{k}}^2\Bigl(\hat{a}_{\boldsymbol{k},\lambda}\hat{a}_{\boldsymbol{k},\lambda}^\dagger + \hat{a}_{\boldsymbol{k},\lambda}^\dagger\hat{a}_{\boldsymbol{k},\lambda} - \hat{a}_{\boldsymbol{k},\lambda}\hat{a}_{-\boldsymbol{k},\lambda} - \hat{a}_{\boldsymbol{k},\lambda}^\dagger\hat{a}_{-\boldsymbol{k},\lambda}^\dagger\Bigr)
$$

一方 $\hat{\boldsymbol{B}}^2$ では $\boldsymbol{n}_{-\boldsymbol{k}} = -\boldsymbol{n}_{\boldsymbol{k}}$ となるため，$\boldsymbol{k}' = -\boldsymbol{k}$ の外積内積 $(\boldsymbol{n}_{\boldsymbol{k}}\times\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda})\cdot(\boldsymbol{n}_{-\boldsymbol{k}}\times\boldsymbol{\epsilon}_{-\boldsymbol{k},\lambda}) = -1$ から後ろ2項の符号が逆になります。

$$
\int_V \hat{\boldsymbol{B}}^2\,dV = \frac{L^3}{c^2}\sum_{\boldsymbol{k},\lambda} C_{\boldsymbol{k}}^2\Bigl(\hat{a}_{\boldsymbol{k},\lambda}\hat{a}_{\boldsymbol{k},\lambda}^\dagger + \hat{a}_{\boldsymbol{k},\lambda}^\dagger\hat{a}_{\boldsymbol{k},\lambda} + \hat{a}_{\boldsymbol{k},\lambda}\hat{a}_{-\boldsymbol{k},\lambda} + \hat{a}_{\boldsymbol{k},\lambda}^\dagger\hat{a}_{-\boldsymbol{k},\lambda}^\dagger\Bigr)
$$

$c^2 = \dfrac{1}{\epsilon_0\mu_0}$ を用いて $\epsilon_0\hat{\boldsymbol{E}}^2 + \dfrac{1}{\mu_0}\hat{\boldsymbol{B}}^2$ を足し合わせると後ろ2項が消え，係数 $C_{\boldsymbol{k}}^2 = \dfrac{\hbar\omega_{\boldsymbol{k}}}{2\epsilon_0 L^3}$ から目的のハミルトニアンが得られます。

$$
\hat{H} = \sum_{\boldsymbol{k},\lambda}\hbar\omega_{\boldsymbol{k}}\left(\hat{a}_{\boldsymbol{k},\lambda}^\dagger\hat{a}_{\boldsymbol{k},\lambda} + \frac{1}{2}\right)
$$
</aside>

<div class="tb-box" data-title="量子化された電磁場のハミルトニアン" markdown>
$$
\hat{H} = \sum_{\boldsymbol{k},\lambda}\hbar\omega_{\boldsymbol{k}}\left(\hat{N}_{\boldsymbol{k},\lambda} + \frac{1}{2}\right), \qquad \hat{N}_{\boldsymbol{k},\lambda} = \hat{a}_{\boldsymbol{k},\lambda}^\dagger\hat{a}_{\boldsymbol{k},\lambda}
$$

各モードのエネルギーは $\hbar\omega_{\boldsymbol{k}}$ 刻みで増減するため，モード内の励起1単位をエネルギー $\hbar\omega_{\boldsymbol{k}}$ の**光子**とみなせます。
</div>

ここで特定の1つのモード $(\boldsymbol{k}, \lambda)$ に着目し，光子数演算子 $\hat{N} = \hat{a}^\dagger\hat{a}$ の固有状態 $\hat{N}|n\rangle = n|n\rangle$ を調べます。これを**光子数状態**といいます。

交換関係 $[\hat{a}, \hat{a}^\dagger] = 1$ を用いて交換子を計算すると，$[\hat{N}, \hat{a}] = -\hat{a}$ および $[\hat{N}, \hat{a}^\dagger] = \hat{a}^\dagger$ が成り立ちます。したがって $\hat{a}^\dagger|n\rangle$ に左から $\hat{N}$ を作用させると固有値は $n + 1$ へ上がり，$\hat{a}|n\rangle$ では $n - 1$ へ下がります。

$$
\hat{N}(\hat{a}^\dagger|n\rangle) = (\hat{a}^\dagger\hat{N} + \hat{a}^\dagger)|n\rangle = (n + 1)\hat{a}^\dagger|n\rangle, \qquad \hat{N}(\hat{a}|n\rangle) = (n - 1)\hat{a}|n\rangle
$$

規格化条件 $\langle n|\hat{a}\hat{a}^\dagger|n\rangle = \langle n|(\hat{N} + 1)|n\rangle = n + 1$ と $\langle n|\hat{a}^\dagger\hat{a}|n\rangle = n$ から位相を実数にとれば，生成・消滅演算子の作用が定まります。

<div class="tb-box" data-title="光子数状態と生成・消滅演算子の作用" markdown>
$$
\hat{a}^\dagger|n\rangle = \sqrt{n + 1}\,|n + 1\rangle, \qquad \hat{a}|n\rangle = \sqrt{n}\,|n - 1\rangle \qquad (\hat{a}|0\rangle = 0)
$$

$$
\hat{H}|n\rangle = \hbar\omega_{\boldsymbol{k}}\left(n + \frac{1}{2}\right)|n\rangle \qquad (n = 0, 1, 2, \dots)
$$

光子が1個もない真空状態 $|0\rangle$ にも各モードあたり $\dfrac{1}{2}\hbar\omega_{\boldsymbol{k}}$ の零点エネルギーが残ります。
</div>

具体例として，光子の個数 $n$ が確定した状態 $|n\rangle$ で電場を測定したときの結果を確かめてみます。電場演算子 $\hat{\boldsymbol{E}}$ は $\hat{a}$ と $\hat{a}^\dagger$ の1次式なので，$|n\rangle$ へ作用させると $|n-1\rangle$ と $|n+1\rangle$ の重ね合わせへ移り，元の $|n\rangle$ と直交します。

そのため任意の光子数状態において電場の期待値は $\langle n|\hat{\boldsymbol{E}}|n\rangle = 0$ となり，古典波のような平均電場の振動は見えません。

一方で2乗平均 $\langle n|\hat{\boldsymbol{E}}^2|n\rangle$ には $\hat{a}\hat{a}^\dagger + \hat{a}^\dagger\hat{a} = 2\hat{N} + 1$ が残るため，真空 $n = 0$ でも $0$ でない揺らぎが残ります。古典的な波のように平均電場が振動する状態をつくるには，異なる光子数 $n$ を重ね合わせた第5章のコヒーレント状態が必要になります。

<figure class="problem-figure" markdown>
![単一モードの光子数梯子と光子数状態における電場の期待値・揺らぎ](../../assets/figures/quantum-mechanics/13_000-t2-light.svg#only-light)
![単一モードの光子数梯子と光子数状態における電場の期待値・揺らぎ](../../assets/figures/quantum-mechanics/13_000-t2-dark.svg#only-dark)
</figure>

電磁場の正準量子化と光子数状態の性質は，次の2題で計算して確かめます。

<div class="textbook-problems" markdown>
- [電磁場の正準量子化](13_030.md)
- [光子数状態](13_040.md)
</div>

## 光と物質の相互作用と遷移過程

量子化された電磁場と質量 $m$，電荷 $q$ の荷電粒子が相互作用する系では，第9章の最小結合に従って運動量演算子 $\hat{\boldsymbol{p}}$ を $\hat{\boldsymbol{p}} - q\hat{\boldsymbol{A}}(\boldsymbol{r})$ で置き換え，自由場のハミルトニアン $\hat{H}_{\text{rad}}$ を加えます。

$$
\hat{H} = \frac{1}{2m}\bigl(\hat{\boldsymbol{p}} - q\hat{\boldsymbol{A}}(\boldsymbol{r})\bigr)^2 + V(\boldsymbol{r}) + \hat{H}_{\text{rad}}
$$

2乗を展開すると $\hat{\boldsymbol{p}}\cdot\hat{\boldsymbol{A}}$ と $\hat{\boldsymbol{A}}\cdot\hat{\boldsymbol{p}}$ の2つの交差項が現れますが，任意の波動関数 $\psi(\boldsymbol{r})$ に作用させると次の積の微分が得られます。

$$
\hat{\boldsymbol{p}}\cdot(\hat{\boldsymbol{A}}\psi) = -i\hbar(\boldsymbol{\nabla}\cdot\hat{\boldsymbol{A}})\psi + \hat{\boldsymbol{A}}\cdot(\hat{\boldsymbol{p}}\psi)
$$

クーロンゲージ $\boldsymbol{\nabla}\cdot\hat{\boldsymbol{A}} = 0$ より第1項が消えるため，$\hat{\boldsymbol{p}}$ と $\hat{\boldsymbol{A}}$ は交換し，2つの項をまとめて $-2q\hat{\boldsymbol{A}}\cdot\hat{\boldsymbol{p}}$ と書けます。電磁場が弱く $q^2\hat{\boldsymbol{A}}^2$ の項を無視できるとき，粒子と場の1次相互作用 $\hat{H}_{\text{int}}$ が取り出せます。

<div class="tb-box" data-title="最小結合による光と物質の1次相互作用" markdown>
$$
\hat{H}_{\text{int}} = -\frac{q}{m}\hat{\boldsymbol{A}}(\boldsymbol{r})\cdot\hat{\boldsymbol{p}}, \qquad \hat{\boldsymbol{A}}(\boldsymbol{r}) = \sum_{\boldsymbol{k},\lambda}\sqrt{\frac{\hbar}{2\epsilon_0\omega_{\boldsymbol{k}}L^3}}\Bigl(\hat{a}_{\boldsymbol{k},\lambda}\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}e^{i\boldsymbol{k}\cdot\boldsymbol{r}} + \hat{a}_{\boldsymbol{k},\lambda}^\dagger\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}e^{-i\boldsymbol{k}\cdot\boldsymbol{r}}\Bigr)
$$

ベクトルポテンシャル $\hat{\boldsymbol{A}}$ が生成・消滅演算子の1次式であるため，$\hat{H}_{\text{int}}$ は光子の数を1個だけ増減させる過程を担います。
</div>

ここで具体的な遷移過程として，物質が初期状態 $|i\rangle$ から最終状態 $|f\rangle$ へ移り，同時にモード $\boldsymbol{k}, \lambda$ の光子が $n$ 個から $n - 1$ 個へ減る1光子吸収過程 $|i, n\rangle \to |f, n-1\rangle$ を計算してみます。

$\hat{H}_{\text{int}}$ を $|i, n\rangle$ に作用させると，生成演算子 $\hat{a}_{\boldsymbol{k}',\lambda'}^\dagger$ を含む項は光子数を $n + 1$ 個に増やして $\langle n-1|$ と直交するため消えます。消滅演算子 $\hat{a}_{\boldsymbol{k}',\lambda'}$ を含む項だけが $\langle n-1|\hat{a}_{\boldsymbol{k}',\lambda'}|n\rangle = \sqrt{n}\,\delta_{\boldsymbol{k},\boldsymbol{k}'}\delta_{\lambda,\lambda'}$ として生き残り，和が単一のモード $\boldsymbol{k}, \lambda$ へ絞られます。

$$
\langle f, n-1 | \hat{H}_{\text{int}} | i, n \rangle = -\frac{q}{m}\sqrt{\frac{\hbar n}{2\epsilon_0\omega_{\boldsymbol{k}}L^3}}\,\langle f | e^{i\boldsymbol{k}\cdot\boldsymbol{r}}\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}\cdot\hat{\boldsymbol{p}} | i \rangle
$$

可視光などの光学遷移では，波長 $\lambda \sim 500\,\text{nm}$ が原子の広がり $a_0 \sim 0.1\,\text{nm}$ よりはるかに長いため，原子内で $\boldsymbol{k}\cdot\boldsymbol{r} \ll 1$ が成り立ちます。このとき $e^{i\boldsymbol{k}\cdot\boldsymbol{r}} \approx 1$ とおく**長波長近似**が使え，行列要素は運動量期待値 $\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}\cdot\langle f|\hat{\boldsymbol{p}}|i\rangle$ だけに簡単化されます。

同様に，光子を1個増やす放出過程 $|i, n\rangle \to |f, n+1\rangle$ では生成演算子の行列要素 $\langle n+1|\hat{a}_{\boldsymbol{k},\lambda}^\dagger|n\rangle = \sqrt{n+1}$ が掛かります。

$$
\langle f, n+1 | \hat{H}_{\text{int}} | i, n \rangle \approx -\frac{q}{m}\sqrt{\frac{\hbar(n+1)}{2\epsilon_0\omega_{\boldsymbol{k}}L^3}}\,\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}\cdot\langle f | \hat{\boldsymbol{p}} | i \rangle
$$

フェルミの黄金律で遷移確率を求めると行列要素の2乗に比例するため，放出率は $n + 1$ に比例します。右辺の $n$ の項が既にある光子に誘発される**誘導放出**に対応し，$n = 0$ の真空状態でも残る定数 $1$ の項が，場の量子化によって初めて導かれる**自然放出**に対応します。

<figure class="problem-figure" markdown>
![1光子吸収過程と自然放出を含む1光子放出過程の遷移振幅の比較](../../assets/figures/quantum-mechanics/13_000-t3-light.svg#only-light)
![1光子吸収過程と自然放出を含む1光子放出過程の遷移振幅の比較](../../assets/figures/quantum-mechanics/13_000-t3-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="長波長近似での1光子吸収・放出行列要素" markdown>
$$
\begin{aligned}
\langle f, n-1 | \hat{H}_{\text{int}} | i, n \rangle &\approx -\frac{q}{m}\sqrt{\frac{\hbar n}{2\epsilon_0\omega_{\boldsymbol{k}}L^3}}\,\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}\cdot\langle f | \hat{\boldsymbol{p}} | i \rangle \\
\langle f, n+1 | \hat{H}_{\text{int}} | i, n \rangle &\approx -\frac{q}{m}\sqrt{\frac{\hbar(n+1)}{2\epsilon_0\omega_{\boldsymbol{k}}L^3}}\,\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}\cdot\langle f | \hat{\boldsymbol{p}} | i \rangle
\end{aligned}
$$

長波長近似のもとでは，吸収の確率は $n$ に，放出の確率は誘導放出の $n$ と自然放出の $1$ を合わせた $n + 1$ に比例します。
</div>

光と物質の相互作用ハミルトニアンの展開と1光子遷移行列要素の計算は，最後の問題で確かめます。

<div class="textbook-problems" markdown>
- [光と物質の相互作用](13_050.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第16章 場の量子論入口](../16/00_textbook.md){ .related__link }</li>
<li markdown>[共振器の中の原子と光子【量子力学・総合問題】](../17/17_910.md){ .related__link }</li>
</ul>
</section>
