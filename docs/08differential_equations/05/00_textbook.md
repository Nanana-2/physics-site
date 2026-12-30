---
type: textbook
---

# 偏微分方程式の基礎の基本事項

常微分方程式では変数は時間 $t$ あるいは位置 $x$ の1つだけでした。しかし波の伝播や熱の広がり，空間の静電ポテンシャルのように，物理の場の量は空間座標と時間の両方に依存します。複数の変数による偏導関数を含む方程式を**偏微分方程式**といいます。

この章では，波が形を保って伝わる様子をとらえる**特性曲線**とダランベールの解から出発し，変数分離法によって偏微分方程式を常微分方程式の組へ分解する式を整理します。最後に2階偏微分方程式の3つの基本型と，それぞれの性質の違いをまとめます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[定数係数の同次方程式【微分方程式】](../02/02_010.md){ .related__link }</li>
<li markdown>[固有関数の直交性と展開【微分方程式】](../04/04_050.md){ .related__link }</li>
</ul>
</section>

## 特性曲線と波動方程式

1階の移流方程式のように，ある決まった曲線の上をたどると未知関数 $u(x, t)$ の変化が単純な常微分方程式に落ちることがあります。

$$
\frac{\partial u}{\partial t} + c \frac{\partial u}{\partial x} = 0
$$

この式は，速さ $c$ で動く座標 $\xi = x - ct$ に沿って $u$ の変化が $0$ になることを表しています。この特別な直線 $x - ct = \text{const.}$ を**特性曲線**といい，初期の波形 $u(x, 0) = f(x)$ がそのままの形を保って $u(x, t) = f(x - ct)$ として速さ $c$ で伝わります。

同じ見方は1次元**波動方程式**にもそのまま使えます。

$$
\frac{\partial^2 u}{\partial t^2} = c^2 \frac{\partial^2 u}{\partial x^2}
$$

特性座標 $\xi = x - ct$ と $\eta = x + ct$ に移すと方程式が $\partial^2 u / (\partial\xi\partial\eta) = 0$ となるため，一般解は右へ進む波 $F(x - ct)$ と左へ進む波 $G(x + ct)$ の和になります。初期変位 $u(x, 0) = f(x)$ と初期速度 $u_t(x, 0) = g(x)$ を与えると**ダランベールの解**が得られます。

$$
u(x, t) = \frac{1}{2}\bigl\{f(x - ct) + f(x + ct)\bigr\} + \frac{1}{2c}\int_{x - ct}^{x + ct} g(s)\,ds
$$

<figure class="problem-figure" markdown>
![波動方程式の特性曲線と時刻t・位置xでの依存領域](../../assets/figures/differential-equations/05_000-t1-light.svg#only-light)
![波動方程式の特性曲線と時刻t・位置xでの依存領域](../../assets/figures/differential-equations/05_000-t1-dark.svg#only-dark)
</figure>

上の図のように，時刻 $t$・位置 $x$ における値 $u(x, t)$ は，初期時刻 $t = 0$ の区間 $[x - ct, x + ct]$ の情報だけで決まり，有限の速さ $c$ で影響が伝わる様子がはっきり見えます。

<div class="textbook-problems" markdown>
- [1階偏微分方程式と特性曲線](05_010.md)
- [波動方程式とダランベールの解](05_020.md)
</div>

## 変数分離法と2階偏微分方程式の分類

有限の区間や領域に境界条件がつくと，進行波どうしが端で反射し合って定在波をつくります。このような境界値問題でよく使われるのが，未知関数を空間と時間の関数の積で仮定する**変数分離法**です。

$$
u(x, t) = X(x)T(t)
$$

たとえば波動方程式に代入して両辺を $c^2 X(x)T(t)$ で割ると，$t$ だけの式と $x$ だけの式が等しくなります。

$$
\frac{1}{c^2 T(t)}\frac{d^2 T}{dt^2} = \frac{1}{X(x)}\frac{d^2 X}{dx^2} = -\lambda
$$

$x$ を動かしても $t$ を動かしても値が変わらないため，共通の値は定数 $-\lambda$ に限られます。こうして1本の偏微分方程式は，空間と時間の2本の常微分方程式に分解されます。

$$
\begin{aligned}
\frac{d^2 X}{dx^2} + \lambda X &= 0 \\
\frac{d^2 T}{dt^2} + c^2\lambda T &= 0
\end{aligned}
$$

<figure class="problem-figure" markdown>
![両端固定の弦における変数分離の固有モード](../../assets/figures/differential-equations/05_000-t2-light.svg#only-light)
![両端固定の弦における変数分離の固有モード](../../assets/figures/differential-equations/05_000-t2-dark.svg#only-dark)
</figure>

上の図のように，境界条件を満たす解は離散的な固有振動モード $X_n(x)$ に限られ，一般の解はそれらの重ね合わせとして表されます。この重ね合わせの係数を決める役割を果たすのがフーリエ級数や固有関数の直交性です。

2階線形偏微分方程式は，2階微分の係数が作る判別式 $B^2 - AC$ の符号によって次の3つの型に分類され，それぞれ解の性質が大きく異なります。

<div class="tb-box" data-title="2階線形偏微分方程式の3つの分類" markdown>
$$
A\frac{\partial^2 u}{\partial x^2} + 2B\frac{\partial^2 u}{\partial x\partial y} + C\frac{\partial^2 u}{\partial y^2} + \cdots = 0
$$

- **双曲型** $B^2 - AC > 0$：波動方程式が代表で，情報が有限の速さで特性曲線に沿って伝わります。
- **放物型** $B^2 - AC = 0$：熱伝導方程式が代表で，時間とともに分布が滑らかに拡散して平らになります。
- **楕円型** $B^2 - AC < 0$：ラプラス方程式が代表で，領域全体の境界条件から内部の滑らかな定常分布が決まります。
</div>

<aside class="rigor-note" data-summary="変数分離解の重ね合わせが成り立つ根拠" markdown>
変数分離で得られる1つの積の形 $X_n(x)T_n(t)$ は非常に特殊な解にすぎません。しかし元の偏微分方程式と境界条件がともに線形・同次であるため，解の一次結合もすべて解になり，直交関数系で初期条件や境界条件を展開することで一般の解を組み立てることができます。
</aside>

<div class="textbook-problems" markdown>
- [弦の振動と変数分離](05_030.md)
- [熱伝導方程式と変数分離](05_040.md)
- [長方形領域のラプラス方程式](05_050.md)
- [偏微分方程式の分類](05_060.md)
</div>

ここまでで偏微分方程式の基本的な型と変数分離・特性曲線の考え方がそろいました。次の第6章では，円や球などの対称性をもつ領域や無限長領域，非斉次の境界条件へ手法を広げます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第6章 偏微分方程式の応用の基本事項【微分方程式】](../06/00_textbook.md){ .related__link }</li>
<li markdown>[無限に深い井戸型ポテンシャル【量子力学】](../../04quantum_mechanics/03/03_010.md){ .related__link }</li>
<li markdown>[熱方程式の解法【積分変換】](../../10integral_transforms/04/04_020.md){ .related__link }</li>
</ul>
</section>
