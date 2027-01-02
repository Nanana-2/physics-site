---
type: textbook
---

# 微分法の基本と初等関数の導関数の基本事項

<section class="related related--prereq" markdown>

## 前提とする基本事項

* [関数の極限と連続性の基本事項](../02/00_textbook.md)
* [三角関数の基本事項](../../22hs_trig_exp_log/02/00_textbook.md)
* [指数関数・対数関数の基本事項](../../22hs_trig_exp_log/04/00_textbook.md)

</section>

第 $2$ 章では関数の極限と連続性を調べました。
本章では曲線の $2$ 点を結ぶ直線の傾きを極限まで近づけて**微分係数**と**導関数**を定義し，多項式だけでなく三角関数・指数関数・対数関数までを含む微分計算の道具をそろえます。
さらに合成関数・逆関数・媒介変数表示・陰関数の微分法までを整理し，次章でのグラフ解析へつなげます。

---

## 微分係数と積・商・合成関数の微分

関数 $y = f(x)$ の $x = a$ から $x = a + h$ までの平均変化率 $\dfrac{f(a + h) - f(a)}{h}$ について，$h \to 0$ の極限値が存在するとき，その極限を $x = a$ における**微分係数** $f'(a)$ といいます。
図形の上では，曲線上の $2$ 点 $P, Q$ を結ぶ割線が点 $P$ における接線へ近づいたときの傾きに対応します。

![割線から接線への極限としての微分係数](../../assets/figures/hs-calculus/03_000-t1-light.svg#only-light){ .figure-svg }
![割線から接線への極限としての微分係数](../../assets/figures/hs-calculus/03_000-t1-dark.svg#only-dark){ .figure-svg }

点 $x = a$ で微分可能であれば $f(a + h) - f(a) \to 0$ となるため $f(x)$ は $x = a$ で連続ですが，$y = |x^2 - 1|$ の角のように連続であっても左右の微分係数が食い違って微分可能でない点もあります。

<div class="tb-box" data-title="微分法の演算規則" markdown>

* 積の微分法と商の微分法

$$
\begin{aligned}
\{f(x)g(x)\}' &= f'(x)g(x) + f(x)g'(x) \\
\left\{\frac{f(x)}{g(x)}\right\}' &= \frac{f'(x)g(x) - f(x)g'(x)}{\{g(x)\}^2}
\end{aligned}
$$

* 合成関数の微分法：$y = f(u)$，$u = g(x)$ のとき

$$
\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}
$$

</div>

<div class="textbook-problems" markdown>

* [平均変化率と微分係数の定義](03_010.md)
* [微分係数の定義を用いた極限計算](03_020.md)
* [微分可能性と連続性の関係](03_030.md)
* [多項式と積の微分公式](03_040.md)
* [積・商・合成関数の導関数の計算練習](03_050.md)
* [商の微分法と分数関数の導関数](03_060.md)
* [合成関数の微分法](03_070.md)

</div>

---

## 初等関数の導関数と陰関数・媒介変数

第 $2$ 章で示した基本極限 $\displaystyle\lim_{h \to 0} \frac{\sin h}{h} = 1$ や $\displaystyle\lim_{h \to 0} \frac{\ln(1 + h)}{h} = 1$，$\displaystyle\lim_{h \to 0} \frac{e^h - 1}{h} = 1$ を差商の極限にあてはめると，三角関数・対数関数・指数関数の導関数が導かれます。
とくに $y = e^x$ は微分しても形が変わらず，$y = \ln x$ はその逆関数として導関数 $\dfrac{1}{x}$ をもちます。

![指数関数と対数関数のグラフと接線の傾き](../../assets/figures/hs-calculus/03_000-t2-light.svg#only-light){ .figure-svg }
![指数関数と対数関数のグラフと接線の傾き](../../assets/figures/hs-calculus/03_000-t2-dark.svg#only-dark){ .figure-svg }

<div class="tb-box" data-title="初等関数の導関数と曲線表示の微分" markdown>

* 三角・指数・対数関数の導関数

$$
\begin{aligned}
(\sin x)' &= \cos x \\
(\cos x)' &= -\sin x \\
(\tan x)' &= \frac{1}{\cos^2 x} \\
(e^x)' &= e^x \\
(\ln |x|)' &= \frac{1}{x}
\end{aligned}
$$

* 逆関数と媒介変数表示 $x = x(t),\ y = y(t)$ の導関数

$$
\begin{aligned}
\frac{dy}{dx} &= \frac{1}{\dfrac{dx}{dy}} \\
\frac{dy}{dx} &= \frac{\dfrac{dy}{dt}}{\dfrac{dx}{dt}}
\end{aligned}
$$

</div>

また累乗や積・商が重なった関数では両辺の自然対数をとって微分する**対数微分法**が有効であり，$x$ と $y$ の方程式 $F(x, y) = 0$ の両辺を合成関数の微分法で $x$ について微分する**陰関数の微分法**を用いると $2$ 次曲線の接線も計算できます。

<aside class="rigor-note" data-summary="逆三角関数とハイパボリック関数の導関数" markdown>

区間 $-\dfrac{\pi}{2} < y < \dfrac{\pi}{2}$ 上の $x = \sin y$ や $x = \tan y$ の逆関数に逆関数の微分法を用いると，導関数 $\dfrac{1}{\sqrt{1 - x^2}}$ や $\dfrac{1}{1 + x^2}$ が得られます。
これらは逆正弦 $\arcsin x$ や逆正接 $\arctan x$ の導関数であり，後の章で分数関数や無理関数を積分する際の重要な公式になります。

</aside>

<div class="textbook-problems" markdown>

* [三角関数・指数対数関数の導関数計算](03_080.md)
* [逆関数の微分法と逆三角関数の入口](03_090.md)
* [三角関数の導関数](03_100.md)
* [指数関数と対数関数の導関数](03_110.md)
* [対数微分法による複雑な積・べきの微分](03_120.md)
* [楕円の媒介変数表示と導関数](03_130.md)
* [サイクロイドの媒介変数表示と導関数](03_140.md)
* [楕円の陰関数微分](03_150.md)
* [混合項を含む曲線の接線と2階微分](03_160.md)

</div>

<section class="related" markdown>

## 関連する基本事項

* [微分とその応用の基本事項](../../14calculus/03/00_textbook.md)
* [1変数の積分の基本事項](../../14calculus/04/00_textbook.md)

</section>
