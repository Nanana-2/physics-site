---
type: textbook
---

# 万有引力とケプラーの法則の基本事項

地表付近では重力を大きさ $mg$ の一定な力として扱ってきましたが，人工衛星や惑星のように地球から遠く離れる運動では，重力の大きさが中心からの距離とともに小さくなります。

この章では，質量の間に働く**万有引力**の法則を出発点に，惑星の軌道を表す**ケプラーの3法則**と，無限遠を基準にとった**万有引力による位置エネルギー**を整理します。遠方まで届く逆2乗力のもとでも，中心向きの力だから回転の勢いが保存することや，位置エネルギーの符号が軌道の形を分けることなど，力学の基本法則がそのまま貫かれていることを見ていきます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第4章 仕事と力学的エネルギー](../04/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 慣性力と円運動](../06/00_textbook.md){ .related__link }</li>
<li markdown>[第7章 単振動](../07/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 万有引力の法則とケプラーの法則

質量 $M$ と質量 $m$ の2つの質点が距離 $r$ だけ離れているとき，互いに引き合う向きに大きさ $F$ の**万有引力**が働きます。

$$
F = G\frac{Mm}{r^2}
$$

ここで $G$ は**万有引力定数**です。地球のように質量分布が球対称な天体の外側 $r \ge R$ では，全質量 $M$ が中心に集まっているとみなして同じ式を用いることができます。したがって半径 $R$ の地表にある物体に働く重力 $mg$ と万有引力を等しいとおくことで，$GM = gR^2$ という関係が導かれます。この関係を使うと，$G$ や地球の質量 $M$ が与えられていなくても地表の重力加速度 $g$ と半径 $R$ だけで軌道計算を進めることができます。

天体の運動を特徴づけるのが，次の**ケプラーの法則**です。

1. **第1法則**：惑星は太陽を1つの焦点とする楕円軌道上を運動します。
2. **第2法則**：太陽と惑星を結ぶ線分が単位時間に掃く面積を**面積速度**といい，$\dfrac{1}{2}rv\sin\theta$ は一定に保たれます。
3. **第3法則**：惑星の公転周期 $T$ の2乗は，楕円の長半径 $a$ の3乗に比例し，$\dfrac{T^2}{a^3} = \dfrac{4\pi^2}{GM}$ が中心天体の質量 $M$ だけで定まります。

<figure class="problem-figure" markdown>
![楕円軌道の幾何学と面積速度一定の法則](../../assets/figures/hs-mechanics/08_000-t1-light.svg#only-light)
![楕円軌道の幾何学と面積速度一定の法則](../../assets/figures/hs-mechanics/08_000-t1-dark.svg#only-dark)
</figure>

第2法則は，中心から遠い遠地点ほど速さが小さく，近い近地点ほど速さが大きいことを表しています。とくに軌道上の距離 $r_{\min}$，速さ $v_1$ の近地点と，距離 $r_{\max}$，速さ $v_2$ の遠地点では位置ベクトルと速度が直交するため，面積速度一定は $r_{\min} v_1 = r_{\max} v_2$ という単純な形になります。

また半径 $r$ の円軌道は長半径 $a = r$ の特別な楕円です。万有引力を向心力とする円運動の式を立てます。

$$
m r\left(\frac{2\pi}{T}\right)^2 = G\frac{Mm}{r^2}
$$

この式を整理するだけで，第3法則 $T^2 = \dfrac{4\pi^2}{GM}r^3$ を確かめることができます。

<div class="tb-box" data-title="万有引力とケプラーの3法則" markdown>
$$
F = G\frac{Mm}{r^2}
$$

$$
GM = gR^2
$$

$$
\frac{T^2}{a^3} = \frac{4\pi^2}{GM}
$$

万有引力のもとで惑星が楕円軌道を描くとき，面積速度 $\dfrac{1}{2}rv\sin\theta$ は常に一定に保たれます。近日点と遠地点では速度と動径が直交するため，面積速度一定の法則は $r_{\min} v_1 = r_{\max} v_2$ となります。また楕円の長半径 $a$ は近地点距離 $r_{\min}$ と遠地点距離 $r_{\max}$ を用いて $a = \dfrac{r_{\min} + r_{\max}}{2}$ で求めることができます。
</div>

<aside class="rigor-note" data-summary="中心力による角運動量保存則と球対称な天体の引力" markdown>
ケプラーの第2法則は，力の向きが太陽や地球の中心を向く**中心力**における角運動量保存則そのものです。原点まわりの角運動量 $\boldsymbol{L} = \boldsymbol{r} \times \boldsymbol{p}$ を時間で微分すると，$\boldsymbol{F} \parallel \boldsymbol{r}$ より力のモーメント $\boldsymbol{N} = \boldsymbol{r} \times \boldsymbol{F}$ が $\mathbf{0}$ となるため，大きさだけでなく向きも一定に保たれます。

$$
\begin{aligned}
\frac{d\boldsymbol{L}}{dt} &= \boldsymbol{r} \times \boldsymbol{F} \\
&= \mathbf{0}
\end{aligned}
$$

この結果，質点の運動は必ず一定ベクトル $\boldsymbol{L}$ に垂直な1つの平面内に限られ，面積速度が厳密に一定になります。

$$
\begin{aligned}
\frac{dS}{dt} &= \frac{1}{2}r^2\dot{\theta} \\
&= \frac{L}{2m}
\end{aligned}
$$

また球対称な天体の引力には，ガウスの法則 $\nabla \cdot \boldsymbol{g} = -4\pi G\rho$ で表される球殻定理が成り立ちます。天体の外側 $r \ge R$ では全質量が中心に集中したときと同じ引力 $G\dfrac{Mm}{r^2}$ を受けますが，一様な密度の球体の内部 $r < R$ では中心から半径 $r$ の内側にある質量 $M\left(\dfrac{r}{R}\right)^3$ だけが引力を生み，外側にある球殻からの引力は打ち消し合って $0$ になります。そのため内部では中心からの距離 $r$ に比例する復元力 $F = -\dfrac{GMm}{R^3}r$ が働き，単振動が現れます。
</aside>

<div class="textbook-problems" markdown>
- [万有引力の法則と地表の重力加速度](08_010.md)
- [人工衛星の円軌道と周期](08_020.md)
- [ケプラーの法則と面積速度一定](08_030.md)
- [静止衛星の軌道半径](08_050.md)
- [二重星系の運動と換算質量](08_080.md)
- [地球を貫通するトンネル内の単振動](08_090.md)
</div>

## 万有引力による位置エネルギーと宇宙速度・軌道遷移

地表付近の重力による位置エネルギー $mgh$ は，基準点である地面から高さ $h$ だけ離れたときの変化量を取り出した近似式です。人工衛星のように地球から遠くまで移動するときは，万有引力が $0$ になる無限遠 $r \to \infty$ を基準 $U(\infty) = 0$ にとり，無限遠から距離 $r$ の点まで運ぶ仕事から位置エネルギー $U(r)$ を定めます。

$$
U(r) = -G\frac{Mm}{r}
$$

万有引力は引力であるため，無限遠より近づくほど位置エネルギーは下がって負の値をとります。この $U(r)$ を位置 $r$ で微分して符号を変えると $-\dfrac{dU}{dr} = -G\dfrac{Mm}{r^2}$ となり，確かに中心向きの万有引力に一致します。また高さ $h$ が地球の半径 $R$ に比べて十分小さく $h \ll R$ のときは，位置エネルギーの差が地表付近の式へつながります。

$$
\begin{aligned}
U(R + h) - U(R) &= GMm\frac{h}{R(R + h)} \\
&\approx \frac{GM}{R^2}mh \\
&= mgh
\end{aligned}
$$

したがって万有引力のもとで運動する質量 $m$ の物体の力学的エネルギー $E$ は次のように表されます。

$$
E = \frac{1}{2}mv^2 - G\frac{Mm}{r}
$$

この全エネルギー $E$ の符号が，軌道が閉じて戻ってくるか，無限遠へ飛び去るかを分けます。

- **$E < 0$ の束縛軌道**：運動エネルギーだけでは $U(\infty) = 0$ に届かず，天体は有限の範囲にとどまって円軌道や楕円軌道を描きます。近地点と遠地点についてエネルギー保存則と面積速度一定を連立すると，楕円軌道の全エネルギーは長半径 $a$ だけで $E = -G\dfrac{Mm}{2a}$ と決まることがわかります。
- **$E = 0$ の脱出の境界**：無限遠 $r \to \infty$ でちょうど速さが $0$ になる極限です。地表 $r = R$ からこの条件を満たすように打ち上げる最小の初速度が**第2宇宙速度** $v_2$ であり，地表すれすれの円軌道を回る**第1宇宙速度** $v_1 = \sqrt{gR}$ の $\sqrt{2}$ 倍になります。

$$
\begin{aligned}
v_2 &= \sqrt{\frac{2GM}{R}} \\
&= \sqrt{2gR}
\end{aligned}
$$

- **$E > 0$ の非束縛軌道**：無限遠に到達してもなお余分な速さをもつ双曲線軌道を描きます。

<figure class="problem-figure" markdown>
![万有引力による位置エネルギーと有効ポテンシャル](../../assets/figures/hs-mechanics/08_000-t2-light.svg#only-light)
![万有引力による位置エネルギーと有効ポテンシャル](../../assets/figures/hs-mechanics/08_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="万有引力による位置エネルギーと軌道のエネルギー" markdown>
$$
U(r) = -G\frac{Mm}{r}
$$

$$
\begin{aligned}
E &= \frac{1}{2}mv^2 - G\frac{Mm}{r} \\
&= -G\frac{Mm}{2a}
\end{aligned}
$$

楕円軌道の全エネルギー $E$ は長半径 $a$ だけで決まり，$E < 0$ なら閉じた楕円または円の軌道，$E \ge 0$ なら無限遠まで脱出します。第1宇宙速度は $v_1 = \sqrt{gR}$，第2宇宙速度は $v_2 = \sqrt{2gR}$ です。
</div>

<aside class="rigor-note" data-summary="有効ポテンシャルと軌道方程式による円錐曲線の導出" markdown>
角運動量 $L = mr^2\dot{\theta}$ が保存するとき，平面極座標で表した力学的エネルギー $E$ を書き下します。

$$
E = \frac{1}{2}m(\dot{r}^2 + r^2\dot{\theta}^2) - G\frac{Mm}{r}
$$

ここから $\dot{\theta} = \dfrac{L}{mr^2}$ を消去すると，動径 $r$ だけの1次元問題にまとめることができます。

$$
E = \frac{1}{2}m\dot{r}^2 + U_{\mathrm{eff}}(r)
$$

$$
U_{\mathrm{eff}}(r) = \frac{L^2}{2mr^2} - G\frac{Mm}{r}
$$

この $U_{\mathrm{eff}}(r)$ が**有効ポテンシャル**です。$L > 0$ であれば $r \to 0$ で遠心力の障壁 $\dfrac{L^2}{2mr^2}$ が万有引力より急激に立ち上がるため，惑星は中心へ落ち込まずに極小点 $r_0 = \dfrac{L^2}{GMm^2}$ のまわりで跳ね返ります。$E = U_{\mathrm{eff}}(r_0)$ なら半径 $r_0$ の円軌道となり，$E_0 < E < 0$ なら2つの転回点 $r_{\min} \le r \le r_{\max}$ の間を往復して楕円軌道を描きます。

さらに動径方向の運動方程式を立てます。

$$
m(\ddot{r} - r\dot{\theta}^2) = -\frac{GMm}{r^2}
$$

ここで逆数 $u = \dfrac{1}{r}$ をとり，$\dfrac{d}{dt} = \dfrac{Lu^2}{m}\dfrac{d}{d\theta}$ によって時間を偏角 $\theta$ へ書き換えると次の軌道方程式が得られます。

$$
\frac{d^2 u}{d\theta^2} + u = \frac{GMm^2}{L^2}
$$

これを解くと円錐曲線の式になります。

$$
r(\theta) = \frac{p}{1 + e\cos\theta}
$$

$E < 0$ の離心率 $0 \le e < 1$ が楕円，$E = 0$ の $e = 1$ が放物線，$E > 0$ の $e > 1$ が双曲線に対応することが厳密に導かれます。
</aside>

<div class="textbook-problems" markdown>
- [万有引力による位置エネルギーと宇宙速度](08_040.md)
- [楕円軌道の近地点・遠地点と軌道長半径](08_060.md)
- [ホーマン遷移軌道と軌道変更](08_070.md)
- [有効ポテンシャルから見る円軌道と離脱](08_100.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[中心力場と軌道運動の基本事項【力学】](../../01mechanics/07/00_textbook.md){ .related__link }</li>
<li markdown>[有効ポテンシャル【力学】](../../01mechanics/07/07_040.md){ .related__link }</li>
<li markdown>[楕円軌道とケプラーの法則【力学】](../../01mechanics/07/07_050.md){ .related__link }</li>
<li markdown>[穴を通した糸で結ばれた2質点の運動【力学・総合問題】](../../01mechanics/11/11_910.md){ .related__link }</li>
<li markdown>[東大理物 平成31年度 物理学 第3問：連星系の重力波放射と軌道減衰【院試過去問】](../../pastexam/todai-ributsu/H31_butsuri_3.md){ .related__link }</li>
</ul>
</section>
