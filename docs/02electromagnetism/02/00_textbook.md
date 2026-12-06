---
type: textbook
---

# 導体・静電遮蔽・コンデンサーの基本事項

第1章では，空間に固定された電荷がつくる電場と電位を学びました。しかし現実の装置には自由に動ける電子を含む**導体**があり，外部の電場に応じて電荷が自ら再配置されます。

この章では，静電平衡にある導体の性質を出発点に，周囲の電場を遮る**静電遮蔽**と電荷を蓄える**コンデンサー**を見ていきます。最後に，導体の境界条件を満たす電位を鮮やかに求める**鏡像法**まで整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 クーロンの法則とガウスの法則](../01/00_textbook.md){ .related__link }</li>
<li markdown>[面積分と流束【ベクトル解析】](../../09vector_analysis/04/04_030.md){ .related__link }</li>
<li markdown>[ガウスの発散定理【ベクトル解析】](../../09vector_analysis/05/05_010.md){ .related__link }</li>
</ul>
</section>

## 静電平衡にある導体と静電遮蔽

導体の中では自由電子が自由に動けるため，内部に電場が残っていればすぐに電流が流れます。流れが止まった**静電平衡**の状態では，導体内部の電場はいたるところで $\boldsymbol{E} = \boldsymbol{0}$ です。

内部で電場が $\boldsymbol{0}$ なら，$\boldsymbol{E} = -\nabla\phi$ より導体全体が**等電位**になります。さらにガウスの法則 $\nabla\cdot\boldsymbol{E} = \rho/\varepsilon_0$ から導体内部の電荷密度も $\rho = 0$ となり，過剰な電荷はすべて導体の表面にだけ集まります。

表面のすぐ外側の電場は，導体の表面が等電位であるため面に垂直になります。外向き法線ベクトルを $\boldsymbol{n}$，表面の面電荷密度を $\sigma$ とすると，薄い円柱のガウス面から表面電場は $\boldsymbol{E} = \dfrac{\sigma}{\varepsilon_0}\boldsymbol{n}$ と定まります。

たとえば半径 $R$ で電荷 $Q$ をもつ導体球なら，外側の $r \ge R$ では全電荷が中心に集まった点電荷と同じ電場になります。内部の $r < R$ では電場が $0$ で，電位は表面の値 $\phi(R) = \dfrac{Q}{4\pi\varepsilon_0 R}$ のまま一定です。

次に，空洞をもつ導体球殻の内側に点電荷 $+q$ を置く場合を考えます。導体内部を通る閉曲面でガウスの法則を使うと，導体中で $\boldsymbol{E} = \boldsymbol{0}$ なので空洞の内壁には必ず $-q$ の誘導電荷が現れます。

<figure class="problem-figure" markdown>
![導体球殻による静電誘導と静電遮蔽](../../assets/figures/electromagnetism/02_000-t1-light.svg#only-light)
![導体球殻による静電誘導と静電遮蔽](../../assets/figures/electromagnetism/02_000-t1-dark.svg#only-dark)
</figure>

球殻全体の正味の電荷が $Q$ であれば，電荷保存則から外壁には残りの $q + Q$ が押し出されます。もし外側の球殻を接地して電位を $0$ にすると，外壁の電荷は地面へ逃げて外側の電場は完全に $\boldsymbol{0}$ になります。

このように，導体殻で囲って内部と外部の静電的な影響を断ち切る仕組みを**静電遮蔽**といいます。

<div class="tb-box" data-title="静電平衡にある導体の性質" markdown>
$$
\begin{aligned}
\boldsymbol{E}_{\mathrm{in}} &= \boldsymbol{0} \\
\phi &= \text{一定} \\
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

絶縁された2つの導体に向かい合わせて電荷 $+Q$ と $-Q$ を与えると，2つの導体の間の電位差 $V$ は $Q$ に比例します。この比例定数 $C = \dfrac{Q}{V}$ を**静電容量**といい，導体の形と配置だけで決まります。

たとえば面積 $S$，間隔 $d$ の平行板コンデンサーでは，極板間に一様な電場 $E = \dfrac{\sigma}{\varepsilon_0} = \dfrac{Q}{\varepsilon_0 S}$ ができます。電位差が $V = Ed = \dfrac{Qd}{\varepsilon_0 S}$ となるため，静電容量は $C = \dfrac{\varepsilon_0 S}{d}$ です。

同心導体球や同軸円筒のコンデンサーでも考え方はまったく同じです。ガウスの法則から極板間の電場 $E(r)$ を求め，それを半径方向に積分して電位差 $V$ を計算すれば $C = Q/V$ が得られます。

コンデンサーを $0$ から $Q$ まで充電するには，すでに蓄えられた電荷の反発力に逆らって少しずつ電荷を運ぶ必要があります。蓄えられた電荷が $q$ のときの電位差は $v = q/C$ なので，充電に必要な仕事がそのまま**静電エネルギー** $U$ になります。

$$
U = \int_0^Q \frac{q}{C}\,dq = \frac{Q^2}{2C} = \frac{1}{2}QV = \frac{1}{2}CV^2
$$

コンデンサーの極板間隔などを変える問題では，変化のあいだ何が一定に保たれるかに注意が必要です。電池を切り離していれば電荷 $Q$ が一定なので $U = \dfrac{Q^2}{2C}$ を使い，電池につないだままなら電位差 $V$ が一定なので $U = \dfrac{1}{2}CV^2$ を使います。

<aside class="rigor-note" data-summary="静電エネルギーを空間の電場エネルギー密度として見る" markdown>
面積 $S$，間隔 $d$ の平行板コンデンサーでは，体積 $Sd$ の空間に一様な電場 $E = V/d$ が広がっています。

静電エネルギー $U = \dfrac{1}{2}CV^2$ に $C = \dfrac{\varepsilon_0 S}{d}$ と $V = Ed$ を代入すると，$U = \dfrac{1}{2}\varepsilon_0 E^2 (Sd)$ となります。

この形は，電場が存在する空間の単位体積あたりに $u = \dfrac{1}{2}\varepsilon_0 E^2$ のエネルギーが蓄えられているとみなせることを示しています。
</aside>

<div class="tb-box" data-title="静電容量と静電エネルギー" markdown>
$$
\begin{aligned}
C &= \frac{Q}{V} \\
C_{\text{平行板}} &= \frac{\varepsilon_0 S}{d} \\
U &= \frac{1}{2}QV = \frac{Q^2}{2C} = \frac{1}{2}CV^2
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [平行板コンデンサーの静電容量](02_030.md)
- [コンデンサーに蓄えられる静電エネルギー](02_040.md)
- [同心球コンデンサーと同軸円筒コンデンサー](02_070.md)
</div>

## 鏡像法による境界値問題

接地された無限に広い導体平面 $z = 0$ の上空 $(0, 0, a)$ に点電荷 $+q$ を置いた場面を考えます。導体表面には複雑な分布の誘導電荷が現れるため，これを直接積分して電場を求めるのは大変です。

しかし領域 $z > 0$ に着目すると，電位は点電荷 $+q$ の場所でポアソン方程式を満たし，境界面 $z = 0$ で $\phi = 0$ になります。境界条件と電荷配置が同じなら電位の解は1通りに決まるため，別の簡単な配置で同じ条件を再現できればそれが答えになります。

そこで導体平面を取り払う代わりに，平面に関して対称な点 $(0, 0, -a)$ に逆符号の仮想的な**鏡像電荷** $-q$ を置いてみます。すると $z = 0$ のどの点でも $+q$ と $-q$ からの距離が等しくなるため，電位の和は自動的に $0$ になります。

<figure class="problem-figure" markdown>
![接地導体平面に対する鏡像法](../../assets/figures/electromagnetism/02_000-t2-light.svg#only-light)
![接地導体平面に対する鏡像法](../../assets/figures/electromagnetism/02_000-t2-dark.svg#only-dark)
</figure>

このように領域 $z > 0$ の外側に仮想電荷を置くので，考える空間 $z > 0$ の電荷分布は元のまま変わりません。そのため2つの電荷がつくる電位の和が，そのまま $z \ge 0$ における正しい電位を与えます。

導体表面に誘起される面電荷密度は，得られた電位を $z$ で微分した表面電場から $\sigma(\rho) = -\varepsilon_0\left.\dfrac{\partial\phi}{\partial z}\right|_{z=+0}$ として求まります。この $\sigma$ を面全体で積分すると，全誘導電荷がちょうど鏡像電荷に等しい $-q$ になることも確かめられます。

<div class="tb-box" data-title="鏡像法による電位（接地導体平面 z = 0）" markdown>
$$
\begin{aligned}
\phi(\rho, z) &= \frac{q}{4\pi\varepsilon_0}\frac{1}{\sqrt{\rho^2 + (z - a)^2}} \\
&\quad - \frac{q}{4\pi\varepsilon_0}\frac{1}{\sqrt{\rho^2 + (z + a)^2}}
\end{aligned}
$$

この式は導体の外側 $z \ge 0$ の領域で成り立ちます。
</div>

<div class="textbook-problems" markdown>
- [鏡像法による点電荷と接地導体平面](02_060.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[接地導体球と点電荷の鏡像法【電磁気学】](../08/08_020.md){ .related__link }</li>
<li markdown>[第3章 誘電体と分極](../03/00_textbook.md){ .related__link }</li>
<li markdown>[東大理物 令和7年度 第3問：ポアソン方程式の一意性と導体前の電気双極子【院試過去問】](../../pastexam/todai-ributsu/R7_3.md){ .related__link }</li>
</ul>
</section>
