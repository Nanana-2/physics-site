---
type: textbook
---

# 中心力場と軌道運動の基本事項

惑星の公転や荷電粒子の散乱では，質点に働く力が常に原点との直線方向を向く**中心力**になっています。空間を3次元で動く質点の軌道を成分ごとに追うのは大変ですが，中心力では力のモーメントが消えるため**角運動量**が保存します。

この章では，角運動量保存則と極座標の運動方程式を組み合わせて，3次元の軌道運動を動径 $r$ の1次元問題へまとめます。さらに時間 $t$ を偏角 $\theta$ へ置き換えることで，軌道が円錐曲線のどの形になるかを1本の方程式から整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 運動学と座標系](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第3章 仕事とエネルギー保存則](../03/00_textbook.md){ .related__link }</li>
<li markdown>[内積・外積・スカラー三重積【ベクトル解析】](../../09vector_analysis/01/01_010.md){ .related__link }</li>
</ul>
</section>

## 角運動量保存則と平面運動

原点からの位置ベクトルを $\boldsymbol{r}$，運動量を $\boldsymbol{p} = m\boldsymbol{v}$ とすると，原点まわりの**角運動量**は $\boldsymbol{L} = \boldsymbol{r} \times \boldsymbol{p}$ で定義されます。時刻 $t$ で微分すると $\dot{\boldsymbol{r}} \times \boldsymbol{p} = m(\boldsymbol{v} \times \boldsymbol{v}) = \mathbf{0}$ となるため，時間変化は力のモーメント $\boldsymbol{N} = \boldsymbol{r} \times \boldsymbol{F}$ に等しくなります。

$$
\frac{d\boldsymbol{L}}{dt} = \boldsymbol{r} \times \boldsymbol{F} = \boldsymbol{N}
$$

万有引力 $\boldsymbol{F}(\boldsymbol{r}) = -\dfrac{GMm}{r^2}\dfrac{\boldsymbol{r}}{r}$ のような中心力では，$\boldsymbol{r} \times \boldsymbol{r} = \mathbf{0}$ なので $\boldsymbol{N} = \mathbf{0}$ です。そのためベクトル $\boldsymbol{L}$ は大きさと向きの両方が時間によらず一定に保たれます。

<figure class="problem-figure" markdown>
![中心力場における角運動量ベクトルと面積速度](../../assets/figures/mechanics/07_000-t3-light.svg#only-light)
![中心力場における角運動量ベクトルと面積速度](../../assets/figures/mechanics/07_000-t3-dark.svg#only-dark)
</figure>

$\boldsymbol{r} \cdot \boldsymbol{L} = \boldsymbol{r} \cdot (\boldsymbol{r} \times \boldsymbol{p}) = 0$ が成り立つため，$\boldsymbol{L} \neq \mathbf{0}$ なら質点は定ベクトル $\boldsymbol{L}$ に垂直な1つの平面上を動きます。これにより平面の極座標 $(r, \theta)$ だけで運動を追うことができます。

平面内の角度方向の運動方程式 $m(r\ddot{\theta} + 2\dot{r}\dot{\theta}) = 0$ に $r$ を掛けると，$\dfrac{d}{dt}(mr^2\dot{\theta}) = 0$ となり，大きさ $L = mr^2\dot{\theta}$ の保存が確かめられます。微小時間 $dt$ に位置ベクトルが掃く面積は $dS = \dfrac{1}{2}r^2 d\theta$ なので，面積速度 $\dfrac{dS}{dt} = \dfrac{L}{2m}$ も一定になります。

これが**ケプラーの第2法則**です。

<div class="textbook-problems" markdown>
- [角運動量保存則の導出](07_010.md)
- [円軌道の条件](07_020.md)
- [脱出速度の導出](07_030.md)
</div>

## 有効ポテンシャルと動径運動

運動が1つの平面内に限られるので，次は動径 $r$ の動きを調べます。万有引力の位置エネルギー $U(r) = -\dfrac{GMm}{r}$ を使うと，極座標での力学的エネルギー保存則は次の形になります。

$$
E = \frac{1}{2}m\left(\dot{r}^2 + r^2\dot{\theta}^2\right) - \frac{GMm}{r}
$$

ここで角運動量保存則から得られる $\dot{\theta} = \dfrac{L}{mr^2}$ を代入して $\dot{\theta}$ を消します。すると全エネルギー $E$ を動径 $r$ と $\dot{r}$ だけで書くことができます。

$$
E = \frac{1}{2}m\dot{r}^2 + U_{\mathrm{eff}}(r)
$$

$$
U_{\mathrm{eff}}(r) = \frac{L^2}{2mr^2} - \frac{GMm}{r}
$$

$U_{\mathrm{eff}}(r)$ を**有効ポテンシャル**といいます。動径 $r$ の運動は，もとの万有引力に遠心力の反発項 $\dfrac{L^2}{2mr^2}$ を加えた1次元ポテンシャル中の運動と同じ形になります。

<figure class="problem-figure" markdown>
![万有引力における有効ポテンシャルの概形](../../assets/figures/mechanics/07_000-t1-light.svg#only-light)
![万有引力における有効ポテンシャルの概形](../../assets/figures/mechanics/07_000-t1-dark.svg#only-dark)
</figure>

$L > 0$ のとき，$r \to 0$ では $\dfrac{1}{r^2}$ の項が $-\dfrac{1}{r}$ の項より急激に大きくなるため，質点は中心へ落ち込まずに跳ね返されます。第3章と同じ見方で，全エネルギー $E$ が $U_{\mathrm{eff}}(r)$ 以上になる範囲 $E \ge U_{\mathrm{eff}}(r)$ だけが運動できます。

特に $U_{\mathrm{eff}}(r)$ の極小 $r_0 = \dfrac{L^2}{GMm^2}$ で $E = E_0$ となるとき，$r$ は一定の円軌道になります。

<div class="tb-box" data-title="角運動量保存則と有効ポテンシャル" markdown>
$$
\begin{aligned}
L &= m r^2 \dot{\theta} \\
U_{\mathrm{eff}}(r) &= \frac{L^2}{2mr^2} + U(r) \\
E &= \frac{1}{2}m\dot{r}^2 + U_{\mathrm{eff}}(r)
\end{aligned}
$$

有効ポテンシャル $U_{\mathrm{eff}}(r)$ のグラフから，動径 $r$ の動く範囲 $r_{\min} \le r \le r_{\max}$ を読み取ることができます。
</div>

<div class="textbook-problems" markdown>
- [有効ポテンシャル](07_040.md)
</div>

## 軌道方程式とケプラーの法則

軌道が空間内でどんな曲線を描くかを知るには，$r$ を時間 $t$ ではなく角度 $\theta$ の関数 $r(\theta)$ として求めます。

動径方向の運動方程式 $m(\ddot{r} - r\dot{\theta}^2) = -\dfrac{GMm}{r^2}$ で逆数 $u = \dfrac{1}{r}$ を変数にとります。角運動量保存則 $\dfrac{d}{dt} = \dfrac{Lu^2}{m}\dfrac{d}{d\theta}$ を使うと，$u^2$ がきれいに約分されます。

$$
\dot{r} = \frac{d}{dt}\left(\frac{1}{u}\right) = -\frac{1}{u^2}\frac{du}{d\theta}\cdot\frac{Lu^2}{m} = -\frac{L}{m}\frac{du}{d\theta}
$$

同じ変換でもう一度微分して $\ddot{r} = -\dfrac{L^2 u^2}{m^2}\dfrac{d^2 u}{d\theta^2}$ を動径の式に代入すると，単振動に定数項を足した線形微分方程式が得られます。

$$
\frac{d^2 u}{d\theta^2} + u = \frac{GMm^2}{L^2}
$$

最近接点を $\theta = 0$ に合わせて解を書き直すと，半通径 $p = \dfrac{L^2}{GMm^2}$ と**離心率** $\epsilon$ を使った円錐曲線の極座標表示になります。

$$
r(\theta) = \frac{p}{1 + \epsilon\cos\theta}
$$

<figure class="problem-figure" markdown>
![楕円軌道の幾何学と長半径・短半径](../../assets/figures/mechanics/07_000-t2-light.svg#only-light)
![楕円軌道の幾何学と長半径・短半径](../../assets/figures/mechanics/07_000-t2-dark.svg#only-dark)
</figure>

全エネルギー $E$ の符号から，離心率 $\epsilon$ の範囲が次のように決まります。

- $E_0 \le E < 0$： $0 \le \epsilon < 1$ となり，閉じた**楕円軌道**を描きます。特に $\epsilon = 0$ が円軌道です。
- $E = 0$： $\epsilon = 1$ の放物線となり，無限遠へ到達する脱出限界に対応します。
- $E > 0$： $\epsilon > 1$ の双曲線を描き，一度近づいたあとは無限遠へ飛び去ります。クーロン斥力によるラザフォード散乱でも力の符号だけが逆の同じ形が現れます。

<aside class="rigor-note" data-summary="エネルギーと離心率の関係式を見る" markdown>
$\dot{r} = -\dfrac{L}{m}\dfrac{du}{d\theta}$ をエネルギー保存則に代入すると，次の式になります。

$$
E = \frac{L^2}{2m}\left\{\left(\frac{du}{d\theta}\right)^2 + u^2\right\} - GMm u
$$

これに解 $u(\theta) = \dfrac{1}{p}(1 + \epsilon\cos\theta)$ を代入して $\cos^2\theta + \sin^2\theta = 1$ を使うと角度 $\theta$ が消え，$E$ と $\epsilon$ が次の関係で結ばれます。

$$
\epsilon = \sqrt{1 + \frac{2EL^2}{G^2 M^2 m^3}}
$$

この式から，$E < 0$ なら $\epsilon < 1$，$E = 0$ なら $\epsilon = 1$，$E > 0$ なら $\epsilon > 1$ となることがわかります。
</aside>

楕円軌道では，長半径 $a = \dfrac{p}{1 - \epsilon^2}$ と短半径 $b = a\sqrt{1 - \epsilon^2}$ の面積 $\pi ab$ を面積速度 $\dfrac{L}{2m}$ で割ると周期 $T$ が求まります。その結果，$T^2 = \dfrac{4\pi^2}{GM}a^3$ という**ケプラーの第3法則**が得られます。

<div class="textbook-problems" markdown>
- [楕円軌道とケプラーの法則](07_050.md)
- [軌道の分類](07_060.md)
- [ラザフォード散乱](07_070.md)
</div>

これで慣性系における中心力場の軌道が一通りそろいました。続く第8章では，観測者自身が加速したり回転したりする非慣性系での運動方程式と慣性力を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第8章 並進加速系と回転座標系](../08/00_textbook.md){ .related__link }</li>
<li markdown>[穴を通した糸で結ばれた2質点の運動【力学・総合問題】](../11/11_910.md){ .related__link }</li>
<li markdown>[東大理物 平成31年度 物理学 第3問：連星系の重力波放射と軌道減衰【院試過去問】](../../pastexam/todai-ributsu/H31_butsuri_3.md){ .related__link }</li>
<li markdown>[極座標での速度と加速度【ベクトル解析】](../../09vector_analysis/01/01_040.md){ .related__link }</li>
</ul>
</section>
