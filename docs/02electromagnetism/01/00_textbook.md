---
type: textbook
---

# クーロンの法則とガウスの法則の基本事項

高校の物理では，点電荷のまわりの電場や平行板コンデンサーなど，限られた形の電荷分布を公式で扱いました。大学では，空間に広がった任意の電荷分布から電場と電位を求める一般的な枠組みを用意します。

出発点はクーロンの法則ですが，広がった電荷に対して毎回ベクトル積分を直接計算すると手間がかかります。この章では，**ガウスの法則**と**ポアソン方程式**へと見方を広げながら，静電場を扱う基本道具を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[面積分と流束【ベクトル解析】](../../09vector_analysis/04/04_030.md){ .related__link }</li>
<li markdown>[ガウスの発散定理【ベクトル解析】](../../09vector_analysis/05/05_010.md){ .related__link }</li>
<li markdown>[点源の場とガウスの法則【ベクトル解析】](../../09vector_analysis/06/06_020.md){ .related__link }</li>
</ul>
</section>

## クーロンの法則と静電ポテンシャル

位置 $\boldsymbol{r}'$ にある点電荷 $q$ が位置 $\boldsymbol{r}$ につくる電場 $\boldsymbol{E}(\boldsymbol{r})$ は，クーロンの法則で与えられます。

$$
\boldsymbol{E}(\boldsymbol{r}) = \frac{q}{4\pi\varepsilon_0}\frac{\boldsymbol{r} - \boldsymbol{r}'}{|\boldsymbol{r} - \boldsymbol{r}'|^3}
$$

複数の電荷があるとき，全体の電場は各電荷がつくる電場のベクトル和になります。この性質を**重ね合わせの原理**といいます。

電荷が体積密度 $\rho(\boldsymbol{r}')$ で連続に分布しているときは，微小体積 $dV'$ の電荷 $\rho(\boldsymbol{r}')\,dV'$ を点電荷とみなして空間全体で積分します。

$$
\boldsymbol{E}(\boldsymbol{r}) = \frac{1}{4\pi\varepsilon_0}\int_V \rho(\boldsymbol{r}')\frac{\boldsymbol{r} - \boldsymbol{r}'}{|\boldsymbol{r} - \boldsymbol{r}'|^3}\,dV'
$$

ここで距離の逆数の勾配を計算すると，$\nabla\left(\dfrac{1}{|\boldsymbol{r} - \boldsymbol{r}'|}\right) = -\dfrac{\boldsymbol{r} - \boldsymbol{r}'}{|\boldsymbol{r} - \boldsymbol{r}'|^3}$ となります。これを用いると電場はスカラー関数である**電位** $\phi(\boldsymbol{r})$ の勾配 $\boldsymbol{E} = -\nabla\phi$ として書くことができます。

$$
\phi(\boldsymbol{r}) = \frac{1}{4\pi\varepsilon_0}\int_V \frac{\rho(\boldsymbol{r}')}{|\boldsymbol{r} - \boldsymbol{r}'|}\,dV'
$$

静電場では $\boldsymbol{E} = -\nabla\phi$ が成り立つため，回転をとるとつねに $\nabla \times \boldsymbol{E} = \boldsymbol{0}$ です。まずスカラー積分である $\phi(\boldsymbol{r})$ を求めてあとから微分するほうが，3成分のベクトル積分より見通しがよくなります。

<div class="tb-box" data-title="連続分布の電場と電位" markdown>
$$
\begin{aligned}
\boldsymbol{E}(\boldsymbol{r}) &= -\nabla\phi(\boldsymbol{r}) \\
\phi(\boldsymbol{r}) &= \frac{1}{4\pi\varepsilon_0}\int_V \frac{\rho(\boldsymbol{r}')}{|\boldsymbol{r} - \boldsymbol{r}'|}\,dV'
\end{aligned}
$$

静電場はつねに $\nabla \times \boldsymbol{E} = \boldsymbol{0}$ を満たします。
</div>

<div class="textbook-problems" markdown>
- [点電荷が作る電場と電位](01_010.md)
- [連続電荷分布が作る電場](01_020.md)
</div>

## ガウスの法則

球や円柱，無限平面のように対称性が高い系では，閉曲面 $S$ を貫く電束と内部の全電荷 $Q_{\mathrm{in}}$ を結ぶ**ガウスの法則**を使うと計算が大きく簡単になります。

$$
\int_S \boldsymbol{E}\cdot d\boldsymbol{S} = \frac{Q_{\mathrm{in}}}{\varepsilon_0}
$$

たとえば原点に点電荷 $q$ があるとき，半径 $r$ の球面 $S$ を仮想的にとります。対称性から電場 $\boldsymbol{E}$ は球面上のどこでも同じ大きさ $E(r)$ をもち，外向き法線 $d\boldsymbol{S}$ と同じ向きになります。

<figure class="problem-figure" markdown>
![点電荷を囲む球面のガウス面](../../assets/figures/electromagnetism/01_000-t1-light.svg#only-light)
![点電荷を囲む球面のガウス面](../../assets/figures/electromagnetism/01_000-t1-dark.svg#only-dark)
</figure>

そのため内積が $\boldsymbol{E}\cdot d\boldsymbol{S} = E(r)\,dS$ になり，定数 $E(r)$ を積分の外へ出すことができます。

$$
\begin{aligned}
\int_S \boldsymbol{E}\cdot d\boldsymbol{S} &= E(r)\int_S dS \\
&= 4\pi r^2 E(r)
\end{aligned}
$$

これを $\dfrac{q}{\varepsilon_0}$ と等しいとおくと，$E(r) = \dfrac{q}{4\pi\varepsilon_0 r^2}$ が得られます。ガウスの法則自体は対称性のない場合にもつねに成り立ちますが，電場 $E$ を積分の外へ出すことができるのは対称な閉曲面を選べるときだけです。

<div class="tb-box" data-title="ガウスの法則の積分形と微分形" markdown>
$$
\begin{aligned}
\int_S \boldsymbol{E}\cdot d\boldsymbol{S} &= \frac{Q_{\mathrm{in}}}{\varepsilon_0} \\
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

ガウスの法則の左辺に発散定理を使うと，空間の各点で成り立つ微分形が得られます。

$$
\begin{aligned}
\int_S \boldsymbol{E}\cdot d\boldsymbol{S} &= \int_V \nabla\cdot\boldsymbol{E}\,dV \\
\int_V \left(\nabla\cdot\boldsymbol{E} - \frac{\rho}{\varepsilon_0}\right)dV &= 0
\end{aligned}
$$

任意の領域 $V$ で成り立つため被積分関数が $0$ になり，$\nabla\cdot\boldsymbol{E} = \dfrac{\rho}{\varepsilon_0}$ が導かれます。これに $\boldsymbol{E} = -\nabla\phi$ を代入すると，電位 $\phi$ が満たす**ポアソン方程式**になります。

$$
\nabla^2\phi = -\frac{\rho}{\varepsilon_0}
$$

電荷のない空間 $\rho = 0$ では右辺が $0$ になり，**ラプラス方程式** $\nabla^2\phi = 0$ とよばれます。全空間の電荷分布がわかっていなくても，導体の表面などで電位の境界条件を与えれば，この偏微分方程式から電位が一意に定まります。

面密度 $\sigma$ の電荷が分布する面をまたぐときは，その面を挟むごく薄い円柱にガウスの法則を使い，垂直成分が $\dfrac{\sigma}{\varepsilon_0}$ だけ跳ぶ境界条件を得ます。一方，接線成分は $\nabla \times \boldsymbol{E} = \boldsymbol{0}$ を薄い長方形の閉路で積分することで連続になります。

<aside class="rigor-note" data-summary="面電荷をまたぐときの電場の境界条件を確認する" markdown>
面電荷 $\sigma$ がのった面の法線ベクトルを $\boldsymbol{n}$ とし，面の両側の電場を $\boldsymbol{E}_1$，$\boldsymbol{E}_2$ とします。

面積 $\Delta S$ で高さがごく薄い円柱のガウス面を考えると，側面の寄与は高さを $0$ に近づけると消えます。上面と下面だけが残るため，次の関係が得られます。

$$
\begin{aligned}
(\boldsymbol{E}_2\cdot\boldsymbol{n} - \boldsymbol{E}_1\cdot\boldsymbol{n})\Delta S &= \frac{\sigma\Delta S}{\varepsilon_0} \\
E_{2n} - E_{1n} &= \frac{\sigma}{\varepsilon_0}
\end{aligned}
$$

同じように面をまたぐ薄い長方形の閉路で $\oint \boldsymbol{E}\cdot d\boldsymbol{r} = 0$ を計算すると，接線成分の連続性 $E_{2t} = E_{1t}$ が得られます。
</aside>

<div class="tb-box" data-title="ポアソン方程式と境界条件" markdown>
$$
\begin{aligned}
\nabla^2\phi &= -\frac{\rho}{\varepsilon_0} \\
E_{2n} - E_{1n} &= \frac{\sigma}{\varepsilon_0} \\
E_{2t} &= E_{1t}
\end{aligned}
$$

電位の境界条件と合わせると，領域内の静電場は一意に定まります。
</div>

<div class="textbook-problems" markdown>
- [ポアソン方程式とラプラス方程式](01_060.md)
- [静電場の境界条件](01_070.md)
</div>

これで真空中の固定された電荷がつくる静電場の基本法則がそろいました。続く第2章では，内部の電子が自由に動いて電荷が再配置される導体とコンデンサーを整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第2章 導体・静電遮蔽・コンデンサー](../02/00_textbook.md){ .related__link }</li>
<li markdown>[ラプラス方程式の変数分離【電磁気学】](../08/08_010.md){ .related__link }</li>
<li markdown>[東大理物 令和7年度 第3問：ポアソン方程式の一意性と導体前の電気双極子【院試過去問】](../../pastexam/todai-ributsu/R7_3.md){ .related__link }</li>
</ul>
</section>
