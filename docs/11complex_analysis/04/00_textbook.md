---
type: textbook
---

# 留数定理と実積分の基本事項

第3章で導入したローラン展開の係数 $c_{-1}$ は，**留数**と呼ばれる特別な意味をもっています。閉曲線の内部にいくつ特異点があっても，積分の値に寄与するのは各特異点における $1/(z - z_k)$ の項の係数 $c_{-1}$ だけだからです。この事実をまとめた**留数定理**を手に入れると，実数関数の範囲では計算が難しい広義積分や三角関数の積分まで，複素平面の回り道によって驚くほど鮮やかに評価できるようになります。

この章では，極の位数に応じた留数の計算公式と留数定理から出発し，有理関数・三角関数・フーリエ型積分に使う**ジョルダンの補題**，実軸上の極を避ける**主値積分**，そして多価関数の分岐切断を回る積分経路の設計法を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 複素積分の基本事項【複素関数】](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第3章 級数展開と特異点の基本事項【複素関数】](../03/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 留数と留数定理

関数 $f(z)$ の孤立特異点 $z_0$ のまわりのローラン展開における $(z - z_0)^{-1}$ の係数 $c_{-1}$ を，$f(z)$ の $z_0$ における**留数**といい，$\operatorname{Res}(f, z_0)$ と記します。

閉曲線 $C$ の内部に有限個の孤立特異点 $z_1, z_2, \dots, z_k$ があるとき，経路 $C$ を各特異点を囲む小さな円 $C_1, \dots, C_k$ の和へ変形すると，各小円上では $(z - z_j)^n$ の積分のうち $n = -1$ の項だけが $2\pi i$ を残し，それ以外はすべて $0$ になります。

<figure class="problem-figure" markdown>
![閉曲線Cを内部の特異点まわりの小円C1とC2に分解する留数定理の図](../../assets/figures/complex-analysis/04_000-t1-light.svg#only-light)
![閉曲線Cを内部の特異点まわりの小円C1とC2に分解する留数定理の図](../../assets/figures/complex-analysis/04_000-t1-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="留数定理と極の留数公式" markdown>
単純閉曲線 $C$ の内部にある孤立特異点 $z_1, \dots, z_k$ に対し，反時計回りの周回積分は

$$
\oint_C f(z)\,dz = 2\pi i \sum_{j=1}^{k} \operatorname{Res}(f, z_j)
$$

で与えられます。

とくに $z_0$ が $1$ 位の極のとき，および $m$ 位の極であるときは，留数をそれぞれ

$$
\operatorname{Res}(f, z_0) = \lim_{z \to z_0} (z - z_0)f(z)
$$

という微分極限で計算できます。

$$
\operatorname{Res}(f, z_0) = \frac{1}{(m - 1)!}\lim_{z \to z_0} \frac{d^{m-1}}{dz^{m-1}}\bigl[(z - z_0)^m f(z)\bigr]
$$
</div>

また商 $f(z) = P(z)/Q(z)$ で $Q(z_0) = 0,\; Q'(z_0) \neq 0,\; P(z_0) \neq 0$ となる 1 位の極では，$\operatorname{Res}(f, z_0) = P(z_0)/Q'(z_0)$ とすぐに求まります。真性特異点の場合は，ローラン展開を直接書き出して $(z - z_0)^{-1}$ の係数を読み取ります。

<div class="textbook-problems" markdown>
- [留数の計算](04_010.md)
</div>

## 実積分への応用とジョルダンの補題

留数定理を実数定積分に役立てるには，積分範囲を複素平面内の閉経路の一部に埋め込み，残りの弧からの寄与が $0$ になるか元の積分に結びつくように経路を閉じます。代表的な型は次の通りです。

1. **三角関数の有理積分**: 区間 $[0, 2\pi]$ の $\cos\theta, \sin\theta$ を含む積分は，$z = e^{i\theta}$ として次の置換を行うと単位円周 $|z| = 1$ 上の複素積分に変わります。

$$
\cos\theta = \frac{1}{2}(z + z^{-1}),\quad \sin\theta = \frac{1}{2i}(z - z^{-1}),\quad d\theta = \frac{dz}{iz}
$$

2. **有理関数の実積分**: 無限区間 $(-\infty, \infty)$ で $|x|^2 f(x) \to 0$ のように十分速く減衰する積分は，実軸 $[-R, R]$ と上半平面の大半円 $C_R$ で閉じた経路をとり，$R \to \infty$ で $C_R$ 上の積分が消えることを使って上半平面の極の留数和へ持ち込みます。
3. **フーリエ型の振動積分**: $e^{iax}g(x)\;(a > 0)$ のような積分に上半平面の大半円 $C_R$ を組み合わせるとき，単純な長さ評価だけでは半円上の積分が消えない場合があります。ここで**ジョルダンの不等式** $\sin\theta \ge 2\theta/\pi\;(0 \le \theta \le \pi/2)$ を用いると，指数因子の減衰が半円の長さ $R$ を打ち勝って積分が $0$ に収束することが保証されます。これが**ジョルダンの補題**です。

$$
\lim_{R \to \infty} \int_{C_R} g(z)e^{iaz}\,dz = 0 \quad (a > 0,\; \max_{z \in C_R}|g(z)| \to 0)
$$

<div class="textbook-problems" markdown>
- [有理関数の実積分](04_020.md)
- [三角関数の積分](04_030.md)
- [ジョルダンの補題](04_040.md)
</div>

## 主値積分と分岐切断のある積分

特異点 $x_0$ が積分経路である実軸上に乗っている場合，通常の広義積分は発散しますが，特異点の左右を等しい幅 $\varepsilon$ だけ除いて極限をとる**コーシーの主値積分**は有限の値をもつことがあります。

$$
\mathcal{P}\int_{-\infty}^{\infty} f(x)\,dx = \lim_{\varepsilon \to +0} \left(\int_{-\infty}^{x_0 - \varepsilon} f(x)\,dx + \int_{x_0 + \varepsilon}^{\infty} f(x)\,dx\right)
$$

<figure class="problem-figure" markdown>
![上半平面の大半円と実軸上の極を迂回する小半円からなる積分経路の図](../../assets/figures/complex-analysis/04_000-t2-light.svg#only-light)
![上半平面の大半円と実軸上の極を迂回する小半円からなる積分経路の図](../../assets/figures/complex-analysis/04_000-t2-dark.svg#only-dark)
</figure>

上の図のように，実軸上の1位の極 $x_0$ を上側または下側の小さな半円弧 $C_\varepsilon$ で迂回すると，小半円を時計回りに回った積分はちょうど半周分の留数の負号つき寄与 $-\pi i\operatorname{Res}(f, x_0)$ を与えます。半円が半周しか回らないため因子 $2\pi i$ の半分である $\pi i$ が現れるのが特徴です。

また，被積分関数に $x^{a-1}$ や $\log x$ のような多価関数が含まれる実積分 $[0, \infty)$ では，正の実軸に分岐切断を入れて切断の上岸と下岸を往復し，原点まわりの小円と無限遠の大円で結ぶ鍵穴型の閉経路を用います。上岸と下岸で偏角が $2\pi$ だけ異なるために位相因子 $e^{2\pi i a} \neq 1$ の差が生じ，その差から元の実積分の値を引き出すことができます。

<div class="textbook-problems" markdown>
- [主値積分](04_050.md)
- [分岐切断のある積分](04_060.md)
</div>

これで留数定理と実積分の主要な技法がそろいました。次の第5章では，等角写像や偏角の原理，物理の因果律と結びつくクラマース・クローニッヒの関係など，複素関数のより広い応用へ進みます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第5章 複素関数の応用の基本事項【複素関数】](../05/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 いろいろな計算の基本事項【複素関数】](../06/00_textbook.md){ .related__link }</li>
<li markdown>[1変数の積分の基本事項【微積分】](../../14calculus/04/00_textbook.md){ .related__link }</li>
</ul>
</section>
