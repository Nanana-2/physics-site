---
type: textbook
---

# 境界値問題と発展的話題の基本事項

マクスウェル方程式まで一通りそろうと，静電場の境界値問題から遠くへ飛ぶ電磁波の放射までを同じ体系の中で見渡すことができます。

この章ではまず，**ラプラス方程式の変数分離**，球に対する**鏡像法**，そして遠方の電位を整理する**多重極展開**を扱います。後半では**マクスウェル応力**による放射圧と，**遅延ポテンシャル**から導かれる**電気双極子の放射**を見ます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 導体・静電遮蔽・コンデンサー](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第7章 マクスウェル方程式と電磁波](../07/00_textbook.md){ .related__link }</li>
<li markdown>[ラプラス方程式の変数分離【微分方程式】](../../08differential_equations/05/05_020.md){ .related__link }</li>
</ul>
</section>

## 境界値問題と多重極展開

電荷のない領域でラプラス方程式 $\nabla^2\phi = 0$ を解くときは，境界の形に合わせた座標系で解を各座標の関数の積に分解する**変数分離法**を使います。得られた基本解を重ね合わせて境界条件に合う係数を定めると，領域内の電位が1通りに決まります。

第2章の鏡像法は，半径 $R$ の接地導体球にも使うことができます。球の中心から距離 $d > R$ に点電荷 $q$ があるとき，同じ向きで距離 $d' = \dfrac{R^2}{d}$ に鏡像電荷 $q' = -\dfrac{R}{d}q$ を置きます。

球面上の点 $\boldsymbol{r}$ に対して $|\boldsymbol{r}| = R$ を使うと，$|\boldsymbol{r} - \boldsymbol{d}'| = \dfrac{R}{d}|\boldsymbol{r} - \boldsymbol{d}|$ が成り立ちます。そのため $\dfrac{q}{|\boldsymbol{r} - \boldsymbol{d}|} + \dfrac{q'}{|\boldsymbol{r} - \boldsymbol{d}'|} = 0$ となり，球面 $r = R$ 上で電位が $0$ になります。

次に，原点の近くに局在した電荷分布 $\rho(\boldsymbol{r}')$ が $r \gg r'$ の遠方につくる電位を考えます。相対距離の逆数を $\dfrac{r'}{r}$ の1次まで展開します。

$$
\frac{1}{|\boldsymbol{r} - \boldsymbol{r}'|} \simeq \frac{1}{r} + \frac{\boldsymbol{r}\cdot\boldsymbol{r}'}{r^3}
$$

このように遠方の場をべきで順に展開する手法を**多重極展開**といいます。

<figure class="problem-figure" markdown>
![局在した電荷分布と遠方での多重極展開の座標](../../assets/figures/electromagnetism/08_000-t1-light.svg#only-light)
![局在した電荷分布と遠方での多重極展開の座標](../../assets/figures/electromagnetism/08_000-t1-dark.svg#only-dark)
</figure>

最低次は全電荷 $Q = \displaystyle\int \rho(\boldsymbol{r}')\,dV'$ による $\dfrac{1}{r}$ の単極子項です。全体が中性で $Q = 0$ のときは，**電気双極子モーメント** $\boldsymbol{p} = \displaystyle\int \boldsymbol{r}'\rho(\boldsymbol{r}')\,dV'$ がつくる $\dfrac{1}{r^2}$ の電位が主役になります。

<div class="tb-box" data-title="電気双極子のポテンシャルと電場" markdown>
$$
\begin{aligned}
\phi(\boldsymbol{r}) &= \frac{1}{4\pi\varepsilon_0}\frac{\boldsymbol{p}\cdot\boldsymbol{r}}{r^3} \\
\boldsymbol{E}(\boldsymbol{r}) &= \frac{1}{4\pi\varepsilon_0 r^3}\left\{3(\boldsymbol{p}\cdot\boldsymbol{n})\boldsymbol{n} - \boldsymbol{p}\right\}
\end{aligned}
$$

単位方向ベクトルを $\boldsymbol{n} = \dfrac{\boldsymbol{r}}{r}$ としています。
</div>

<div class="textbook-problems" markdown>
- [ラプラス方程式の変数分離](08_010.md)
- [接地導体球と点電荷の鏡像法](08_020.md)
- [多重極展開](08_030.md)
- [電気双極子の電場とポテンシャル](08_040.md)
</div>

## マクスウェル応力と電磁場の運動量

電磁場はエネルギーだけでなく運動量密度 $\boldsymbol{g} = \varepsilon_0\boldsymbol{E} \times \boldsymbol{B} = \dfrac{\boldsymbol{S}}{c^2}$ も運びます。物体を囲む閉曲面 $S$ の上で**マクスウェル応力テンソル** $T_{ij}$ を面積分すると，内部の電荷や電流が電磁場から受ける力を求めることができます。

エネルギー流束 $I = |\langle\boldsymbol{S}\rangle|$ の光が物体に垂直に当たると，運動量流束は $\dfrac{I}{c}$ です。光が完全に吸収されると運動量流束がそのまま力になり放射圧は $\dfrac{I}{c}$，完全反射されると運動量の向きが逆転するため放射圧は $\dfrac{2I}{c}$ になります。

<div class="textbook-problems" markdown>
- [電磁場の運動量とマクスウェル応力](08_050.md)
</div>

## 遅延ポテンシャルと双極子放射

電磁場の変化は光速 $c$ でしか伝わらないため，位置 $\boldsymbol{r}$，時刻 $t$ での**遅延ポテンシャル**は，源 $\boldsymbol{r}'$ の**遅延時刻** $t_r = t - \dfrac{|\boldsymbol{r} - \boldsymbol{r}'|}{c}$ における電荷と電流から決まります。

小さな電気双極子 $\boldsymbol{p}(t)$ が時間変化するとき，$r \gg \lambda$ の遠方では遅延時刻 $t_r \simeq t - \dfrac{r}{c}$ を微分した項が残ります。静的な双極子電場が $\dfrac{1}{r^3}$ で弱まるのに対し，この**放射場**は $\dfrac{1}{r}$ でしか減衰しません。

<figure class="problem-figure" markdown>
![振動する電気双極子からの放射電場と放射磁場](../../assets/figures/electromagnetism/08_000-t2-light.svg#only-light)
![振動する電気双極子からの放射電場と放射磁場](../../assets/figures/electromagnetism/08_000-t2-dark.svg#only-dark)
</figure>

その結果，ポインティングベクトル $\boldsymbol{S} = \dfrac{\boldsymbol{E}_{\mathrm{rad}} \times \boldsymbol{B}_{\mathrm{rad}}}{\mu_0}$ は $\dfrac{\sin^2\theta}{r^2}$ に比例します。ここで $\theta$ は $\ddot{\boldsymbol{p}}$ と方向 $\boldsymbol{n}$ のなす角です。

角振動数 $\omega$ で振動する双極子 $\boldsymbol{p}(t) = \boldsymbol{p}_0\cos\omega t$ では，$|\ddot{\boldsymbol{p}}|^2$ の時間平均が $\dfrac{1}{2}p_0^2\omega^4$ になります。これを半径 $r$ の球面全体で積分すると $r^2$ が打ち消し合い，距離 $r$ によらない有限の平均放射電力が得られます。

<aside class="rigor-note" data-summary="静的な双極子場と放射場の距離依存性の違い" markdown>
静的な双極子電場は $\dfrac{1}{r^3}$ に比例するため，エネルギー流を半径 $r$ の球面上で積分した値は $r \to \infty$ の極限で $0$ に消えます。

一方，$\boldsymbol{p}(t_r)$ を空間微分すると距離の微分による $\dfrac{1}{r^2}$ 項ではなく，遅延時刻 $t_r = t - \dfrac{r}{c}$ の微分による $\dfrac{\ddot{\boldsymbol{p}}(t_r)}{cr}$ の項が現れます。この $\dfrac{1}{r}$ 成分が遠方までエネルギーを運び出します。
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
- [遅延ポテンシャル](08_060.md)
- [電気双極子の放射場](08_070.md)
- [電気双極子の放射電力](08_080.md)
</div>

これで静電場から電磁波の放射まで電磁気学の体系が一通りそろいました。ここでの場とポテンシャルの見方は，量子力学や相対論的電磁気学へとそのままつながっていきます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第1章 クーロンの法則とガウスの法則](../01/00_textbook.md){ .related__link }</li>
<li markdown>[東大理物 令和7年度 第3問：ポアソン方程式の一意性と導体前の電気双極子【院試過去問】](../../pastexam/todai-ributsu/R7_3.md){ .related__link }</li>
</ul>
</section>
