---
type: textbook
---

# マクスウェル方程式と電磁波の基本事項

第6章で，時間変化する磁場が電場をつくることを見ました。逆に，時間変化する電場もまた新しい磁場をつくり出します。

この章では，アンペールの法則を修正する**変位電流**を導入して電磁気学の基本方程式である**マクスウェル方程式**を完成させます。そこから空間を伝わる**電磁波**とエネルギーの流れを表す**ポインティングベクトル**，媒質や導体中の振る舞いまで一気に導きます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第4章 定常電流と静磁場](../04/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 ファラデーの法則と電磁誘導](../06/00_textbook.md){ .related__link }</li>
<li markdown>[ベクトル恒等式とラプラシアン【ベクトル解析】](../../09vector_analysis/02/02_060.md){ .related__link }</li>
</ul>
</section>

## 変位電流とマクスウェル方程式

定常電流のアンペールの法則 $\nabla\times\boldsymbol{B} = \mu_0\boldsymbol{j}$ の両辺で発散をとると，左辺は恒等的に $0$ である一方，右辺は連続の式から $\nabla\cdot\boldsymbol{j} = -\dfrac{\partial\rho}{\partial t}$ となるため電荷が変化するときに矛盾が生じます。

たとえばコンデンサーを充電している途中の導線の周りに閉曲線 $C$ をとります。

$C$ を張る面として導線が貫く平らな面 $S_1$ を選べば通過電流は $I$ です。ところが極板の間を通る袋状の面 $S_2$ を選ぶと，導線が貫かないため電流は $0$ になってしまいます。

<figure class="problem-figure" markdown>
![充電中のコンデンサーと変位電流が貫く2つの曲面](../../assets/figures/electromagnetism/07_000-t1-light.svg#only-light)
![充電中のコンデンサーと変位電流が貫く2つの曲面](../../assets/figures/electromagnetism/07_000-t1-dark.svg#only-dark)
</figure>

しかし極板の間では電場 $\boldsymbol{E}$ が時間とともに強まっています。そこでガウスの法則 $\nabla\cdot\boldsymbol{E} = \rho/\varepsilon_0$ を使って $\dfrac{\partial\rho}{\partial t} = \nabla\cdot\left(\varepsilon_0\dfrac{\partial\boldsymbol{E}}{\partial t}\right)$ と書き換えると，連続の式は $\nabla\cdot\left(\boldsymbol{j} + \varepsilon_0\dfrac{\partial\boldsymbol{E}}{\partial t}\right) = 0$ になります。

この付加項 $\boldsymbol{j}_d \equiv \varepsilon_0\dfrac{\partial\boldsymbol{E}}{\partial t}$ を**変位電流密度**といいます。面 $S_2$ でも極板間の電束の時間変化が導線の電流 $I$ に等しい変位電流を与えるため，どちらの面を選んでも同じ磁場が得られます。

変位電流を加えたアンペール・マクスウェルの法則をこれまでの3本と合わせることで，電磁気学のすべてを支配する4本の**マクスウェル方程式**が完成します。

<div class="tb-box" data-title="真空中のマクスウェル方程式" markdown>
$$
\begin{aligned}
\nabla\cdot\boldsymbol{E} &= \frac{\rho}{\varepsilon_0} \\
\nabla\cdot\boldsymbol{B} &= 0 \\
\nabla\times\boldsymbol{E} &= -\frac{\partial\boldsymbol{B}}{\partial t} \\
\nabla\times\boldsymbol{B} &= \mu_0\boldsymbol{j} + \mu_0\varepsilon_0\frac{\partial\boldsymbol{E}}{\partial t}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [変位電流とアンペール・マクスウェルの法則](07_010.md)
- [真空中のマクスウェル方程式](07_020.md)
</div>

## 電磁波・ポインティングベクトル・媒質中の伝播

電荷も電流もない $\rho = 0$，$\boldsymbol{j} = \boldsymbol{0}$ の真空中でファラデーの法則の回転をとり，アンペール・マクスウェルの法則を代入します。ベクトル三重積と $\nabla\cdot\boldsymbol{E} = 0$ を用いると，電場と磁場それぞれが波動方程式を満たすことが導かれます。

$$
\nabla^2\boldsymbol{E} - \varepsilon_0\mu_0\frac{\partial^2\boldsymbol{E}}{\partial t^2} = \boldsymbol{0}
$$

この波動方程式から決まる波の速さ $c = \dfrac{1}{\sqrt{\varepsilon_0\mu_0}}$ は真空中の光速と完全に一致します。すなわち光とは電場と磁場が互いに相手を生み出しながら空間を伝わる**電磁波**です。

$+z$ 方向に伝わる平面電磁波では，$\boldsymbol{E}$ と $\boldsymbol{B}$ はともに進行方向に垂直な**横波**であり，互いに直交しながら $B = E/c$ の比を保って同位相で振動します。

<figure class="problem-figure" markdown>
![平面電磁波における電場・磁場とポインティングベクトルの向き](../../assets/figures/electromagnetism/07_000-t2-light.svg#only-light)
![平面電磁波における電場・磁場とポインティングベクトルの向き](../../assets/figures/electromagnetism/07_000-t2-dark.svg#only-dark)
</figure>

電磁場が運ぶエネルギーの流れは単位面積・単位時間あたりのフラックスである**ポインティングベクトル** $\boldsymbol{S} = \dfrac{\boldsymbol{E}\times\boldsymbol{B}}{\mu_0}$ で表されます。平面波ではエネルギー密度 $u = \dfrac{1}{2}\varepsilon_0 E^2 + \dfrac{B^2}{2\mu_0}$ が光速 $c$ で進行方向へ流れ，$S = cu$ が成り立ちます。

誘電率 $\varepsilon$，透磁率 $\mu$ の絶縁体中では $\varepsilon_0, \mu_0$ が $\varepsilon, \mu$ に置き換わり，電磁波の速さは $v = \dfrac{1}{\sqrt{\mu\varepsilon}}$ へ遅くなります。屈折率は $n = c/v = \sqrt{\varepsilon_r\mu_r}$ です。

一方，電気伝導率 $\sigma$ が十分大きく $\sigma \gg \varepsilon\omega$ を満たす良導体の中では電流のジュール熱により波が急速に減衰します。電場の振幅が $1/e$ に落ちる深さを**表皮深さ** $\delta = \sqrt{\dfrac{2}{\mu\sigma\omega}}$ といい，高周波ほど電流や電磁波が表面の薄い層に集中する**表皮効果**が現れます。

<div class="tb-box" data-title="電磁波とポインティングベクトル" markdown>
$$
\begin{aligned}
c &= \frac{1}{\sqrt{\varepsilon_0\mu_0}} \\
\boldsymbol{S} &= \frac{\boldsymbol{E}\times\boldsymbol{B}}{\mu_0} \\
u &= \frac{1}{2}\varepsilon_0 E^2 + \frac{B^2}{2\mu_0} \\
\delta &= \sqrt{\frac{2}{\mu\sigma\omega}}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [電磁波の波動方程式](07_030.md)
- [平面電磁波の性質](07_040.md)
- [ポインティングベクトルとエネルギー流](07_050.md)
- [媒質中の電磁波](07_060.md)
- [導体中の電磁波と表皮効果](07_070.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第8章 境界値問題と発展的話題](../08/00_textbook.md){ .related__link }</li>
<li markdown>[波動方程式【微分方程式】](../../08differential_equations/06/06_020.md){ .related__link }</li>
<li markdown>[東大理物 令和4年度 第3問：電磁波のエネルギーと放射圧【院試過去問】](../../pastexam/todai-ributsu/R4_3.md){ .related__link }</li>
</ul>
</section>
