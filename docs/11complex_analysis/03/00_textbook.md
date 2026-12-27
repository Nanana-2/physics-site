---
type: textbook
---

# 級数展開と特異点の基本事項

第2章で見たように，複素平面で正則な関数は無限回微分可能であり，その値は境界上の積分で表されます。積分核 $1/(\zeta - z)$ を等比級数として展開すると，正則関数が収束円の中で必ずべき級数として表されること，さらには特異点を囲む円環領域でも負べきを含む級数へと広げられることが見えてきます。

この章では，**テイラー展開**と収束半径，孤立特異点のまわりの**ローラン展開**，負べきの現れ方による**特異点の分類**，そして関数の定義域を広げる**解析接続**の考え方を学びます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 複素積分の基本事項【複素関数】](../02/00_textbook.md){ .related__link }</li>
<li markdown>[テイラー展開とマクローリン展開の基本事項【微積分】](../../14calculus/03/00_textbook.md){ .related__link }</li>
</ul>
</section>

## テイラー展開と収束半径

点 $z_0$ を中心とする円板 $|z - z_0| < R$ 内で $f(z)$ が正則であるとき，コーシーの積分公式の分母にある $1/(\zeta - z)$ を等比級数

$$
\frac{1}{\zeta - z} = \frac{1}{(\zeta - z_0) - (z - z_0)} = \sum_{n=0}^{\infty} \frac{(z - z_0)^n}{(\zeta - z_0)^{n+1}}
$$

として展開し項別に積分すると，次の**テイラー展開**が円板全体で収束することが証明されます。

$$
f(z) = \sum_{n=0}^{\infty} a_n (z - z_0)^n,\qquad a_n = \frac{f^{(n)}(z_0)}{n!}
$$

実数関数では無限回微分可能でもテイラー級数が元の関数と一致しない例がありますが，複素正則関数はそのような例外を許さず，中心 $z_0$ から最も近い特異点までの距離がそのまま**収束半径** $R$ を定めます。べき級数 $\sum_{n=0}^\infty a_n(z - z_0)^n$ の収束半径 $R$ は，係数の比やべき根から計算できます。

$$
\frac{1}{R} = \limsup_{n \to \infty} |a_n|^{1/n}
$$

係数の比の極限があるときは，次の式も使うことができます。

$$
\frac{1}{R} = \lim_{n \to \infty} \left|\frac{a_{n+1}}{a_n}\right|
$$

<div class="textbook-problems" markdown>
- [テイラー展開と収束半径](03_010.md)
</div>

## ローラン展開と特異点の分類

点 $z_0$ の近傍に特異点が含まれるため円板全体では正則でない場合でも，2つの同心円に挟まれた**円環領域** $r_1 < |z - z_0| < r_2$ で正則であれば，正のべきだけでなく負のべきも含めた級数で展開できます。これが**ローラン展開**です。

<figure class="problem-figure" markdown>
![ローラン展開が成り立つ円環領域 r1 < |z - z0| < r2 の図](../../assets/figures/complex-analysis/03_000-t1-light.svg#only-light)
![ローラン展開が成り立つ円環領域 r1 < |z - z0| < r2 の図](../../assets/figures/complex-analysis/03_000-t1-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="ローラン展開と展開係数" markdown>
円環領域 $r_1 < |z - z_0| < r_2$ で正則な関数 $f(z)$ は，次のように展開されます。

$$
f(z) = \sum_{n=-\infty}^{\infty} c_n (z - z_0)^n
$$

展開係数 $c_n$ は円環内の閉曲線 $C$ に沿う積分で与えられます。

$$
c_n = \frac{1}{2\pi i}\oint_C \frac{f(\zeta)}{(\zeta - z_0)^{n+1}}\,d\zeta \quad (n \in \mathbb{Z})
$$
</div>

領域によって $1/(z - a)$ を $|z| < |a|$ の級数で展開するか，あるいは $|z| > |a|$ の級数で展開するかが変わるため，同じ関数でも選ぶ円環領域ごとにローラン展開の係数が異なります。

とくに $z_0$ が孤立特異点であり穴あき円板 $0 < |z - z_0| < r_2$ で展開したとき，負のべきの集まり $\sum_{n=1}^\infty c_{-n}(z - z_0)^{-n}$ を**主要部**といい，その現れ方によって孤立特異点は次の3種類に分類されます。

- **除去可能特異点**: $c_{-n} = 0\;(n \ge 1)$ となり負べきが1つも現れない場合で，適切な値を補えば $z_0$ でも正則になります。
- **$m$ 位の極**: $c_{-m} \neq 0$ かつ $n > m$ ですべて $c_{-n} = 0$ となり，主要部が有限項で止まる場合です。
- **真性特異点**: $c_{-n} \neq 0$ となる負べきが無限個存在する場合で，極限の振る舞いが極めて激しくなります。

ローラン展開の $n = -1$ の係数 $c_{-1}$ は留数と呼ばれ，第4章で扱う複素積分計算の主役になります。

<div class="textbook-problems" markdown>
- [ローラン展開](03_020.md)
- [特異点の分類](03_030.md)
</div>

## 解析接続の入口

ある収束円板 $D_0$ の内部でべき級数として定義された関数 $f_1(z)$ も，その境界の向こう側に別の方法で定義域を広げられることがあります。$D_0$ 内の別の点 $z_1$ を中心にテイラー展開し直すと，新しい収束円板 $D_1$ がもとの円板 $D_0$ の外側へはみ出す場合があり，重なった領域で一致することから関数を滑らかに延長できます。

<figure class="problem-figure" markdown>
![収束円板の重なりによる解析接続の図](../../assets/figures/complex-analysis/03_000-t2-light.svg#only-light)
![収束円板の重なりによる解析接続の図](../../assets/figures/complex-analysis/03_000-t2-dark.svg#only-dark)
</figure>

このように定義域を広げる操作を**解析接続**といいます。複素正則関数には**一致の定理**があり，つながった領域上の2つの正則関数が集積点をもつ点列上で一致すれば，領域全体で完全に等しくなります。そのため，解析接続の結果は経路や手順を定めた領域上でただ1通りに決まります。物理学ではガンマ関数や相関関数，散乱振幅を複素数パラメータへ拡張する際に本質的な役割を果たします。

<div class="textbook-problems" markdown>
- [解析接続の入口](03_040.md)
</div>

これで級数展開と特異点の構造が整いました。次の第4章では，ローラン展開の係数 $c_{-1}$ を利用して複雑な実積分を鮮やかに計算する**留数定理**を学びます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第4章 留数定理と実積分の基本事項【複素関数】](../04/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 いろいろな計算の基本事項【複素関数】](../06/00_textbook.md){ .related__link }</li>
<li markdown>[多変数関数の微分の基本事項【微積分】](../../14calculus/05/00_textbook.md){ .related__link }</li>
</ul>
</section>
