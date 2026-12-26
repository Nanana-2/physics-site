---
type: textbook
---

# 1変数の積分の基本事項

不定積分は微分の逆演算ですが，物理で現れる定積分の本体は，微小な量を端から端まで足し上げる連続和にあります。仕事や移動距離，連続体の質量は，どれも小さな区間に刻んで足した和の極限として表されます。

この章では，まず不定積分を進める代表的な置換と部分積分の見方を整理します。そのうえで面積・回転体の体積・曲線の長さを微小要素の足し上げという1つの枠組みで結び，最後に区分求積法と広義積分の収束条件をまとめます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[合成関数と逆関数の微分【微積分】](../03/03_010.md){ .related__link }</li>
<li markdown>[数列の極限【微積分】](../01/01_010.md){ .related__link }</li>
</ul>
</section>

## 不定積分の基本手法

積分計算の土台になるのは，合成関数の微分の逆である**置換積分法**と，積の微分の逆である**部分積分法**です。置換積分では，被積分関数の中に塊とみなせる変数変換とその微分が組になっていないかを探します。部分積分では，積の一方を微分して次数を下げたり，対数などの関数に $1$ が掛かっているとみなして計算を進めたりします。

有理関数の積分は，分母を因数分解して**部分分数分解**を行えば基本的な項に分けられます。また三角関数だけからなる有理式では半角の正接による置換を使うと有理関数の積分に直せ，三角関数のべき乗の定積分では部分積分から次数を下げる漸化式をつくることができます。

<div class="tb-box" data-title="代表的な置換と積分の手筋" markdown>
- $\sqrt{a^2 - x^2}$ を含む積分では，$x = a\sin\theta$ とおきます。
- $x^2 + a^2$ を分母に含む積分では，$x = a\tan\theta$ とおくと逆正接 $\arctan$ が現れます。
- 三角関数の有理式では，$t = \tan(x/2)$ とおくとすべて $t$ の有理式に直せます。
</div>

<div class="textbook-problems" markdown>
- [置換積分と部分積分](04_010.md)
- [有理関数の積分](04_020.md)
- [三角関数を含む積分](04_030.md)
</div>

## 微小要素の足し上げと区分求積法

定積分を使って面積・体積・曲線の長さを求めるときは，図形を微小な幅に刻んだときの寄与を書き出し，端から端まで積分します。2つの曲線に挟まれた面積は高さの差に幅 $dx$ を掛けた短冊を足し上げたものであり，回転体の体積は断面の円盤や穴あき円の面積に厚み $dx$ を掛けて足し上げたものです。

曲線の長さを求めるときも，微小区間での直角三角形の斜辺を足し上げます。

<figure class="problem-figure" markdown>
![曲線の微小線素 ds の図](../../assets/figures/calculus/04_000-t2-light.svg#only-light)
![曲線の微小線素 ds の図](../../assets/figures/calculus/04_000-t2-dark.svg#only-dark)
</figure>

上の図のように微小変位から斜辺の長さ $ds$ をつくると，媒介変数 $t$ で表された曲線の長さは次の積分で与えられます。

$$
ds = \sqrt{dx^2 + dy^2} = \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt
$$

逆に，和の極限を定積分に直して計算する方法を**区分求積法**といいます。

<figure class="problem-figure" markdown>
![区分求積法による長方形の面積和と定積分の対応](../../assets/figures/calculus/04_000-t1-light.svg#only-light)
![区分求積法による長方形の面積和と定積分の対応](../../assets/figures/calculus/04_000-t1-dark.svg#only-dark)
</figure>

上の図のように区間 $[0, 1]$ を $n$ 等分した長方形の面積の和は，$n \to \infty$ で曲線の下の面積に一致します。

$$
\lim_{n\to\infty} \frac{1}{n}\sum_{k=1}^n f\!\left(\frac{k}{n}\right) = \int_0^1 f(x)\,dx
$$

和の各項から $1/n$ をくくり出し，残りを $k/n$ の関数として見抜くことができれば，難しい極限を定積分で求めることができます。

<div class="textbook-problems" markdown>
- [定積分と面積・体積](04_040.md)
- [曲線の長さ](04_050.md)
- [区分求積法](04_060.md)
</div>

## 広義積分と収束条件

積分区間が無限遠に伸びる場合や，被積分関数が区間の端や内部で発散する場合の積分を**広義積分**といいます。これらは問題の端点をいったん有限の文字でおいて定積分を計算し，あとから極限をとることで値を定めます。

$$
\begin{aligned}
\int_0^1 x^{-p}\,dx &= \lim_{\varepsilon\to +0} \int_\varepsilon^1 x^{-p}\,dx \\
\int_1^\infty x^{-p}\,dx &= \lim_{R\to\infty} \int_1^R x^{-p}\,dx
\end{aligned}
$$

べき関数 $x^{-p}$ では，発散点 $x = 0$ の近くと無限遠 $x \to \infty$ で収束するための条件がちょうど逆になります。$p = 1$ のときは原始関数が $\ln x$ となり，どちらの区間でも対数が発散するため収束しません。

<div class="tb-box" data-title="広義積分の収束の基準" markdown>
べき関数 $x^{-p}$ の広義積分は次の条件で収束します。

$$
\begin{aligned}
\int_0^1 x^{-p}\,dx &= \frac{1}{1 - p} \quad (p < 1) \\
\int_1^\infty x^{-p}\,dx &= \frac{1}{p - 1} \quad (p > 1)
\end{aligned}
$$
</div>

無限区間 $[0, \infty)$ で指数関数が減衰するときは，多項式が掛かっていても収束します。その代表例は部分積分の漸化式を通じて階乗やガンマ関数へつながる重要な積分になります。

<aside class="rigor-note" data-summary="広義積分と主値積分の違い" markdown>
積分範囲の途中に特異点がある場合，通常の広義積分では特異点の左側と右側を独立に極限へ近づけるため，両側がともに収束する必要があります。左右の幅を同じ値にとったまま打ち消し合わせて極限をとる方法は**コーシーの主値積分**と呼ばれ，通常の収束とは区別します。
</aside>

<div class="textbook-problems" markdown>
- [広義積分の収束](04_070.md)
</div>

ここまでで1変数の微分と積分の扱いがそろいました。次の第5章では，変数が複数ある関数に対して偏微分・全微分・陰関数微分，そして拘束条件のもとでの極値問題を学びます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第5章 多変数関数の微分の基本事項【微積分】](../05/00_textbook.md){ .related__link }</li>
<li markdown>[仕事と運動エネルギー定理【力学】](../../01mechanics/03/03_010.md){ .related__link }</li>
<li markdown>[連続電荷分布が作る電場【電磁気学】](../../02electromagnetism/01/01_020.md){ .related__link }</li>
</ul>
</section>
