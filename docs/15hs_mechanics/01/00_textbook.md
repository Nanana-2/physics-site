---
type: textbook
---

# 運動の表し方の基本事項

日常では北へ時速 $40\,\mathrm{km}$ やブレーキをかけて止まるといった言葉で動きを表しますが，そのままでは $3$ 秒後にどこにいるか，あるいは途中で向きを変えたとき元の場所からどれだけ離れているかを正確に計算することができません。そこでまず座標軸を1本決め，**位置**，**速度**，**加速度**を向きも含めた符号付きの量として定義します。

符号付きの量にしておくと，まっすぐ進む運動も，減速して折り返す運動も，場合分けをせずに同じ式で追うことができます。これら2つの見方である軸の向きを固定して符号で処理する姿勢と平面上の運動を直交する2方向に分ける考え方は，次の章の運動方程式やより一般的なベクトル表示へそのままつながります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<!-- 高校数学の1次関数・2次関数・三角比を作成後にリンクを追加する -->
</ul>
</section>

## 変位・速度・加速度とグラフ

一直線上に座標軸として $x$ 軸をとります。時刻 $t_1$ に物体が位置 $x_1$ にあり，時刻 $t_2$ に位置 $x_2$ へ移動したとき，位置の変化 $\Delta x = x_2 - x_1$ を**変位**といいます。

正の向きに進んでから負の向きへ折り返す場合，実際に通った道筋の長さである**移動距離**は増え続けますが，変位は最初の位置と最後の位置の差だけを見ます。たとえば原点から $+5\,\mathrm{m}$ 進んで $-2\,\mathrm{m}$ 引き返した場合，移動距離は $7\,\mathrm{m}$ ですが変位は $+3\,\mathrm{m}$ です。

経過時間 $\Delta t = t_2 - t_1$ のあいだの変位 $\Delta x$ を使って，単位時間あたりの位置の変化 $\bar{v} = \dfrac{\Delta x}{\Delta t}$ を**平均の速度**といいます。時間幅 $\Delta t$ を限りなく $0$ に近づけたときの極限を**瞬間の速度**といい，単に速度と呼ぶときはこの瞬間の値を指します。

同様に，単位時間あたりの速度の変化 $a = \dfrac{\Delta v}{\Delta t}$ を**加速度**といいます。速度と同じ向きに加速度が働けば速くなり，逆向きに加速度が働けば減速します。

この位置・速度・加速度の3つを頭の中で別々に追うのではなく，横軸に時刻 $t$，縦軸に速度 $v$ をとったグラフに描くと全体を一目で把握できます。グラフ上の直線の傾きが加速度 $a$ であり，時刻 $0$ から $t$ までのグラフと横軸で囲まれた部分の面積が変位 $x$ になります。

一定の加速度 $a$ に保たれる**等加速度直線運動**では，時刻 $0$ に位置 $0$，初速度 $v_0$ だった物体のグラフが傾き $a$，切片 $v_0$ の直線になります。

$$
v = v_0 + at
$$

下の図を見ると，時刻 $0$ から $t$ までのグラフの下の台形は高さ $v_0$ の長方形と高さ $at$ の三角形に分けられます。2つの面積を足し合わせるだけで，位置を表す式が自然に出てきます。

<figure class="problem-figure" markdown>
![等加速度直線運動のv-tグラフと変位の面積](../../assets/figures/hs-mechanics/01_000-t1-light.svg#only-light)
![等加速度直線運動のv-tグラフと変位の面積](../../assets/figures/hs-mechanics/01_000-t1-dark.svg#only-dark)
</figure>

$$
x = v_0 t + \frac{1}{2}at^2
$$

実際の問題では，停止するまでの時間や落下時間がわからず，初速度と距離から終わりの速さを知りたいという場面がよくあります。加速度が $a\ne0$ のときは，$v = v_0 + at$ を $t = \dfrac{v - v_0}{a}$ として変位の式から時間 $t$ を消した式も作っておきます。

$$
\begin{aligned}
x &= v_0\left(\frac{v - v_0}{a}\right) + \frac{1}{2}a\left(\frac{v - v_0}{a}\right)^2 \\
&= \frac{v^2 - v_0^2}{2a}
\end{aligned}
$$

両辺に $2a$ を掛けると，時間を介さずに速度と変位を結ぶ3つ目の式が得られます。この3本がそろえば，等加速度直線運動でどの量が未知であっても1回の計算でたどり着けます。

<div class="tb-box" data-title="等加速度直線運動の式" markdown>
初速度 $v_0$，一定の加速度 $a$ で時刻 $0$ に $x = 0$ を出発した物体では，時刻 $t$ の速度 $v$ と変位 $x$ について

$$
v = v_0 + at
$$

$$
x = v_0 t + \frac{1}{2}at^2
$$

$$
v^2 - v_0^2 = 2ax
$$

の3式が成り立ちます。
</div>

<aside class="rigor-note" data-summary="加速度が変化する運動も微分と積分で統一的に扱う" markdown>
ばねの運動や空気抵抗を受ける落下では加速度が時刻や速度とともに変わるため，傾きが一定の $v\text{-}t$ グラフは使えません。より一般的には，瞬間の速度 $v(t)$ と加速度 $a(t)$ を微分で定義します。

$$
v(t) = \frac{dx}{dt}
$$

$$
\begin{aligned}
a(t) &= \frac{dv}{dt} \\
&= \frac{d^2 x}{dt^2}
\end{aligned}
$$

逆に，時間について積分すると速度と位置が得られます。

$$
v(t) = v(0) + \int_0^t a(t')\,dt'
$$

$$
x(t) = x(0) + \int_0^t v(t')\,dt'
$$

加速度 $a$ が一定のときはこの積分が定数の積分になり，等加速度直線運動の2つの基本式がそのまま導かれます。

また，時間を含まない3つ目の式も，合成関数の微分を用いると位置 $x$ による積分へ一般化することができます。

$$
\begin{aligned}
a &= \frac{dv}{dx}\frac{dx}{dt} \\
&= v\frac{dv}{dx} \\
&= \frac{d}{dx}\left(\frac{1}{2}v^2\right)
\end{aligned}
$$

この関係を位置 $x$ で積分したものが第4章の運動エネルギーと仕事の定理につながります。
</aside>

<div class="textbook-problems" markdown>
- [等速直線運動と変位・速度](01_010.md)
- [速度の時間変化のグラフと移動距離](01_020.md)
- [等加速度直線運動の公式と制動距離](01_040.md)
- [加速度グラフと速度・位置グラフの作図](01_130.md)
</div>

## 相対速度と落体の運動

2つの物体が同時に動く問題では，地面から両方の位置を別々に追うと連立方程式が長くなりがちです。そこで観測者 A に乗り移り，A から見た物体 B の動きだけを取り出すと計算が一気に軽くなります。

地面に対して速度 $\boldsymbol{v}_A$ で動く A から見た B の速度を**相対速度** $\boldsymbol{v}_{AB}$ といいます。A が止まって見える座標系では自分の速度を引くことになるため，$\boldsymbol{v}_{AB}$ は $\boldsymbol{v}_B$ から $\boldsymbol{v}_A$ を引いたベクトルになります。

<figure class="problem-figure" markdown>
![相対速度のベクトル図](../../assets/figures/hs-mechanics/01_000-t2-light.svg#only-light)
![相対速度のベクトル図](../../assets/figures/hs-mechanics/01_000-t2-dark.svg#only-dark)
</figure>

$$
\boldsymbol{v}_{AB} = \boldsymbol{v}_B - \boldsymbol{v}_A
$$

一直線上を動くときは座標軸の符号を付けてそのまま引き算し，川を渡る船のように平面上で動くときは川に沿う向きと垂直な向きに分けて合成します。空中で同じ重力加速度を受ける2物体どうしでは，加速度の差が $0$ になるため相対速度がずっと一定に保たれます。その結果，出会う時刻を割り算だけで求めることができます。

地上付近で空気抵抗を無視できるとき，物体には鉛直下向きに一定の大きさ $g$ の重力加速度が働きます。そのため**自由落下**，**鉛直投げ下げ**，**鉛直投げ上げ**はいずれも等加速度直線運動の特別な場合にすぎません。

下向きに軸をとれば加速度は $+g$，上向きに軸をとれば加速度は $-g$ です。最初に軸の正の向きを1つ決めてしまえば，初速度や変位の符号もすべて自動的に決まるため，公式を3種類覚え直す必要はありません。

<aside class="rigor-note" data-summary="相対速度の式はガリレイ変換と慣性系の対称性につながる" markdown>
時刻 $t$ における観測者 A の位置を $\boldsymbol{r}_A(t)$，物体 B の位置を $\boldsymbol{r}_B(t)$ とすると，相対位置 $\boldsymbol{r}_{AB} = \boldsymbol{r}_B - \boldsymbol{r}_A$ を時間で1回微分して $\boldsymbol{v}_{AB} = \boldsymbol{v}_B - \boldsymbol{v}_A$，もう1回微分して相対加速度 $\boldsymbol{a}_{AB} = \boldsymbol{a}_B - \boldsymbol{a}_A$ が得られます。とくに A が一定の速度 $\boldsymbol{V}$ に対して $\boldsymbol{r}_A = \boldsymbol{V}t$ の等速直線運動をしているとき，$\boldsymbol{a}_{AB} = \boldsymbol{a}_B$ となって加速度は変わりません。この座標の変換 $\boldsymbol{r}' = \boldsymbol{r} - \boldsymbol{V}t$ を**ガリレイ変換**といい，等速で動く別の慣性系でも運動方程式の形が保たれる根拠になっています。
</aside>

<div class="textbook-problems" markdown>
- [相対速度と川を渡る船](01_030.md)
- [自由落下と鉛直投げ上げ](01_050.md)
- [二物体の相対運動と出会い・衝突](01_080.md)
</div>

## 平面上の放物運動と微積分への接続

斜めに投げ出されたボールは曲線を描いて飛びますが，平面上の曲線をそのまま式で扱う必要はありません。水平方向に $x$ 軸，鉛直上向きに $y$ 軸をとると，重力は $y$ 軸方向にしか働かないため，$x$ 方向の速さは最初から最後まで変わらないままになります。

つまり，水平方向の等速直線運動と鉛直方向の投げ上げ運動は互いに影響し合わず，同じ時刻 $t$ を介して独立に解くことができます。**斜方投射**では初速度の大きさ $v_0$ と水平面からの投射角 $\theta$ を用いて，初速度を $v_{0x} = v_0\cos\theta$ と $v_{0y} = v_0\sin\theta$ の成分に分けてそれぞれ直線の式を書きます。

<figure class="problem-figure" markdown>
![斜方投射の初速度の成分分解と軌道](../../assets/figures/hs-mechanics/01_000-t3-light.svg#only-light)
![斜方投射の初速度の成分分解と軌道](../../assets/figures/hs-mechanics/01_000-t3-dark.svg#only-dark)
</figure>

$$
\begin{aligned}
x &= (v_0\cos\theta)t \\
y &= (v_0\sin\theta)t - \frac{1}{2}gt^2
\end{aligned}
$$

着地する面が水平でない場合は，斜面に沿う向きと斜面に垂直な向きに座標軸を傾けると見通しが良くなります。重力加速度も2つの向きに分解する必要はありますが，斜面に落ちるという条件を片方の座標 $y' = 0$ だけで表すことができます。そのため斜面の直線と放物線の交点を連立する手間が省けます。

<div class="tb-box" data-title="斜方投射と相対速度" markdown>
水平方向を $x$ 軸，鉛直上向きを $y$ 軸，投射角を $\theta$ とすると，時刻 $t$ の位置は

$$
\begin{aligned}
x &= (v_0\cos\theta)t \\
y &= (v_0\sin\theta)t - \frac{1}{2}gt^2
\end{aligned}
$$

と表されます。

また，速度 $\boldsymbol{v}_A$ で動く観測者から見た物体 B の相対速度は $\boldsymbol{v}_{AB} = \boldsymbol{v}_B - \boldsymbol{v}_A$ です。
</div>

<div class="textbook-problems" markdown>
- [水平投射と落下時間](01_060.md)
- [斜方投射と最高点・到達距離](01_070.md)
- [モンキーハンティング](01_090.md)
- [斜面への斜方投射](01_100.md)
- [放物運動と壁での反射](01_110.md)
- [速度と加速度の微積分による表現](01_120.md)
</div>

<aside class="rigor-note" data-summary="座標軸の回転と平面極座標における速度・加速度を見る" markdown>
斜面への斜方投射で座標軸を角度 $\alpha$ だけ傾けた操作は，回転行列による直交座標の回転変換にあたります。直交軸は空間に固定されているため各成分を独立に微分・積分することができますが，円運動や惑星運動のように中心からの距離 $r$ と角度 $\theta$ を使う平面極座標では，単位ベクトル $\boldsymbol{e}_r$，$\boldsymbol{e}_\theta$ 自体が時間とともに回転します。そのため極座標表示では基底ベクトルの時間微分を取り入れて速度と加速度を表します。

$$
\begin{aligned}
\frac{d\boldsymbol{e}_r}{dt} &= \dot{\theta}\,\boldsymbol{e}_\theta \\
\frac{d\boldsymbol{e}_\theta}{dt} &= -\dot{\theta}\,\boldsymbol{e}_r
\end{aligned}
$$
</aside>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[運動学と座標系の基本事項【力学】](../../01mechanics/01/00_textbook.md){ .related__link }</li>
<li markdown>[等加速度運動の一般解【力学】](../../01mechanics/01/01_010.md){ .related__link }</li>
<li markdown>[相対運動と相対速度【力学】](../../01mechanics/01/01_020.md){ .related__link }</li>
<li markdown>[極座標における速度と加速度【力学】](../../01mechanics/01/01_030.md){ .related__link }</li>
<li markdown>[放物運動と到達距離【力学】](../../01mechanics/01/01_050.md){ .related__link }</li>
</ul>
</section>
