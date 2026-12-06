---
type: textbook
---

# 定常電流と静磁場の基本事項

第1章から第3章までは電荷が静止した静電場を扱ってきました。しかし電荷が動き出すと，新たに**磁場** $\boldsymbol{B}$ が現れます。

時間とともに電流の分布が変わらない**定常電流**は，時間によらない一定の**静磁場**をつくります。この章ではまず電流の連続の式と局所的なオームの法則から出発し，続いて磁場を求める**ビオ・サバールの法則**と**アンペールの法則**を学び，最後に荷電粒子に働く**ローレンツ力**と**ベクトルポテンシャル**までつなげます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 クーロンの法則とガウスの法則](../01/00_textbook.md){ .related__link }</li>
<li markdown>[線積分と保存場【ベクトル解析】](../../09vector_analysis/04/04_010.md){ .related__link }</li>
<li markdown>[ストークスの定理【ベクトル解析】](../../09vector_analysis/05/05_020.md){ .related__link }</li>
</ul>
</section>

## 電流密度・連続の式・オームの法則

空間を流れる電流の向きと強さを表すため，単位面積を単位時間に通過する電荷のベクトルとして**電流密度** $\boldsymbol{j}(\boldsymbol{r}, t)$ を定義します。密度 $n$，電荷 $q$ の粒子が速度 $\boldsymbol{v}$ で動いていれば $\boldsymbol{j} = nq\boldsymbol{v}$ です。

ある面 $S$ を貫く全電流は面積分 $I = \int_S \boldsymbol{j}\cdot\mathrm{d}\boldsymbol{S}$ で表せます。特に閉曲面 $S$ の外向きに出る電流の和は内部の電荷の減少速度に等しいため，ガウスの発散定理から電荷保存則を表す**連続の式**が得られます。

$$
\nabla\cdot\boldsymbol{j} + \frac{\partial\rho}{\partial t} = 0
$$

電荷密度が時間変化しない定常電流では $\dfrac{\partial\rho}{\partial t} = 0$ となり，$\nabla\cdot\boldsymbol{j} = 0$ が成り立ちます。つまり定常電流の流線は途中で途切れたり湧き出したりしません。

導体に電場 $\boldsymbol{E}$ がかかると，多くの物質では電流密度が電場に比例する局所的な**オームの法則** $\boldsymbol{j} = \sigma\boldsymbol{E}$ が成り立ちます。比例定数 $\sigma$ は電気伝導率であり，単位体積あたりに発生する**ジュール熱**の消費電力密度は $p = \boldsymbol{j}\cdot\boldsymbol{E} = \sigma E^2$ です。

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

位置 $\boldsymbol{r}'$ を流れる定常電流の微小部分 $I\,\mathrm{d}\boldsymbol{r}'$ は，位置 $\boldsymbol{r}$ に微小磁場 $\mathrm{d}\boldsymbol{B}$ をつくります。これが静磁場の基本公式である**ビオ・サバールの法則**です。

$$
\mathrm{d}\boldsymbol{B}(\boldsymbol{r}) = \frac{\mu_0 I}{4\pi}\frac{\mathrm{d}\boldsymbol{r}' \times (\boldsymbol{r} - \boldsymbol{r}')}{|\boldsymbol{r} - \boldsymbol{r}'|^3}
$$

<figure class="problem-figure" markdown>
![電流素片がつくる微小磁場とビオ・サバールの法則](../../assets/figures/electromagnetism/04_000-t1-light.svg#only-light)
![電流素片がつくる微小磁場とビオ・サバールの法則](../../assets/figures/electromagnetism/04_000-t1-dark.svg#only-dark)
</figure>

磁場の向きは電流の向きと相対位置ベクトルの外積で決まり，電場のような放射状ではなく電流の周りをぐるりと巻く向きになります。任意の形状の導線がつくる磁場はこの式を線積分で足し合わせて求めます。

対称性が高い電流分布では，閉曲線 $C$ に沿った磁場の線積分とそこを貫く全電流 $I_{\mathrm{enc}}$ を結ぶ**アンペールの法則**を使うとはるかに楽に解けます。無限直線電流や長いソレノイド，トロイダルコイルではこの法則が威力を発揮します。

アンペールの法則にストークスの定理を用いると微分形 $\nabla\times\boldsymbol{B} = \mu_0\boldsymbol{j}$ が得られます。一方，自然界には単独の磁荷である磁気単極子が存在しないため，磁束線はどこでも閉じており $\nabla\cdot\boldsymbol{B} = 0$ が常に成り立ちます。

また面積 $S$ の小さな電流ループに電流 $I$ が流れると，遠くから見た磁場は法線ベクトル $\boldsymbol{n}$ の向きを向く**磁気双極子モーメント** $\boldsymbol{m} = IS\boldsymbol{n}$ がつくる磁場として表せます。

<div class="tb-box" data-title="ビオ・サバールの法則とアンペールの法則" markdown>
$$
\begin{aligned}
\boldsymbol{B}(\boldsymbol{r}) &= \frac{\mu_0 I}{4\pi}\int \frac{\mathrm{d}\boldsymbol{r}' \times (\boldsymbol{r} - \boldsymbol{r}')}{|\boldsymbol{r} - \boldsymbol{r}'|^3} \\
\oint_C \boldsymbol{B}\cdot\mathrm{d}\boldsymbol{r} &= \mu_0 I_{\mathrm{enc}} \\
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

速度 $\boldsymbol{v}$ で動く電荷 $q$ に電場 $\boldsymbol{E}$ と磁場 $\boldsymbol{B}$ がかかると，**ローレンツ力** $\boldsymbol{F} = q(\boldsymbol{E} + \boldsymbol{v}\times\boldsymbol{B})$ が働きます。磁場による力 $q\boldsymbol{v}\times\boldsymbol{B}$ は常に速度 $\boldsymbol{v}$ に垂直なので，磁場だけでは粒子に仕事をして速さを変えることができません。

一様な磁場 $\boldsymbol{B}$ に対して垂直に電荷を入射すると，磁場からの力が向心力となって一定の速さのまま等速円運動を行います。これが**サイクロトロン運動**であり，半径は $r = \dfrac{mv}{|q|B}$，角振動数は速さによらず $\omega_c = \dfrac{|q|B}{m}$ となります。

<figure class="problem-figure" markdown>
![一様磁場中の荷電粒子の等速円運動](../../assets/figures/electromagnetism/04_000-t2-light.svg#only-light)
![一様磁場中の荷電粒子の等速円運動](../../assets/figures/electromagnetism/04_000-t2-dark.svg#only-dark)
</figure>

もし磁場に平行な速度成分もあれば，円運動と等速直線運動が合わさってらせん軌道を描きます。

静電場で $\nabla\times\boldsymbol{E} = \boldsymbol{0}$ からスカラーポテンシャル $\phi$ を導入できたように，静磁場では $\nabla\cdot\boldsymbol{B} = 0$ が成り立つため，別のベクトル場 $\boldsymbol{A}$ を用いて $\boldsymbol{B} = \nabla\times\boldsymbol{A}$ と書くことができます。この $\boldsymbol{A}$ を**ベクトルポテンシャル**といいます。

任意のスカラー関数 $\chi$ を使って $\boldsymbol{A}' = \boldsymbol{A} + \nabla\chi$ と書き換えても，回転の性質 $\nabla\times(\nabla\chi) = \boldsymbol{0}$ より磁場 $\boldsymbol{B}$ はまったく変わりません。この自由度を**ゲージ変換**といい，$\nabla\cdot\boldsymbol{A} = 0$ を選ぶ**クーロンゲージ**のもとでは定常電流からビオ・サバールの法則とよく似た積分で $\boldsymbol{A}$ を直接求められます。

<aside class="rigor-note" data-summary="クーロンゲージからベクトルポテンシャルのポアソン方程式を導く" markdown>
アンペールの法則 $\nabla\times\boldsymbol{B} = \mu_0\boldsymbol{j}$ に $\boldsymbol{B} = \nabla\times\boldsymbol{A}$ を代入し，ベクトル三重積の公式を使うと次式になります。

$$
\nabla\times(\nabla\times\boldsymbol{A}) = \nabla(\nabla\cdot\boldsymbol{A}) - \nabla^2\boldsymbol{A} = \mu_0\boldsymbol{j}
$$

ここでクーロンゲージ $\nabla\cdot\boldsymbol{A} = 0$ を課せば $\nabla^2\boldsymbol{A} = -\mu_0\boldsymbol{j}$ となり，静電場のポアソン方程式と同じ形に落ち着きます。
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

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第5章 磁化と磁性体](../05/00_textbook.md){ .related__link }</li>
<li markdown>[東大理物 平成25年度 第3問：帯電回転球殻の静磁場とベクトルポテンシャル【院試過去問】](../../pastexam/todai-ributsu/H25_butsuri_3.md){ .related__link }</li>
</ul>
</section>
