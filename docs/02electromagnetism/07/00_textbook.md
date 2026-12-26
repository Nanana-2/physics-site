---
type: textbook
---

# マクスウェル方程式と電磁波の基本事項

第6章で，時間変化する磁場が電場をつくることを見ました。逆に，時間変化する電場もまた新しい磁場をつくり出します。

この章では，アンペールの法則を補う**変位電流**を導入し，これまでに学んだ4つの法則を**マクスウェル方程式**として1つにまとめます。そのうえで，実際に手を動かして解析できる代表的な枠組みである**電磁波**とエネルギー流，媒質や導体中の振る舞いを見ていきます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第4章 定常電流と静磁場](../04/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 ファラデーの法則と電磁誘導](../06/00_textbook.md){ .related__link }</li>
<li markdown>[ベクトル恒等式とラプラシアン【ベクトル解析】](../../09vector_analysis/02/02_060.md){ .related__link }</li>
</ul>
</section>

## 変位電流とマクスウェル方程式

定常電流のアンペールの法則 $\nabla \times \boldsymbol{B} = \mu_0\boldsymbol{j}$ の両辺で発散をとります。左辺は恒等的に $0$ ですが，右辺は連続の式から $\nabla\cdot\boldsymbol{j} = -\dfrac{\partial\rho}{\partial t}$ となり，電荷密度が時間変化するときに矛盾します。

コンデンサーの充電中の導線のまわりに閉曲線 $C$ をとると，この矛盾がはっきり見えます。導線が貫く平らな面 $S_1$ では通過電流が $I$ ですが，極板の間を通る袋状の面 $S_2$ では導線が貫かず電流が $0$ になります。

<figure class="problem-figure" markdown>
![充電中のコンデンサーと変位電流が貫く2つの曲面](../../assets/figures/electromagnetism/07_000-t1-light.svg#only-light)
![充電中のコンデンサーと変位電流が貫く2つの曲面](../../assets/figures/electromagnetism/07_000-t1-dark.svg#only-dark)
</figure>

しかし極板の間では電場 $\boldsymbol{E}$ が時間とともに強まっています。ガウスの法則 $\nabla\cdot\boldsymbol{E} = \dfrac{\rho}{\varepsilon_0}$ を用いて $\dfrac{\partial\rho}{\partial t} = \nabla\cdot\left(\varepsilon_0\dfrac{\partial\boldsymbol{E}}{\partial t}\right)$ と書き換えると，連続の式は次の形になります。

$$
\nabla\cdot\left(\boldsymbol{j} + \varepsilon_0\frac{\partial\boldsymbol{E}}{\partial t}\right) = 0
$$

付加項 $\boldsymbol{j}_d \equiv \varepsilon_0\dfrac{\partial\boldsymbol{E}}{\partial t}$ を**変位電流密度**といいます。面 $S_2$ でも極板間の電束の時間変化が導線の電流 $I$ と等しい変位電流を与えるため，どちらの面でも同じ磁場が得られます。

このアンペール・マクスウェルの法則を第1章・第4章・第6章の法則と合わせた4本の方程式が，**マクスウェル方程式**です。

| 法則 | 微分形 | 内容 |
| --- | --- | --- |
| 電場のガウスの法則 | $\nabla\cdot\boldsymbol{E} = \dfrac{\rho}{\varepsilon_0}$ | 電荷が電場の湧き出しになる |
| 磁場のガウスの法則 | $\nabla\cdot\boldsymbol{B} = 0$ | 単独の磁荷は存在しない |
| ファラデーの法則 | $\nabla \times \boldsymbol{E} = -\dfrac{\partial\boldsymbol{B}}{\partial t}$ | 磁場の時間変化が電場を生む |
| アンペール・マクスウェルの法則 | $\nabla \times \boldsymbol{B} = \mu_0\boldsymbol{j} + \mu_0\varepsilon_0\dfrac{\partial\boldsymbol{E}}{\partial t}$ | 電流と電場の時間変化が磁場を生む |

一般の電荷分布 $\rho(\boldsymbol{r}, t)$ と電流 $\boldsymbol{j}(\boldsymbol{r}, t)$ に対してこの4本をそのまま解くのは容易ではありません。そこで実際の問題では，電荷や電流のない領域での**電磁波**，あるいは境界面での**反射・透過**や導波管・放射といった具体的な枠組みにしぼって使うのがふつうです。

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

## 電磁波とポインティングベクトル

電荷も電流もない $\rho = 0$，$\boldsymbol{j} = \boldsymbol{0}$ の真空中で，ファラデーの法則の回転をとってアンペール・マクスウェルの法則を代入します。

$$
\nabla \times (\nabla \times \boldsymbol{E}) = -\frac{\partial}{\partial t}(\nabla \times \boldsymbol{B}) = -\varepsilon_0\mu_0\frac{\partial^2\boldsymbol{E}}{\partial t^2}
$$

左辺にベクトル恒等式 $\nabla \times (\nabla \times \boldsymbol{E}) = \nabla(\nabla\cdot\boldsymbol{E}) - \nabla^2\boldsymbol{E}$ と $\nabla\cdot\boldsymbol{E} = 0$ を用いると，電場の波動方程式が得られます。磁場 $\boldsymbol{B}$ も同じ形の式を満たします。

$$
\nabla^2\boldsymbol{E} - \varepsilon_0\mu_0\frac{\partial^2\boldsymbol{E}}{\partial t^2} = \boldsymbol{0}
$$

この波の速さ $c = \dfrac{1}{\sqrt{\varepsilon_0\mu_0}}$ は真空中の光速に一致します。光は電場と磁場が互いに相手を生み出しながら空間を伝わる**電磁波**です。

平面波 $\boldsymbol{E} = \boldsymbol{E}_0 e^{i(\boldsymbol{k}\cdot\boldsymbol{r} - \omega t)}$，$\boldsymbol{B} = \boldsymbol{B}_0 e^{i(\boldsymbol{k}\cdot\boldsymbol{r} - \omega t)}$ をマクスウェル方程式へ代入すると，$\boldsymbol{k}\cdot\boldsymbol{E}_0 = 0$，$\boldsymbol{k}\cdot\boldsymbol{B}_0 = 0$，$\boldsymbol{k} \times \boldsymbol{E}_0 = \omega\boldsymbol{B}_0$ が出ます。すなわち $\boldsymbol{E}$ と $\boldsymbol{B}$ は進行方向に垂直な**横波**であり，互いに直交して $B = \dfrac{E}{c}$ の比で同位相に振動します。

<figure class="problem-figure" markdown>
![平面電磁波における電場・磁場とポインティングベクトルの向き](../../assets/figures/electromagnetism/07_000-t2-light.svg#only-light)
![平面電磁波における電場・磁場とポインティングベクトルの向き](../../assets/figures/electromagnetism/07_000-t2-dark.svg#only-dark)
</figure>

電磁場が運ぶ単位面積・単位時間あたりのエネルギー流は**ポインティングベクトル** $\boldsymbol{S} = \dfrac{\boldsymbol{E} \times \boldsymbol{B}}{\mu_0}$ で表すことができます。平面波ではエネルギー密度 $u = \dfrac{1}{2}\varepsilon_0 E^2 + \dfrac{B^2}{2\mu_0}$ が速さ $c$ で進行方向へ進み，$S = cu$ が成り立ちます。

このエネルギー流を境界面での電場・磁場の連続条件と組み合わせると，光の反射率や透過率も計算することができます。

<div class="tb-box" data-title="電磁波とポインティングベクトル" markdown>
$$
\begin{aligned}
c &= \frac{1}{\sqrt{\varepsilon_0\mu_0}} \\
\boldsymbol{S} &= \frac{\boldsymbol{E}\times\boldsymbol{B}}{\mu_0} \\
u &= \frac{1}{2}\varepsilon_0 E^2 + \frac{B^2}{2\mu_0}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [電磁波の波動方程式](07_030.md)
- [平面電磁波の性質](07_040.md)
- [ポインティングベクトルとエネルギー流](07_050.md)
</div>

## 媒質・導体中の電磁波と表皮効果

誘電率 $\varepsilon$，透磁率 $\mu$ の絶縁体中では $\varepsilon_0, \mu_0$ が $\varepsilon, \mu$ に置き換わります。そのため電磁波の速さは $v = \dfrac{1}{\sqrt{\mu\varepsilon}}$ になり，屈折率は $n = \dfrac{c}{v} = \sqrt{\varepsilon_r\mu_r}$ です。

異なる屈折率の媒質が接する境界面では，第3章・第5章の境界条件を平面波へ当てはめることで，反射や屈折の法則が導かれます。

一方，電気伝導率 $\sigma$ をもつ導体中では電流 $\boldsymbol{j} = \sigma\boldsymbol{E}$ が流れます。角振動数 $\omega$ の波に対して $\sigma \gg \varepsilon\omega$ が成り立つ良導体では変位電流より伝導電流がはるかに大きいため，波動方程式は拡散型の式に近づきます。

$$
\nabla^2\boldsymbol{E} \simeq \mu\sigma\frac{\partial\boldsymbol{E}}{\partial t}
$$

$z$ 方向へ進む波 $e^{i(kz - \omega t)}$ を代入すると $k^2 = i\mu\sigma\omega$ が得られます。減衰する側の根をとると $k = \dfrac{1 + i}{\delta}$ となり，電場の振幅は $e^{-z/\delta}$ で減衰します。

ここで $\delta = \sqrt{\dfrac{2}{\mu\sigma\omega}}$ を**表皮深さ**といいます。角周波数 $\omega$ が高いほど $\delta$ が薄くなり，電流や電磁波が導体の表面に集中する**表皮効果**が現れます。

<div class="textbook-problems" markdown>
- [媒質中の電磁波](07_060.md)
- [導体中の電磁波と表皮効果](07_070.md)
- [境界面での垂直入射と反射率](07_080.md)
- [斜め入射とブルースター角・全反射](07_090.md)
- [同軸ケーブルを伝わる電磁波](07_100.md)
</div>

これでマクスウェル方程式と電磁波の基本が一通りそろいました。続く第8章では，境界値問題や多重極展開，さらに電磁場の運動量と遅延ポテンシャルによる放射を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第8章 境界値問題と発展的話題](../08/00_textbook.md){ .related__link }</li>
<li markdown>[波動方程式【微分方程式】](../../08differential_equations/06/06_020.md){ .related__link }</li>
<li markdown>[東大理物 令和4年度 第3問：電磁波のエネルギーと放射圧【院試過去問】](../../pastexam/todai-ributsu/R4_3.md){ .related__link }</li>
</ul>
</section>
