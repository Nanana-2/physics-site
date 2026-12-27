---
type: textbook
---

# 古典理想気体とマクスウェル分布の基本事項

第3章と第4章で，カノニカル分布とグランドカノニカル分布の計算手順がそろいました。この章では，それらの道具を最も身近な系である**古典理想気体**に使い，状態方程式や比熱だけでなく，分子1個1個の速さの分布まで取り出します。

後半では，重力のような外力場がある場合の密度分布と，分子間に働く相互作用によって実在気体が理想気体からずれる様子を**ビリアル展開**で整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第3章 カノニカル分布](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第4章 グランドカノニカル分布](../04/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 古典理想気体の分配関数と状態方程式

第2章では，ミクロカノニカル分布で $3N$ 次元超球の体積を計算して理想気体のエントロピーを出しました。カノニカル分布を使えば，エネルギー一定の縛りがなくなるため，はるかに短い計算で同じ結果へたどり着くことができます。

質量 $m$ の単原子分子 $N$ 個が体積 $V$ の容器に入り，互いに相互作用しない古典理想気体を考えます。1粒子のハミルトニアンは $h(\boldsymbol{r}, \boldsymbol{p}) = \dfrac{p_x^2 + p_y^2 + p_z^2}{2m}$ です。

1粒子の古典分配関数 $Z_1$ を位相空間で積分すると，位置の積分が体積 $V$ を与え，運動量の3つの積分はすべて同じガウス積分 $\displaystyle\int_{-\infty}^\infty e^{-\beta p^2/(2m)}\,dp = \sqrt{\dfrac{2\pi m}{\beta}}$ になります。

$$
Z_1 = \frac{V}{h^3}\left(\frac{2\pi m}{\beta}\right)^{3/2} = \frac{V}{\lambda^3}
$$

ここで $\lambda = \dfrac{h}{\sqrt{2\pi m k_{\mathrm{B}}T}}$ を**熱的ド・ブロイ波長**といいます。温度 $T$ で熱運動する分子がもつ量子力学的な波長の目安です。

同種粒子は区別できないため，第2章と同じく不可区別性の因子 $\dfrac{1}{N!}$ を付けて $N$ 粒子の分配関数を作ります。

$$
Z(T, V, N) = \frac{Z_1^N}{N!} = \frac{1}{N!}\left(\frac{V}{\lambda^3}\right)^N
$$

スターリングの公式 $\ln N! \simeq N\ln N - N$ を使ってヘルムホルツ自由エネルギー $F = -k_{\mathrm{B}}T\ln Z$ を計算すると，次の形になります。

$$
F(T, V, N) = -Nk_{\mathrm{B}}T\left\{\ln\left(\frac{V}{N\lambda^3}\right) + 1\right\}
$$

この式を $V$ や $\beta$ で微分すれば，おなじみの熱力学の関係式がすべてそのまま出てきます。

- 圧力：$p = -\left(\dfrac{\partial F}{\partial V}\right)_{T, N} = \dfrac{Nk_{\mathrm{B}}T}{V}$ より状態方程式 $pV = Nk_{\mathrm{B}}T$
- 内部エネルギー：$U = -\dfrac{\partial\ln Z}{\partial\beta} = \dfrac{3}{2}Nk_{\mathrm{B}}T$，定積熱容量 $C_V = \dfrac{3}{2}Nk_{\mathrm{B}}$

これは第3章の等分配則で並進の自由度3つに $\dfrac{1}{2}k_{\mathrm{B}}T$ ずつ割り当てた結果と完全に一致します。

<div class="tb-box" data-title="古典単原子理想気体の分配関数と熱力学量" markdown>
$$
\begin{aligned}
Z &= \frac{1}{N!}\left(\frac{V}{\lambda^3}\right)^N \\
pV &= Nk_{\mathrm{B}}T \\
U &= \frac{3}{2}Nk_{\mathrm{B}}T
\end{aligned}
$$

ただし熱的ド・ブロイ波長は $\lambda = \dfrac{h}{\sqrt{2\pi m k_{\mathrm{B}}T}}$ です。
</div>

<div class="textbook-problems" markdown>
- [古典理想気体の分配関数](05_010.md)
- [理想気体の状態方程式](05_020.md)
- [理想気体の内部エネルギーと熱容量](05_050.md)
</div>

## マクスウェル速度分布と3つの代表速度

平均エネルギー $\dfrac{3}{2}k_{\mathrm{B}}T$ からは分子の速さの2乗の平均がわかります。しかし化学反応を起こす分子や地球の重力を振り切って逃げる分子の割合を知るには，速さの分布そのものが必要です。

カノニカル分布では，ある1分子の速度が $\boldsymbol{v}$ となる確率密度はボルツマン因子 $\exp\left(-\dfrac{m\boldsymbol{v}^2}{2k_{\mathrm{B}}T}\right)$ に比例します。速さ $v = |\boldsymbol{v}|$ が $v$ と $v + dv$ のあいだにある確率を考えると，速度空間の球殻の体積 $4\pi v^2\,dv$ が掛かります。

規格化定数を積分 $\displaystyle\int_0^\infty f(v)\,dv = 1$ で求めると，**マクスウェル速度分布**が得られます。

$$
f(v)\,dv = 4\pi v^2\left(\frac{m}{2\pi k_{\mathrm{B}}T}\right)^{3/2}\exp\left(-\frac{mv^2}{2k_{\mathrm{B}}T}\right)dv
$$

この分布は速さが小さい側では球殻の面積 $v^2$ によって $0$ から立ち上がり，速さが大きい側では指数関数によって急に落ちます。そのため左右非対称な形になり，温度が上がるほど山は低くなって高速側へ広がります。

<figure class="problem-figure" markdown>
![高温と低温におけるマクスウェル速度分布の比較](../../assets/figures/statistical-mechanics/05_000-t1-light.svg#only-light)
![高温と低温におけるマクスウェル速度分布の比較](../../assets/figures/statistical-mechanics/05_000-t1-dark.svg#only-dark)
</figure>

分布が非対称なため，代表的な速さの定義によって値が少し異なります。よく使う次の3つを区別して覚えます。

- **最確速度** $v_p = \sqrt{\dfrac{2k_{\mathrm{B}}T}{m}}$：確率密度 $f(v)$ が最大になる速さ
- **平均速度** $\bar{v} = \sqrt{\dfrac{8k_{\mathrm{B}}T}{\pi m}}$：速さ $v$ の平均値 $\langle v\rangle$
- **二乗平均平方根速度** $v_{\mathrm{rms}} = \sqrt{\dfrac{3k_{\mathrm{B}}T}{m}}$：$\sqrt{\langle v^2\rangle}$ で，平均運動エネルギーと直接結びつく速さ

高速側へ尾を引く形のため，つねに $v_p < \bar{v} < v_{\mathrm{rms}}$ の順に並びます。

<figure class="problem-figure" markdown>
![マクスウェル速度分布における最確速度・平均速度・二乗平均平方根速度](../../assets/figures/statistical-mechanics/05_000-t2-light.svg#only-light)
![マクスウェル速度分布における最確速度・平均速度・二乗平均平方根速度](../../assets/figures/statistical-mechanics/05_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="マクスウェル速度分布と代表速度" markdown>
$$
\begin{aligned}
f(v) &= 4\pi v^2\left(\frac{m}{2\pi k_{\mathrm{B}}T}\right)^{3/2}\exp\left(-\frac{mv^2}{2k_{\mathrm{B}}T}\right) \\
v_p : \bar{v} : v_{\mathrm{rms}} &= \sqrt{2} : \sqrt{\frac{8}{\pi}} : \sqrt{3}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [マクスウェル速度分布](05_030.md)
- [平均速度・最確速度・二乗平均平方根速度](05_040.md)
</div>

## 外力場と相互作用のある実在気体

ここまでは分子が外力を受けず互いに衝突もしない理想的な場合でした。同じ分配関数の考え方を広げると，重力場の中や分子間力のある気体も扱うことができます。

まず鉛直上向きに $z$ 軸をとり，一様な重力 $mg$ の中にある理想気体を考えます。1粒子のハミルトニアンが $h = \dfrac{\boldsymbol{p}^2}{2m} + mgz$ になると，位置の確率密度が $e^{-\beta mgz}$ に比例します。

そのため高さ $z$ での分子数密度は，地表の密度 $n_0$ から指数関数的に減少します。大気圧が上空へ行くほど薄くなる理由はここから説明できます。

$$
n(z) = n_0 \exp\left(-\frac{mgz}{k_{\mathrm{B}}T}\right)
$$

<figure class="problem-figure" markdown>
![一様重力場中における気体分子の数密度の高さ依存性](../../assets/figures/statistical-mechanics/05_000-t3-light.svg#only-light)
![一様重力場中における気体分子の数密度の高さ依存性](../../assets/figures/statistical-mechanics/05_000-t3-dark.svg#only-dark)
</figure>

次に，分子どうしが距離 $r$ だけ離れたときに2体ポテンシャル $\phi(r)$ で相互作用する実在気体を考えます。密度が十分に小さくないと，分子自身の大きさによる斥力や遠距離の引力によって状態方程式が $pV = Nk_{\mathrm{B}}T$ からずれます。

このずれを数密度 $\rho = \dfrac{N}{V}$ のべき級数で表した式を**ビリアル展開**といいます。

$$
\frac{p}{k_{\mathrm{B}}T} = \rho + B_2(T)\rho^2 + B_3(T)\rho^3 + \cdots
$$

2分子の相関だけを取り込んだ第2ビリアル係数 $B_2(T)$ は，**メイヤー関数** $f(r) = e^{-\beta\phi(r)} - 1$ を使って次のように書かれます。

$$
B_2(T) = -\frac{1}{2}\int_0^\infty 4\pi r^2 f(r)\,dr
$$

近距離の強い斥力領域では $\phi(r) \gg k_{\mathrm{B}}T$ で $f(r) \simeq -1$ となるため，$B_2(T)$ を正の方向へ押し上げます。これは分子の体積で動ける空間が狭くなり，圧力が増える効果に対応します。

反対に少し離れた引力領域では $\phi(r) < 0$ で $f(r) > 0$ となるため，$B_2(T)$ を負の方向へ下げます。これは分子が互いに引き合って壁を叩く勢いが弱まる効果です。

<figure class="problem-figure" markdown>
![分子間ポテンシャルとメイヤー関数の距離依存性](../../assets/figures/statistical-mechanics/05_000-t4-light.svg#only-light)
![分子間ポテンシャルとメイヤー関数の距離依存性](../../assets/figures/statistical-mechanics/05_000-t4-dark.svg#only-dark)
</figure>

斥力の芯と引力をもつ分子では，温度が低いときは引力が効いて $B_2(T) < 0$，温度が高いときは斥力の芯が効いて $B_2(T) > 0$ になります。$B_2(T) = 0$ となる温度では低密度のずれが打ち消し合い，理想気体に近く振る舞います。

<div class="textbook-problems" markdown>
- [外力場中の理想気体](05_060.md)
- [ビリアル展開](05_070.md)
</div>

これで古典的な粒子からなる理想気体と実在気体の基本がそろいました。しかし温度が下がったり密度が高くなったりして分子の波が重なり合うと，古典力学の粒子像そのものが成り立たなくなります。続く第6章では，量子力学的な同種粒子を扱う**量子統計**の基礎を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第6章 量子統計の基礎](../06/00_textbook.md){ .related__link }</li>
<li markdown>[ばね付きピストン内の古典気体とフェルミ気体【統計力学・総合問題】](../17/17_940.md){ .related__link }</li>
</ul>
</section>
