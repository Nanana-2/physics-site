---
type: textbook
---

# クーロンの法則とガウスの法則の基本事項

高校の物理では，点電荷のまわりの電場や平行板コンデンサーなど，限られた形の電荷分布を公式で扱いました。大学では，空間の任意の場所に広がった電荷から電場を求める一般的な手順を用意します。

最初に基準となるのはクーロンの法則ですが，広がった電荷に対して毎回そのまま積分を計算すると手間がかかります。そこで対称性のよい問題を簡単に解ける**ガウスの法則**と，微分方程式から電位を決める**ポアソン方程式**へと見方を広げていきます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[面積分と流束【ベクトル解析】](../../09vector_analysis/04/04_030.md){ .related__link }</li>
<li markdown>[ガウスの発散定理【ベクトル解析】](../../09vector_analysis/05/05_010.md){ .related__link }</li>
<li markdown>[点源の場とガウスの法則【ベクトル解析】](../../09vector_analysis/06/06_020.md){ .related__link }</li>
</ul>
</section>

## クーロンの法則と重ね合わせの原理

位置 $\boldsymbol{r}'$ にある点電荷 $q$ が，位置 $\boldsymbol{r}$ につくる電場 $\boldsymbol{E}(\boldsymbol{r})$ はクーロンの法則で与えられます。

$$
\boldsymbol{E}(\boldsymbol{r}) = \frac{q}{4\pi\varepsilon_0}\frac{\boldsymbol{r} - \boldsymbol{r}'}{|\boldsymbol{r} - \boldsymbol{r}'|^3}
$$

複数の点電荷があるとき，全体の電場はそれぞれの電荷が単独でつくる電場のベクトル和になります。この性質を**重ね合わせの原理**といいます。

電荷が体積密度 $\rho(\boldsymbol{r}')$ で連続に分布しているときは，微小体積 $\mathrm{d}V'$ に含まれる電荷 $\rho(\boldsymbol{r}')\,\mathrm{d}V'$ を点電荷とみなして空間全体で積分します。

$$
\boldsymbol{E}(\boldsymbol{r}) = \frac{1}{4\pi\varepsilon_0}\int_V \rho(\boldsymbol{r}')\frac{\boldsymbol{r} - \boldsymbol{r}'}{|\boldsymbol{r} - \boldsymbol{r}'|^3}\,\mathrm{d}V'
$$

電場は3つの成分をもつベクトルですが，静電場ではどの経路で運んでも仕事が変わらないため，スカラー量である**電位** $\phi(\boldsymbol{r})$ を導入できます。

$\boldsymbol{E} = -\nabla\phi$ と書けるため，先にスカラー積分で $\phi(\boldsymbol{r})$ を求めてあとから微分するほうが計算しやすくなります。

<div class="tb-box" data-title="連続分布の電場と電位" markdown>
$$
\begin{aligned}
\boldsymbol{E}(\boldsymbol{r}) &= -\nabla\phi(\boldsymbol{r}) \\
\phi(\boldsymbol{r}) &= \frac{1}{4\pi\varepsilon_0}\int_V \frac{\rho(\boldsymbol{r}')}{|\boldsymbol{r} - \boldsymbol{r}'|}\,\mathrm{d}V'
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [点電荷が作る電場と電位](01_010.md)
- [連続電荷分布が作る電場](01_020.md)
</div>

## ガウスの法則

クーロンの法則を直接積分する方法はいつでも使えますが，3次元のベクトル積分は計算量が多くなりがちです。球や円柱や平面のように対称性が高い系では，電気力線の本数を数える**ガウスの法則**を使うと積分が簡単な掛け算に変わります。

閉曲面 $S$ を貫く電場の面積分を電束といいます。$S$ の内部に含まれる全電荷を $Q_{\mathrm{in}}$ とすると，次の関係が成り立ちます。

$$
\int_S \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{S} = \frac{Q_{\mathrm{in}}}{\varepsilon_0}
$$

たとえば原点に点電荷 $q$ があるとき，半径 $r$ の球面 $S$ を仮想的にとります。対称性から電場 $\boldsymbol{E}$ は球面上のどこでも同じ大きさ $E(r)$ をもち，外向き法線 $\mathrm{d}\boldsymbol{S}$ と同じ向きになります。

<figure class="problem-figure" markdown>
![点電荷を囲む球面のガウス面](../../assets/figures/electromagnetism/01_000-t1-light.svg#only-light)
![点電荷を囲む球面のガウス面](../../assets/figures/electromagnetism/01_000-t1-dark.svg#only-dark)
</figure>

そのため内積 $\boldsymbol{E}\cdot\mathrm{d}\boldsymbol{S} = E(r)\,\mathrm{d}S$ となり，定数 $E(r)$ を積分の外へ出すことができます。

$$
\begin{aligned}
\int_S \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{S} &= E(r)\int_S \mathrm{d}S \\
&= 4\pi r^2 E(r)
\end{aligned}
$$

これを $q/\varepsilon_0$ と等しいとおけば，$E(r) = \dfrac{q}{4\pi\varepsilon_0 r^2}$ がそのまま出てきます。

ガウスの法則自体は対称性のない場合にも常に成り立ちますが，電場 $E$ を積分の外へ出せるのは対称な閉曲面を選べるときに限られます。

<div class="tb-box" data-title="ガウスの法則（積分形・微分形）" markdown>
$$
\begin{aligned}
\int_S \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{S} &= \frac{Q_{\mathrm{in}}}{\varepsilon_0} \\
\nabla\cdot\boldsymbol{E} &= \frac{\rho}{\varepsilon_0}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [ガウスの法則の基本的な適用](01_030.md)
- [一様帯電球の電場と電位](01_040.md)
- [無限長線電荷と無限平面電荷](01_050.md)
</div>

## ポアソン方程式と境界条件

ガウスの法則の左辺にベクトル解析の発散定理を当てはめると，各点ごとの微分関係である微分形が得られます。

$$
\begin{aligned}
\int_S \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{S} &= \int_V \nabla\cdot\boldsymbol{E}\,\mathrm{d}V \\
\int_V \left(\nabla\cdot\boldsymbol{E} - \frac{\rho}{\varepsilon_0}\right)\mathrm{d}V &= 0
\end{aligned}
$$

任意の領域 $V$ で成り立つため被積分関数が $0$ になり，$\nabla\cdot\boldsymbol{E} = \dfrac{\rho}{\varepsilon_0}$ が導かれます。

ここに $\boldsymbol{E} = -\nabla\phi$ を代入すると，電位 $\phi$ が満たす**ポアソン方程式**になります。

$$
\nabla^2\phi = -\frac{\rho}{\varepsilon_0}
$$

電荷のない空間 $\rho = 0$ では右辺が $0$ となり，**ラプラス方程式** $\nabla^2\phi = 0$ とよばれます。

空間全体での電荷が最初からわかっていなくても，導体の表面などで電位の値を与えておけば，この偏微分方程式を解いて電位を決めることができます。

面密度 $\sigma$ で電荷が分布する面をまたぐときは，その面を挟む薄い円柱にガウスの法則を使い，垂直成分が $\dfrac{\sigma}{\varepsilon_0}$ だけ跳ぶ境界条件を出します。

<aside class="rigor-note" data-summary="面電荷をまたぐときの電場の境界条件を確認する" markdown>
面電荷 $\sigma$ がのった面に垂直な向きを $\boldsymbol{n}$ とし，面の両側の電場を $\boldsymbol{E}_1$，$\boldsymbol{E}_2$ とします。

面を挟む面積 $\Delta S$ で高さがごく薄い円柱のガウス面を考えると，側面の寄与は高さを $0$ に近づけると消えます。上面と下面の寄与だけが残るため，

$$
\begin{aligned}
(\boldsymbol{E}_2\cdot\boldsymbol{n} - \boldsymbol{E}_1\cdot\boldsymbol{n})\Delta S &= \frac{\sigma\Delta S}{\varepsilon_0} \\
E_{2n} - E_{1n} &= \frac{\sigma}{\varepsilon_0}
\end{aligned}
$$

が得られます。一方，接線成分は静電場の渦なし条件 $\nabla\times\boldsymbol{E} = \boldsymbol{0}$ から連続になります。
</aside>

<div class="tb-box" data-title="ポアソン方程式と境界条件" markdown>
$$
\begin{aligned}
\nabla^2\phi &= -\frac{\rho}{\varepsilon_0} \\
E_{2n} - E_{1n} &= \frac{\sigma}{\varepsilon_0}
\end{aligned}
$$

電位の境界条件と合わせると，領域内の静電場は一意に定まります。
</div>

<div class="textbook-problems" markdown>
- [ポアソン方程式とラプラス方程式](01_060.md)
- [静電場の境界条件](01_070.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[ラプラス方程式の変数分離【電磁気学】](../08/08_010.md){ .related__link }</li>
<li markdown>[東大理物 令和7年度 第3問：ポアソン方程式の一意性と導体前の電気双極子【院試過去問】](../../pastexam/todai-ributsu/R7_3.md){ .related__link }</li>
</ul>
</section>
