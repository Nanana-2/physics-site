---
type: textbook
---

# 定常電流と静磁場の基本事項

第1章から第3章までは電荷が静止した静電場を扱ってきました。しかし電荷が動き出すと，電場とは別の場である**磁場** $\boldsymbol{B}$ が現れます。

時間とともに電流分布が変わらない**定常電流**は，一定の**静磁場**をつくります。この章では連続の式とオームの法則から始め，**ビオ・サバールの法則**と**アンペールの法則**，そして**ローレンツ力**と**ベクトルポテンシャル**までを整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 クーロンの法則とガウスの法則](../01/00_textbook.md){ .related__link }</li>
<li markdown>[線積分と保存場【ベクトル解析】](../../09vector_analysis/04/04_010.md){ .related__link }</li>
<li markdown>[ストークスの定理【ベクトル解析】](../../09vector_analysis/05/05_020.md){ .related__link }</li>
</ul>
</section>

## 電流密度と連続の式

空間を流れる電流の向きと強さを表すために，単位面積を単位時間に通過する電荷として**電流密度** $\boldsymbol{j}(\boldsymbol{r}, t)$ を定義します。数密度 $n$，電荷 $q$ の粒子が速度 $\boldsymbol{v}$ で動いていれば $\boldsymbol{j} = nq\boldsymbol{v}$ です。

面 $S$ を貫く全電流は面積分 $I = \displaystyle\int_S \boldsymbol{j}\cdot d\boldsymbol{S}$ で表すことができます。閉曲面 $S$ から外へ出る電流の和は内部の電荷の減少速度に等しいため，発散定理から電荷保存則を表す**連続の式**が導かれます。

$$
\nabla\cdot\boldsymbol{j} + \frac{\partial\rho}{\partial t} = 0
$$

電荷密度が時間変化しない定常電流では $\nabla\cdot\boldsymbol{j} = 0$ となり，電流の流線は途中で湧き出したり消えたりしません。

導体に電場 $\boldsymbol{E}$ がかかると，多くの物質では局所的な**オームの法則** $\boldsymbol{j} = \sigma\boldsymbol{E}$ が成り立ちます。電気伝導率 $\sigma$ を用いると，単位体積あたりの**ジュール熱**の発熱率は $p = \boldsymbol{j}\cdot\boldsymbol{E} = \sigma E^2$ です。

<div class="tb-box" data-title="連続の式と局所的なオームの法則" markdown>
$$
\begin{aligned}
\nabla\cdot\boldsymbol{j} + \frac{\partial\rho}{\partial t} &= 0 \\
\boldsymbol{j} &= \sigma\boldsymbol{E} \\
p &= \boldsymbol{j}\cdot\boldsymbol{E}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [電流密度と連続の式](04_010.md)
- [局所的なオームの法則とジュール熱](04_020.md)
</div>

## ビオ・サバールの法則とアンペールの法則

位置 $\boldsymbol{r}'$ を流れる定常電流の微小部分 $I\,d\boldsymbol{r}'$ が位置 $\boldsymbol{r}$ につくる微小磁場 $d\boldsymbol{B}$ は

$$
d\boldsymbol{B}(\boldsymbol{r}) = \frac{\mu_0 I}{4\pi}\frac{d\boldsymbol{r}' \times (\boldsymbol{r} - \boldsymbol{r}')}{|\boldsymbol{r} - \boldsymbol{r}'|^3}
$$

で与えられます。これを**ビオ・サバールの法則**といいます。

<figure class="problem-figure" markdown>
![電流素片がつくる微小磁場とビオ・サバールの法則](../../assets/figures/electromagnetism/04_000-t1-light.svg#only-light)
![電流素片がつくる微小磁場とビオ・サバールの法則](../../assets/figures/electromagnetism/04_000-t1-dark.svg#only-dark)
</figure>

磁場の向きは電流と相対位置ベクトルの外積で決まり，電流のまわりを巻く向きになります。任意の導線がつくる磁場はこの式を線積分して求めます。

無限直線電流や長いソレノイドのように対称性が高い系では，閉曲線 $C$ を貫く全電流 $I_{\mathrm{enc}}$ と磁場の周回積分を結ぶ**アンペールの法則**を使うと手計算で磁場を取り出すことができます。

ストークスの定理を使うと微分形 $\nabla \times \boldsymbol{B} = \mu_0\boldsymbol{j}$ が得られます。また単独の磁荷が存在しないため磁束線には始点も終点もなく，$\nabla\cdot\boldsymbol{B} = 0$ がつねに成り立ちます。

面積 $S$ の小さな電流ループに電流 $I$ が流れると，遠くから見た磁場は法線 $\boldsymbol{n}$ 向きの**磁気双極子モーメント** $\boldsymbol{m} = IS\boldsymbol{n}$ がつくる磁場として表すことができます。

<div class="tb-box" data-title="ビオ・サバールの法則とアンペールの法則" markdown>
$$
\begin{aligned}
\boldsymbol{B}(\boldsymbol{r}) &= \frac{\mu_0 I}{4\pi}\int \frac{d\boldsymbol{r}' \times (\boldsymbol{r} - \boldsymbol{r}')}{|\boldsymbol{r} - \boldsymbol{r}'|^3} \\
\oint_C \boldsymbol{B}\cdot d\boldsymbol{r} &= \mu_0 I_{\mathrm{enc}} \\
\nabla\times\boldsymbol{B} &= \mu_0\boldsymbol{j} \\
\nabla\cdot\boldsymbol{B} &= 0
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [ビオ・サバールの法則](04_030.md)
- [アンペールの法則の適用](04_040.md)
- [電流ループと磁気双極子モーメント](04_050.md)
</div>

## ローレンツ力とベクトルポテンシャル

速度 $\boldsymbol{v}$ で動く電荷 $q$ には，**ローレンツ力** $\boldsymbol{F} = q(\boldsymbol{E} + \boldsymbol{v} \times \boldsymbol{B})$ が働きます。磁場による力 $q\boldsymbol{v} \times \boldsymbol{B}$ はつねに速度 $\boldsymbol{v}$ に垂直なため，磁場だけでは粒子の速さを変えることができません。

一様な磁場 $\boldsymbol{B}$ に垂直に入射した電荷は，向心力 $m\dfrac{v^2}{r} = |q|vB$ に従う等速円運動をします。半径は $r = \dfrac{mv}{|q|B}$，角振動数は速さによらない値 $\omega_c = \dfrac{|q|B}{m}$ になります。

<figure class="problem-figure" markdown>
![一様磁場中の荷電粒子の等速円運動](../../assets/figures/electromagnetism/04_000-t2-light.svg#only-light)
![一様磁場中の荷電粒子の等速円運動](../../assets/figures/electromagnetism/04_000-t2-dark.svg#only-dark)
</figure>

磁場に平行な速度成分があれば，円運動と等速直線運動が重なってらせん軌道を描きます。

一方，静磁場では $\nabla\cdot\boldsymbol{B} = 0$ が成り立つため，**ベクトルポテンシャル** $\boldsymbol{A}$ を用いて $\boldsymbol{B} = \nabla \times \boldsymbol{A}$ と書くことができます。

ここで注意したいのは，磁場 $\boldsymbol{B}$ が同じでも $\boldsymbol{A}$ は1通りには決まらない点です。電位 $\phi$ に定数を足しても電場 $\boldsymbol{E} = -\nabla\phi$ が変わらないのと同じように，任意のスカラー関数 $\chi$ を使って

$$
\boldsymbol{A}' = \boldsymbol{A} + \nabla\chi
$$

と書き換えても，$\nabla \times (\nabla\chi) = \boldsymbol{0}$ のため磁場 $\boldsymbol{B}$ は変わりません。

物理的な場を変えずにポテンシャルだけを選び直すこの操作を**ゲージ変換**といいます。わざわざこの自由度を考える理由は，計算しやすい条件を $\boldsymbol{A}$ に課して方程式を簡単にできるからです。

たとえば $\nabla\cdot\boldsymbol{A} = 0$ を選ぶ**クーロンゲージ**を課すと，アンペールの法則は静電場と同じ形のポアソン方程式 $\nabla^2\boldsymbol{A} = -\mu_0\boldsymbol{j}$ に落ち着きます。またポテンシャルを局所的に変換しても物理法則が変わらないというこの考え方は，量子力学や素粒子物理で使われるゲージ理論のいちばん最初の入り口にもなっています。

<aside class="rigor-note" data-summary="クーロンゲージからベクトルポテンシャルのポアソン方程式を導く" markdown>
アンペールの法則 $\nabla \times \boldsymbol{B} = \mu_0\boldsymbol{j}$ に $\boldsymbol{B} = \nabla \times \boldsymbol{A}$ を代入し，ベクトル三重積の公式を使います。

$$
\nabla \times (\nabla \times \boldsymbol{A}) = \nabla(\nabla\cdot\boldsymbol{A}) - \nabla^2\boldsymbol{A} = \mu_0\boldsymbol{j}
$$

クーロンゲージ $\nabla\cdot\boldsymbol{A} = 0$ を課すと $\nabla^2\boldsymbol{A} = -\mu_0\boldsymbol{j}$ になり，各成分が静電場のポアソン方程式と同じ形になります。
</aside>

<div class="tb-box" data-title="ローレンツ力とベクトルポテンシャル" markdown>
$$
\begin{aligned}
\boldsymbol{F} &= q(\boldsymbol{E} + \boldsymbol{v}\times\boldsymbol{B}) \\
\boldsymbol{B} &= \nabla\times\boldsymbol{A} \\
\boldsymbol{A}' &= \boldsymbol{A} + \nabla\chi
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [ローレンツ力と荷電粒子の運動](04_060.md)
- [ベクトルポテンシャルとゲージ変換](04_070.md)
</div>

これで真空中の定常電流と静磁場の基本がそろいました。続く第5章では，物質を磁場中に入れたときに生じる磁化と磁場 $\boldsymbol{H}$ を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第5章 磁化と磁性体](../05/00_textbook.md){ .related__link }</li>
<li markdown>[東大理物 平成25年度 第3問：帯電回転球殻の静磁場とベクトルポテンシャル【院試過去問】](../../pastexam/todai-ributsu/H25_butsuri_3.md){ .related__link }</li>
</ul>
</section>
