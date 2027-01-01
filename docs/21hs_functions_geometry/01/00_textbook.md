---
type: textbook
---

# 2次関数と2次不等式の基本事項

直線のグラフを表す1次関数に続いて，$x^2$ の項を含む**2次関数**を扱います。2次関数のグラフは途中で向きが変わって折り返す放物線となり，最大値や最小値をもつ場合があります。

式を $(x - p)^2$ を含む形へ書き換える**平方完成**を行うと，グラフの軸と頂点の位置を式から直接読み取ることができます。この形をもとに，区間を限った最大値・最小値や2次不等式を放物線のグラフから解いていきます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<!-- 高校代数・整数の展開・因数分解・1次不等式を作成後にリンクを追加する -->
</ul>
</section>

## 平方完成と放物線の軸・頂点

$a \ne 0$ とすると，2次関数 $y = ax^2 + bx + c$ はグラフの向きと位置が3つの係数 $a, b, c$ に混ざって現れています。そこで $x$ を含む項を1つの平方の中にまとめると，頂点の位置を直接読み取れる形へ書き直すことができます。

$$
\begin{aligned}
y &= a\left(x^2 + \frac{b}{a}x\right) + c \\
&= a\left(x + \frac{b}{2a}\right)^2 - \frac{b^2 - 4ac}{4a}
\end{aligned}
$$

ここで $p = -\dfrac{b}{2a}$ および $q = -\dfrac{b^2 - 4ac}{4a}$ とおくと，2次関数は $y = a(x - p)^2 + q$ となります。この式は放物線 $y = ax^2$ を $x$ 軸方向に $p$ だけ，$y$ 軸方向に $q$ だけ平行移動したグラフを表します。直線 $x = p$ を**軸**といい，点 $(p, q)$ を**頂点**といいます。

<figure class="problem-figure" markdown>
![放物線の軸と頂点を表す図](../../assets/figures/hs-functions-geometry/01_000-t1-light.svg#only-light)
![放物線の軸と頂点を表す図](../../assets/figures/hs-functions-geometry/01_000-t1-dark.svg#only-dark)
</figure>

たとえば $y = 2x^2 - 8x + 11$ を平方完成すると $y = 2(x - 2)^2 + 3$ になります。$x^2$ の係数が $2 > 0$ なのでグラフは下に凸です。軸は直線 $x = 2$ となり，頂点は $(2, 3)$ です。

<div class="tb-box" data-title="2次関数の標準形" markdown>
$a \ne 0$ のとき 2次関数 $y = a(x - p)^2 + q$ のグラフは軸が直線 $x = p$ となり，頂点は点 $(p, q)$ の放物線になります。$a > 0$ のとき下に凸，$a < 0$ のとき上に凸になります。
</div>

## 区間が定まる2次関数の最大値・最小値

定義域に制限がなければ，$a > 0$ の放物線は頂点で最小になります。一方，最大値はありません。閉区間 $\alpha \le x \le \beta$ に定義域を限ると，グラフは両端と頂点の間だけを動きます。そのため最大値と最小値がともに定まります。

下に凸の放物線では，軸 $x = p$ が区間 $\alpha \le x \le \beta$ の内部にあるかどうかで最小値をとる場所が変わります。最大値は軸からより遠い側の端点でとるため，軸と区間の中点 $\dfrac{\alpha + \beta}{2}$ の大小を比べるだけで判定できます。

<aside class="rigor-note" data-summary="微分法とテイラー展開における2次式の役割" markdown>
微分法を学ぶと，関数 $f(x) = ax^2 + bx + c$ の導関数は $f'(x) = 2ax + b$ となります。傾きが $0$ になる点 $f'(x) = 0$ を解くと $x = -\dfrac{b}{2a}$ となり，平方完成で取り出した軸の位置と一致します。

また，微分積分で学ぶテイラー展開では，複雑な曲線を点 $x_0$ の近くで2次関数に置き換えて近似します。

$$
f(x) \approx f(x_0) + f'(x_0)(x - x_0) + \frac{1}{2}f''(x_0)(x - x_0)^2
$$

たとえば $f(x) = \cos x$ に $x_0 = 0$ を入れると，$f(0) = 1$，$f'(0) = 0$，$f''(0) = -1$ となるため $\cos x \approx 1 - \dfrac{1}{2}x^2$ という上に凸の放物線が得られます。このように，どんな滑らかな曲線も極値の近くでは2次関数の形で特徴をつかむことができます。
</aside>

<div class="textbook-problems" markdown>
- [平方完成の基本計算練習](01_020.md)
- [軸が動く2次関数の最大最小と場合分け](01_050.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[微分とその応用の基本事項【微分積分】](../../14calculus/03/00_textbook.md){ .related__link }</li>
<li markdown>[テイラーの定理と剰余項【微分積分】](../../14calculus/03/03_050.md){ .related__link }</li>
</ul>
</section>
