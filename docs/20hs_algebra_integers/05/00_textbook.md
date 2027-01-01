---
type: textbook
---

# 複素数と高次方程式の基本事項

<section class="related related--prereq" markdown>

## 前提とする基本事項

* [式の展開・因数分解と実数の基本事項](../01/00_textbook.md)
* [式と証明・二項定理の基本事項](../03/00_textbook.md)

</section>

実数の範囲では $x^2 + 1 = 0$ のような方程式に解がありません。
そこで $i^2 = -1$ を満たす虚数単位 $i$ を加えて数の世界を広げ，複素数の演算から $2$ 次・ $3$ 次・ $4$ 次方程式の解の構造までを順に学びます。

---

## 複素数と共役複素数

実数 $a, b$ と虚数単位 $i$ を用いて $z = a + bi$ と表される数を複素数と呼びます。
$a$ を実部，$b$ を虚部と呼びます。
実数 $a, b, c, d$ に対して $a + bi = c + di$ は $a = c$ かつ $b = d$ と同値です。

<div class="tb-box" data-title="複素数の演算と共役複素数" markdown>

複素数 $z = a + bi$ に対して，虚部の符号を変えた $\overline{z} = a - bi$ を $z$ の共役複素数と呼びます。
任意の複素数 $\alpha, \beta$ について次の関係が成り立ちます。

$$
\begin{aligned}
\overline{\alpha + \beta} &= \overline{\alpha} + \overline{\beta} \\
\overline{\alpha \beta} &= \overline{\alpha} \cdot \overline{\beta} \\
\overline{\left(\frac{\alpha}{\beta}\right)} &= \frac{\overline{\alpha}}{\overline{\beta}}
\end{aligned}
$$

また $z + \overline{z} = 2a$ かつ $z\overline{z} = a^2 + b^2$ はともに実数になります。

</div>

![複素数と共役複素数](../../assets/figures/hs-algebra-integers/05_000-t1-light.svg#only-light){ .figure-svg }
![複素数と共役複素数](../../assets/figures/hs-algebra-integers/05_000-t1-dark.svg#only-dark){ .figure-svg }

$a > 0$ のとき負の数 $-a$ の平方根は $\pm \sqrt{a}\,i$ です。
負の数の平方根を掛けたり割ったりするときは，先に $\sqrt{-a} = \sqrt{a}\,i$ の形へ直してから計算します。
これを怠ると $\sqrt{-2}\sqrt{-3} = \sqrt{6}$ のような符号の誤りが起きるため注意が必要です。

---

## 2次方程式の判別式と解と係数の関係

実数係数の $2$ 次方程式 $ax^2 + bx + c = 0$ は，複素数の範囲で常に $2$ つの解をもちます。
判別式 $D = b^2 - 4ac$ の符号によって実数解の個数が決まり，$D < 0$ のときは互いに共役な $2$ つの虚数解になります。

<div class="tb-box" data-title="2次方程式と3次方程式の解と係数の関係" markdown>

* $2$ 次方程式 $ax^2 + bx + c = 0$ の $2$ 解を $\alpha, \beta$ とすると，次の関係が成り立ちます。

$$
\begin{aligned}
\alpha + \beta &= -\frac{b}{a} \\
\alpha \beta &= \frac{c}{a}
\end{aligned}
$$

* $3$ 次方程式 $ax^3 + bx^2 + cx + d = 0$ の $3$ 解を $\alpha, \beta, \gamma$ とすると，次の関係が成り立ちます。

$$
\begin{aligned}
\alpha + \beta + \gamma &= -\frac{b}{a} \\
\alpha\beta + \beta\gamma + \gamma\alpha &= \frac{c}{a} \\
\alpha\beta\gamma &= -\frac{d}{a}
\end{aligned}
$$

</div>

これらを用いると方程式を実際に解かなくても解の対称式の値を計算できます。
$2$ つの解がともに正となる条件は，判別式 $D \ge 0$ と和・積の符号から決まります。

---

## 剰余の定理・因数定理と高次方程式

整式 $P(x)$ を $1$ 次式 $x - \alpha$ で割った余りは $P(\alpha)$ に等しく，これを剰余の定理と呼びます。
特に $P(\alpha) = 0$ ならば $P(x)$ は $x - \alpha$ で割り切れ，これが因数定理です。

$3$ 次以上の方程式を解くときは，因数定理で $P(\alpha) = 0$ となる有理数 $\alpha$ を $1$ つ見つけます。
その後は組立除法で次数を下げ，$2$ 次以下の因数へ分解してすべての解を求めます。

<div class="tb-box" data-title="実数係数方程式の共役複素数解と重解の判定" markdown>

* 実数係数の多項式方程式 $P(x) = 0$ が虚数解 $\alpha$ をもつならば，その共役複素数 $\overline{\alpha}$ も解になります。
* 多項式 $P(x)$ が $(x - \alpha)^2$ で割り切れることと，$P(\alpha) = 0$ かつ $P'(\alpha) = 0$ が成り立つことは同値です。

</div>

![重解と導関数の関係](../../assets/figures/hs-algebra-integers/05_000-t2-light.svg#only-light){ .figure-svg }
![重解と導関数の関係](../../assets/figures/hs-algebra-integers/05_000-t2-dark.svg#only-dark){ .figure-svg }

実数解 $\alpha$ で重解になるときは，グラフ $y = P(x)$ が点 $(\alpha, 0)$ で $x$ 軸に接して傾き $P'(\alpha)$ が $0$ になります。

<aside class="rigor-note" data-summary="代数学の基本定理と複素数平面" markdown>

複素数係数の $n$ 次方程式は複素数の範囲で重複を含めてちょうど $n$ 個の解をもちます。
これを代数学の基本定理と呼びます。
高校範囲を超えるものの，多項式がつねに $1$ 次式の積に分解できる土台になっています。
後の単元で学ぶ複素数平面では，$1$ の $n$ 乗根が単位円に内接する正 $n$ 角形の頂点として幾何学的に表れます。

</aside>

---

## 演習問題

<div class="textbook-problems" markdown>

* [複素数の四則と分母の実数化](05_010.md)
* [複素数の四則演算と共役複素数](05_020.md)
* [負の数の平方根の計算](05_030.md)
* [2次方程式の解の種類と判別式](05_040.md)
* [2次方程式の解と係数の関係](05_050.md)
* [2次方程式の解の符号と実数条件](05_060.md)
* [剰余の定理と因数定理](05_070.md)
* [因数定理を用いた高次方程式の計算](05_080.md)
* [高次方程式と1の虚数立方根](05_090.md)
* [3次方程式の解と係数の関係](05_100.md)
* [共役複素数解と実数係数多項式](05_110.md)
* [相反方程式と高次方程式の工夫](05_120.md)
* [重解の判定と導関数の関係](05_130.md)

</div>

<section class="related" markdown>

## 関連する基本事項

* [複素数と正則関数の基本事項](../../11complex_analysis/01/00_textbook.md)
* [微分とその応用の基本事項](../../14calculus/03/00_textbook.md)

</section>
