---
type: textbook
---

# 加法定理と三角関数の合成の基本事項

<section class="related related--prereq" markdown>

## 前提とする基本事項

* [一般角と三角関数の基本性質の基本事項](../02/00_textbook.md)
* [複素数と高次方程式の基本事項](../../20hs_algebra_integers/05/00_textbook.md)

</section>

異なる $2$ つの角 $\alpha$ と $\beta$ を足し引きした角の三角関数を，それぞれの角の三角関数の積や和に分解する関係が**加法定理**です。
この定理を $1$ 本導いておくと，$2$ 倍角や半角の公式，三角関数の合成，さらに積和や和積の公式までをすべて同じ出発点から組み立てることができます。
本章では，単位円上の距離から加法定理を導き，種々の変形公式と波動や複素指数関数とのつながりまでを整理します。

---

## 加法定理と倍角・半角・和積の公式

単位円上で角 $\alpha$ と $\beta$ に対応する $2$ 点 $P(\cos\alpha, \sin\alpha)$，$Q(\cos\beta, \sin\beta)$ の距離の $2$ 乗 $PQ^2$ を計算します。
座標の差から計算した式と，$\triangle OPQ$ の角 $\alpha - \beta$ に余弦定理を使った式を比べると，余弦の加法定理 $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$ が現れます。

![単位円上の2点P, Qの距離と余弦の加法定理](../../assets/figures/hs-trig-exp-log/03_000-t1-light.svg#only-light){ .figure-svg }
![単位円上の2点P, Qの距離と余弦の加法定理](../../assets/figures/hs-trig-exp-log/03_000-t1-dark.svg#only-dark){ .figure-svg }

ここで $\beta$ を $-\beta$ や $\dfrac{\pi}{2} - \alpha$ で置き換えると，正弦・余弦・正接の加法定理がそろいます。

<div class="tb-box" data-title="三角関数の加法定理" markdown>

$$
\begin{aligned}
\sin(\alpha \pm \beta) &= \sin\alpha\cos\beta \pm \cos\alpha\sin\beta \\
\cos(\alpha \pm \beta) &= \cos\alpha\cos\beta \mp \sin\alpha\sin\beta \\
\tan(\alpha \pm \beta) &= \frac{\tan\alpha \pm \tan\beta}{1 \mp \tan\alpha\tan\beta}
\end{aligned}
$$

</div>

さらに $\beta = \alpha$ とおけば $2$ 倍角の公式 $\sin 2\alpha = 2\sin\alpha\cos\alpha$ や $\cos 2\alpha = 1 - 2\sin^2\alpha$ が導かれ，$2$ 乗の式を $1$ 次式へ落とす半角の公式へつながります。
また，加法定理の和と差をとることで，積を和に直す積和の公式と，和を積に直す和積の公式を作ることができます。

---

## 三角関数の合成

$a\sin\theta + b\cos\theta$ のように同じ角をもつ正弦と余弦の $1$ 次結合は，係数 $(a, b)$ を座標平面上の点としてとらえると $1$ つの正弦関数へまとめることができます。
原点から点 $(a, b)$ までの距離を $r = \sqrt{a^2 + b^2}$，動径が $x$ 軸の正の向きとなす角を $\alpha$ とおけば，$\cos\alpha = \dfrac{a}{r}$ かつ $\sin\alpha = \dfrac{b}{r}$ となります。

![座標点 (a, b) を用いた三角関数の合成](../../assets/figures/hs-trig-exp-log/03_000-t2-light.svg#only-light){ .figure-svg }
![座標点 (a, b) を用いた三角関数の合成](../../assets/figures/hs-trig-exp-log/03_000-t2-dark.svg#only-dark){ .figure-svg }

<div class="tb-box" data-title="三角関数の合成公式" markdown>

* $a$ と $b$ の少なくとも一方が $0$ でないとき，$r = \sqrt{a^2 + b^2}$ および $\cos\alpha = \dfrac{a}{r},\; \sin\alpha = \dfrac{b}{r}$ を満たす角 $\alpha$ を用いて次が成り立ちます。

$$
a\sin\theta + b\cos\theta = \sqrt{a^2 + b^2}\sin(\theta + \alpha)
$$

</div>

この式を使うと，$\sin\theta$ と $\cos\theta$ が混ざった方程式や最大値・最小値の問題を，前章で扱った $1$ つの正弦関数の問題へ書き換えることができます。
物理の波の重ね合わせでも，位相のずれた $2$ つの同じ振動数の波を合成して振幅と位相のずれを求めるときに同じ計算を使います。

---

## 複素指数関数とのつながり

高校では単位円上の距離と回転から加法定理を導きますが，大学数学の複素解析や物理学では**オイラーの公式** $e^{i\theta} = \cos\theta + i\sin\theta$ を土台にして加法定理を見直します。
指数関数の積の法則を使うと，角の足し算が複素数の掛け算そのものに対応することがわかります。

<aside class="rigor-note" data-summary="オイラーの公式 $e^{i\theta} = \cos\theta + i\sin\theta$ による加法定理の導出" markdown>

虚数単位 $i$ を用いた複素指数関数 $e^{i\theta} = \cos\theta + i\sin\theta$ には指数法則 $e^{i(\alpha + \beta)} = e^{i\alpha}e^{i\beta}$ が成り立ちます。
右辺を展開して実部と虚部をまとめると，左辺と右辺の比較から加法定理が同時に現れます。

$$
\begin{aligned}
e^{i\alpha}e^{i\beta} &= (\cos\alpha + i\sin\alpha)(\cos\beta + i\sin\beta) \\
&= (\cos\alpha\cos\beta - \sin\alpha\sin\beta) + i(\sin\alpha\cos\beta + \cos\alpha\sin\beta)
\end{aligned}
$$

同様に $(e^{i\theta})^n = e^{in\theta}$ はド・モアブルの定理 $(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)$ を表し，$2$ 倍角や $3$ 倍角の公式も $2$ 項展開から計算できます。
さらに $\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}$ と $\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}$ を使えば，積和公式や等差角の三角関数の和も等比数列の和として整理することができます。

</aside>

---

## 演習問題

<div class="textbook-problems" markdown>

* [三角関数の加法定理と特殊角の値](03_010.md)
* [加法定理と二倍角・半角の数値計算](03_020.md)
* [正接の加法定理と2直線のなす角](03_030.md)
* [2倍角の公式と半角の公式](03_040.md)
* [3倍角の公式と多倍角の多項式表現](03_050.md)
* [三角関数の合成の基本計算練習](03_060.md)
* [三角関数の合成と補助角の計算](03_070.md)
* [三角関数の合成を用いた方程式・不等式](03_080.md)
* [和積・積和の公式の導出と計算](03_090.md)
* [和積の公式を用いた三角方程式と三角形の等式](03_100.md)
* [2倍角と合成を組み合わせた最大最小](03_110.md)
* [図形の周長と面積の三角関数による最大化](03_120.md)
* [複素指数関数と加法定理の接続](03_130.md)
* [等差角の三角関数の和と離散直交性](03_140.md)

</div>

<section class="related" markdown>

## 関連する基本事項

* [波の表し方と重ね合わせの基本事項](../../17hs_waves/01/00_textbook.md)
* [複素数と正則関数の基本事項](../../11complex_analysis/01/00_textbook.md)

</section>
