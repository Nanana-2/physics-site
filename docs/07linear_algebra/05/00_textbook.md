---
type: textbook
---

# エルミート行列とユニタリー行列の基本事項

量子力学で粒子の状態を表す波動関数や状態ベクトルは，複素数を成分にもつ空間の上で定義されます。実数のベクトル空間で実対称行列と直交行列が担っていた役割を，複素数の世界では**エルミート行列**と**ユニタリー行列**が引き継ぎます。

この章では，複素内積のもとでエルミート行列の固有値が必ず実数になり，異なる固有値に属する固有ベクトルが直交する理由を整理します。さらに正規行列のスペクトル分解や，可換な行列の同時対角化，2準位系を表すパウリ行列，そして基底によらないトレースと行列式の不変性をまとめます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[内積とノルム【線形代数】](../04/04_010.md){ .related__link }</li>
<li markdown>[実対称行列の直交対角化【線形代数】](../04/04_050.md){ .related__link }</li>
</ul>
</section>

## エルミート行列とユニタリー対角化

複素ベクトル空間 $\mathbb{C}^n$ では，一方のベクトルの複素共役転置をとって内積を定めます。

$$
(\boldsymbol{x}, \boldsymbol{y}) = \boldsymbol{x}^\dagger \boldsymbol{y}
$$

転置してさらに各成分の複素共役をとった行列 $A^\dagger$ を**随伴行列**といいます。随伴行列が自分自身と一致する $H^\dagger = H$ を満たす行列を**エルミート行列**といい，随伴行列が逆行列になる $U^\dagger U = U U^\dagger = I$ を満たす行列を**ユニタリー行列**といいます。

エルミート行列 $H$ には，内積の式 $(H\boldsymbol{x}, \boldsymbol{y}) = (\boldsymbol{x}, H\boldsymbol{y})$ から導かれる2つの重要な性質があります。1つは固有値がすべて実数になることであり，もう1つは異なる固有値に属する固有ベクトルどうしが必ず直交することです。そのためエルミート行列はユニタリー行列 $U$ を使って必ず対角化できます。

$$
U^\dagger H U = \operatorname{diag}(\lambda_1, \dots, \lambda_n)
$$

量子力学で観測できる物理量がエルミート演算子で表されるのも，測定値に対応する固有値が必ず実数になり，異なる測定結果に対応する状態が直交するためです。

さらに $A^\dagger A = A A^\dagger$ を満たす行列を**正規行列**といいます。エルミート行列もユニタリー行列も正規行列に含まれ，一般に正規行列はユニタリー対角化できます。正規行列 $A$ の正規直交固有ベクトル $\boldsymbol{u}_i$ を用いると，行列そのものを各固有空間への射影の和として表すことができます。これを**スペクトル分解**といいます。

<div class="tb-box" data-title="ユニタリー対角化とスペクトル分解" markdown>
正規行列 $A$ の固有値 $\lambda_i$ と正規直交固有ベクトル $\boldsymbol{u}_i$ を用いると，次のように分解できます。

$$
A = \sum_{i=1}^n \lambda_i \boldsymbol{u}_i \boldsymbol{u}_i^\dagger
$$
</div>

<div class="textbook-problems" markdown>
- [エルミート行列の固有値](05_010.md)
- [ユニタリー対角化](05_020.md)
- [正規行列とスペクトル分解](05_030.md)
</div>

## 同時対角化・パウリ行列・不変量

2つのエルミート行列 $A$ と $B$ があるとき，これらを同じ1組の正規直交基底で同時に対角化できるための必要十分条件は，2つの行列が交換することです。

$$
AB = BA
$$

<figure class="problem-figure" markdown>
![可換な行列によって縮退した固有空間がさらに分解される図](../../assets/figures/linear-algebra/05_000-t1-light.svg#only-light)
![可換な行列によって縮退した固有空間がさらに分解される図](../../assets/figures/linear-algebra/05_000-t1-dark.svg#only-dark)
</figure>

上の図のように，$A$ の固有値 $\lambda_1$ に対応する固有空間 $V_{\lambda_1}$ が2次元以上に縮退していても，$AB = BA$ ならば $B$ は $V_{\lambda_1}$ を自分自身の中に写します。そのため固有空間の内部で $B$ を独立に対角化でき，$A$ と $B$ に共通の固有基底をつくることができます。

単位行列 $I$ とあわせて2次のエルミート行列の基底となり，量子力学のスピンや2準位系で頻出するのが**パウリ行列** $\sigma_x, \sigma_y, \sigma_z$ です。これらはエルミートかつユニタリーであり，2乗すると単位行列 $I$ になり，積の間には交換関係と反交換関係が成り立ちます。

また行列を基底変換 $P^{-1} A P$ しても変わらない量として，対角成分の和である**トレース** $\operatorname{tr} A$ と**行列式** $\det A$ があります。$\operatorname{tr}(AB) = \operatorname{tr}(BA)$ という性質から基底変換による不変性が従い，対角化と合わせるとトレースは固有値の和，行列式は固有値の積に一致します。

<aside class="rigor-note" data-summary="同時対角化が量子力学でもつ意味" markdown>
量子力学では，物理量に対応する演算子が可換であれば共通の固有状態が存在するため，2つの物理量を同時に確定した値として測定できます。逆に位置と運動量のように交換しない演算子どうしには共通の固有基底が存在せず，一方を確定させると他方に揺らぎが残ります。
</aside>

<div class="textbook-problems" markdown>
- [可換な行列の同時対角化](05_040.md)
- [パウリ行列の性質](05_050.md)
- [行列のトレースと行列式の不変性](05_060.md)
</div>

ここまでで複素空間のエルミート行列とユニタリー行列の理論がそろいました。次の第6章では，ここまで学んだ固有値と対角化が力学や量子力学，確率過程などの物理モデルでどのように使われるかをまとめます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第6章 物理への応用の基本事項【線形代数】](../06/00_textbook.md){ .related__link }</li>
<li markdown>[エルミート演算子と固有値【量子力学】](../../04quantum_mechanics/01/01_060.md){ .related__link }</li>
<li markdown>[スピン1/2の行列表現【量子力学】](../../04quantum_mechanics/07/07_010.md){ .related__link }</li>
</ul>
</section>
