---
type: textbook
---

# 運動量と衝突の基本事項

衝突や分裂のように極めて短い時間だけ大きな力が働く場面では，力の詳しい時間変化を追って運動方程式を解くことが難しくなります。さらに非弾性衝突では音や熱が生じるため，力学的エネルギー保存則もそのままでは成り立ちません。

それでも内力は作用・反作用の法則によって必ず打ち消し合うため，外力が働かなければ系全体の**運動量**は衝突の種類に関わらず一定に保たれます。この章では，力積と運動量の関係から出発し，運動量保存則と反発係数を用いて1次元・2次元の衝突や連続的な噴射の問題を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 力のつり合いと運動方程式](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第4章 仕事と力学的エネルギー](../04/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 運動量と力積・運動量保存則

質量 $m$，速度 $\boldsymbol{v}$ で運動する物体の運動の勢いを表すベクトル量 $\boldsymbol{p} = m\boldsymbol{v}$ を**運動量**といいます。時刻 $t_1$ から $t_2$ までの時間 $\Delta t = t_2 - t_1$ に一定の力 $\boldsymbol{F}$ が働き続けるとき，運動方程式を立てます。

$$
m\frac{\boldsymbol{v}' - \boldsymbol{v}}{\Delta t} = \boldsymbol{F}
$$

両辺に $\Delta t$ を掛けると次の関係が得られます。

$$
m\boldsymbol{v}' - m\boldsymbol{v} = \boldsymbol{F}\Delta t
$$

この右辺の積 $\boldsymbol{I} = \boldsymbol{F}\Delta t$ を**力積**といいます。力 $\boldsymbol{F}(t)$ が時間変化する場合には，$F$-$t$ グラフと時間軸で囲まれた面積が力積の大きさにあたり，その面積を衝突時間 $\Delta t$ で割った高さが平均の力 $\bar{F}$ になります。運動量の変化はベクトルとして力積に等しいため，斜めに壁にぶつかる場合などは図形的なベクトルの引き算 $\boldsymbol{I} = \boldsymbol{p}' - \boldsymbol{p}$ や成分分解で求めます。

<figure class="problem-figure" markdown>
![運動量変化のベクトル図とF-tグラフの面積](../../assets/figures/hs-mechanics/05_000-t1-light.svg#only-light)
![運動量変化のベクトル図とF-tグラフの面積](../../assets/figures/hs-mechanics/05_000-t1-dark.svg#only-dark)
</figure>

2物体1，2が互いに力を及ぼし合うとき，1が2から受ける力 $\boldsymbol{F}_{12}$ と2が1から受ける力 $\boldsymbol{F}_{21}$ について，作用・反作用の法則より $\boldsymbol{F}_{12} = -\boldsymbol{F}_{21}$ が成り立ちます。そのため同じ時間 $\Delta t$ に2物体が受け合う内力の力積の和は $0$ になります。

外力が働かないとき，または外力の力積が無視できる短い時間では，2物体の運動量の和が衝突や分裂の前後で一定に保たれます。これを**運動量保存則**といいます。また外力が働かない系では，各物体が動いても系全体の重心の速度は変化しません。

<div class="tb-box" data-title="力積と運動量保存則" markdown>
$$
m\boldsymbol{v}' - m\boldsymbol{v} = \boldsymbol{I}
$$

$$
m_1\boldsymbol{v}_1 + m_2\boldsymbol{v}_2 = m_1\boldsymbol{v}'_1 + m_2\boldsymbol{v}'_2
$$

物体が受けた力積は運動量の変化に等しく，外力が働かない系では全運動量ベクトルが一定に保たれます。
</div>

<aside class="rigor-note" data-summary="時間積分による力積と質量が変化するロケットの方程式" markdown>
時間変化する力 $\boldsymbol{F}(t)$ に対する力積は，より一般的には定積分として定義されます。

$$
\boldsymbol{I} = \int_{t_1}^{t_2} \boldsymbol{F}(t)\,dt
$$

各物体の運動方程式 $\dfrac{d\boldsymbol{p}_i}{dt} = \boldsymbol{F}_i$ をすべて足し合わせると，作用・反作用の法則により内力が打ち消し合い，外力の和 $\boldsymbol{F}^{\mathrm{ext}}$ に対して全運動量の方程式が導かれます。

$$
\frac{d\boldsymbol{P}}{dt} = \boldsymbol{F}^{\mathrm{ext}}
$$

また燃料を噴射しながら飛ぶロケットのように質量が時間変化する系でも，時刻 $t$ にロケットを構成していた物質全体で微小時間 $dt$ 後の運動量を比較することで微分方程式が得られます。

$$
m\frac{dv}{dt} = -u\frac{dm}{dt}
$$
</aside>

<div class="textbook-problems" markdown>
- [力積と運動量の変化](05_010.md)
- [一次元の運動量保存則と合体](05_020.md)
- [人の移動と台車の反動](05_060.md)
- [連続的な粒子流が受ける力と噴射](05_120.md)
</div>

## 反発係数と衝突・重心系の見方

一直線上で質量 $m_1$，速度 $v_1$ と質量 $m_2$，速度 $v_2$ の2物体が衝突して速度がそれぞれ $v'_1$，$v'_2$ になったとします。このとき衝突後に離れる速さを衝突前に近づく速さで割った値を**反発係数** $e$ といいます。

$$
e = -\frac{v'_1 - v'_2}{v_1 - v_2} \qquad (0 \le e \le 1)
$$

$e = 1$ の衝突は運動エネルギーが保存する**弾性衝突**，$0 \le e < 1$ の衝突は運動エネルギーの一部が音や熱に変わって減少する**非弾性衝突**です。特に $e = 0$ のときは衝突後に2物体が同じ速度となって一体で動きます。

なめらかな床や壁へ斜めに衝突するとき，面に平行な方向には力が働かないため速度の平行成分が保存し，面に垂直な方向の速度成分にだけ反発係数 $e$ を用います。また2次元の弾性衝突では運動量保存則から速度ベクトルの三角形を作ることができ，静止した同じ質量の球にぶつかるときは衝突後の2球が直角に飛び出します。

<figure class="problem-figure" markdown>
![1次元衝突の模式図と等質量2次元弾性衝突の運動量三角形](../../assets/figures/hs-mechanics/05_000-t2-light.svg#only-light)
![1次元衝突の模式図と等質量2次元弾性衝突の運動量三角形](../../assets/figures/hs-mechanics/05_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="反発係数の定義" markdown>
$$
e = -\frac{v'_1 - v'_2}{v_1 - v_2}
$$

1次元の衝突は運動量保存則と反発係数の式を連立して解きます。弾性衝突では力学的エネルギーも保存し，ばねを介した衝突の最接近時のように2物体が一時的に同じ速度になるときは $e = 0$ と同じ関係で共通速度が求まります。
</div>

<aside class="rigor-note" data-summary="重心速度と換算質量によって2体問題を分解する" markdown>
全質量を $M = m_1 + m_2$，換算質量を $\mu = \dfrac{m_1 m_2}{m_1 + m_2}$ とおき，重心速度 $v_G$ を次のように定めます。

$$
v_G = \frac{m_1 v_1 + m_2 v_2}{M}
$$

2物体の全運動エネルギーは，この重心速度 $v_G$ と相対速度 $v_{\mathrm{rel}} = v_1 - v_2$ の項に正確に分解することができます。

$$
\frac{1}{2}m_1 v_1^2 + \frac{1}{2}m_2 v_2^2 = \frac{1}{2}M v_G^2 + \frac{1}{2}\mu v_{\mathrm{rel}}^2
$$

衝突の前後で重心の運動エネルギー $\dfrac{1}{2}M v_G^2$ は不変であるため，非弾性衝突で失われるエネルギー $\Delta K = \dfrac{1}{2}\mu(1 - e^2)v_{\mathrm{rel}}^2$ はすべて相対運動のエネルギーから差し引かれます。
</aside>

<div class="textbook-problems" markdown>
- [反発係数と床との跳ね返り](05_030.md)
- [一次元弾性衝突と非弾性衝突](05_040.md)
- [弾丸の打ち込みと振り子の最大角](05_050.md)
- [平面内の斜め衝突と壁との反射](05_070.md)
- [質量が等しい二球の二次元弾性衝突](05_080.md)
- [ばねを介した二物体の衝突と最接近](05_090.md)
- [滑らかな曲面をもつ台と小物体の往復運動](05_100.md)
- [重心速度と相対運動のエネルギー](05_110.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[運動量・力積・衝突の基本事項【力学】](../../01mechanics/04/00_textbook.md){ .related__link }</li>
<li markdown>[重心系で見る衝突【力学】](../../01mechanics/04/04_050.md){ .related__link }</li>
<li markdown>[二次元衝突【力学】](../../01mechanics/04/04_060.md){ .related__link }</li>
<li markdown>[質量変化系とロケット方程式【力学】](../../01mechanics/04/04_070.md){ .related__link }</li>
<li markdown>[無限等比級数とその応用【微積分】](../../14calculus/01/01_030.md){ .related__link }</li>
</ul>
</section>
