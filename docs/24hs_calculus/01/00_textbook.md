---
type: textbook
---

# 数列の極限と無限級数の基本事項

<section class="related related--prereq" markdown>

## 前提とする基本事項

* [式の展開・因数分解と実数の基本事項](../../20hs_algebra_integers/01/00_textbook.md)
* [式と証明・二項定理の基本事項](../../20hs_algebra_integers/03/00_textbook.md)

</section>

有限個の数の足し算や引き算はいつでも決まった値になりますが，番号 $n$ を限りなく大きくする**極限**では $\dfrac{\infty}{\infty}$ や $\infty - \infty$ のように見かけだけでは値が決まらない形が現れます。
式を割り算や有理化で組み替えたり，大きさがわかる別の数列で上下から挟んだりすると，極限での振る舞いを確かめることができます。
本章では数列の極限から始めて漸化式で定まる数列，さらに項を無限に足し上げる**無限級数**の収束と計算までを順に整理します。

---

## 数列の極限とはさみうちの原理

数列 $\{a_n\}$ において番号 $n$ を限りなく大きくしたときに値が一定の値 $\alpha$ へ近づくとき，数列 $\{a_n\}$ は $\alpha$ に**収束する**といい，$\displaystyle\lim_{n \to \infty} a_n = \alpha$ と書きます。
$\dfrac{n^2 + 1}{2n^2 - n}$ のような分数式は分子と分母を最高次の項 $n^2$ で割り，$\sqrt{n^2 + 3n} - n$ のような無理式の差は分子を有理化すると，$\dfrac{1}{n} \to 0$ を用いて極限値を計算できます。

また等比数列 $\{r^n\}$ の極限は公比 $r$ の絶対値によって振る舞いが変わります。
$|r| < 1$ では $0$ に収束し，$r = 1$ では $1$ に収束し，$r \le -1$ または $r > 1$ では発散します。

直接極限値を計算しにくい三角関数や階乗を含む数列では，大小関係のわかる $2$ つの数列で上下から抑える**はさみうちの原理**が手がかりになります。

![はさみうちの原理と数列の収束](../../assets/figures/hs-calculus/01_000-t1-light.svg#only-light){ .figure-svg }
![はさみうちの原理と数列の収束](../../assets/figures/hs-calculus/01_000-t1-dark.svg#only-dark){ .figure-svg }

<div class="tb-box" data-title="数列の極限の基本" markdown>

* はさみうちの原理：すべての自然数 $n$ について $c_n \le a_n \le b_n$ が成り立ち，かつ極限 $\displaystyle\lim_{n \to \infty} c_n = \lim_{n \to \infty} b_n = \alpha$ を満たすとき

$$
\lim_{n \to \infty} a_n = \alpha
$$

* 等比数列 $\{r^n\}$ の極限

$$
\lim_{n \to \infty} r^n = \begin{cases} 0 & (|r| < 1) \\ 1 & (r = 1) \end{cases}
$$

</div>

漸化式 $a_{n+1} = f(a_n)$ で定められた数列では，一般項を求めることができない場合でも不動点 $\alpha = f(\alpha)$ との差 $|a_{n+1} - \alpha|$ が $|a_n - \alpha|$ の $1$ より小さい定数倍以下になることを示せば，はさみうちの原理によって収束先を確かめることができます。

<div class="textbook-problems" markdown>

* [無限数列の極限の基本計算練習](01_010.md)
* [数列の極限と不定形の解消](01_020.md)
* [等比数列の極限と場合分け](01_030.md)
* [はさみうちの原理と極限の評価](01_040.md)
* [漸化式で定まる数列の極限](01_050.md)

</div>

---

## 無限級数と収束の判定

数列 $\{a_n\}$ の項を第 $1$ 項から順に限りなく足し合わせる式を**無限級数**といいます。
無限個の足し算の値は，第 $N$ 項までの有限和である**部分和** $S_N = \displaystyle\sum_{n=1}^{N} a_n$ を作り，その極限 $\displaystyle\lim_{N \to \infty} S_N$ として定義します。

とくに初項 $a$，公比 $r$ の**無限等比級数**は，$a = 0$ のとき $0$ に収束し，$a \ne 0$ かつ $|r| < 1$ のときに限り $\dfrac{a}{1 - r}$ へ収束します。
一般の無限級数でも，部分分数分解や対数の差を使って部分和 $S_N$ を短い形に畳み込むと，極限をとって和を求めることができます。

![調和級数の和と曲線の面積比較](../../assets/figures/hs-calculus/01_000-t2-light.svg#only-light){ .figure-svg }
![調和級数の和と曲線の面積比較](../../assets/figures/hs-calculus/01_000-t2-dark.svg#only-dark){ .figure-svg }

級数が収束すれば一般項 $a_n = S_n - S_{n-1}$ は $0$ に近づきますが，図のように長方形の和を曲線 $y = \dfrac{1}{x}$ の定積分 $\displaystyle\int_1^{n+1} \frac{1}{x}\,dx = \ln(n + 1)$ と比べると，$\displaystyle\sum_{n=1}^{\infty} \frac{1}{n}$ のように一般項が $0$ へ収束しても発散する級数があります。

<div class="tb-box" data-title="無限等比級数と収束の必要条件" markdown>

* 初項 $a \ne 0$，公比 $r$ の無限等比級数は $|r| < 1$ のときに収束する

$$
\sum_{n=1}^{\infty} a r^{n-1} = \frac{a}{1 - r}
$$

* 収束する級数の必要条件：$\displaystyle\sum_{n=1}^{\infty} a_n$ が収束するとき

$$
\lim_{n \to \infty} a_n = 0
$$

</div>

<aside class="rigor-note" data-summary="上に有界な単調増加数列の収束とイプシロン論法" markdown>

すべての自然数 $n$ に対して $a_n \le a_{n+1}$ かつある定数 $M$ について $a_n \le M$ が成り立つとき，数列 $\{a_n\}$ はある実数 $\alpha$ に収束します。
交代級数の偶数項の部分和 $S_{2m}$ と奇数項の部分和 $S_{2m-1}$ が同じ極限へ近づくことも，この性質から確かめることができます。

さらに大学で学ぶ解析学では，$\displaystyle\lim_{n \to \infty} a_n = \alpha$ を，任意の正の実数 $\varepsilon > 0$ に対してある自然数 $N$ が存在し $n \ge N$ ならば $|a_n - \alpha| < \varepsilon$ が成り立つ，という形で定義します。

</aside>

<div class="textbook-problems" markdown>

* [無限等比級数の収束条件と和](01_060.md)
* [図形問題への無限等比級数の応用](01_070.md)
* [部分分数分解を用いた無限級数の和](01_080.md)
* [無限級数の収束と一般項の極限](01_090.md)
* [交代級数の部分和と収束の判定](01_100.md)
* [べき級数の和と微分形](01_110.md)
* [べき級数の積分表示と対数関数の展開](01_120.md)
* [面積評価による調和和の極限](01_130.md)
* [面積評価による階乗の対数の極限](01_140.md)
* [有界単調数列の収束とイプシロン論法の入口](01_150.md)

</div>

<section class="related" markdown>

## 関連する基本事項

* [数列と級数の基本事項](../../14calculus/01/00_textbook.md)
* [関数の極限と連続の基本事項](../../14calculus/02/00_textbook.md)

</section>
