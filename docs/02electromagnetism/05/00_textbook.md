---
type: textbook
---

# 磁化と磁性体の基本事項

第3章で誘電体が分極して電場を変えたように，物質を磁場の中に入れると原子の電流ループがそろって新たに磁場をつくります。このように磁場に応答する性質をもつ物質を**磁性体**といいます。

この章では，誘電体の分極ベクトルと電束密度に対応する形で，**磁化ベクトル** $\boldsymbol{M}$ と**磁場** $\boldsymbol{H}$ を導入します。さらに境界面での接続条件と磁性体中の**磁気エネルギー**を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第4章 定常電流と静磁場](../04/00_textbook.md){ .related__link }</li>
<li markdown>[ストークスの定理【ベクトル解析】](../../09vector_analysis/05/05_020.md){ .related__link }</li>
</ul>
</section>

## 磁化ベクトルと磁化電流

原子の中の電子の軌道運動やスピンは，ごく小さな電流ループつまり磁気双極子とみなすことができます。単位体積あたりの磁気双極子モーメントの和を**磁化ベクトル** $\boldsymbol{M}$ と定義します。

一様に磁化した円柱を輪切りにすると，隣り合う小さな電流ループどうしの電流が内部で打ち消し合います。その結果，外側を回る**表面磁化電流** $\boldsymbol{K}_b = \boldsymbol{M} \times \boldsymbol{n}$ だけが残ります。

<figure class="problem-figure" markdown>
![一様磁化した円柱内部での電流の打ち消しと表面磁化電流](../../assets/figures/electromagnetism/05_000-t1-light.svg#only-light)
![一様磁化した円柱内部での電流の打ち消しと表面磁化電流](../../assets/figures/electromagnetism/05_000-t1-dark.svg#only-dark)
</figure>

磁化 $\boldsymbol{M}$ が場所によって異なる場合には内部でも打ち消しが不完全になり，**体積磁化電流** $\boldsymbol{j}_b = \nabla \times \boldsymbol{M}$ が生じます。

したがって一様磁化した長い円柱は，表面に電流が巻かれたソレノイドと同じ磁場をつくります。また一様磁化した球は，内部に一様な磁場 $\boldsymbol{B}_{\mathrm{in}} = \dfrac{2}{3}\mu_0\boldsymbol{M}$ を，外部には磁気双極子の磁場をつくります。

<div class="tb-box" data-title="磁化電流密度" markdown>
$$
\begin{aligned}
\boldsymbol{j}_b &= \nabla\times\boldsymbol{M} \\
\boldsymbol{K}_b &= \boldsymbol{M}\times\boldsymbol{n}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [磁化ベクトルと磁化電流](05_010.md)
- [一様磁化した円柱と球](05_050.md)
</div>

## 磁場 H と境界面の境界条件

磁性体中の全電流密度は，電源で流すことのできる**自由電流** $\boldsymbol{j}_f$ と磁化電流 $\boldsymbol{j}_b$ の和 $\boldsymbol{j} = \boldsymbol{j}_f + \boldsymbol{j}_b$ です。これをアンペールの法則 $\nabla \times \boldsymbol{B} = \mu_0\boldsymbol{j}$ に代入し，$\boldsymbol{j}_b = \nabla \times \boldsymbol{M}$ を左辺へ移します。

$$
\nabla \times \left(\frac{\boldsymbol{B}}{\mu_0} - \boldsymbol{M}\right) = \boldsymbol{j}_f
$$

そこでかっこ内のベクトルを**磁場** $\boldsymbol{H} \equiv \dfrac{\boldsymbol{B}}{\mu_0} - \boldsymbol{M}$ と定義します。すると $\nabla \times \boldsymbol{H} = \boldsymbol{j}_f$ になり，未知の磁化電流を含まず自由電流だけで式を書くことができます。

誘電体と磁性体の対応を並べておくと，場の役割が整理しやすくなります。

| 役割 | 誘電体 | 磁性体 |
| --- | --- | --- |
| 力を決める場 | $\boldsymbol{E}$ | $\boldsymbol{B}$ |
| 物質の応答 | 分極 $\boldsymbol{P}$ | 磁化 $\boldsymbol{M}$ |
| 補助場 | $\boldsymbol{D} = \varepsilon_0\boldsymbol{E} + \boldsymbol{P}$ | $\boldsymbol{H} = \dfrac{\boldsymbol{B}}{\mu_0} - \boldsymbol{M}$ |
| 自由源との式 | $\nabla\cdot\boldsymbol{D} = \rho_f$ | $\nabla \times \boldsymbol{H} = \boldsymbol{j}_f$ |

線形磁性体では $\boldsymbol{M} = \chi_m\boldsymbol{H}$ と比例するため，透磁率 $\mu = \mu_0(1 + \chi_m)$ を用いて $\boldsymbol{B} = \mu\boldsymbol{H}$ と表すことができます。

磁化率の符号に応じて，$\chi_m > 0$ の**常磁性体**，$\chi_m < 0$ の**反磁性体**，さらに外部磁場がなくても強い磁化を保つ**強磁性体**に分類されます。

2つの磁性体が接する境界面では，$\nabla\cdot\boldsymbol{B} = 0$ を薄い円柱に使うことで法線成分の連続性 $B_{1n} = B_{2n}$ が得られます。また $\nabla \times \boldsymbol{H} = \boldsymbol{j}_f$ を境界面をまたぐ薄い長方形に使うと，自由面電流 $\boldsymbol{K}_f = \boldsymbol{0}$ のもとで接線成分の連続性 $H_{1t} = H_{2t}$ が得られます。

<figure class="problem-figure" markdown>
![磁性体境界面におけるガウス面とアンペール閉路](../../assets/figures/electromagnetism/05_000-t2-light.svg#only-light)
![磁性体境界面におけるガウス面とアンペール閉路](../../assets/figures/electromagnetism/05_000-t2-dark.svg#only-dark)
</figure>

<aside class="rigor-note" data-summary="B と H の発散・回転の性質を整理する" markdown>
電束密度では $\nabla\cdot\boldsymbol{D} = \rho_f$ が成り立ちましたが，渦を巻く磁場では代わりに $\nabla \times \boldsymbol{H} = \boldsymbol{j}_f$ が成り立ちます。

ただし $\nabla\cdot\boldsymbol{B} = 0$ である一方，$\nabla\cdot\boldsymbol{H} = -\nabla\cdot\boldsymbol{M}$ は磁石の端面のように磁化が途切れる場所で $0$ にならない点に注意します。
</aside>

<div class="tb-box" data-title="磁場 $H$ の定義と境界条件" markdown>
$$
\begin{aligned}
\boldsymbol{H} &= \frac{\boldsymbol{B}}{\mu_0} - \boldsymbol{M} \\
\nabla\times\boldsymbol{H} &= \boldsymbol{j}_f \\
\oint_C \boldsymbol{H}\cdot d\boldsymbol{r} &= I_{f,\mathrm{enc}} \\
B_{1n} &= B_{2n} \\
H_{1t} &= H_{2t}
\end{aligned}
$$

$H_{1t} = H_{2t}$ は境界面に自由面電流 $\boldsymbol{K}_f = \boldsymbol{0}$ のとき成り立ちます。
</div>

<div class="textbook-problems" markdown>
- [磁場Hと自由電流](05_020.md)
- [線形磁性体中の磁場](05_030.md)
- [磁性体境界面での境界条件](05_040.md)
</div>

## 磁気エネルギーとインダクタンス

コイルに流す電流を増やすと，誘導起電力 $\mathcal{E} = -L\dfrac{dI}{dt}$ に逆らって電源が仕事 $dW = I L\,dI$ をします。電流を $0$ から $I$ まで立ち上げたときに蓄えられる**磁気エネルギー**は次のように求まります。

$$
U = \int_0^I LI'\,dI' = \frac{1}{2}LI^2
$$

これを磁束密度 $\boldsymbol{B}$ と磁場 $\boldsymbol{H}$ の空間積分で書き直すと，単位体積あたりの磁気エネルギー密度が $u_m = \dfrac{1}{2}\boldsymbol{B}\cdot\boldsymbol{H}$ になります。線形磁性体では $\boldsymbol{B} = \mu\boldsymbol{H}$ なので $u_m = \dfrac{B^2}{2\mu}$ です。

特に真空中では $u_m = \dfrac{B^2}{2\mu_0}$ となり，電場のエネルギー密度 $u_e = \dfrac{1}{2}\varepsilon_0 E^2$ と並べておくことができます。磁場分布を空間積分して $U = \dfrac{1}{2}LI^2$ と比べれば，インダクタンス $L$ を求めることもできます。

<div class="tb-box" data-title="磁気エネルギーとエネルギー密度" markdown>
$$
\begin{aligned}
U &= \frac{1}{2}LI^2 \\
u_m &= \frac{1}{2}\boldsymbol{B}\cdot\boldsymbol{H}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [磁気エネルギーとインダクタンス](05_060.md)
</div>

これで静電場と静磁場の両方を物質中まで含めて扱う道具がそろいました。続く第6章では，場が時間変化するときに電場と磁場が結びつく電磁誘導を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第6章 ファラデーの法則と電磁誘導](../06/00_textbook.md){ .related__link }</li>
<li markdown>[媒質中の電磁波【電磁気学】](../07/07_060.md){ .related__link }</li>
<li markdown>[東大理物 平成26年度 第3問：超伝導体と永久磁石の磁場【院試過去問】](../../pastexam/todai-ributsu/H26_butsuri_3.md){ .related__link }</li>
</ul>
</section>
