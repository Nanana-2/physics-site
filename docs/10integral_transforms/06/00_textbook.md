---
type: textbook
---

# フーリエ解析のいろいろな応用の基本事項

ここまでフーリエ級数，デルタ関数，フーリエ変換，ラプラス変換を順に学んできました。実際の物理現象やデータ解析では，系の境界条件・外力の時間変化・信号の離散化などに応じてこれらの道具を柔軟に使い分けたり組み合わせたりします。

この章では，有限領域の境界値問題，周期的な強制振動，多次元の光学回折，線形システムの伝達関数，不規則信号のスペクトル解析，そして計算機で扱う離散フーリエ変換の入口までをそれぞれの基本式とともに概観します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 フーリエ級数の基本事項【積分変換】](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第4章 フーリエ変換の応用の基本事項【積分変換】](../04/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 ラプラス変換の基本事項【積分変換】](../05/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 境界値問題・周期外力・多次元変換

空間が無限に広がる系ではフーリエ変換を用いましたが，長さ $L$ の有限の棒の熱伝導のように両端 $x = 0, L$ で境界条件 $u(0, t) = u(L, t) = 0$ が課される系では，境界条件を満たす固有の正弦波を並べる**フーリエ正弦級数**が解の自然な基底になります。

$$
u(x, t) = \sum_{n=1}^{\infty} B_n \sin\!\left(\frac{n\pi x}{L}\right)\exp\!\left[-D\left(\frac{n\pi}{L}\right)^2 t\right]
$$

初期温度分布 $u(x, 0)$ から各係数 $B_n$ を決めると，高次のモードほど $n^2$ に比例して速く指数減衰し，十分時間が経つと基本モード $n = 1$ だけが残る様子が式から読み取れます。

また，単振動ではない周期 $T = 2\pi/\Omega$ の外力 $f(t) = \sum_{n=1}^{\infty} b_n \sin(n\Omega t)$ で減衰振動子を揺らすときは，運動方程式の線形性から，各高調波成分に対する定常解をそのまま重ね合わせるだけで全応答が得られます。外力の高調波振動数 $n\Omega$ の1つが系の固有振動数 $\sqrt{k/m}$ に近づくと，単振動でない波でも共鳴を起こします。

さらに，平面上の開口 $g(x, y)$ によるフラウンホーファー回折では，**2次元フーリエ変換**が回折波の複素振幅を与えます。

$$
U(k_x, k_y) = \iint_{-\infty}^{\infty} g(x, y)e^{-i(k_x x + k_y y)}\,dx\,dy
$$

1本のスリット $g_0(x)$ が等間隔 $d$ で並んだ格子は，開口関数と周期配列の畳み込みとして表せるため，畳み込み定理によって全回折振幅が単スリットの回折因子と格子配列の干渉因子の積に分解されます。

<div class="textbook-problems" markdown>
- [有限長の棒の熱伝導とフーリエ級数](06_010.md)
- [周期的な強制振動](06_020.md)
- [回折格子と2次元フーリエ変換](06_030.md)
</div>

## 伝達関数・自己相関と離散フーリエ変換

結合回路のような連立微分方程式や制御系では，初期値が $0$ の静止状態のもとで入力 $x(t)$ に対する出力 $y(t)$ の比をラプラス領域で表した**伝達関数** $H(s)$ を導入すると見通しがよくなります。

$$
H(s) = \frac{Y(s)}{X(s)}
$$

<figure class="problem-figure" markdown>
![時間領域のインパルス応答とs領域の伝達関数の対応図](../../assets/figures/integral-transforms/06_000-t1-light.svg#only-light)
![時間領域のインパルス応答とs領域の伝達関数の対応図](../../assets/figures/integral-transforms/06_000-t1-dark.svg#only-dark)
</figure>

上の図のように，単位インパルス入力 $\delta(t)$ に対して $X(s) = \mathcal{L}[\delta(t)] = 1$ となるため，伝達関数の逆ラプラス変換 $h(t) = \mathcal{L}^{-1}[H(s)]$ がそのまま**インパルス応答**を与えます。この応答関数が求まれば，任意の外力 $x(t)$ に対する出力は因果的な畳み込み積分で計算できます。

$$
y(t) = \int_0^t h(t - \tau)x(\tau)\,d\tau
$$

また，雑音や揺らぎを含む信号の時刻差 $\tau$ における相関を測る**自己相関関数** $R(\tau)$ は，エネルギースペクトル密度 $S(\omega) = |\tilde{x}(\omega)|^2$ とフーリエ変換対をなしています。これが**ウィーナー・ヒンチンの定理**であり，熱雑音や光のスペクトル解析の理論的な土台になります。

<div class="tb-box" data-title="ウィーナー・ヒンチンの定理" markdown>
信号の自己相関関数 $R(\tau)$ とエネルギースペクトル密度 $S(\omega) = |\tilde{x}(\omega)|^2$ は互いにフーリエ変換で結ばれます。

$$
R(\tau) = \int_{-\infty}^{\infty} x(t)x(t + \tau)\,dt
$$

$$
\int_{-\infty}^{\infty} R(\tau)e^{-i\omega\tau}\,d\tau = S(\omega)
$$
</div>

実際，積分順序を入れ替えるかパーセバルの等式を用いることで，$R(\tau)$ のフーリエ変換が $|\tilde{x}(\omega)|^2$ に等しいことが確かめられ，$\tau = 0$ の値 $R(0)$ が全エネルギーに一致することもただちに従います。

最後に，実際の実験データや数値計算では関数を有限個 $N$ 点の標本列 $\{x_n\}$ として扱います。回転因子 $W_N = e^{-i2\pi/N}$ を用いて連続なフーリエ変換を $N$ 点の和に置き換えたものが**離散フーリエ変換** DFT です。

$$
\begin{aligned}
X_k &= \sum_{n=0}^{N-1} x_n W_N^{kn} \quad (k = 0, 1, \dots, N-1) \\
x_n &= \frac{1}{N}\sum_{k=0}^{N-1} X_k W_N^{-kn} \quad (n = 0, 1, \dots, N-1)
\end{aligned}
$$

回転因子が満たす直交関係 $\sum_{n=0}^{N-1} W_N^{mn} = N\,\delta_{m,0 \pmod N}$ によって厳密な逆変換が保証され，高速フーリエ変換 FFT はこの対称性を利用して計算量を大幅に削減します。

<div class="textbook-problems" markdown>
- [ラプラス変換による連立微分方程式](06_040.md)
- [インパルス応答と伝達関数](06_050.md)
- [自己相関とウィーナー・ヒンチンの定理](06_060.md)
- [離散フーリエ変換の入口](06_070.md)
</div>

これで積分変換の全6章が完結しました。演習問題を通して変換の計算規則と物理的な見方の両方を身につけてください。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[単振動・減衰振動・強制振動の基本事項【力学】](../../01mechanics/05/00_textbook.md){ .related__link }</li>
<li markdown>[ファラデーの法則と電磁誘導の基本事項【電磁気学】](../../02electromagnetism/06/00_textbook.md){ .related__link }</li>
<li markdown>[波動関数とシュレーディンガー方程式の基本事項【量子力学】](../../04quantum_mechanics/01/00_textbook.md){ .related__link }</li>
</ul>
</section>
