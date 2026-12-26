---
type: textbook
---

# クーロンの法則とガウスの法則の基本事項

高校の物理では，点電荷のまわりの電場や平行板コンデンサーなど，限られた形の電荷分布を公式で扱いました。大学では，空間に広がった任意の電荷分布から電場と電位を求める一般的な枠組みを用意します。

出発点はクーロンの法則ですが，一般の電荷分布に対してベクトル積分を手計算するのは現実的に困難です。この章では，対称性を活かして手で計算できる**ガウスの法則**を丁寧に整理し，あわせて微分方程式から電位を決める**ポアソン方程式**へと見方を広げます。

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

ここで距離の逆数の勾配を計算すると，$\nabla\left(\dfrac{1}{|\boldsymbol{r} - \boldsymbol{r}'|}\right) = -\dfrac{\boldsymbol{r} - \boldsymbol{r}'}{|\boldsymbol{r} - \boldsymbol{r}'|^3}$ となります。これを用いると電場はスカラー関数である**電位** $\phi(\boldsymbol{r})$ の勾配の符号を変えたもの $\boldsymbol{E} = -\nabla\phi$ として書くことができます。

$$
\phi(\boldsymbol{r}) = \frac{1}{4\pi\varepsilon_0}\int_V \frac{\rho(\boldsymbol{r}')}{|\boldsymbol{r} - \boldsymbol{r}'|}\,dV'
$$

静電場では $\boldsymbol{E} = -\nabla\phi$ が成り立つため，回転をとるとつねに $\nabla \times \boldsymbol{E} = \boldsymbol{0}$ です。軸上などの特別な点で直接積分するときも，まずスカラー積分である $\phi(\boldsymbol{r})$ を求めてあとから微分するほうが扱いやすくなります。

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

## ガウスの法則と対称な系の計算

クーロンの法則の積分はどんな電荷分布に対しても成り立ちますが，実際に手計算で解ける系はごく限られます。試験や問題で現実的に電場を求めることができるのは，ほとんどの場合，**ガウスの法則**が使える対称性の高い系です。

閉曲面 $S$ を貫く電束と，内部に含まれる全電荷 $Q_{\mathrm{in}}$ の間には次の関係が成り立ちます。

$$
\int_S \boldsymbol{E}\cdot d\boldsymbol{S} = \frac{Q_{\mathrm{in}}}{\varepsilon_0}
$$

この式自体はどんな分布でも正しい式ですが，未知の電場 $\boldsymbol{E}$ を積分の外へ出すには工夫が要ります。**$\boldsymbol{E}$ の大きさが面上で一定で面と垂直になる**か，**$\boldsymbol{E}$ と面が平行で内積が $0$ になる**ように閉曲面 $S$ を選べたときだけ，面積分が単純な掛け算に変わります。

<figure class="problem-figure" markdown>
![点電荷を囲む球面のガウス面](../../assets/figures/electromagnetism/01_000-t1-light.svg#only-light)
![点電荷を囲む球面のガウス面](../../assets/figures/electromagnetism/01_000-t1-dark.svg#only-dark)
</figure>

代表例として，次の3つの対称性で積分がどう単純な掛け算へ変わるかを確認します。

- **球対称**：点電荷や一様帯電球では，中心から半径 $r$ の球面 $S$ をとります。対称性から $\boldsymbol{E}$ は外向き法線に平行で大きさ $E(r)$ が一定なので，面積分はそのまま外へ出して計算することができます。

$$
\int_S \boldsymbol{E}\cdot d\boldsymbol{S} = E(r)\int_S dS = 4\pi r^2 E(r) = \frac{Q_{\mathrm{in}}}{\varepsilon_0}
$$

- **軸対称**：無限長線電荷や円柱では，軸から半径 $r$，長さ $L$ の円柱面をとります。上下面では $\boldsymbol{E}$ が面と平行になり $\boldsymbol{E}\cdot d\boldsymbol{S} = 0$ で消え，側面だけで $E(r)$ が一定になるため，$2\pi r L E(r) = \dfrac{Q_{\mathrm{in}}}{\varepsilon_0}$ が得られます。
- **面対称**：無限平面電荷では，平面を対称に挟む断面積 $A$ の薄い円柱をとります。側面では $\boldsymbol{E}\cdot d\boldsymbol{S} = 0$ となり，上下の両面から同じ向きに電束が出るため，$2A E = \dfrac{\sigma A}{\varepsilon_0}$ から $E = \dfrac{\sigma}{2\varepsilon_0}$ が求まります。

このようにまず対称性から電場の向きと依存変数を絞り，それに合わせてガウス面 $S$ を組み立てることで，初めて手計算で電場を取り出すことができます。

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

同じように面をまたぐ薄い長方形の閉路で $\displaystyle\oint \boldsymbol{E}\cdot d\boldsymbol{r} = 0$ を計算すると，接線成分の連続性 $E_{2t} = E_{1t}$ が得られます。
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
