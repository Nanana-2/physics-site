---
type: textbook
---

# 境界値問題と発展的話題の基本事項

マクスウェル方程式までそろうと，静電場の境界値問題から遠くへ飛ぶ電磁波の放射までを同じ体系の中で扱うことができます。

この章では，具体的な式とともに4つの発展的な手法を整理します。ラプラス方程式の**変数分離法**，球の**鏡像法**と**多重極展開**，力を場の運動量から求める**マクスウェル応力**，そして光速の遅れを取り込んだ**遅延ポテンシャルと双極子放射**です。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 導体・静電遮蔽・コンデンサー](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第7章 マクスウェル方程式と電磁波](../07/00_textbook.md){ .related__link }</li>
<li markdown>[ラプラス方程式の変数分離【微分方程式】](../../08differential_equations/05/05_020.md){ .related__link }</li>
</ul>
</section>

## ラプラス方程式の変数分離

電荷のない領域では電位がラプラス方程式 $\nabla^2\phi = 0$ を満たします。たとえば $z$ によらない2次元直交座標では，次の偏微分方程式になります。

$$
\frac{\partial^2\phi}{\partial x^2} + \frac{\partial^2\phi}{\partial y^2} = 0
$$

偏微分方程式をそのまま解く代わりに，解が $x$ だけの関数と $y$ だけの関数の積 $\phi(x, y) = X(x)Y(y)$ になっていると仮定します。代入して両辺を $X(x)Y(y)$ で割ると，$x$ だけの式と $y$ だけの式に分かれます。

$$
\frac{X''(x)}{X(x)} = -\frac{Y''(y)}{Y(y)}
$$

左辺は $x$ だけ，右辺は $y$ だけの関数なので，恒等的に等しくなるには両辺とも定数でなければなりません。この定数を $-k^2$ とおくと，偏微分方程式が2本の常微分方程式に分かれます。

$$
\begin{aligned}
X''(x) + k^2 X(x) &= 0 \\
Y''(y) - k^2 Y(y) &= 0
\end{aligned}
$$

$X(x)$ は $\sin kx$ や $\cos kx$ の振動関数になり，$Y(y)$ は $\sinh ky$ や $\cosh ky$ などの指数関数的な関数になります。境界で電位が $0$ になる条件から許される $k$ を選び，それらの重ね合わせで残りの境界条件に合わせます。

軸のまわりに対称な境界を扱うときは球座標 $(r, \theta)$ で $\phi(r, \theta) = R(r)\Theta(\theta)$ と同じように分離します。すると動径部分は $r^\ell$ と $r^{-(\ell+1)}$，角度部分はルジャンドル多項式 $P_\ell(\cos\theta)$ として解が求まります。

<div class="textbook-problems" markdown>
- [ラプラス方程式の変数分離](08_010.md)
</div>

## 接地導体球の鏡像法と多重極展開

第2章で平面に対して使った鏡像法は，半径 $R$ の接地導体球にも使えます。球の中心から距離 $d > R$ の位置 $\boldsymbol{d}$ に点電荷 $q$ があるとき，同じ向きで距離 $d' = \dfrac{R^2}{d}$ の位置 $\boldsymbol{d}'$ に鏡像電荷 $q' = -\dfrac{R}{d}q$ を置きます。

球面上の点 $\boldsymbol{r}$ では $|\boldsymbol{r}| = R$ が成り立つため，次の比が一定になります。

$$
|\boldsymbol{r} - \boldsymbol{d}'|^2 = R^2 - 2\frac{R^2}{d^2}\boldsymbol{r}\cdot\boldsymbol{d} + \frac{R^4}{d^2} = \frac{R^2}{d^2}|\boldsymbol{r} - \boldsymbol{d}|^2
$$

そのため $|\boldsymbol{r} - \boldsymbol{d}'| = \dfrac{R}{d}|\boldsymbol{r} - \boldsymbol{d}|$ となり，2つの電荷がつくる電位の和は球面上で $\dfrac{q}{|\boldsymbol{r} - \boldsymbol{d}|} + \dfrac{q'}{|\boldsymbol{r} - \boldsymbol{d}'|} = 0$ と消えます。一意性から，この和が球の外側 $r \ge R$ の正しい電位です。

次に，原点の近くに局在した電荷分布 $\rho(\boldsymbol{r}')$ が $r \gg r'$ の遠方につくる電位を考えます。相対距離の逆数を $\dfrac{r'}{r}$ の1次まで展開します。

$$
\frac{1}{|\boldsymbol{r} - \boldsymbol{r}'|} \simeq \frac{1}{r} + \frac{\boldsymbol{r}\cdot\boldsymbol{r}'}{r^3}
$$

<figure class="problem-figure" markdown>
![局在した電荷分布と遠方での多重極展開の座標](../../assets/figures/electromagnetism/08_000-t1-light.svg#only-light)
![局在した電荷分布と遠方での多重極展開の座標](../../assets/figures/electromagnetism/08_000-t1-dark.svg#only-dark)
</figure>

これを電位の積分へ代入すると，全電荷 $Q = \displaystyle\int \rho(\boldsymbol{r}')\,dV'$ と**電気双極子モーメント** $\boldsymbol{p} = \displaystyle\int \boldsymbol{r}'\rho(\boldsymbol{r}')\,dV'$ を用いて次の展開が得られます。

$$
\phi(\boldsymbol{r}) \simeq \frac{1}{4\pi\varepsilon_0}\left(\frac{Q}{r} + \frac{\boldsymbol{p}\cdot\boldsymbol{r}}{r^3}\right)
$$

このように遠方の場を $\dfrac{1}{r}$ のべきで整理する手法を**多重極展開**といいます。全体が中性で $Q = 0$ のときは，双極子モーメントが0でなければ第2項の双極子項が主役になり，電場 $\boldsymbol{E} = -\nabla\phi$ は $\dfrac{1}{r^3}$ で減衰します。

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
- [接地導体球と点電荷の鏡像法](08_020.md)
- [多重極展開](08_030.md)
- [電気双極子の電場とポテンシャル](08_040.md)
- [電気双極子どうしの相互作用](08_100.md)
</div>

## 電磁場の運動量とマクスウェル応力

電磁場はエネルギーだけでなく運動量密度 $\boldsymbol{g} = \varepsilon_0\boldsymbol{E} \times \boldsymbol{B} = \dfrac{\boldsymbol{S}}{c^2}$ も運びます。ある閉曲面 $S$ の内側にある電荷と電流が電磁場から受ける力を，空間の内部ではなく境界面 $S$ の上の場だけで表す道具が**マクスウェル応力テンソル** $T_{ij}$ です。

$$
T_{ij} = \varepsilon_0\left(E_i E_j - \frac{1}{2}\delta_{ij}E^2\right) + \frac{1}{\mu_0}\left(B_i B_j - \frac{1}{2}\delta_{ij}B^2\right)
$$

静電場や1周期平均した定常状態では，内部が受ける力の第 $i$ 成分が閉曲面上の面積分 $F_i = \displaystyle\oint_S \sum_j T_{ij} n_j\,dS$ で求まります。たとえば電場に垂直な面では $T_{zz} = +\dfrac{1}{2}\varepsilon_0 E^2$ となり，極板どうしが引き合う引力を電場の張力として計算することができます。

また光が物体に当たるとき，エネルギー流束 $I = |\langle\boldsymbol{S}\rangle|$ に対応する運動量流束は $\dfrac{I}{c}$ です。面に垂直に入射した光が完全に吸収されれば放射圧は $\dfrac{I}{c}$，完全反射されて運動量の向きが逆になれば $\dfrac{2I}{c}$ になります。

<div class="textbook-problems" markdown>
- [電磁場の運動量とマクスウェル応力](08_050.md)
</div>

## 遅延ポテンシャルと双極子放射

電磁場の変化は光速 $c$ の有限の速さでしか伝わりません。そのため位置 $\boldsymbol{r}$，時刻 $t$ における**遅延ポテンシャル**は，源 $\boldsymbol{r}'$ の**遅延時刻** $t_r = t - \dfrac{|\boldsymbol{r} - \boldsymbol{r}'|}{c}$ における電荷密度と電流密度から決まります。

$$
\begin{aligned}
\phi(\boldsymbol{r}, t) &= \frac{1}{4\pi\varepsilon_0}\int_V \frac{\rho(\boldsymbol{r}', t_r)}{|\boldsymbol{r} - \boldsymbol{r}'|}\,dV' \\
\boldsymbol{A}(\boldsymbol{r}, t) &= \frac{\mu_0}{4\pi}\int_V \frac{\boldsymbol{j}(\boldsymbol{r}', t_r)}{|\boldsymbol{r} - \boldsymbol{r}'|}\,dV'
\end{aligned}
$$

原点の近くに局在した電気双極子 $\boldsymbol{p}(t)$ が時間変化するとき，$r \gg r'$ の遠方では $t_r \simeq t - \dfrac{r}{c}$ と近似することができます。このときベクトルポテンシャルは $\boldsymbol{A}(\boldsymbol{r}, t) \simeq \dfrac{\mu_0}{4\pi r}\dot{\boldsymbol{p}}\left(t - \dfrac{r}{c}\right)$ の形になります。

これを $\boldsymbol{B} = \nabla \times \boldsymbol{A}$ や $\boldsymbol{E} = -\nabla\phi - \dfrac{\partial\boldsymbol{A}}{\partial t}$ で微分すると，分母の $\dfrac{1}{r}$ の微分から出る $\dfrac{1}{r^2}$ 項とは別に，遅延時刻 $t_r$ の微分から出る $\dfrac{1}{r}$ に比例した項が現れます。静的な電場が $\dfrac{1}{r^3}$ で急激に弱まるのに対し，この**放射場**は $\dfrac{1}{r}$ でしか減衰しません。

<figure class="problem-figure" markdown>
![振動する電気双極子からの放射電場と放射磁場](../../assets/figures/electromagnetism/08_000-t2-light.svg#only-light)
![振動する電気双極子からの放射電場と放射磁場](../../assets/figures/electromagnetism/08_000-t2-dark.svg#only-dark)
</figure>

放射場のポインティングベクトルの大きさ $S = \dfrac{|\boldsymbol{E}_{\mathrm{rad}} \times \boldsymbol{B}_{\mathrm{rad}}|}{\mu_0}$ は $\dfrac{|\ddot{\boldsymbol{p}}|^2\sin^2\theta}{16\pi^2\varepsilon_0 c^3 r^2}$ になります。ここで $\theta$ は $\ddot{\boldsymbol{p}}$ と方向 $\boldsymbol{n}$ のなす角です。

半径 $r$ の球面で積分すると $r^2$ が打ち消し合い，立体角の積分 $\displaystyle\int_0^{2\pi} d\varphi \int_0^\pi \sin^3\theta\,d\theta = \dfrac{8\pi}{3}$ から距離 $r$ によらない放射電力が求まります。角振動数 $\omega$ の振動双極子 $\boldsymbol{p}(t) = \boldsymbol{p}_0\cos\omega t$ では $|\ddot{\boldsymbol{p}}|^2$ の時間平均が $\dfrac{1}{2}p_0^2\omega^4$ となり，平均放射電力 $\langle P\rangle = \dfrac{p_0^2\omega^4}{12\pi\varepsilon_0 c^3}$ が得られます。

<div class="tb-box" data-title="双極子放射の場と平均放射電力" markdown>
$$
\begin{aligned}
\boldsymbol{E}_{\mathrm{rad}} &= \frac{1}{4\pi\varepsilon_0 c^2 r}\boldsymbol{n}\times\left\{\boldsymbol{n}\times\ddot{\boldsymbol{p}}(t_r)\right\} \\
\boldsymbol{B}_{\mathrm{rad}} &= \frac{1}{c}\boldsymbol{n}\times\boldsymbol{E}_{\mathrm{rad}} \\
\langle P\rangle &= \frac{p_0^2\omega^4}{12\pi\varepsilon_0 c^3}
\end{aligned}
$$

ここで $t_r = t - \dfrac{r}{c}$ であり，放射電力は振動数 $\omega$ の4乗に比例します。
</div>

<div class="textbook-problems" markdown>
- [遅延ポテンシャル](08_060.md)
- [電気双極子の放射場](08_070.md)
- [電気双極子の放射電力](08_080.md)
- [束縛された電子による光の散乱](08_090.md)
</div>

これで静電場から電磁波の放射まで電磁気学の体系が一通りそろいました。ここでの場とポテンシャルの見方は，量子力学や相対論的電磁気学へとそのままつながっていきます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第1章 クーロンの法則とガウスの法則](../01/00_textbook.md){ .related__link }</li>
<li markdown>[東大理物 令和7年度 第3問：ポアソン方程式の一意性と導体前の電気双極子【院試過去問】](../../pastexam/todai-ributsu/R7_3.md){ .related__link }</li>
</ul>
</section>
