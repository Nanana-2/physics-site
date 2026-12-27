---
type: textbook
---

# 特殊関数の性質と変分法の応用の基本事項

ここまでの章で特殊関数の定義と変分法の原理をそれぞれ学びました。実際の物理計算では，漸近展開によって極限の振る舞いを見積もったり，母関数を偏微分して漸化式と直交性を同時に引き出したり，あるいは自由端点や高階微分を含む変分条件を組み立てたりする総合力が求められます。

この章では，特殊関数にまつわる発展的な計算技法と，力学・光学・量子力学・固有値問題における変分原理の応用をひとまとめにして整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 直交多項式の基本事項【特殊関数・変分法】](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第3章 ベッセル関数と球面調和関数の基本事項【特殊関数・変分法】](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第4章 変分法の基本事項【特殊関数・変分法】](../04/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 誤差関数・母関数と球面調和関数の直交性

熱拡散や正規分布の確率積分に現れる**誤差関数** $\operatorname{erf}(x)$ と**相補誤差関数** $\operatorname{erfc}(x)$ は次のように定義されます。

$$
\operatorname{erf}(x) = \frac{2}{\sqrt{\pi}}\int_0^x e^{-t^2}\,dt,\qquad \operatorname{erfc}(x) = \frac{2}{\sqrt{\pi}}\int_x^\infty e^{-t^2}\,dt
$$

$x \gg 1$ での漸近展開は，被積分関数を $-(2t)^{-1}(e^{-t^2})'$ と書き換えて部分積分を繰り返すだけで系統的に求められます。

また，エルミート多項式やベッセル関数の多彩な公式をいち早く導く近道が**母関数**の偏微分です。

$$
\begin{aligned}
e^{2xt - t^2} &= \sum_{n=0}^{\infty} \frac{H_n(x)}{n!}t^n \\
\exp\!\left[\frac{x}{2}\left(t - \frac{1}{t}\right)\right] &= \sum_{n=-\infty}^{\infty} J_n(x)t^n
\end{aligned}
$$

母関数をパラメータ $t$ や変数 $x$ で偏微分してべき級数の係数を比べれば3項間漸化式や微分関係式が機械的に得られ，重みつきで母関数どうしの積を積分すれば直交関係と規格化定数も一度に求まります。

同様に，ルジャンドル陪関数 $P_l^m(x)$ のロドリゲス表示と全立体角 $\int_0^\pi \sin\theta\,d\theta \int_0^{2\pi} d\phi$ にわたる積分を組み合わせることで，球面調和関数の正規直交関係が成り立つことが確かめられます。

$$
\int_0^{2\pi} d\phi \int_0^{\pi} \bigl[Y_l^m(\theta, \phi)\bigr]^* Y_{l'}^{m'}(\theta, \phi)\sin\theta\,d\theta = \delta_{ll'}\delta_{mm'}
$$

<div class="textbook-problems" markdown>
- [誤差関数](05_010.md)
- [エルミート多項式の母関数](05_020.md)
- [エルミート関数の直交性と規格化](05_030.md)
- [ルジャンドル陪関数](05_040.md)
- [球面調和関数の直交性](05_050.md)
- [ベッセル関数の母関数と漸化式](05_060.md)
</div>

## 物理原理と変分問題の拡張

物理学の多くの基本法則は，ある積分量を停留にするという変分原理の言葉で統一的に表せます。

- **力学のハミルトンの原理**: ラグランジアン $L = T - V$ の時間積分である作用 $S = \int_{t_1}^{t_2} L(q, \dot{q}, t)\,dt$ を停留にする条件 $\delta S = 0$ から運動方程式が導かれます。
- **光学のフェルマーの原理**: 屈折率 $n(\boldsymbol{r})$ の媒質中を光が進むときの光学的距離 $\int n\,ds$ の変分から，境界面でのスネルの屈折の法則が導かれます。
- **量子力学の変分原理**: 水素原子の基底状態のように試行波動関数にパラメータを含めてエネルギー期待値を最小化すれば，基底エネルギーと有効ボーア半径の良い見積もりが得られます。

さらに変分法そのものの拡張として，端点の値が固定されていない**自由端点問題**や，梁のたわみのように 2 階導関数 $y''$ まで含む汎関数，およびシュトゥルム・リウヴィル型の固有値問題への応用があります。

<figure class="problem-figure" markdown>
![右端点が動ける自由端点問題における変分曲線と境界条件の図](../../assets/figures/special-functions/05_000-t1-light.svg#only-light)
![右端点が動ける自由端点問題における変分曲線と境界条件の図](../../assets/figures/special-functions/05_000-t1-dark.svg#only-dark)
</figure>

上の図のように右端 $x_2$ で $\eta(x_2) \neq 0$ を許すと，部分積分から残る境界項が $0$ でなければならないため，端点での偏微分が $0$ になるという**自然境界条件**が自動的に課されます。また $f(x, y, y', y'')$ のように 2 階導関数まで含むときは部分積分を 2 回繰り返すことで 4 階のオイラー・ポアソン方程式が現れ，固有値問題ではレイリー商 $R[y]$ を最小にする関数が最小固有値と固有関数を与えることが示されます。

<div class="tb-box" data-title="自然境界条件と2階導関数を含む汎関数" markdown>
右端 $x = x_2$ が自由な場合は，オイラー・ラグランジュ方程式に加えて次の自然境界条件が課されます。

$$
\left.\frac{\partial f}{\partial y'}\right|_{x=x_2} = 0
$$

被積分関数が $y''$ まで含む汎関数 $\int_{x_1}^{x_2} f(x, y, y', y'')\,dx$ では次の方程式が成り立ちます。

$$
\frac{\partial f}{\partial y} - \frac{d}{dx}\left(\frac{\partial f}{\partial y'}\right) + \frac{d^2}{dx^2}\left(\frac{\partial f}{\partial y''}\right) = 0
$$
</div>

<div class="textbook-problems" markdown>
- [ハミルトンの原理と運動方程式](05_070.md)
- [フェルマーの原理と屈折の法則](05_080.md)
- [変分法による水素原子の基底状態](05_090.md)
- [端点が動く変分問題](05_100.md)
- [2階導関数を含む汎関数](05_110.md)
- [固有値問題の変分による特徴づけ](05_120.md)
</div>

これで特殊関数・変分法の全5章が完結しました。演習問題を通して，各関数の性質を導く手筋と変分計算の見通しを身につけてください。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[解析力学の基本事項【力学】](../../01mechanics/10/00_textbook.md){ .related__link }</li>
<li markdown>[中心力場と水素原子の基本事項【量子力学】](../../04quantum_mechanics/08/00_textbook.md){ .related__link }</li>
<li markdown>[摂動論・変分法・WKB近似の基本事項【量子力学】](../../04quantum_mechanics/10/00_textbook.md){ .related__link }</li>
</ul>
</section>
