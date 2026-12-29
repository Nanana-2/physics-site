---
type: textbook
---

# 偏微分方程式の応用の基本事項

第5章では長方形や有限区間など，直交座標のまま境界を書きやすい領域で変数分離を行いました。しかし物理の現実の問題では，円板・球体・無限に広い空間のように境界の形が異なり，そのままでは変数が分離できない場面が多くあります。

この章では，境界の形に合わせて極座標や球座標で変数分離を行うときの式の形を整理します。さらに無限区間での拡散を表す**熱核**の畳み込み積分と，境界に定数でない値が与えられた非斉次境界条件の扱い方をまとめます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[弦の振動と変数分離【微分方程式】](../05/05_030.md){ .related__link }</li>
<li markdown>[重積分の物理への応用【微積分】](../../14calculus/06/06_060.md){ .related__link }</li>
</ul>
</section>

## 対称性に合わせた座標での変数分離

変数分離法がうまく働くための条件は，方程式の演算子が分離できることだけでなく，**領域の境界が座標の1つを一定においた面で表せること**です。円形領域なら極座標 $(r, \theta)$ で境界が $r = R$ となり，球領域なら球座標 $(r, \theta, \phi)$ で境界が $r = R$ となります。

たとえば極座標のラプラス方程式では，$u(r, \theta) = R(r)\Theta(\theta)$ を代入して変数分離を行うと

$$
\frac{\partial^2 u}{\partial r^2} + \frac{1}{r}\frac{\partial u}{\partial r} + \frac{1}{r^2}\frac{\partial^2 u}{\partial \theta^2} = 0
$$

の2本の方程式に分かれます。

$$
\begin{aligned}
\frac{d^2 \Theta}{d\theta^2} + n^2 \Theta &= 0 \\
r^2\frac{d^2 R}{dr^2} + r\frac{dR}{dr} - n^2 R &= 0
\end{aligned}
$$

このように座標系に応じて特徴的な常微分方程式が現れ，境界条件や周期条件から固有値が決まります。

- 角度 $\theta$ や $\phi$ 方向には周期境界条件や極での有界性がつき，三角関数やルジャンドル多項式が現れます。
- 円板の動径方向ではオイラー型やベッセル方程式が現れ，境界 $r = R$ での条件から固有値が決まります。
- 3次元直交座標の箱では，各方向の固有値が足し合わされて全エネルギーを決めます。

<aside class="rigor-note" data-summary="中心で発散する解を除外する理由" markdown>
円板や球の内部を含む領域でラプラス方程式や波動方程式を解くとき，動径方向の一般解には $\ln r$ や $r^{-n}$ のように原点 $r = 0$ で無限大に発散する項が含まれます。物理の場が原点で有限にとどまるという正則性の条件を課すことで，発散する項の係数を $0$ に落とすことができます。
</aside>

<div class="textbook-problems" markdown>
- [円形領域のラプラス方程式](06_010.md)
- [球座標のラプラス方程式と軸対称解](06_020.md)
- [円形膜の振動](06_050.md)
- [箱の中の粒子と変数分離](06_060.md)
</div>

## 無限領域の熱核と非斉次境界条件

有限の棒の熱伝導では固有振動数が離散的になり，解はフーリエ級数の和になりました。これに対して無限に長い直線上で熱の伝わり方を調べるときは，許される波数 $k$ が連続になるため，和の代わりに積分で表されます。

初期時刻に原点へ集中した単位量の熱が時刻 $t > 0$ にどう広がるかを表す基本解を**熱核**といいます。

$$
K(x, t) = \frac{1}{\sqrt{4\pi\kappa t}} \exp\!\left(-\frac{x^2}{4\kappa t}\right)
$$

<figure class="problem-figure" markdown>
![熱核のガウス分布が時間とともに広がりながら平らになる様子](../../assets/figures/differential-equations/06_000-t1-light.svg#only-light)
![熱核のガウス分布が時間とともに広がりながら平らになる様子](../../assets/figures/differential-equations/06_000-t1-dark.svg#only-dark)
</figure>

上の図のように，熱核は時間がたつにつれて幅が $\sqrt{\kappa t}$ に比例して広がり，全体の積分値を $1$ に保ったまま平らになっていきます。任意の初期温度分布 $u(x, 0) = f(x)$ に対する解は，この熱核との畳み込み積分で与えられます。

$$
u(x, t) = \int_{-\infty}^\infty K(x - \xi, t)\,f(\xi)\,d\xi
$$

また境界の温度が $0$ でない**非斉次境界条件**がつく場合は，そのままでは解の線形結合が境界条件を満たしません。このときは，まず時間によらない**定常解** $u_{\mathrm{s}}(x)$ を1つ見つけて差し引き，境界の値が $0$ にそろう新しい未知関数 $v(x, t) = u(x, t) - u_{\mathrm{s}}(x)$ をつくることで，第5章の同次境界条件の変数分離法に持ち込むことができます。

<div class="tb-box" data-title="非斉次境界条件の分解" markdown>
境界で定常値をもつ未知関数 $u(x, t)$ は，定常解 $u_{\mathrm{s}}(x)$ と同次境界条件を満たす過渡成分 $v(x, t)$ の和に分けます。

$$
u(x, t) = u_{\mathrm{s}}(x) + v(x, t)
$$
</div>

<div class="textbook-problems" markdown>
- [熱核と無限長の熱伝導](06_030.md)
- [非斉次の境界条件](06_040.md)
</div>

ここまでで偏微分方程式の応用的な解法が一通りそろいました。次の第7章では，特殊な非線形方程式の変換や1次元自励系の見方，そして摂動法と数値解法による近似の考え方を整理します。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第7章 いろいろな解法と近似の基本事項【微分方程式】](../07/00_textbook.md){ .related__link }</li>
<li markdown>[円形膜の振動数【特殊関数・変分法】](../../12special_functions/03/03_030.md){ .related__link }</li>
<li markdown>[球面調和関数の具体形【特殊関数・変分法】](../../12special_functions/03/03_050.md){ .related__link }</li>
</ul>
</section>
