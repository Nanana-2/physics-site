---
type: textbook
---

# 並進加速系と回転座標系の基本事項

ニュートンの運動方程式 $m\boldsymbol{a} = \boldsymbol{F}$ は，静止している座標系や等速直線運動をする**慣性系**でそのまま成り立ちます。しかし電車の中や回転する円盤の上，自転する地球の地表のように，観測者自身が加速している**非慣性系**から現象を見たい場面も多くあります。

この章では，座標系が並進加速するときと一定角速度で回転するときについて，慣性系の位置ベクトルを非慣性系の変数で微分し直します。そこから見かけの重力だけでなく，**遠心力**と**コリオリ力**がどのように現れるかを整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 運動学と座標系](../01/00_textbook.md){ .related__link }</li>
<li markdown>[内積・外積・スカラー三重積【ベクトル解析】](../../09vector_analysis/01/01_010.md){ .related__link }</li>
<li markdown>[直交行列と回転【線形代数】](../../07linear_algebra/04/04_040.md){ .related__link }</li>
</ul>
</section>

## 並進加速系における慣性力と見かけの重力

慣性系 $S$ に対して，座標軸の向きは保ったまま原点の位置 $\boldsymbol{R}(t)$ だけが加速している座標系 $S'$ を考えます。位置ベクトル $\boldsymbol{r} = \boldsymbol{R}(t) + \boldsymbol{r}'$ を2回微分して $m$ を掛けると，非慣性系 $S'$ での運動方程式になります。

$$
m\ddot{\boldsymbol{r}}' = \boldsymbol{F} - m\ddot{\boldsymbol{R}}
$$

実在の力 $\boldsymbol{F}$ に加えて，座標系の加速度と逆向きの項 $-m\ddot{\boldsymbol{R}}$ が現れました。これが**慣性力**です。

例として，水平右向きに一定加速度 $\alpha$ で走る電車の中で吊り下げた振り子を考えます。下向きの重力 $m\boldsymbol{g}$ と左向きの慣性力 $-m\boldsymbol{\alpha}$ がどちらも質量 $m$ に比例するため，両者を合わせた**見かけの重力** $m\boldsymbol{g}_{\mathrm{eff}} = m(\boldsymbol{g} - \boldsymbol{\alpha})$ が働いているように見えます。

そのため糸は鉛直から後ろへ $\tan\theta_0 = \dfrac{\alpha}{g}$ だけ傾いた位置でつり合います。そのまわりの微小振動は，重力加速度が $\sqrt{g^2 + \alpha^2}$ に変わった単振り子と同じ式で扱うことができます。

<figure class="problem-figure" markdown>
![加速度αで進む電車内で傾く振り子と見かけの重力](../../assets/figures/mechanics/08_000-t3-light.svg#only-light)
![加速度αで進む電車内で傾く振り子と見かけの重力](../../assets/figures/mechanics/08_000-t3-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [加速系での運動方程式](08_010.md)
- [見かけの重力](08_020.md)
</div>

## 回転座標系の時間微分と運動方程式

次に，原点は固定したまま座標軸そのものが一定の角速度ベクトル $\boldsymbol{\omega}$ で回転している系 $S'$ を考えます。回転系に固定された正規直交基底 $\boldsymbol{e}'_1, \boldsymbol{e}'_2, \boldsymbol{e}'_3$ は，慣性系 $S$ から見ると時間とともに回転しています。

どの基底ベクトルも微小時間 $dt$ のあいだに回転軸まわりに角度 $\omega\,dt$ だけ回ります。したがって慣性系での時間微分は外積で表されます。

$$
\frac{d\boldsymbol{e}'_i}{dt} = \boldsymbol{\omega} \times \boldsymbol{e}'_i
$$

<figure class="problem-figure" markdown>
![回転座標系の基底ベクトルの時間変化](../../assets/figures/mechanics/08_000-t1-light.svg#only-light)
![回転座標系の基底ベクトルの時間変化](../../assets/figures/mechanics/08_000-t1-dark.svg#only-dark)
</figure>

任意のベクトル $\boldsymbol{A} = \displaystyle\sum_{i=1}^3 A'_i \boldsymbol{e}'_i$ を慣性系で時間微分すると，成分の微分に基底の変化分が加わります。回転系で基底を固定した時間微分を $\dfrac{d'\boldsymbol{A}}{dt}$ と書くと

$$
\frac{d\boldsymbol{A}}{dt} = \frac{d'\boldsymbol{A}}{dt} + \boldsymbol{\omega} \times \boldsymbol{A}
$$

という変換公式が得られます。

この変換を位置ベクトル $\boldsymbol{r}$ に使うと，回転系から見た速度 $\boldsymbol{v}' = \dfrac{d'\boldsymbol{r}}{dt}$ によって慣性系の速度は $\boldsymbol{v} = \boldsymbol{v}' + \boldsymbol{\omega} \times \boldsymbol{r}$ になります。同じ変換をもう一度 $\boldsymbol{v}$ に使うと，回転系の加速度 $\boldsymbol{a}' = \dfrac{d'\boldsymbol{v}'}{dt}$ との結びつきが求まります。

$$
\begin{aligned}
\boldsymbol{a} &= \frac{d'\boldsymbol{v}}{dt} + \boldsymbol{\omega} \times \boldsymbol{v} \\
&= (\boldsymbol{a}' + \boldsymbol{\omega}\times\boldsymbol{v}') + \boldsymbol{\omega}\times(\boldsymbol{v}' + \boldsymbol{\omega}\times\boldsymbol{r}) \\
&= \boldsymbol{a}' + 2\boldsymbol{\omega}\times\boldsymbol{v}' + \boldsymbol{\omega}\times(\boldsymbol{\omega}\times\boldsymbol{r})
\end{aligned}
$$

$m\boldsymbol{a} = \boldsymbol{F}$ に代入して見かけの項を右辺へ移すと，回転座標系での運動方程式になります。

$$
m\boldsymbol{a}' = \boldsymbol{F} - 2m(\boldsymbol{\omega}\times\boldsymbol{v}') - m\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\boldsymbol{r})
$$

<div class="tb-box" data-title="回転座標系の時間微分と運動方程式" markdown>
$$
\begin{aligned}
\frac{d\boldsymbol{A}}{dt} &= \frac{d'\boldsymbol{A}}{dt} + \boldsymbol{\omega} \times \boldsymbol{A} \\
m\boldsymbol{a}' &= \boldsymbol{F} - 2m(\boldsymbol{\omega}\times\boldsymbol{v}') - m\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\boldsymbol{r})
\end{aligned}
$$

右辺第2項がコリオリ力，第3項が遠心力です。
</div>

## 遠心力とコリオリ力

新しく現れた2つの慣性力は，速度への依存性が大きく異なります。

- **遠心力** $-m\boldsymbol{\omega}\times(\boldsymbol{\omega}\times\boldsymbol{r})$：速度 $\boldsymbol{v}'$ によらず位置だけで決まり，回転軸から垂直外向きに押し出します。
- **コリオリ力** $-2m(\boldsymbol{\omega}\times\boldsymbol{v}')$：回転系の中で動いている物体にだけ働き，つねに速度 $\boldsymbol{v}'$ と垂直な向きを向きます。

たとえば反時計回りに回る水平円盤の中心から $+x'$ 方向へ小球を転がすと，慣性系では直進する球が円盤上では遠心力で外向きに加速されながら，コリオリ力で進行方向の右手側へ曲がります。

<figure class="problem-figure" markdown>
![回転円盤上で働く遠心力とコリオリ力](../../assets/figures/mechanics/08_000-t2-light.svg#only-light)
![回転円盤上で働く遠心力とコリオリ力](../../assets/figures/mechanics/08_000-t2-dark.svg#only-dark)
</figure>

自転する地球上でも同じ効果が現れます。北半球のフーコーの振り子では，水平面の微小運動にコリオリ力が働いて $x$ 方向と $y$ 方向が結合します。複素座標 $\zeta = x + iy$ で1本にまとめると，地球の自転の角速度を $\Omega$，緯度を $\theta$ として，振動面が角速度 $\Omega\sin\theta$ で回転する様子を確かめることができます。

<aside class="rigor-note" data-summary="回転座標系でエネルギーに代わる保存量ヤコビ積分を見る" markdown>
回転座標系の運動方程式の両辺に回転系での速度 $\boldsymbol{v}'$ との内積をとります。コリオリ力 $-2m(\boldsymbol{\omega}\times\boldsymbol{v}')$ はつねに $\boldsymbol{v}'$ に垂直なので，$\boldsymbol{v}'\cdot(\boldsymbol{\omega}\times\boldsymbol{v}') = 0$ となり仕事をしません。

実在の力 $\boldsymbol{F}$ が時間によらないポテンシャル $U(\boldsymbol{r})$ から導かれ，角速度 $\boldsymbol{\omega}$ が一定であれば，遠心力も遠心力ポテンシャル $-\dfrac{1}{2}m|\boldsymbol{\omega}\times\boldsymbol{r}|^2$ で表すことができます。その結果，回転座標系では**ヤコビ積分**とよばれる量

$$
J = \frac{1}{2}m|\boldsymbol{v}'|^2 + U(\boldsymbol{r}) - \frac{1}{2}m|\boldsymbol{\omega}\times\boldsymbol{r}|^2
$$

が保存します。
</aside>

<div class="textbook-problems" markdown>
- [遠心力の導出](08_030.md)
- [コリオリ力の影響](08_040.md)
- [回転座標系の運動方程式](08_050.md)
- [フーコーの振り子](08_060.md)
</div>

これで非慣性系から質点の運動を見るための慣性力がそろいました。続く第9章では，大きさをもつ剛体について，重心の並進と重心まわりの回転へ分解する見方を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第9章 剛体の力学](../09/00_textbook.md){ .related__link }</li>
<li markdown>[制限三体問題とラグランジュ点【力学・総合問題】](../11/11_920.md){ .related__link }</li>
<li markdown>[東大理物 令和8年度 第3問：磁場中の回転する管・傾く管の2質点の運動【院試過去問】](../../pastexam/todai-ributsu/R8_3.md){ .related__link }</li>
<li markdown>[東大理物 平成29年度 数学 第2問：外積行列とロドリゲスの回転公式【院試過去問】](../../pastexam/todai-ributsu/H29_sugaku_2.md){ .related__link }</li>
</ul>
</section>
