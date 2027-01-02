---
type: textbook
---

# 関数の極限と連続性の基本事項

<section class="related related--prereq" markdown>

## 前提とする基本事項

* [数列の極限と無限級数の基本事項](../01/00_textbook.md)
* [いろいろな関数とグラフの基本事項](../../21hs_functions_geometry/06/00_textbook.md)
* [指数関数・対数関数の基本事項](../../22hs_trig_exp_log/04/00_textbook.md)

</section>

第 $1$ 章では自然数 $n$ を大きくしたときの数列の極限を調べました。
本章では連続な実数 $x$ をある値 $a$ や正負の無限大 $\pm\infty$ に近づける**関数の極限**を扱い，次の章で学ぶ微分係数の定義へ備えます。
また極限値と関数値が一致する**連続性**を整理し，グラフの漸近線や方程式の解の存在を確かめる中間値の定理までをまとめます。

---

## 関数の極限と基本公式

関数 $f(x)$ において $x$ を $a$ と異なる値をとりながら $a$ に限りなく近づけるとき，$f(x)$ が一定の値 $\alpha$ に近づくことを $\displaystyle\lim_{x \to a} f(x) = \alpha$ と書きます。
$x$ が $a$ より大きい側から近づく**右側極限** $\displaystyle\lim_{x \to a + 0} f(x)$ と，小さい側から近づく**左側極限** $\displaystyle\lim_{x \to a - 0} f(x)$ がともに存在して一致するときに限り，$\displaystyle\lim_{x \to a} f(x)$ が存在します。

三角関数・指数関数・対数関数を含む極限では，$\dfrac{0}{0}$ の不定形を基本極限にそろえて解消します。
単位円上で $0 < x < \dfrac{\pi}{2}$ の範囲に扇形と $2$ つの直角三角形を描くと面積の比較から $\sin x < x < \tan x$ が成り立ち，はさみうちの原理によって $\displaystyle\lim_{x \to 0} \frac{\sin x}{x} = 1$ が導かれます。

![単位円上の扇形と三角形の面積比較](../../assets/figures/hs-calculus/02_000-t1-light.svg#only-light){ .figure-svg }
![単位円上の扇形と三角形の面積比較](../../assets/figures/hs-calculus/02_000-t1-dark.svg#only-dark){ .figure-svg }

<div class="tb-box" data-title="関数の極限の基本公式" markdown>

* 三角関数の基本極限

$$
\lim_{x \to 0} \frac{\sin x}{x} = 1
$$

* 自然対数の底 $e$ の定義と指数・対数の極限

$$
\begin{aligned}
\lim_{x \to 0} (1 + x)^{\frac{1}{x}} &= e \\
\lim_{x \to 0} \frac{e^x - 1}{x} &= 1 \\
\lim_{x \to 0} \frac{\ln(1 + x)}{x} &= 1
\end{aligned}
$$

</div>

また $x \to +\infty$ での発散の速さを比べると，指数関数 $e^x$ はどんなべき乗 $x^k$ よりも速く増え，対数関数 $\ln x$ はどんな正べき乗 $x^k$ よりもゆるやかに増えます。
この大小関係から，$\displaystyle\lim_{x \to \infty} \frac{x^k}{e^x} = 0$ および $\displaystyle\lim_{x \to \infty} \frac{\ln x}{x} = 0$ が成り立ちます。

<div class="textbook-problems" markdown>

* [関数の極限と因数分解・有理化](02_010.md)
* [右側極限と左側極限の比較](02_020.md)
* [指数関数と対数関数の極限](02_030.md)
* [三角・指数・対数を含む極限の計算練習](02_040.md)
* [正弦の極限と三角関数の基本極限](02_050.md)
* [自然対数の底と極限の定義](02_060.md)
* [極限値から未定係数を定める問題](02_070.md)

</div>

---

## 関数の連続性と漸近線

関数 $f(x)$ が点 $x = a$ の近傍で定義されており，極限値 $\displaystyle\lim_{x \to a} f(x)$ が存在して $f(a)$ と等しいとき，$f(x)$ は $x = a$ で**連続**であるといいます。
左側極限と右側極限が食い違う点や，極限値と関数値 $f(a)$ が異なる点ではグラフが途切れて**不連続**になります。

![不連続点と連続な点のグラフの比較](../../assets/figures/hs-calculus/02_000-t2-light.svg#only-light){ .figure-svg }
![不連続点と連続な点のグラフの比較](../../assets/figures/hs-calculus/02_000-t2-dark.svg#only-dark){ .figure-svg }

<div class="tb-box" data-title="連続性の定義と中間値の定理" markdown>

* 点 $x = a$ における連続の条件

$$
\begin{aligned}
\lim_{x \to a - 0} f(x) &= \lim_{x \to a + 0} f(x) \\
&= f(a)
\end{aligned}
$$

* **中間値の定理**：閉区間 $[a, b]$ で連続な関数 $f(x)$ について $f(a)$ と $f(b)$ が異符号ならば，開区間 $(a, b)$ の中に $f(c) = 0$ を満たす実数 $c$ が少なくとも $1$ つ存在します。

</div>

また分数関数や無理関数のグラフが $x \to \pm\infty$ で近づく直線 $y = ax + b$ を**漸近線**といいます。
傾き $a$ と切片 $b$ はそれぞれ極限 $a = \displaystyle\lim_{x \to \pm\infty} \frac{f(x)}{x}$ と $b = \displaystyle\lim_{x \to \pm\infty} \{f(x) - ax\}$ によって求めることができます。

<aside class="rigor-note" data-summary="イプシロン・デルタ論法と高次の多項式近似" markdown>

大学の微積分学では，$\displaystyle\lim_{x \to a} f(x) = \alpha$ を，任意の $\varepsilon > 0$ に対してある $\delta > 0$ を選ぶと $0 < |x - a| < \delta$ の範囲で $|f(x) - \alpha| < \varepsilon$ が成り立つ，という形で定義します。
この条件では点 $x = a$ 自身の値 $f(a)$ には触れないため，極限の存在と $f(a)$ との一致を分けて調べることができます。

さらに $x = 0$ のまわりで $1 - \cos x \approx \dfrac{x^2}{2}$ や $e^x \approx 1 + x + \dfrac{x^2}{2}$ のように $2$ 次以上の多項式で近似すると，$\dfrac{0}{0}$ の高次の不定形の極限を見通しよく評価できるようになります。

</aside>

<div class="textbook-problems" markdown>

* [関数の連続性と不連続点の分類](02_080.md)
* [中間値の定理と実数解の存在](02_090.md)
* [分数関数の漸近線](02_100.md)
* [無理関数の漸近線](02_110.md)
* [微小量の近似とテイラー展開の入口](02_120.md)

</div>

<section class="related" markdown>

## 関連する基本事項

* [関数の極限と連続の基本事項](../../14calculus/02/00_textbook.md)
* [微分とその応用の基本事項](../../14calculus/03/00_textbook.md)

</section>
