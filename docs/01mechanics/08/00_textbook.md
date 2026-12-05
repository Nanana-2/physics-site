---
type: textbook
---

# 並進加速系と回転座標系の基本事項

ニュートンの運動方程式 $m\boldsymbol{a} = \boldsymbol{F}$ は，静止している座標系や等速直線運動をする**慣性系**でそのまま成り立ちます。しかし実際には，発車する電車の中や回転する円盤の上，さらには自転する地球の地表のように，観測者自身が加速度運動している**非慣性系**から現象を見たい場面が多くあります。

この章では，座標系が並進加速するときと一定の角速度で回転するときについて，慣性系の位置ベクトルを非慣性系の変数で微分し直すことで，運動方程式にどのような補正項が現れるかを導きます。その結果として，見かけの重力だけでなく，回転系特有の**遠心力**と**コリオリ力**が自然に顔を出すことを見ます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 運動学と座標系](../01/00_textbook.md){ .related__link }</li>
<li markdown>[内積・外積・スカラー三重積【ベクトル解析】](../../09vector_analysis/01/01_010.md){ .related__link }</li>
<li markdown>[直交行列と回転【線形代数】](../../07linear_algebra/04/04_040.md){ .related__link }</li>
</ul>
</section>

## 並進加速系における慣性力と見かけの重力

慣性系 $S$ に対して，座標軸の向きは保ったまま原点の位置ベクトル $\boldsymbol{R}(t)$ だけが動いている座標系 $S'$ を考えます。質点の位置ベクトルは慣性系から見て $\boldsymbol{r} = \boldsymbol{R}(t) + \boldsymbol{r}'$ と表せるため，時間 $t$ で2回微分して質量 $m$ を掛けると，非慣性系 $S'$ から見た加速度 $\ddot{\boldsymbol{r}}'$ の式になります。

$$
m\ddot{\boldsymbol{r}}' = \boldsymbol{F} - m\ddot{\boldsymbol{R}}
$$

もとの実在の力 $\boldsymbol{F}$ に加えて，座標系の加速度と逆向きの項 $-m\ddot{\boldsymbol{R}}$ が右辺に現れました。これが高校でも学んだ**慣性力**です。

具体的な例として，図のように水平右向きに一定の加速度 $\alpha$ で走る電車の天井から長さ $L$ の振り子を吊り下げた場合を見てみます。電車内の観測者からは，下向きの重力 $m\boldsymbol{g}$ に加えて左向きの慣性力 $-m\boldsymbol{\alpha}$ が同じように質量 $m$ に比例して働くため，両者を合わせた**見かけの重力** $m\boldsymbol{g}_{\mathrm{eff}} = m(\boldsymbol{g} - \boldsymbol{\alpha})$ を感じます。そのため糸は鉛直下向きから後ろへ $\tan\theta_0 = \dfrac{\alpha}{g}$ だけ傾いた位置でつり合い，そのまわりの微小振動は重力加速度が $\sqrt{g^2 + \alpha^2}$ に増えた単振り子とまったく同じ式で扱えます。

<figure class="problem-figure" markdown>
![加速度αで進む電車内で傾く振り子と見かけの重力](../../assets/figures/mechanics/08_000-t3-light.svg#only-light)
![加速度αで進む電車内で傾く振り子と見かけの重力](../../assets/figures/mechanics/08_000-t3-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [加速系での運動方程式](08_010.md)
- [見かけの重力](08_020.md)
</div>

## 回転座標系の運動方程式とコリオリ力

次に，原点は固定したまま座標軸そのものが一定の角速度ベクトル $\boldsymbol{\omega}$ で回転している系 $S'$ を考えます。並進のときと決定的に違うのは，回転系 $S'$ に固定された正規直交基底 $\boldsymbol{e}'_1, \boldsymbol{e}'_2, \boldsymbol{e}'_3$ が，慣性系 $S$ から見ると時間とともに回転している点です。

第1章で平面極座標の単位ベクトル $\boldsymbol{e}_r, \boldsymbol{e}_\theta$ を微分したときと同じ仕組みで，回転系に固定されたどの基底ベクトルも，微小時間 $\mathrm{d}t$ のあいだに回転軸まわりに角 $\omega\,\mathrm{d}t$ だけ回転するため，慣性系での時間微分は外積で表されます。

$$
\frac{\mathrm{d}\boldsymbol{e}'_i}{\mathrm{d}t} = \boldsymbol{\omega} \times \boldsymbol{e}'_i
$$

<figure class="problem-figure" markdown>
![回転座標系の基底ベクトルの時間変化](../../assets/figures/mechanics/08_000-t1-light.svg#only-light)
![回転座標系の基底ベクトルの時間変化](../../assets/figures/mechanics/08_000-t1-dark.svg#only-dark)
</figure>

したがって，任意のベクトル $\boldsymbol{A} = \sum_{i=1}^3 A'_i \boldsymbol{e}'_i$ を慣性系で時間微分するときは，成分の微分に基底の変化分が加わります。基底 $\boldsymbol{e}'_i$ を固定して成分だけを時間微分する回転系での時間微分を $\dfrac{\mathrm{d}'\boldsymbol{A}}{\mathrm{d}t}$ と書くと，次の変換公式が得られます。

$$
\frac{\mathrm{d}\boldsymbol{A}}{\mathrm{d}t} = \frac{\mathrm{d}'\boldsymbol{A}}{\mathrm{d}t} + \boldsymbol{\omega} \times \boldsymbol{A}
$$

この微分演算を位置ベクトル $\boldsymbol{r}$ に1回適用すると慣性系の速度 $\boldsymbol{v} = \boldsymbol{v}' + \boldsymbol{\omega}\times\boldsymbol{r}$ が得られます。ここで $\boldsymbol{v}' = \dfrac{\mathrm{d}'\boldsymbol{r}}{\mathrm{d}t}$ は回転系から見た速度です。同じ演算を $\boldsymbol{v}$ に再度適用して整理すると，慣性系の加速度 $\boldsymbol{a}$ と回転系の加速度 $\boldsymbol{a}' = \dfrac{\mathrm{d}'\boldsymbol{v}'}{\mathrm{d}t}$ の関係が求まります。

$$
\begin{aligned}
\boldsymbol{a} &= \frac{\mathrm{d}'\boldsymbol{v}}{\mathrm{d}t} + \boldsymbol{\omega} \times \boldsymbol{v} \\
&= \left(\boldsymbol{a}' + \boldsymbol{\omega}\times\boldsymbol{v}'\right) + \boldsymbol{\omega}\times\left(\boldsymbol{v}' + \boldsymbol{\omega}\times\boldsymbol{r}\right) \\
&= \boldsymbol{a}' + 2\boldsymbol{\omega}\times\boldsymbol{v}' + \boldsymbol{\omega}\times(\boldsymbol{\omega}\times\boldsymbol{r})
\end{aligned}
$$

$m\boldsymbol{a} = \boldsymbol{F}$ へ代入し，見かけの項を右辺へ移すと，回転座標系における運動方程式になります。

$$
m\boldsymbol{a}' = \boldsymbol{F} - 2m(\boldsymbol{\omega}\times\boldsymbol{v}') - m\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\boldsymbol{r})
$$

右辺に新しく現れた2つの慣性力は性質が大きく異なります。末項の $-m\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\boldsymbol{r})$ は速度 $\boldsymbol{v}'$ によらず位置だけで決まり，回転軸から垂直外向きに押し出す**遠心力**です。一方，第2項の $-2m(\boldsymbol{\omega}\times\boldsymbol{v}')$ は回転系の中で物体が動いているとき（$\boldsymbol{v}' \neq \mathbf{0}$）にだけ現れる**コリオリ力**であり，常に速度 $\boldsymbol{v}'$ と垂直な向きに働きます。

たとえば反時計回りに回転する水平円盤の中心から外向きの $+x'$ 方向へ小球を転がしたとき，慣性系から見れば直線に進む球も，円盤上の観測者からは遠心力で外向きに加速されながら，コリオリ力によって進行方向の右手側，すなわち $-y'$ 方向へ曲がって見えてきます。

<figure class="problem-figure" markdown>
![回転円盤上で働く遠心力とコリオリ力](../../assets/figures/mechanics/08_000-t2-light.svg#only-light)
![回転円盤上で働く遠心力とコリオリ力](../../assets/figures/mechanics/08_000-t2-dark.svg#only-dark)
</figure>

同じ効果は自転する地球の上でも現れます。北半球で静かに振ったフーコーの振り子では，水平方向の微小運動に対してコリオリ力が働き，$x$ 方向と $y$ 方向の運動方程式が速度を介して結合します。ここで複素座標 $\zeta = x + iy$ にまとめると第5章や第6章と同じ形の1本の方程式になり，振動面が角速度 $\Omega\sin\theta$ でゆっくり回転していくことが確かめられます。

<aside class="rigor-note" data-summary="回転座標系でエネルギーに代わる保存量ヤコビ積分を見る" markdown>
回転座標系の運動方程式の両辺に回転系での速度 $\boldsymbol{v}'$ との内積をとります。コリオリ力 $-2m(\boldsymbol{\omega}\times\boldsymbol{v}')$ は常に $\boldsymbol{v}'$ に垂直なので，$\boldsymbol{v}'\cdot(\boldsymbol{\omega}\times\boldsymbol{v}') = 0$ となり仕事をしません。

また実在の力 $\boldsymbol{F}$ が時間によらないポテンシャル $U(\boldsymbol{r})$ から導かれ，角速度 $\boldsymbol{\omega}$ が一定であれば，遠心力も遠心力ポテンシャル $-\dfrac{1}{2}m|\boldsymbol{\omega}\times\boldsymbol{r}|^2$ で表せます。その結果，回転座標系では**ヤコビ積分**と呼ばれる次の量が保存します。

$$
J = \frac{1}{2}m|\boldsymbol{v}'|^2 + U(\boldsymbol{r}) - \frac{1}{2}m|\boldsymbol{\omega}\times\boldsymbol{r}|^2
$$
</aside>

<div class="tb-box" data-title="回転座標系の時間微分と運動方程式" markdown>
$$
\begin{aligned}
\frac{\mathrm{d}\boldsymbol{A}}{\mathrm{d}t} &= \frac{\mathrm{d}'\boldsymbol{A}}{\mathrm{d}t} + \boldsymbol{\omega} \times \boldsymbol{A} \\
m\boldsymbol{a}' &= \boldsymbol{F} - 2m(\boldsymbol{\omega}\times\boldsymbol{v}') - m\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\boldsymbol{r})
\end{aligned}
$$

$\boldsymbol{v}' = \dfrac{\mathrm{d}'\boldsymbol{r}}{\mathrm{d}t}$，$\boldsymbol{a}' = \dfrac{\mathrm{d}'\boldsymbol{v}'}{\mathrm{d}t}$ は回転系から見た速度と加速度を表し，右辺第2項がコリオリ力，第3項が遠心力です。
</div>

<div class="textbook-problems" markdown>
- [遠心力の導出](08_030.md)
- [コリオリ力の影響](08_040.md)
- [回転座標系の運動方程式](08_050.md)
- [フーコーの振り子](08_060.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[制限三体問題とラグランジュ点【力学・総合問題】](../11/11_920.md){ .related__link }</li>
<li markdown>[東大理物 令和8年度 第3問：磁場中の回転する管・傾く管の2質点の運動【院試過去問】](../../pastexam/todai-ributsu/R8_3.md){ .related__link }</li>
<li markdown>[東大理物 平成29年度 数学 第2問：外積行列とロドリゲスの回転公式【院試過去問】](../../pastexam/todai-ributsu/H29_sugaku_2.md){ .related__link }</li>
</ul>
</section>
