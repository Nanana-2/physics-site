---
type: textbook
---

# デルタ関数の基本事項

点電荷の電荷密度，一瞬だけ働く撃力，時間軸上の単位インパルスなど，物理学では空間の1点や時間の1瞬間に有限の量すべてが凝縮した極限を頻繁に扱います。通常の関数では，1点だけで値をもって積分すると $0$ になってしまうため，このような極限を表すには**ディラックのデルタ関数**という超関数の考え方が必要です。

この章では，積分の中の振る舞いとして定まるデルタ関数の定義から始め，変数変換・微分の規則，ヘヴィサイドの階段関数との関係，そしてフーリエ積分による表示を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[関数の極限と連続の基本事項【微積分】](../../14calculus/02/00_textbook.md){ .related__link }</li>
<li markdown>[第1章 フーリエ級数の基本事項【積分変換】](../01/00_textbook.md){ .related__link }</li>
</ul>
</section>

## デルタ関数の定義と基本的な性質

**ディラックのデルタ関数** $\delta(x)$ は，$x \neq 0$ では $0$ であり，$x = 0$ で無限大に発散して全体の面積が $1$ になる理想化された極限を表します。

$$
\delta(x) = 0 \quad (x \neq 0)
$$

$$
\int_{-\infty}^{\infty} \delta(x)\,dx = 1
$$

より正確には，任意の滑らかなテスト関数 $\phi(x)$ に対して積分の結果がその点の値を取り出す働きによって定義されます。この値を抜き出す性質は**ふるい分けの性質**と呼ばれます。

<div class="tb-box" data-title="デルタ関数の基本性質と合成関数" markdown>
十分滑らかな関数 $\phi(x)$ と $a \neq 0$ に対して

$$
\begin{aligned}
\int_{-\infty}^{\infty} \phi(x)\delta(x - x_0)\,dx &= \phi(x_0) \\
\delta(ax) &= \frac{1}{|a|}\delta(x) \\
x\,\delta(x) &= 0
\end{aligned}
$$

が成り立ちます。

とくに $\delta(-x) = \delta(x)$ であり，デルタ関数は偶関数として振る舞います。
</div>

実際の計算では，幅 $\varepsilon$ が縮みながら面積 $1$ を保つガウス関数やローレンツ関数の極限 $\delta_\varepsilon(x)$ として扱い，積分を実行したあとで $\varepsilon \to +0$ をとるイメージをもつと見通しがよくなります。

<figure class="problem-figure" markdown>
![幅を縮めながら面積1を保つデルタ関数列の極限の図](../../assets/figures/integral-transforms/02_000-t1-light.svg#only-light)
![幅を縮めながら面積1を保つデルタ関数列の極限の図](../../assets/figures/integral-transforms/02_000-t1-dark.svg#only-dark)
</figure>

中に関数 $g(x)$ が入った**合成関数のデルタ関数** $\delta(g(x))$ は，$g(x) = 0$ となる各単根 $x_k$ の近傍で $g(x) \approx g'(x_k)(x - x_k)$ と1次近似して変数変換 $y = g'(x_k)(x - x_k)$ を行うことで，各根からの寄与の和へ分解できます。

$$
\delta(g(x)) = \sum_{k} \frac{\delta(x - x_k)}{|g'(x_k)|}
$$

ここで $g'(x_k) \neq 0$ とします。分母に絶対値 $|g'(x_k)|$ がつくのは，傾きが急なほど $\delta$ の山が細くなり積分への寄与が小さくなることに対応しています。

<div class="textbook-problems" markdown>
- [デルタ関数の定義と性質](02_010.md)
- [合成関数のデルタ関数](02_020.md)
</div>

## デルタ関数の微分と階段関数

デルタ関数そのものは通常の意味で微分可能ではありませんが，無限遠で $0$ に減衰する滑らかなテスト関数 $\phi(x)$ を掛けた積分の中で部分積分を行うことで，**超関数としての導関数** $\delta'(x)$ が自然に定義されます。

$$
\int_{-\infty}^{\infty} \phi(x)\delta'(x)\,dx = -\int_{-\infty}^{\infty} \phi'(x)\delta(x)\,dx = -\phi'(0)
$$

一般に部分積分を $n$ 回繰り返すと，$n$ 階導関数 $\delta^{(n)}(x)$ のふるい分けの規則と座標との積の公式が得られます。

$$
\begin{aligned}
\int_{-\infty}^{\infty} \phi(x)\delta^{(n)}(x)\,dx &= (-1)^n \phi^{(n)}(0) \\
x\,\delta'(x) &= -\delta(x)
\end{aligned}
$$

一方，$x < 0$ で $0$，$x > 0$ で $1$ をとる不連続な関数を**ヘヴィサイドの階段関数** $\theta(x)$ といいます。

$$
\theta(x) = \begin{cases} 1 & (x > 0) \\ 0 & (x < 0) \end{cases}
$$

<figure class="problem-figure" markdown>
![ヘヴィサイドの階段関数とその超関数微分であるデルタ関数の図](../../assets/figures/integral-transforms/02_000-t2-light.svg#only-light)
![ヘヴィサイドの階段関数とその超関数微分であるデルタ関数の図](../../assets/figures/integral-transforms/02_000-t2-dark.svg#only-dark)
</figure>

図のように，階段関数の立ち上がりを滑らかな遷移とみなして微分すると原点に鋭いピークが現れることから，部分積分によって超関数の意味で

$$
\frac{d\theta}{dx} = \delta(x)
$$

という関係が成り立ちます。

さらに階段関数と滑らかな関数 $g(x)$ の積 $f(x) = \theta(x)g(x)$ に積の微分を当てはめると，原点での段差 $g(0)$ に由来するデルタ関数の項が飛び出します。

$$
\frac{d}{dx}\bigl(\theta(x)g(x)\bigr) = g(0)\delta(x) + \theta(x)g'(x)
$$

物理で $t = 0$ から外力を入れ始める因果的な応答や不連続な境界を微分する際に欠かせない公式です。

<div class="textbook-problems" markdown>
- [デルタ関数の微分](02_030.md)
- [階段関数とその微分](02_040.md)
</div>

## デルタ関数のフーリエ表示

複素フーリエ級数の考え方を無限区間に広げると，あらゆる波数 $k$ を等しい重みで重ね合わせた積分が原点だけで強め合い，他の点では互いに打ち消し合ってデルタ関数を生むことがわかります。

<div class="tb-box" data-title="デルタ関数のフーリエ積分表示" markdown>
平面波を全波数にわたって足し合わせると

$$
\delta(x) = \frac{1}{2\pi}\int_{-\infty}^{\infty} e^{ikx}\,dk
$$

という積分表示が得られます。

</div>

<aside class="rigor-note" data-summary="発散する積分 $\int_{-\infty}^{\infty} e^{ikx}\,dk$ を意味づける収束因子" markdown>
被積分関数 $e^{ikx}$ は $|k| \to \infty$ でも減衰しないため，そのままでは通常の広義積分として収束しません。しかし $e^{-\varepsilon |k|}$ のような減衰因子を掛けて積分すると次のローレンツ関数が得られ，その $\varepsilon \to +0$ の極限として $2\pi\delta(x)$ に一致することが厳密に確かめられます。

$$
\int_{-\infty}^{\infty} e^{-\varepsilon|k|} e^{ikx}\,dk = \frac{2\varepsilon}{x^2 + \varepsilon^2} \xrightarrow{\varepsilon \to +0} 2\pi\delta(x)
$$
</aside>

この表示は，次の第3章でフーリエ変換とフーリエ逆変換のペアを導くときの中心的な関係式になります。

<div class="textbook-problems" markdown>
- [デルタ関数のフーリエ表示](02_050.md)
</div>

ここまでで超関数としてのデルタ関数の扱いがそろいました。次の第3章では，周期をもたない一般の関数へフーリエ解析を拡張する**フーリエ変換**を学びます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第3章 フーリエ変換の基本事項【積分変換】](../03/00_textbook.md){ .related__link }</li>
<li markdown>[1/r のラプラシアンとデルタ関数【ベクトル解析】](../../09vector_analysis/06/06_010.md){ .related__link }</li>
<li markdown>[波動関数とシュレーディンガー方程式の基本事項【量子力学】](../../04quantum_mechanics/01/00_textbook.md){ .related__link }</li>
</ul>
</section>
