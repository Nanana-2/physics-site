---
type: textbook
---

# いろいろな解法と近似の基本事項

微分方程式には変数分離や対角化のように厳密な解が求まるものだけでなく，工夫した変数変換で解ける特殊な非線形方程式や，近似によって本質を取り出す問題も多くあります。

この章では，特解を手がかりに線形化する**リッカチ型方程式**と，グラフの符号だけで解の将来が読める**1次元自励系**の相直線を整理します。続いて小さなパラメータで展開する**摂動法**における永年項の扱いと，数値計算の基本である**オイラー法**の誤差をまとめます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[1階線形微分方程式【微分方程式】](../01/01_030.md){ .related__link }</li>
<li markdown>[非線形系の線形化【微分方程式】](../03/03_030.md){ .related__link }</li>
</ul>
</section>

## リッカチ型方程式と1次元自励系

未知関数 $y(x)$ の2次式を含む次の形の非線形方程式を**リッカチ型方程式**といいます。

$$
\frac{dy}{dx} = P(x) + Q(x)y + R(x)y^2
$$

一般には初等関数で解けませんが，もし何らかの方法で**特解** $y_1(x)$ を1つ見つけることができれば，その特解からの差を逆数にとった $y = y_1 + 1/z$ を代入します。$y_1' = P + Qy_1 + Ry_1^2$ の部分が打ち消し合うため，$z(x)$ に関する1階線形微分方程式に直すことができます。

$$
\frac{dz}{dx} + \bigl(Q(x) + 2R(x)y_1(x)\bigr)z = -R(x)
$$

一方，右辺に時間 $t$ が陽に現れない1次元の方程式を**自励系**といいます。

$$
\frac{dx}{dt} = f(x)
$$

<figure class="problem-figure" markdown>
![1次元自励系のグラフ f(x) の符号と相直線上の流れ](../../assets/figures/differential-equations/07_000-t1-light.svg#only-light)
![1次元自励系のグラフ f(x) の符号と相直線上の流れ](../../assets/figures/differential-equations/07_000-t1-dark.svg#only-dark)
</figure>

上の図のように，$f(x^*) = 0$ となる点が平衡点であり，$f(x) > 0$ の区間では右向きに，$f(x) < 0$ の区間では左向きに状態が動きます。平衡点の近くで $x = x^* + \xi$ と展開すると $\dot{\xi} \approx f'(x^*)\xi$ となるため，$f'(x^*) < 0$ なら両側から近づく安定平衡点，$f'(x^*) > 0$ なら両側へ離れていく不安定平衡点であることがひと目で読み取れます。

<div class="textbook-problems" markdown>
- [リッカチ型方程式](07_010.md)
- [自励系の平衡点と相直線](07_020.md)
</div>

## 摂動法と数値解法による近似

$|\epsilon| \ll 1$ の小さな非線形項が振動の方程式 $x'' + \omega_0^2 x + \epsilon g(x) = 0$ に加わったときは，解を $\epsilon$ のべき級数で展開する**摂動法**を用います。

$$
x(t) = x_0(t) + \epsilon x_1(t) + \epsilon^2 x_2(t) + \cdots
$$

$\epsilon$ の各次数ごとに項をまとめると，0次の線形方程式から順に1次の補正の方程式が得られます。

$$
\begin{aligned}
x_0'' + \omega_0^2 x_0 &= 0 \\
x_1'' + \omega_0^2 x_1 &= -g(x_0)
\end{aligned}
$$

ただし単純に展開すると，右辺の $-g(x_0)$ に固有振動数 $\omega_0$ と同じ振動数の成分が含まれるとき，共鳴と同じ理由で時間 $t$ に比例して振幅が増大する**永年項**が $x_1(t)$ に現れ，長い時間では近似が破綻します。そこで非線形性によって振動数自体も $\omega = \omega_0 + \epsilon\omega_1 + \cdots$ とずれることを見込み，時間スケールを取り直す工夫によって永年項を消し，正しい周期解を得ることができます。

解析的な近似も難しい方程式を数値的に追いかける最も素朴な方法が**オイラー法**です。

<figure class="problem-figure" markdown>
![オイラー法による接線方向のステップ更新と数値誤差](../../assets/figures/differential-equations/07_000-t2-light.svg#only-light)
![オイラー法による接線方向のステップ更新と数値誤差](../../assets/figures/differential-equations/07_000-t2-dark.svg#only-dark)
</figure>

上の図のように，刻み幅 $h$ ごとに現在の点での傾きを使って次の点の値を折れ線で進めます。

<div class="tb-box" data-title="オイラー法の更新式と誤差の次数" markdown>
微分方程式 $dy/dt = f(t, y)$ に対して，刻み幅 $h$ ごとに次の漸化式で近似値 $y_k$ を求めます。

$$
y_{k+1} = y_k + h\,f(t_k, y_k)
$$

1ステップで生じる**局所打ち切り誤差**は $O(h^2)$ であり，一定の時刻まで足し合わせた**大域誤差**は $O(h)$ に比例します。
</div>

<aside class="rigor-note" data-summary="局所誤差 O(h^2) が大域誤差 O(h) になる理由" markdown>
1ステップ分の誤差はテイラー展開の2次の剰余項から $O(h^2)$ になります。時刻 $T$ まで進むには $N = T/h$ 回のステップを繰り返す必要があるため，$O(h^2)$ の誤差が $O(1/h)$ 回積み重なって全体の大域誤差は $O(h)$ になります。精度を高めたいときは，より高次のルンゲ・クッタ法などを使います。
</aside>

<div class="textbook-problems" markdown>
- [摂動法による弱非線形振動](07_030.md)
- [オイラー法と誤差](07_040.md)
</div>

これで微分方程式の基本事項が一通りそろいました。ここで扱った常微分方程式の解法・相平面・境界値問題・偏微分方程式は，力学・電磁気学・量子力学のさまざまな場面でそのまま使われます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[ポテンシャルの展開と安定平衡【力学】](../../01mechanics/03/03_070.md){ .related__link }</li>
<li markdown>[制限三体問題とラグランジュ点【力学】](../../01mechanics/11/11_920.md){ .related__link }</li>
<li markdown>[ポアソン方程式のグリーン関数【積分変換】](../../10integral_transforms/04/04_030.md){ .related__link }</li>
</ul>
</section>
