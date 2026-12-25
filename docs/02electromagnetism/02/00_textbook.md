---
type: textbook
---

# 導体・静電遮蔽・コンデンサーの基本事項

第1章では，空間に固定された電荷がつくる電場と電位を扱いました。しかし現実の装置には自由に動ける電子を含む**導体**があり，外部の電場に応じて電荷が自ら再配置されます。

この章では，静電平衡にある導体の性質から出発し，周囲の電場を遮る**静電遮蔽**とエネルギーを蓄える**コンデンサー**を整理します。最後に，一意性を利用して導体の境界条件を満たす**鏡像法**を見ます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 クーロンの法則とガウスの法則](../01/00_textbook.md){ .related__link }</li>
<li markdown>[面積分と流束【ベクトル解析】](../../09vector_analysis/04/04_030.md){ .related__link }</li>
<li markdown>[ガウスの発散定理【ベクトル解析】](../../09vector_analysis/05/05_010.md){ .related__link }</li>
</ul>
</section>

## 静電平衡にある導体と静電遮蔽

導体の中では自由電子が動くことができるため，内部に電場が残っていれば電流が流れます。流れが止まった**静電平衡**では，導体内部の電場はいたるところで $\boldsymbol{E} = \boldsymbol{0}$ です。

内部で $\boldsymbol{E} = \boldsymbol{0}$ なら，$\boldsymbol{E} = -\nabla\phi$ より導体全体が**等電位**になります。さらにガウスの法則 $\nabla\cdot\boldsymbol{E} = \dfrac{\rho}{\varepsilon_0}$ から内部の電荷密度も $\rho = 0$ になり，過剰な電荷はすべて表面に集まります。

導体表面は等電位であるため，表面のすぐ外側の電場は面に垂直です。外向き法線 $\boldsymbol{n}$ と面電荷密度 $\sigma$ を用いると，第1章の境界条件から表面電場は $\boldsymbol{E} = \dfrac{\sigma}{\varepsilon_0}\boldsymbol{n}$ になります。

半径 $R$ で電荷 $Q$ の導体球なら，外側の $r \ge R$ では全電荷が中心にある点電荷と同じ電場をつくります。内部の $r < R$ では電場が $0$ で，電位は表面の値 $\phi(R) = \dfrac{Q}{4\pi\varepsilon_0 R}$ のまま一定です。

次に，空洞をもつ導体球殻の内側に点電荷 $+q$ を置く場合を考えます。導体内部を通る閉曲面でガウスの法則を使うと，$\boldsymbol{E} = \boldsymbol{0}$ より空洞の内壁に $-q$ の誘導電荷が現れます。

<figure class="problem-figure" markdown>
![導体球殻による静電誘導と静電遮蔽](../../assets/figures/electromagnetism/02_000-t1-light.svg#only-light)
![導体球殻による静電誘導と静電遮蔽](../../assets/figures/electromagnetism/02_000-t1-dark.svg#only-dark)
</figure>

球殻全体の正味の電荷が $Q$ なら，電荷保存則から外壁に $q + Q$ が現れます。外側の球殻を接地して電位を $0$ にすると，外壁の電荷は地面へ逃げて外側の電場は $\boldsymbol{0}$ になります。

このように導体殻で囲って内部と外部の静電的な影響を断ち切る仕組みを**静電遮蔽**といいます。

<div class="tb-box" data-title="静電平衡にある導体の性質" markdown>
$$
\begin{aligned}
\boldsymbol{E}_{\mathrm{in}} &= \boldsymbol{0} \\
\nabla\phi &= \boldsymbol{0} \\
\boldsymbol{E}_{\mathrm{out}} &= \frac{\sigma}{\varepsilon_0}\boldsymbol{n}
\end{aligned}
$$

導体内部の過剰電荷は $0$ となり，電荷はすべて表面に分布します。
</div>

<div class="textbook-problems" markdown>
- [静電平衡にある導体](02_010.md)
- [導体球の電場と電位](02_020.md)
- [導体球殻と静電遮蔽](02_050.md)
</div>

## コンデンサーと静電エネルギー

絶縁された2つの導体に向かい合わせて $+Q$ と $-Q$ を与えると，2つの導体の電位差 $V$ は $Q$ に比例します。比例定数 $C = \dfrac{Q}{V}$ を**静電容量**といい，導体の形と配置だけで決まります。

面積 $S$，間隔 $d$ の平行板コンデンサーでは，極板間に一様な電場 $E = \dfrac{\sigma}{\varepsilon_0} = \dfrac{Q}{\varepsilon_0 S}$ が生じます。電位差は $V = Ed = \dfrac{Qd}{\varepsilon_0 S}$ となるため，静電容量は $C = \dfrac{\varepsilon_0 S}{d}$ です。

同心球や同軸円筒のコンデンサーでも手順は同じです。ガウスの法則から極板間の電場 $E(r)$ を求め，それを積分して電位差 $V$ を出すことで $C = \dfrac{Q}{V}$ が得られます。

コンデンサーを $0$ から $Q$ まで充電するとき，蓄えられた電荷が $q$ の時点の電位差は $v = \dfrac{q}{C}$ です。微小電荷 $dq$ を運ぶ仕事 $v\,dq$ を足し合わせると，**静電エネルギー** $U$ が求まります。

$$
U = \int_0^Q \frac{q}{C}\,dq = \frac{Q^2}{2C} = \frac{1}{2}QV = \frac{1}{2}CV^2
$$

極板間隔などを動かすとき，電池を切り離していれば $Q$ が一定なので $U = \dfrac{Q^2}{2C}$ を使います。電池につないだままなら $V$ が一定なので $U = \dfrac{1}{2}CV^2$ を基準に電池の仕事をあわせて考えます。

<aside class="rigor-note" data-summary="静電エネルギーを空間の電場エネルギー密度として見る" markdown>
面積 $S$，間隔 $d$ の平行板コンデンサーでは，体積 $Sd$ の空間に一様な電場 $E = \dfrac{V}{d}$ が広がっています。

静電エネルギー $U = \dfrac{1}{2}CV^2$ に $C = \dfrac{\varepsilon_0 S}{d}$ と $V = Ed$ を代入すると，$U = \dfrac{1}{2}\varepsilon_0 E^2 (Sd)$ になります。

この形は，電場が存在する空間の単位体積あたりに $u = \dfrac{1}{2}\varepsilon_0 E^2$ のエネルギーが蓄えられているとみなすことができることを表しています。
</aside>

<div class="tb-box" data-title="静電容量と静電エネルギー" markdown>
$$
\begin{aligned}
C &= \frac{Q}{V} \\
U &= \frac{1}{2}QV = \frac{Q^2}{2C} = \frac{1}{2}CV^2
\end{aligned}
$$

面積 $S$，間隔 $d$ の平行板コンデンサーでは $C = \dfrac{\varepsilon_0 S}{d}$ です。
</div>

<div class="textbook-problems" markdown>
- [平行板コンデンサーの静電容量](02_030.md)
- [コンデンサーに蓄えられる静電エネルギー](02_040.md)
- [同心球コンデンサーと同軸円筒コンデンサー](02_070.md)
</div>

## 鏡像法による境界値問題

接地された無限に広い導体平面 $z = 0$ の上空 $(0, 0, a)$ に点電荷 $+q$ を置いた場面を考えます。表面には一様でない誘導電荷が現れるため，これを直接積分して電場を求めるのは大変です。

そこで領域 $z > 0$ の条件を抜き出します。電位 $\phi$ は $(0, 0, a)$ の点電荷 $+q$ でポアソン方程式を満たし，境界 $z = 0$ で $\phi = 0$ になります。

解の一意性から，領域 $z > 0$ の外側にどんな仮想電荷を置いても，この2つの条件を満たす電位を作れればそれが $z \ge 0$ での正しい解です。対称な点 $(0, 0, -a)$ に逆符号の**鏡像電荷** $-q$ を置くと，$z = 0$ 上のどの点でも2つの電荷からの距離が等しくなり，電位が $0$ になります。

<figure class="problem-figure" markdown>
![接地導体平面に対する鏡像法](../../assets/figures/electromagnetism/02_000-t2-light.svg#only-light)
![接地導体平面に対する鏡像法](../../assets/figures/electromagnetism/02_000-t2-dark.svg#only-dark)
</figure>

したがって $z \ge 0$ での電位は，2つの点電荷がつくる電位の和として与えられます。

$$
\phi(\rho, z) = \frac{q}{4\pi\varepsilon_0}\left(\frac{1}{\sqrt{\rho^2 + (z - a)^2}} - \frac{1}{\sqrt{\rho^2 + (z + a)^2}}\right)
$$

表面の面電荷密度は境界条件から $\sigma(\rho) = -\varepsilon_0\left.\dfrac{\partial\phi}{\partial z}\right|_{z=+0}$ として求まります。実際に微分すると $\sigma(\rho) = -\dfrac{qa}{2\pi(\rho^2 + a^2)^{3/2}}$ が得られ，平面全体で積分するとちょうど鏡像電荷に等しい $-q$ になります。

<div class="tb-box" data-title="鏡像法による電位" markdown>
$$
\phi(\rho, z) = \frac{q}{4\pi\varepsilon_0}\left(\frac{1}{\sqrt{\rho^2 + (z - a)^2}} - \frac{1}{\sqrt{\rho^2 + (z + a)^2}}\right)
$$

接地導体平面 $z = 0$ と上空 $(0, 0, a)$ の点電荷 $q$ の系で，導体の外側 $z \ge 0$ において成り立ちます。
</div>

<div class="textbook-problems" markdown>
- [鏡像法による点電荷と接地導体平面](02_060.md)
</div>

これで真空中の導体と静電容量の扱いがそろいました。続く第3章では，極板の間に絶縁体を入れたときに生じる分極と，電束密度を用いた見方を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第3章 誘電体と分極](../03/00_textbook.md){ .related__link }</li>
<li markdown>[接地導体球と点電荷の鏡像法【電磁気学】](../08/08_020.md){ .related__link }</li>
<li markdown>[東大理物 令和7年度 第3問：ポアソン方程式の一意性と導体前の電気双極子【院試過去問】](../../pastexam/todai-ributsu/R7_3.md){ .related__link }</li>
</ul>
</section>
