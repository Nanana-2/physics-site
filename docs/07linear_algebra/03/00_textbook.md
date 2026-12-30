---
type: textbook
---

# 固有値問題と対角化の基本事項

連成振動の運動方程式や量子力学のハミルトニアン，離散時間の状態遷移では，行列を何回も掛けたり行列を含む微分方程式を解いたりする計算が現れます。成分どうしが複雑に絡み合ったままでは先の見通しが立ちませんが，行列が定数倍としてしか作用しない特別な方向を物差しに選び直すと，行列の作用を各固有方向ごとの独立な定数倍へと分解して扱えます。

この章では，その特別な方向を与える**固有値と固有ベクトル**から出発し，行列を対角行列に移す**対角化**の条件と，対角化できない場合の**ジョルダン標準形**を整理します。あわせて行列の多項式や指数関数，さらに格子模型などで現れる巡回行列・三重対角行列の固有値問題への道筋をまとめます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[基底変換と表現行列の変化【線形代数】](../01/01_050.md){ .related__link }</li>
<li markdown>[行列式の性質【線形代数】](../02/02_010.md){ .related__link }</li>
</ul>
</section>

## 固有値と対角化

一般のベクトル $\boldsymbol{x}$ に行列 $A$ を掛けると向きも長さも変わります。しかし特別なベクトル $\boldsymbol{v} \neq \boldsymbol{0}$ に対しては，同じ直線上にとどまったままスカラー $\lambda$ 倍になることがあります。

$$
A\boldsymbol{v} = \lambda\boldsymbol{v}
$$

この $\lambda$ を $A$ の**固有値**，$\boldsymbol{v}$ を属する**固有ベクトル**といいます。

<figure class="problem-figure" markdown>
![一般のベクトルの回転と固有ベクトルが同じ直線上に保たれる図](../../assets/figures/linear-algebra/03_000-t1-light.svg#only-light)
![一般のベクトルの回転と固有ベクトルが同じ直線上に保たれる図](../../assets/figures/linear-algebra/03_000-t1-dark.svg#only-dark)
</figure>

上の定義式は $(A - \lambda I)\boldsymbol{v} = \boldsymbol{0}$ と書き直せるため，零ベクトルでない解をもつ条件として**固有方程式**が得られます。

$$
\det(A - \lambda I) = 0
$$

もし $n$ 次の行列 $A$ に対して一次独立な $n$ 本の固有ベクトルが見つかるなら，それらを列に並べた正則行列 $P$ を用いて，行列 $A$ を対角成分だけに固有値が並ぶ対角行列 $D$ に移すことができます。これを**対角化**といいます。

<figure class="problem-figure" markdown>
![基底変換による対角化の可換図式](../../assets/figures/linear-algebra/03_000-t2-light.svg#only-light)
![基底変換による対角化の可換図式](../../assets/figures/linear-algebra/03_000-t2-dark.svg#only-dark)
</figure>

上の図のように，対角化が成り立つとき $A = P D P^{-1}$ となります。これを用いると行列の $m$ 乗は $A^m = P D^m P^{-1}$ と計算でき，対角行列 $D$ の各成分を $m$ 乗するだけで求まります。

異なる固有値に属する固有ベクトルは一次独立になるため，固有値がすべて相異なれば対角化できます。一方，固有値に重複があるときは，各固有値について固有空間の次元 $\dim \operatorname{Ker}(A - \lambda I)$ が重複度と一致するかどうかで対角化できるかが決まります。

<div class="textbook-problems" markdown>
- [固有値と固有ベクトル](03_010.md)
- [対角化可能の条件](03_020.md)
</div>

## ケイリー・ハミルトンとジョルダン標準形

$n$ 次正方行列 $A$ の固有多項式 $\varphi(\lambda) = \det(\lambda I - A)$ において，$\lambda$ を行列 $A$ に置き換えた行列多項式は零行列になります。これを**ケイリー・ハミルトンの定理**といいます。

$$
\varphi(A) = O
$$

これを使うと，$A^n$ 以上の高い次数のべきをすべて $n - 1$ 次以下の $A$ の多項式に次数下げできます。また固有ベクトルの本数が $n$ 本に満たず対角化できない行列でも，一般固有ベクトルを補うことで，各ブロックの中で対角線のすぐ上に $1$ が並ぶ**ジョルダン標準形**に相似変換できます。ジョルダンブロックを含む行列では，累乗や時間発展に $n$ や $t$ の多項式が掛かる振る舞いが現れます。

<div class="tb-box" data-title="対角化と行列の関数" markdown>
行列の指数関数はべき級数によって定義されます。

$$
e^{tA} = \sum_{k=0}^\infty \frac{t^k}{k!} A^k
$$

$A = P D P^{-1}$ と対角化できるときは，対角成分ごとに指数関数をとるだけで計算できます。

$$
e^{tA} = P e^{tD} P^{-1}
$$
</div>

これによって，連立1階線形微分方程式 $d\boldsymbol{x}/dt = A\boldsymbol{x}$ の解も $\boldsymbol{x}(t) = e^{tA}\boldsymbol{x}(0)$ と1つの形で表すことができます。

<aside class="rigor-note" data-summary="ジョルダンブロックの指数関数" markdown>
対角化できない行列でも，ジョルダン標準形に移し，各ジョルダン細胞 $J = \lambda I + N$ ごとに計算できます。$I$ と冪零行列 $N$ が可換であるため $e^{t(\lambda I + N)} = e^{\lambda t} e^{tN}$ と分解でき，$N$ のあるべき乗以上が零行列になることから有限項の多項式で止まります。
</aside>

<div class="textbook-problems" markdown>
- [ケイリー・ハミルトンの定理](03_030.md)
- [ジョルダン標準形](03_040.md)
- [行列の累乗と漸化式](03_050.md)
- [行列の指数関数](03_060.md)
</div>

## 対称性・構造をもつ大きな行列の固有値

物理の結晶模型や格子上の振動では，$n \times n$ の大きな行列の固有値を求める必要があります。サイズが大きくても成分の並びに規則性があれば，すべての要素を展開せずに固有値を取り出すことができます。

周期的な境界条件をもつ系で現れる**巡回行列**では，並進対称性から $1$ の $n$ 乗根のべきを並べたフーリエ型のベクトルがそのまま固有ベクトルになります。また最近接の相互作用だけを含む系で現れる**三重対角行列**では，成分が一定の場合，固有多項式を第1行で余因子展開すると漸化式が立ち，三角関数を用いた閉じた形で固有値を求めることができます。

<div class="textbook-problems" markdown>
- [巡回行列の固有値](03_070.md)
- [三重対角行列の固有値](03_080.md)
</div>

ここまでで固有値問題と対角化の基本的な仕組みがそろいました。次の第4章ではベクトル空間に長さや角度を決める内積を導入し，直交基底による直交対角化へ進みます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第4章 内積空間と直交化の基本事項【線形代数】](../04/00_textbook.md){ .related__link }</li>
<li markdown>[連立1階線形方程式【微分方程式】](../../08differential_equations/03/03_010.md){ .related__link }</li>
<li markdown>[三重対角行列の固有値と格子振動【物性物理学】](../../06solid_state/04/04_010.md){ .related__link }</li>
</ul>
</section>
