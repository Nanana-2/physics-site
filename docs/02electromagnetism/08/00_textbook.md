---
type: textbook
---

# 境界値問題と発展的話題の基本事項

マクスウェル方程式まで一通りそろうと，静電場の厳密な境界値問題から遠くへ飛んでいく電磁波の放射まで同じ体系の中で見渡せるようになります。

この章ではまず，**ラプラス方程式の変数分離**，球に対する**鏡像法**，そして遠くの電荷を系統的に展開する**多重極展開**を学びます。後半では**マクスウェル応力**による力と放射圧，さらに**遅延ポテンシャル**から導かれる**電気双極子の放射**を扱います。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 導体・静電遮蔽・コンデンサー](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第7章 マクスウェル方程式と電磁波](../07/00_textbook.md){ .related__link }</li>
<li markdown>[ラプラス方程式の変数分離【微分方程式】](../../08differential_equations/05/05_020.md){ .related__link }</li>
</ul>
</section>

## 変数分離・鏡像法（球）・多重極展開

電荷のない領域でラプラス方程式 $\nabla^2\phi = 0$ を解くとき，直交座標や極座標などの境界の形に合わせて解を各座標の関数の積に分解する**変数分離法**が有効です。得られた基本解を重ね合わせて境界条件に合う係数を決めれば，任意の形をした境界上の電位から空間全体の電位が定まります。

第2章で平面に対して用いた鏡像法は，半径 $R$ の接地導体球に対しても使えます。球の中心から距離 $d > R$ の位置に点電荷 $q$ があるとき，同じ向きで中心から $d' = \dfrac{R^2}{d}$ の位置に鏡像電荷 $q' = -\dfrac{R}{d}q$ を置くと球面 $r = R$ 上で電位がぴったり $0$ になります。

次に，原点の近くに局在した任意の電荷分布 $\rho(\boldsymbol{r}')$ が $r \gg r'$ となる十分遠方につくる電位を考えます。相対距離の逆数 $\dfrac{1}{|\boldsymbol{r} - \boldsymbol{r}'|}$ を $r'/r$ で展開する手法を**多重極展開**といいます。

<figure class="problem-figure" markdown>
![局在した電荷分布と遠方での多重極展開の座標](../../assets/figures/electromagnetism/08_000-t1-light.svg#only-light)
![局在した電荷分布と遠方での多重極展開の座標](../../assets/figures/electromagnetism/08_000-t1-dark.svg#only-dark)
</figure>

展開の最低次は，全電荷 $Q = \int \rho(\boldsymbol{r}')\,\mathrm{d}V'$ による $1/r$ に比例した単極子項です。もし全体が電気的に中性で $Q = 0$ なら，**電気双極子モーメント** $\boldsymbol{p} = \int \boldsymbol{r}'\rho(\boldsymbol{r}')\,\mathrm{d}V'$ がつくる $1/r^2$ の電位が主役になります。

<div class="tb-box" data-title="電気双極子のポテンシャルと電場" markdown>
$$
\begin{aligned}
\phi(\boldsymbol{r}) &= \frac{1}{4\pi\varepsilon_0}\frac{\boldsymbol{p}\cdot\boldsymbol{r}}{r^3} \\
\boldsymbol{E}(\boldsymbol{r}) &= \frac{1}{4\pi\varepsilon_0 r^3}\left\{3(\boldsymbol{p}\cdot\boldsymbol{n})\boldsymbol{n} - \boldsymbol{p}\right\}
\end{aligned}
$$

単位方向ベクトルを $\boldsymbol{n} = \boldsymbol{r}/r$ としています。
</div>

<div class="textbook-problems" markdown>
- [ラプラス方程式の変数分離](08_010.md)
- [接地導体球と点電荷の鏡像法](08_020.md)
- [多重極展開](08_030.md)
- [電気双極子の電場とポテンシャル](08_040.md)
</div>

## マクスウェル応力・遅延ポテンシャル・双極子放射

電磁場はエネルギーだけでなく運動量密度 $\boldsymbol{g} = \varepsilon_0\boldsymbol{E}\times\boldsymbol{B} = \dfrac{\boldsymbol{S}}{c^2}$ も運びます。物体を囲む閉曲面 $S$ の上で**マクスウェル応力テンソル** $T_{ij}$ を面積分すると，内部の電荷と電流が電磁場から受ける力を直接計算できます。

たとえば一様な電場中のコンデンサー極板が引き合う力や，光が物体に当たって押す**放射圧**はこの応力と運動量流から導かれます。放射圧の大きさは完全吸収のとき $I/c$，完全反射のとき $2I/c$ になります。

一方，電磁場の変化は光速 $c$ の有限の速さでしか伝わりません。そのため**遅延ポテンシャル** $\phi(\boldsymbol{r}, t)$ と $\boldsymbol{A}(\boldsymbol{r}, t)$ は，源 $\boldsymbol{r}'$ での**遅延時刻** $t_r = t - \dfrac{|\boldsymbol{r} - \boldsymbol{r}'|}{c}$ における電荷と電流で決まります。

大きさの小さい電気双極子 $\boldsymbol{p}(t)$ が時間変化すると，$r \gg \lambda$ の遠方では遅延時刻 $t_r \simeq t - r/c$ の依存性を微分した項が生き残ります。静的な電場が $1/r^3$ で急に弱まるのに対し，この**放射場** $\boldsymbol{E}_{\mathrm{rad}}$ と $\boldsymbol{B}_{\mathrm{rad}}$ は $1/r$ でしか減衰しません。

<figure class="problem-figure" markdown>
![振動する電気双極子からの放射電場と放射磁場](../../assets/figures/electromagnetism/08_000-t2-light.svg#only-light)
![振動する電気双極子からの放射電場と放射磁場](../../assets/figures/electromagnetism/08_000-t2-dark.svg#only-dark)
</figure>

その結果，ポインティングベクトル $\boldsymbol{S}$ が $1/r^2$ に比例し，半径 $r$ で面積 $4\pi r^2$ の球面で積分しても $r$ によらない有限のエネルギーが無限遠へ放射され続けます。

双極子モーメントが角振動数 $\omega$ で振動するとき，単位時間あたりの平均放射電力は $\langle P\rangle = \dfrac{p_0^2\omega^4}{12\pi\varepsilon_0 c^3}$ となり，振動数の4乗に強く比例します。

<aside class="rigor-note" data-summary="静的な双極子場と放射場の距離依存性の違い" markdown>
静的な双極子電場は $1/r^3$ に比例するため，エネルギー流の半径 $r$ の球面上の積分は $r \to \infty$ の極限で $0$ に消えます。

これに対し，$\boldsymbol{p}(t_r)$ を空間微分すると距離 $1/r$ の微分による $1/r^2$ 項ではなく，遅延時刻 $t_r = t - r/c$ の微分による $\ddot{\boldsymbol{p}}(t_r)/(cr)$ の項が現れます。この $1/r$ 成分が遠方までエネルギーを運び出します。
</aside>

<div class="tb-box" data-title="遅延ポテンシャルと双極子放射電力" markdown>
$$
\begin{aligned}
t_r &= t - \frac{|\boldsymbol{r} - \boldsymbol{r}'|}{c} \\
\boldsymbol{E}_{\mathrm{rad}} &= \frac{1}{4\pi\varepsilon_0 c^2 r}\boldsymbol{n}\times\left\{\boldsymbol{n}\times\ddot{\boldsymbol{p}}(t_r)\right\} \\
\boldsymbol{B}_{\mathrm{rad}} &= \frac{1}{c}\boldsymbol{n}\times\boldsymbol{E}_{\mathrm{rad}} \\
\langle P\rangle &= \frac{p_0^2\omega^4}{12\pi\varepsilon_0 c^3}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [電磁場の運動量とマクスウェル応力](08_050.md)
- [遅延ポテンシャル](08_060.md)
- [電気双極子の放射場](08_070.md)
- [電気双極子の放射電力](08_080.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第1章 クーロンの法則とガウスの法則](../01/00_textbook.md){ .related__link }</li>
<li markdown>[東大理物 令和7年度 第3問：ポアソン方程式の一意性と導体前の電気双極子【院試過去問】](../../pastexam/todai-ributsu/R7_3.md){ .related__link }</li>
</ul>
</section>
