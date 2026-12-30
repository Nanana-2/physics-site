---
type: textbook
---

# フーリエ級数の基本事項

振動する弦の波形，交流回路のひずんだ電流，棒に沿った温度分布など，物理学では複雑な形をした関数を扱う場面が数多くあります。こうした関数を，扱いやすい単振動の波 $\cos nx$ や $\sin nx$ の重ね合わせへ分解してしまう考え方が**フーリエ級数**です。

この章では，三角関数や複素指数関数がもつ直交性をもとに，任意の周期関数を基本波と高調波の和として表す仕組みを学びます。さらに，不連続点での収束の振る舞いとエネルギーの保存に対応するパーセバルの等式を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[1変数の積分の基本事項【微積分】](../../14calculus/04/00_textbook.md){ .related__link }</li>
<li markdown>[内積空間と直交化の基本事項【線形代数】](../../07linear_algebra/04/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 三角関数の直交性とフーリエ級数

周期 $2\pi$ をもつ関数 $f(x)$ を，定数項と $\cos nx$，$\sin nx$ の無限和で表したものを**フーリエ級数**といいます。

$$
f(x) \sim \frac{a_0}{2} + \sum_{n=1}^\infty (a_n \cos nx + b_n \sin nx)
$$

ここで各係数 $a_n, b_n$ を取り出せる理由は，異なる振動数の三角関数どうしが区間 $[-\pi, \pi]$ の積分で互いに直交するからです。$m, n$ を正の整数として1周期にわたって積分すると

$$
\begin{aligned}
\int_{-\pi}^{\pi} \cos mx \cos nx\,dx &= \pi\,\delta_{mn} \\
\int_{-\pi}^{\pi} \sin mx \sin nx\,dx &= \pi\,\delta_{mn} \\
\int_{-\pi}^{\pi} \cos mx \sin nx\,dx &= 0
\end{aligned}
$$

という直交関係が成り立ちます。

両辺に $\cos nx$ や $\sin nx$ を掛けて $[-\pi, \pi]$ で積分すると，異なる振動数どうしの積分が $0$ になって同じ振動数の項だけが残るため，各係数の公式が得られます。

<div class="tb-box" data-title="実フーリエ係数の公式" markdown>
周期 $2\pi$ の関数 $f(x)$ のフーリエ係数 $a_n, b_n$ は

$$
\begin{aligned}
a_n &= \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\cos nx\,dx \quad (n = 0, 1, 2, \dots) \\
b_n &= \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin nx\,dx \quad (n = 1, 2, \dots)
\end{aligned}
$$

で与えられます。

</div>

定数項を $a_0/2$ とおくのは，$n = 0$ の場合にも $a_n$ の積分公式をそのまま使えるようにするためです。また $f(x)$ が偶関数か奇関数かの対称性をもつ場合，積分の性質から片方の係数がすべて $0$ になり，計算が半区間の積分へ簡単化されます。

$$
\begin{aligned}
f(-x) = f(x) &\implies a_n = \frac{2}{\pi}\int_0^\pi f(x)\cos nx\,dx,\quad b_n = 0 \\
f(-x) = -f(x) &\implies a_n = 0,\quad b_n = \frac{2}{\pi}\int_0^\pi f(x)\sin nx\,dx
\end{aligned}
$$

<figure class="problem-figure" markdown>
![周期関数のフーリエ部分和が高次項の追加で近づく図](../../assets/figures/integral-transforms/01_000-t1-light.svg#only-light)
![周期関数のフーリエ部分和が高次項の追加で近づく図](../../assets/figures/integral-transforms/01_000-t1-dark.svg#only-dark)
</figure>

一般の周期 $2L$ をもつ関数では，変数を $\theta = \pi x / L$ と引き直すことで，同じ形の一連の公式が得られます。

$$
f(x) \sim \frac{a_0}{2} + \sum_{n=1}^\infty \left(a_n \cos\frac{n\pi x}{L} + b_n \sin\frac{n\pi x}{L}\right)
$$

$$
\begin{aligned}
a_n &= \frac{1}{L}\int_{-L}^{L} f(x)\cos\frac{n\pi x}{L}\,dx \\
b_n &= \frac{1}{L}\int_{-L}^{L} f(x)\sin\frac{n\pi x}{L}\,dx
\end{aligned}
$$

<div class="textbook-problems" markdown>
- [フーリエ級数の計算](01_010.md)
- [偶関数・奇関数と正弦・余弦級数](01_020.md)
</div>

## 収束・ギブス現象とパーセバルの等式

連続で区分的に滑らかな点では，フーリエ級数は元の関数値 $f(x)$ に収束します。一方，階段のように値が飛び跳ねる不連続点 $x_0$ では，左右からの極限の中点に収束します。

$$
\lim_{N \to \infty} S_N(x_0) = \frac{f(x_0^-) + f(x_0^+)}{2}
$$

ただし有限項の部分和 $S_N(x)$ を描くと，不連続点のすぐそばで元の段差よりおよそ 9 パーセントだけ突き抜ける波打ちが現れます。項数 $N$ を増やすと突き抜けの幅は不連続点に向かって狭まりますが，高さの割合そのものは消えません。この現象を**ギブス現象**といいます。

<figure class="problem-figure" markdown>
![不連続点付近におけるギブス現象の突き抜けを示す図](../../assets/figures/integral-transforms/01_000-t2-light.svg#only-light)
![不連続点付近におけるギブス現象の突き抜けを示す図](../../assets/figures/integral-transforms/01_000-t2-dark.svg#only-dark)
</figure>

また関数を互いに直交する波に分解すると，元の関数の2乗平均は各周波数成分の2乗の和に等しくなります。これはベクトル空間におけるピタゴラスの定理の無限次元版にあたり，**パーセバルの等式**と呼ばれます。

<div class="tb-box" data-title="パーセバルの等式" markdown>
周期 $2\pi$ の関数 $f(x)$ とそのフーリエ係数 $a_n, b_n$ の間に

$$
\frac{1}{\pi}\int_{-\pi}^{\pi} |f(x)|^2\,dx = \frac{|a_0|^2}{2} + \sum_{n=1}^\infty \left(|a_n|^2 + |b_n|^2\right)
$$

が成り立ちます。

</div>

物理では波のエネルギーや強度が振幅の2乗に比例するため，全エネルギーが各高調波のエネルギーの和に保たれることを示します。また数学の道具としても，適当な関数の展開と特定点への代入やパーセバルの等式を組み合わせることで，直接足しにくい無限級数の和を求めることもできます。

<div class="textbook-problems" markdown>
- [収束とギブス現象](01_030.md)
- [パーセバルの等式](01_040.md)
- [フーリエ級数による級数の和](01_050.md)
</div>

## 複素フーリエ級数

オイラーの公式を用いると，$\cos nx$ と $\sin nx$ を複素指数関数 $e^{inx}$ と $e^{-inx}$ へまとめることができます。この形は微分しても同じ関数が掛かるだけなので，実数の級数よりも見通しがよく，次のフーリエ変換への架け橋にもなります。

$$
f(x) \sim \sum_{n=-\infty}^\infty c_n e^{inx}
$$

複素指数の直交関係 $\int_{-\pi}^\pi e^{i(m-n)x}\,dx = 2\pi\,\delta_{mn}$ を用いると，**複素フーリエ係数** $c_n$ は

$$
c_n = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x)e^{-inx}\,dx \quad (n \in \mathbb{Z})
$$

というただ1つの式で表されます。

実係数との対応関係および複素形式でのパーセバルの等式は

$$
\begin{aligned}
c_n &= \frac{a_n - i b_n}{2},\quad c_{-n} = \frac{a_n + i b_n}{2} \quad (n \ge 1) \\
\frac{1}{2\pi}\int_{-\pi}^{\pi} |f(x)|^2\,dx &= \sum_{n=-\infty}^{\infty} |c_n|^2
\end{aligned}
$$

となります。

負の振動数 $n < 0$ も対等に扱うことで，係数やエネルギーの式が1本に整理されます。

<div class="textbook-problems" markdown>
- [複素フーリエ級数](01_060.md)
</div>

ここまでで周期関数を離散的な振動数の和に分解する方法を学びました。次の第2章では，1点に集中した点源やごく短い時間の衝撃を扱うための**デルタ関数**を学びます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第2章 デルタ関数の基本事項【積分変換】](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 フーリエ解析のいろいろな応用の基本事項【積分変換】](../06/00_textbook.md){ .related__link }</li>
<li markdown>[1次元束縛問題の基本事項【量子力学】](../../04quantum_mechanics/03/00_textbook.md){ .related__link }</li>
</ul>
</section>
