---
type: textbook
---

# 中心力場と軌道運動の基本事項

惑星の公転や原子核による荷電粒子の散乱では，質点に働く力が常に原点との直線方向を向く**中心力**になっています。空間を3次元で自由に動く質点の軌道をそのまま成分ごとに追うのは大変ですが，中心力では力のモーメントが消えるため**角運動量**が保存します。

この章では，角運動量保存則と第1章で導いた極座標の運動方程式を組み合わせて，3次元の軌道運動を動径 $r$ だけの1次元問題へ落とし込みます。さらに時間 $t$ を偏角 $\theta$ へ置き換えることで，軌道が楕円・放物線・双曲線のどれになるかを1本の方程式から統一的に見通します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 運動学と座標系](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第3章 仕事とエネルギー保存則](../03/00_textbook.md){ .related__link }</li>
<li markdown>[内積・外積・スカラー三重積【ベクトル解析】](../../09vector_analysis/01/01_010.md){ .related__link }</li>
</ul>
</section>

## 角運動量保存則と平面運動への帰着

原点からの位置ベクトルを $\boldsymbol{r}$，運動量を $\boldsymbol{p} = m\boldsymbol{v}$ とすると，原点まわりの**角運動量**は外積 $\boldsymbol{L} = \boldsymbol{r} \times \boldsymbol{p}$ で定義されます。時刻 $t$ で微分すると，$\dot{\boldsymbol{r}} \times \boldsymbol{p} = m(\boldsymbol{v} \times \boldsymbol{v}) = \mathbf{0}$ となるため，角運動量の時間変化は原点まわりの力のモーメント，すなわちトルク $\boldsymbol{N} = \boldsymbol{r} \times \boldsymbol{F}$ に等しくなります。

$$
\frac{\mathrm{d}\boldsymbol{L}}{\mathrm{d}t} = \boldsymbol{r} \times \boldsymbol{F} = \boldsymbol{N}
$$

万有引力 $\boldsymbol{F}(\boldsymbol{r}) = -\dfrac{GMm}{r^2}\dfrac{\boldsymbol{r}}{r}$ のように，位置ベクトル $\boldsymbol{r}$ と同じ直線方向を向く中心力では，$\boldsymbol{r} \times \boldsymbol{r} = \mathbf{0}$ なので $\boldsymbol{N} = \mathbf{0}$ となります。したがって，中心力のもとではベクトル $\boldsymbol{L}$ が大きさと向きの両方を含めて時間によらず一定に保たれます。

<figure class="problem-figure" markdown>
![中心力場における角運動量ベクトルと面積速度](../../assets/figures/mechanics/07_000-t3-light.svg#only-light)
![中心力場における角運動量ベクトルと面積速度](../../assets/figures/mechanics/07_000-t3-dark.svg#only-dark)
</figure>

この保存則は，運動の舞台を大きく見通しよくしてくれます。まず $\boldsymbol{r} \cdot \boldsymbol{L} = \boldsymbol{r} \cdot (\boldsymbol{r} \times \boldsymbol{p}) = 0$ が成り立つため，$\boldsymbol{L} \neq \mathbf{0}$ なら質点は定ベクトル $\boldsymbol{L}$ に垂直な1つの平面から外へ出られません。これで最初から平面上の極座標 $(r, \theta)$ だけを使えばよいことが保証されます。次に平面内で第1章の極座標の運動方程式を立てると，角度方向の成分は次のようになります。

$$
m(r\ddot{\theta} + 2\dot{r}\dot{\theta}) = 0
$$

両辺に $r$ を掛けて整理すると $\dfrac{\mathrm{d}}{\mathrm{d}t}(mr^2\dot{\theta}) = 0$ となり，角運動量の大きさ $L = mr^2\dot{\theta}$ が保存することが確かめられます。位置ベクトルが微小時間 $\mathrm{d}t$ に掃く面積は $\mathrm{d}S = \dfrac{1}{2}r^2\mathrm{d}\theta$ ですから，単位時間あたりの面積速度 $\dfrac{\mathrm{d}S}{\mathrm{d}t} = \dfrac{L}{2m}$ も一定になります。これが**ケプラーの第2法則**です。

<div class="textbook-problems" markdown>
- [角運動量保存則の導出](07_010.md)
- [円軌道の条件](07_020.md)
- [脱出速度の導出](07_030.md)
</div>

## 有効ポテンシャルによる動径運動の整理

平面内に運動が限られることがわかったので，次は質点が中心へ近づいたり遠ざかったりする動径 $r$ の動きを調べます。万有引力の位置エネルギー $U(r) = -\dfrac{GMm}{r}$ を用いると，極座標での力学的エネルギー保存則は次のようになります。

$$
E = \frac{1}{2}m\left(\dot{r}^2 + r^2\dot{\theta}^2\right) - \frac{GMm}{r}
$$

ここで角度方向の速さに入っている $\dot{\theta}$ を，保存量 $L = mr^2\dot{\theta}$ を使って消去すると，$\dot{\theta} = \dfrac{L}{mr^2}$ より全エネルギー $E$ を動径 $r$ とその微分 $\dot{r}$ だけで書けます。

$$
E = \frac{1}{2}m\dot{r}^2 + U_{\mathrm{eff}}(r)
$$

$$
U_{\mathrm{eff}}(r) = \frac{L^2}{2mr^2} - \frac{GMm}{r}
$$

第2項と第3項をまとめた $U_{\mathrm{eff}}(r)$ を**有効ポテンシャル**と呼びます。この式を見ると，動径 $r$ の運動は，もとの万有引力 $-GMm/r$ に $\dfrac{L^2}{2mr^2}$ という遠心力による反発の壁を加えた1次元のポテンシャル内の運動とまったく同じ形になります。

<figure class="problem-figure" markdown>
![万有引力における有効ポテンシャルの概形](../../assets/figures/mechanics/07_000-t1-light.svg#only-light)
![万有引力における有効ポテンシャルの概形](../../assets/figures/mechanics/07_000-t1-dark.svg#only-dark)
</figure>

$L > 0$ であれば，$r \to 0$ に近づいたとき $+1/r^2$ の項が $-1/r$ の項より急激に立ち上がるため，質点は中心へ落ち込まずに跳ね返されます。第3章のポテンシャル図と同じ見方で，全エネルギー $E$ の水平線が $U_{\mathrm{eff}}(r)$ より上にある範囲 $E \ge U_{\mathrm{eff}}(r)$ だけが運動可能な領域です。とくに $U_{\mathrm{eff}}(r)$ の谷底 $r_0 = \dfrac{L^2}{GMm^2}$ で $E = E_0$ となるとき，$r$ は動かず一定の円軌道になります。

<div class="tb-box" data-title="角運動量保存則と有効ポテンシャル" markdown>
$$
\begin{aligned}
L &= m r^2 \dot{\theta} \\
U_{\mathrm{eff}}(r) &= \frac{L^2}{2mr^2} + U(r) \\
E &= \frac{1}{2}m\dot{r}^2 + U_{\mathrm{eff}}(r)
\end{aligned}
$$

中心力場では $\boldsymbol{L} = \boldsymbol{r}\times\boldsymbol{p}$ が一定になり，角度方向を消去した有効ポテンシャル $U_{\mathrm{eff}}(r)$ で動径の可動範囲 $r_{\min} \le r \le r_{\max}$ が決まります。
</div>

<div class="textbook-problems" markdown>
- [有効ポテンシャル](07_040.md)
</div>

## 軌道方程式とケプラーの法則

有効ポテンシャルを使えば $r$ の動く範囲 $r_{\min} \le r \le r_{\max}$ はすぐにわかりますが，空間内で軌道がどのような曲線を描くかを知るには $r$ を時間 $t$ ではなく角度 $\theta$ の関数 $r(\theta)$ として求める必要があります。

動径方向の運動方程式 $m(\ddot{r} - r\dot{\theta}^2) = -\dfrac{GMm}{r^2}$ をそのまま解こうとすると $1/r^2$ や $1/r^3$ が残って扱いにくいのですが，距離の逆数 $u = \dfrac{1}{r}$ を変数にとり，角運動量保存則 $\dfrac{\mathrm{d}}{\mathrm{d}t} = \dot{\theta}\dfrac{\mathrm{d}}{\mathrm{d}\theta} = \dfrac{Lu^2}{m}\dfrac{\mathrm{d}}{\mathrm{d}\theta}$ を使って時間微分を $\theta$ による微分へ変換すると，1次目の導関数で $u^2$ がきれいに約分されます。

$$
\dot{r} = \frac{\mathrm{d}}{\mathrm{d}t}\left(\frac{1}{u}\right) = -\frac{1}{u^2}\frac{\mathrm{d}u}{\mathrm{d}\theta}\cdot\frac{Lu^2}{m} = -\frac{L}{m}\frac{\mathrm{d}u}{\mathrm{d}\theta}
$$

もう一度同じ変換で $\ddot{r}$ を求めて動径方向の運動方程式へ代入すると，単振動に定数項がついた線形微分方程式が現れます。

$$
\frac{\mathrm{d}^2 u}{\mathrm{d}\theta^2} + u = \frac{GMm^2}{L^2}
$$

最近接点 $\theta = 0$ に向きを合わせて一般解を書き直すと，軌道は半通径 $p = \dfrac{L^2}{GMm^2}$ と**離心率** $\epsilon$ を使った円錐曲線の極座標表示になります。

$$
r(\theta) = \frac{p}{1 + \epsilon\cos\theta}
$$

<figure class="problem-figure" markdown>
![楕円軌道の幾何学と長半径・短半径](../../assets/figures/mechanics/07_000-t2-light.svg#only-light)
![楕円軌道の幾何学と長半径・短半径](../../assets/figures/mechanics/07_000-t2-dark.svg#only-dark)
</figure>

ここで全エネルギー $E$ との関係を見ると，有効ポテンシャルの図と軌道の形が1対1に対応します。$E_0 \le E < 0$ のときは $0 \le \epsilon < 1$ となって分母 $1 + \epsilon\cos\theta$ が $0$ にならず，閉じた**楕円軌道**になります。とくに $\epsilon = 0$ が円軌道です。$E = 0$ のときは $\epsilon = 1$ で放物線になり，ちょうど無限遠へ到達する脱出限界に対応します。さらに $E > 0$ のときは $\epsilon > 1$ で双曲線を描き，一度近づいたあとは無限遠へ飛び去ります。クーロン斥力によるラザフォード散乱でも力の符号だけが逆転した同じ型の方程式が現れ，必ず $\epsilon > 1$ の双曲線軌道となって散乱角と衝突パラメータの関係が導かれます。

<aside class="rigor-note" data-summary="エネルギーと離心率の関係式を見る" markdown>
$\dot{r} = -\dfrac{L}{m}\dfrac{\mathrm{d}u}{\mathrm{d}\theta}$ をエネルギー保存則に代入すると，次の式になります。

$$
E = \frac{L^2}{2m}\left\{\left(\frac{\mathrm{d}u}{\mathrm{d}\theta}\right)^2 + u^2\right\} - GMm u
$$

これに解 $u(\theta) = \dfrac{1}{p}(1 + \epsilon\cos\theta)$ を代入して $\cos^2\theta + \sin^2\theta = 1$ を使うと角度 $\theta$ が消え，$E$ と $\epsilon$ が次の関係で結ばれます。

$$
\epsilon = \sqrt{1 + \frac{2EL^2}{G^2 M^2 m^3}}
$$

この式から，$E < 0$ なら $\epsilon < 1$，$E = 0$ なら $\epsilon = 1$，$E > 0$ なら $\epsilon > 1$ となることが直ちにわかります。
</aside>

楕円軌道では，長半径 $a = \dfrac{p}{1 - \epsilon^2}$ と短半径 $b = a\sqrt{1 - \epsilon^2}$ の楕円面積 $\pi ab$ を面積速度 $\dfrac{L}{2m}$ で割ることで公転周期 $T$ が求まり，$T^2 = \dfrac{4\pi^2}{GM}a^3$ という**ケプラーの第3法則**が得られます。

<div class="textbook-problems" markdown>
- [楕円軌道とケプラーの法則](07_050.md)
- [軌道の分類](07_060.md)
- [ラザフォード散乱](07_070.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[穴を通した糸で結ばれた2質点の運動【力学・総合問題】](../11/11_910.md){ .related__link }</li>
<li markdown>[東大理物 平成31年度 物理学 第3問：連星系の重力波放射と軌道減衰【院試過去問】](../../pastexam/todai-ributsu/H31_butsuri_3.md){ .related__link }</li>
<li markdown>[極座標での速度と加速度【ベクトル解析】](../../09vector_analysis/01/01_040.md){ .related__link }</li>
</ul>
</section>
