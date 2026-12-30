---
type: textbook
---

# 積分定理の基本事項

1変数の微積分学では，区間の内部で導関数を積分すると両端の値の差に等しいという基本定理がありました。ベクトル解析における**ガウスの発散定理**や**ストークスの定理**は，その3次元への拡張にあたり，領域の内部で測った湧き出しや渦の総和を，領域を囲む境界上の積分へと変換してくれます。

この章では，発散定理・ストークスの定理・平面のグリーンの定理という3つの定理を互いの関係とともに整理します。さらに，偏微分方程式の境界値問題に欠かせないグリーンの恒等式，物理の保存則を表す連続の式，そして任意のベクトル場を縦波と横波に分けるヘルムホルツの分解定理へとつなげます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 勾配・発散・回転の基本事項【ベクトル解析】](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第4章 線積分と面積分の基本事項【ベクトル解析】](../04/00_textbook.md){ .related__link }</li>
</ul>
</section>

## ガウスの発散定理と物理の保存則

滑らかな閉曲面 $S = \partial V$ で囲まれた3次元領域 $V$ と，その内部で連続微分可能なベクトル場 $\boldsymbol{A}$ を考えます。領域 $V$ を微小な直方体や細胞に細かく分割すると，隣接する細胞どうしが共有する内側の境界面では外向き法線ベクトルが互いに逆向きになるため，通り抜ける流束は対になって打ち消し合います。

<figure class="problem-figure" markdown>
![領域分割による内側の流束の打ち消し合いと発散定理の図](../../assets/figures/vector-analysis/05_000-t1-light.svg#only-light)
![領域分割による内側の流束の打ち消し合いと発散定理の図](../../assets/figures/vector-analysis/05_000-t1-dark.svg#only-dark)
</figure>

結局，最外周の表面 $S$ を通って外へ出ていく正味の流束だけが残り，それが各微小体積での湧き出し $\nabla\cdot\boldsymbol{A}$ の総和と一致します。これが**ガウスの発散定理**です。

<div class="tb-box" data-title="ガウスの発散定理" markdown>
閉曲面 $S$ が囲む体積領域 $V$ と外向き単位法線ベクトル $\boldsymbol{n}$ に対し

$$
\int_V \nabla \cdot \boldsymbol{A}\,dV = \int_S \boldsymbol{A} \cdot \boldsymbol{n}\,dS
$$

が成り立ちます。

</div>

発散定理を使うと，物理における保存則を大域的な形から局所的な微分方程式へ書き換えられます。体積密度 $\rho(\boldsymbol{r}, t)$ と流束密度 $\boldsymbol{j}(\boldsymbol{r}, t)$ をもつ保存量について，領域 $V$ 内の総量の減少率が境界 $S$ からの流出量に等しいという積分形の保存則に発散定理を当てはめ，領域 $V$ の任意性を用いると次の**連続の式**が得られます。

$$
\frac{\partial \rho}{\partial t} + \nabla \cdot \boldsymbol{j} = 0
$$

<div class="textbook-problems" markdown>
- [ガウスの発散定理](05_010.md)
- [積分定理と保存則](05_050.md)
</div>

## ストークスの定理とグリーンの定理

次は，向きづけられた閉曲線 $C = \partial S$ を境界にもつ開曲面 $S$ を考えます。曲面上の単位法線ベクトル $\boldsymbol{n}$ の向きに対して，右ねじが進む向きに回ったときの境界の進行方向を正の向きにとります。曲面を細かい格子に分割すると，内側の共有辺に沿う線積分は逆向きどうしで打ち消し合い，外縁 $C$ に沿う周回積分だけが残ります。

<figure class="problem-figure" markdown>
![曲面分割による内側の循環の打ち消し合いとストークスの定理の図](../../assets/figures/vector-analysis/05_000-t2-light.svg#only-light)
![曲面分割による内側の循環の打ち消し合いとストークスの定理の図](../../assets/figures/vector-analysis/05_000-t2-dark.svg#only-dark)
</figure>

各微小格子での周回積分が法線成分の回転 $(\nabla\times\boldsymbol{A})\cdot\boldsymbol{n}\,dS$ に等しいことから，**ストークスの定理**が得られます。さらに，曲面 $S$ を $xy$ 平面上の領域 $D$ に限り，ベクトル場も2次元成分 $\boldsymbol{A} = (P, Q, 0)$ とおいたものが**平面のグリーンの定理**です。

<div class="tb-box" data-title="ストークスの定理と平面のグリーンの定理" markdown>
境界曲線 $C$ をもつ曲面 $S$ に対し，ストークスの定理が成り立ちます。

$$
\int_S (\nabla \times \boldsymbol{A}) \cdot \boldsymbol{n}\,dS = \oint_C \boldsymbol{A} \cdot d\boldsymbol{r}
$$

とくに $xy$ 平面上の領域 $D$ と反時計回りに向きづけた境界 $C$ に対して，平面のグリーンの定理が従います。

$$
\iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dx dy = \oint_C (P\,dx + Q\,dy)
$$
</div>

発散定理もストークスの定理も，右辺の次元を1つ下げて境界上の積分に変換する役割は共通です。複雑な閉曲面の流束や非自明な閉曲線の線積分を計算したいとき，体積積分や面積分に書き換えると計算が簡単になる場面が多くあります。

<div class="textbook-problems" markdown>
- [ストークスの定理](05_020.md)
- [平面のグリーンの定理](05_030.md)
</div>

## グリーンの恒等式とヘルムホルツの分解定理

ガウスの発散定理にベクトル場 $\boldsymbol{A} = \phi\nabla\psi$ を代入すると，部分積分の高次元版にあたる**グリーンの恒等式**が得られます。

$$
\int_V \left(\phi\nabla^2\psi + \nabla\phi\cdot\nabla\psi\right) dV = \int_S \phi\frac{\partial \psi}{\partial n}\,dS
$$

ここで $\partial\psi/\partial n = \nabla\psi\cdot\boldsymbol{n}$ は外向き法線微分です。さらに $\phi$ と $\psi$ を入れ替えて差し引くと，対称な**グリーンの第2恒等式**になり，ラプラス方程式やポアソン方程式の境界値問題において解の一意性を証明する際によく用いられます。

一方，空間全体で無限遠で十分速く $0$ に減衰する任意のベクトル場 $\boldsymbol{F}$ は，スカラーポテンシャル $\phi$ とベクトルポテンシャル $\boldsymbol{A}$ を用いて，回転のない縦波成分 $\boldsymbol{F}_L$ と発散のない横波成分 $\boldsymbol{F}_T$ の和に一意に分解できます。これを**ヘルムホルツの分解定理**といいます。

$$
\boldsymbol{F} = -\nabla\phi + \nabla\times\boldsymbol{A}
$$

実際，この両辺の発散と回転をとって恒等式 $\nabla\cdot(\nabla\times\boldsymbol{A}) = 0$ および $\nabla\times(\nabla\phi) = \boldsymbol{0}$ を用いると，ポテンシャル $\phi$ が場の湧き出し $\nabla\cdot\boldsymbol{F}$ に，ベクトルポテンシャル $\boldsymbol{A}$ が場の渦 $\nabla\times\boldsymbol{F}$ にそれぞれ独立に結びつきます。つまり，無限遠で減衰するベクトル場は，発散と回転の2つを指定すれば一意に決まることがわかります。

<div class="textbook-problems" markdown>
- [グリーンの恒等式](05_040.md)
- [ヘルムホルツの分解定理](05_060.md)
</div>

これで微分と積分を結ぶ主要な定理がすべてそろいました。次の第6章では，点電荷や点質量のように1点に集中した源を扱うためのディラックのデルタ関数と，遠方での場のふるまいを調べる多重極展開を学びます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第6章 デルタ関数とポテンシャル論の基本事項【ベクトル解析】](../06/00_textbook.md){ .related__link }</li>
<li markdown>[定常電流と静磁場の基本事項【電磁気学】](../../02electromagnetism/04/00_textbook.md){ .related__link }</li>
<li markdown>[ファラデーの法則と電磁誘導の基本事項【電磁気学】](../../02electromagnetism/06/00_textbook.md){ .related__link }</li>
</ul>
</section>
