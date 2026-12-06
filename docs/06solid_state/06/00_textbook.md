---
type: textbook
---

# 自由電子模型の基本事項

第5章までは，結晶をつくる原子核の揺れであるフォノンが固体の比熱を担う仕組みを見ました。ところが金属では，原子から離れた価電子が結晶全体を自由に動き回っています。

まず古典力学と統計力学のままで金属中の電子を箱の中の理想気体とみなしてみると，オームの法則や光の反射までは驚くほどうまく表せます。しかし同じ古典気体の計算を比熱に当てはめると，電子が $\dfrac{3}{2}k_{\mathrm{B}}$ もの大きな比熱をもつはずなのに実験ではほとんど見当たらない，という深刻な食い違いにぶつかります。

古典論だけではどうしても解けないこの矛盾に量子力学の**パウリの排他原理**を取り入れると，なぜ電子比熱が極端に小さく $T$ に比例するのかだけでなく，金属の硬さや電気伝導のからくりまでが一気に見通せるようになります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[無限に深い井戸型ポテンシャル【量子力学】](../../04quantum_mechanics/03/03_010.md){ .related__link }</li>
<li markdown>[フェルミ・ディラック分布【統計力学】](../../05statistical_mechanics/06/06_030.md){ .related__link }</li>
<li markdown>[局所的なオームの法則とジュール熱【電磁気学】](../../02electromagnetism/04/04_020.md){ .related__link }</li>
<li markdown>[デバイ模型と T^3 則【物性物理学】](../05/05_030.md){ .related__link }</li>
</ul>
</section>

## 古典自由電子模型の成功と行き詰まり

最初は量子力学を使わずに，金属の性質がどこまで古典論で追えるかを確かめてみます。金属中の伝導電子を，数密度 $n$・電荷 $-e$・質量 $m$ をもち結晶中を走り回る古典粒子の集まりとみなします。

外から電場 $\boldsymbol{\mathcal{E}}$ や磁束密度 $\boldsymbol{B}$ をかけると，電子はローレンツ力を受けて加速します。同時に結晶格子や不純物との衝突で運動量を失うため，平均の速度 $\boldsymbol{v}$ には緩和時間 $\tau$ で速度に比例する摩擦力がはたらくと考えます。これが**ドルーデ模型**の運動方程式です。

$$
m\frac{\mathrm{d}\boldsymbol{v}}{\mathrm{d}t} = q\left(\boldsymbol{\mathcal{E}} + \boldsymbol{v}\times\boldsymbol{B}\right) - \frac{m}{\tau}\boldsymbol{v}
$$

ここで電子なら $q = -e$ です。まず磁場がなく $x$ 方向に一様な直流電場 $\mathcal{E}$ をかけた定常状態 $\dfrac{\mathrm{d}v}{\mathrm{d}t} = 0$ を計算してみます。

$$
\begin{aligned}
0 &= -e\mathcal{E} - \frac{m}{\tau}v_{\mathrm{d}} \\
v_{\mathrm{d}} &= -\frac{e\tau\mathcal{E}}{m}
\end{aligned}
$$

この一定の速さに達した速度 $v_{\mathrm{d}}$ を**ドリフト速度**といいます。電流密度は $j = -nev_{\mathrm{d}}$ なので，代入するとそのままオームの法則 $j = \sigma_0\mathcal{E}$ が現れ，直流電気伝導度 $\sigma_0$ が求まります。

$$
j = -ne\left(-\frac{e\tau\mathcal{E}}{m}\right) = \frac{ne^2\tau}{m}\mathcal{E} \implies \sigma_0 = \frac{ne^2\tau}{m}
$$

さらに磁場 $\boldsymbol{B} = B\boldsymbol{e}_z$ を加えて $y$ 方向に電流が流れない条件 $v_y = 0$ を課すと，ローレンツ力を打ち消す横電場 $\mathcal{E}_y = v_x B$ が自発的に生まれます。これが**ホール効果**であり，ホール係数 $R_{\mathrm{H}} = \dfrac{\mathcal{E}_y}{j_x B} = \dfrac{1}{nq}$ からキャリアの符号と数密度 $n$ まで測ることができます。

同じ方程式を時間変化する光や交流電場 $\mathcal{E} \propto e^{-i\omega t}$ に使っても見事な結果が出ます。$\dfrac{\mathrm{d}}{\mathrm{d}t} \to -i\omega$ とおいて解き，変位電流 $-i\omega\varepsilon_0\mathcal{E}$ と足し合わせると，比誘電関数 $\varepsilon_{\mathrm{r}}(\omega)$ が求まります。

$$
\begin{aligned}
\sigma(\omega) &= \frac{\sigma_0}{1 - i\omega\tau} \\
\varepsilon_{\mathrm{r}}(\omega) &= 1 + \frac{i\sigma(\omega)}{\varepsilon_0\omega} \approx 1 - \frac{\omega_{\mathrm{p}}^{\,2}}{\omega^2}
\end{aligned}
$$

2つ目の近似は高周波極限 $\omega\tau \gg 1$ をとったものです。ここで現れる $\omega_{\mathrm{p}} = \sqrt{\dfrac{ne^2}{\varepsilon_0 m}}$ を**プラズマ角振動数**といいます。

<figure class="problem-figure" markdown>
![プラズマ角振動数の前後における比誘電関数の符号変化](../../assets/figures/solid-state/06_000-t2-light.svg#only-light)
![プラズマ角振動数の前後における比誘電関数の符号変化](../../assets/figures/solid-state/06_000-t2-dark.svg#only-dark)
</figure>

上の図のように，$\omega < \omega_{\mathrm{p}}$ の領域では $\varepsilon_{\mathrm{r}}(\omega) < 0$ となるため電磁波が金属の内部へ進めず全反射されます。一方，$\omega > \omega_{\mathrm{p}}$ の高い振動数では $\varepsilon_{\mathrm{r}}(\omega) > 0$ に転じて透過するため，金属が可視光を跳ね返して輝き，紫外線では透明になる性質まで古典論で説明できてしまいます。

<div class="tb-box" data-title="ドルーデ模型の伝導度とプラズマ角振動数" markdown>
$$
\begin{aligned}
\sigma_0 &= \frac{ne^2\tau}{m} \\
R_{\mathrm{H}} &= \frac{1}{nq} \\
\sigma(\omega) &= \frac{\sigma_0}{1 - i\omega\tau} \\
\omega_{\mathrm{p}} &= \sqrt{\frac{ne^2}{\varepsilon_0 m}}
\end{aligned}
$$
</div>

ところが，電気や光の話がこれだけうまくいった古典模型をそのまま**熱と比熱**へ持ち込むと，深刻な矛盾が突きつけられます。

古典統計力学のエネルギー等分配則によれば，自由に動く $N$ 個の電子の内部エネルギーは $U_{\mathrm{cl}} = \dfrac{3}{2}N k_{\mathrm{B}}T$ であり，温度によらない大きな電子比熱 $C_{\mathrm{el,cl}} = \dfrac{3}{2}N k_{\mathrm{B}}$ をもつはずです。これは室温で格子比熱 $3N k_{\mathrm{B}}$ の半分にも達する大きさですが，実際の金属を測っても電子の比熱は室温付近ではその $100$ 分の $1$ 程度しか見えず，しかも温度 $T$ に比例して $0$ へ向かいます。

さらに，なぜいくつかの金属ではホール係数 $R_{\mathrm{H}}$ が負ではなく正になるのかも古典電子気体では解けません。まずは古典模型の手順を次の3題で確かめ，次の節から量子力学を取り入れてこの行き詰まりを解き明かします。

<div class="textbook-problems" markdown>
- [ドルーデ模型と電気伝導度](06_040.md)
- [ホール効果](06_050.md)
- [交流伝導度とプラズマ周波数](06_060.md)
</div>

## 量子力学とパウリの排他原理によるフェルミ球

古典論の行き詰まりを破るため，電子を箱の中の量子力学的な粒子として扱い直してみます。一辺 $L$・体積 $V = L^3$ の立方体の箱に $N$ 個の自由電子を閉じ込め，各方向に周期 $L$ の周期境界条件を課します。

ポテンシャルが $0$ の箱の中では，定常状態のシュレーディンガー方程式 $-\dfrac{\hbar^2}{2m}\nabla^2\psi = E\psi$ の解は平面波 $\psi(\boldsymbol{r}) = \dfrac{1}{\sqrt{V}}e^{i\boldsymbol{k}\cdot\boldsymbol{r}}$ になります。境界条件 $e^{ik_x L} = e^{ik_y L} = e^{ik_z L} = 1$ から，許される波数ベクトル $\boldsymbol{k}$ とエネルギー $E$ は整数 $(n_x, n_y, n_z)$ を用いて次で決まります。

$$
\begin{aligned}
\boldsymbol{k} &= \frac{2\pi}{L}(n_x, n_y, n_z) \\
E &= \frac{\hbar^2 k^2}{2m}
\end{aligned}
$$

ここで波数空間には体積 $\left(\dfrac{2\pi}{L}\right)^3$ ごとに1つの状態が並びます。古典粒子であれば絶対零度 $T = 0$ ですべての電子がエネルギー $0$ の静止状態 $k = 0$ に落ち込みますが，電子はフェルミ粒子なので同じ量子状態に2個以上入ることができません。**パウリの排他原理**によって，1つの $\boldsymbol{k}$ にスピン上向きと下向きの2個ずつ，エネルギーの低い状態から順に詰まっていきます。

その結果，絶対零度では原点を中心とする半径 $k_{\mathrm{F}}$ の球の内部がすべて占有されます。この球を**フェルミ球**，境界の面を**フェルミ面**，表面のエネルギー $E_{\mathrm{F}} = \dfrac{\hbar^2 k_{\mathrm{F}}^{\,2}}{2m}$ を**フェルミエネルギー**といいます。

球の体積を1状態あたりの体積で割り，スピンの $2$ を掛けて全電子数 $N$ と等しいとおけば，$k_{\mathrm{F}}$ が数密度 $n = N/V$ だけで決まります。

$$
\begin{aligned}
N &= 2\cdot\frac{\frac{4}{3}\pi k_{\mathrm{F}}^{\,3}}{(2\pi/L)^3} = \frac{V k_{\mathrm{F}}^{\,3}}{3\pi^2} \\
k_{\mathrm{F}} &= \left(3\pi^2 n\right)^{1/3}
\end{aligned}
$$

実際の金属の数密度でどれほどの大きさになるかを見てみると，古典論がなぜ破綻したかが一気に腑に落ちます。たとえばナトリウムでは $n = 2.65 \times 10^{28}\ \mathrm{m^{-3}}$ より $E_{\mathrm{F}} \approx 3.24\ \mathrm{eV}$ となり，これを温度に換算した**フェルミ温度** $T_{\mathrm{F}} = \dfrac{E_{\mathrm{F}}}{k_{\mathrm{B}}}$ は約 $3.8 \times 10^4\ \mathrm{K}$ にも達します。

室温 $T \approx 300\ \mathrm{K}$ はフェルミ温度より $100$ 倍以上も低いため，室温の金属の電子は古典気体とは似ても似つかない，ほぼ絶対零度に近い強く縮退した状態にあることがわかります。

この基底状態には，もう一つ量子力学ならではの性質が隠れています。波数 $k$ から $k + \mathrm{d}k$ の球殻にある状態数 $\dfrac{Vk^2}{\pi^2}\,\mathrm{d}k$ にエネルギー $\dfrac{\hbar^2 k^2}{2m}$ を掛けて $k_{\mathrm{F}}$ まで積分すると，全エネルギー $E_0$ が求まります。

$$
E_0 = \int_0^{k_{\mathrm{F}}} \frac{\hbar^2 k^2}{2m}\cdot\frac{V k^2}{\pi^2}\,\mathrm{d}k = \frac{V\hbar^2 k_{\mathrm{F}}^{\,5}}{10\pi^2 m} = \frac{3}{5}N E_{\mathrm{F}}
$$

箱の体積 $V$ を縮めると $k_{\mathrm{F}} = (3\pi^2 N/V)^{1/3} \propto V^{-1/3}$ に従って $E_{\mathrm{F}} \propto V^{-2/3}$ が上がります。そのため絶対零度であっても電子気体を押し縮めるのに仕事が要り，正の**縮退圧** $p$ と体積弾性率 $B$ が生まれます。

$$
\begin{aligned}
p &= -\left(\frac{\partial E_0}{\partial V}\right)_N = \frac{2}{5}n E_{\mathrm{F}} \\
B &= -V\left(\frac{\partial p}{\partial V}\right)_N = \frac{2}{3}n E_{\mathrm{F}}
\end{aligned}
$$

さらに有限温度の議論へ進む準備として，エネルギー $E$ と $E + \mathrm{d}E$ の間の状態数を表す**状態密度** $D(E)$ も数えておきます。エネルギー $E$ 以下の状態総数 $\mathcal{N}(E)$ は，どの空間次元 $d = 1, 2, 3$ でも波数の次元から $\mathcal{N}(E) \propto k^d \propto E^{d/2}$ に比例します。これを $E$ で微分し，$\mathcal{N}(E_{\mathrm{F}}) = N$ を用いると，次元ごとの詳しい定数を消した共通の表式が得られます。

$$
D(E) = \frac{\mathrm{d}\mathcal{N}}{\mathrm{d}E} = \frac{d}{2}\frac{\mathcal{N}(E)}{E} \implies D(E_{\mathrm{F}}) = \frac{dN}{2E_{\mathrm{F}}}
$$

<div class="tb-box" data-title="フェルミ球・縮退圧・状態密度" markdown>
数密度 $n = N/V$ の3次元自由電子気体では，絶対零度の量とフェルミエネルギーでの状態密度が次で与えられます。

$$
\begin{aligned}
k_{\mathrm{F}} &= \left(3\pi^2 n\right)^{1/3} \\
E_0 &= \frac{3}{5}N E_{\mathrm{F}} \\
p &= \frac{2}{5}n E_{\mathrm{F}} \\
D(E_{\mathrm{F}}) &= \frac{3N}{2E_{\mathrm{F}}}
\end{aligned}
$$
</div>

<aside class="rigor-note" data-summary="1次元・2次元・3次元の状態密度 D(E) の違いを比べる" markdown>
各次元で $\mathcal{N}(E)$ を数えて $E$ で微分すると，状態密度のエネルギー依存性が次のように変わります。

$$
\begin{aligned}
\text{3D}:\quad D(E) &= \frac{V}{2\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\sqrt{E} \\
\text{2D}:\quad D(E) &= \frac{Am}{\pi\hbar^2} \\
\text{1D}:\quad D(E) &= \frac{L}{\pi\hbar}\sqrt{\frac{2m}{E}}
\end{aligned}
$$

3次元では $D(E)$ が $\sqrt{E}$ で増え，2次元ではエネルギーによらない定数，1次元では $1/\sqrt{E}$ で減ります。この傾きの符号の違いが，有限温度での化学ポテンシャル $\mu(T)$ の動き方を決めます。
</aside>

箱の境界条件からのフェルミ波数・縮退圧・各次元の状態密度の導出は，次の3題で実際に手を動かして確かめます。

<div class="textbook-problems" markdown>
- [箱の中の自由電子とフェルミ波数](06_010.md)
- [自由電子気体の圧力と体積弾性率](06_015.md)
- [状態密度とフェルミエネルギー](06_020.md)
</div>

## ゾンマーフェルト展開と電子比熱・電気伝導の再統一

いよいよ本題の，電子の比熱がなぜ古典値の約 $100$ 分の $1$ しか出ないのかという謎を，$k_{\mathrm{B}}T \ll E_{\mathrm{F}}$ を満たす有限温度 $T > 0$ の計算で解決します。

温度を上げても，フェルミ面のずっと下にある電子はすぐ上の状態が別の電子でふさがっているため，熱エネルギー $\sim k_{\mathrm{B}}T$ を受け取ることができません。下の図のように，フェルミ・ディラック分布 $f(E) = \dfrac{1}{e^{(E - \mu)/k_{\mathrm{B}}T} + 1}$ が $T = 0$ の階段からなまって変化できるのは，化学ポテンシャル $\mu \approx E_{\mathrm{F}}$ のまわり幅 $\sim k_{\mathrm{B}}T$ の殻にいる電子だけです。

<figure class="problem-figure" markdown>
![フェルミ・ディラック分布の熱による変化](../../assets/figures/solid-state/06_000-t1-light.svg#only-light)
![フェルミ・ディラック分布の熱による変化](../../assets/figures/solid-state/06_000-t1-dark.svg#only-dark)
</figure>

大づかみに見ても，全電子 $N$ 個のうち熱励起に参加できる割合は約 $\dfrac{T}{T_{\mathrm{F}}}$ であり，それぞれが約 $k_{\mathrm{B}}T$ のエネルギーを得るため，電子比熱は $C_{\mathrm{el}} \sim N k_{\mathrm{B}}\dfrac{T}{T_{\mathrm{F}}}$ と室温で古典値の $100$ 分の $1$ 程度に抑えられます。

これを正確に計算するために，滑らかな関数 $H(E)$ にフェルミ分布 $f(E)$ を掛けた積分を $T^2$ の項まで展開する**ゾンマーフェルト展開**を行います。原始関数 $K(E)$ を導入して部分積分すると，$K(0) = 0$ と $f(\infty) = 0$ より境界項が消えて次の形になります。

$$
\begin{aligned}
K(E) &= \int_0^E H(E')\,\mathrm{d}E' \\
\int_0^\infty H(E) f(E)\,\mathrm{d}E &= \int_0^\infty K(E)\left(-\frac{\partial f}{\partial E}\right)\mathrm{d}E
\end{aligned}
$$

ここで $-\dfrac{\partial f}{\partial E}$ は $E = \mu$ のまわりにだけ鋭い山をもつ偶関数です。下限を $-\infty$ に広げ，$x = \dfrac{E - \mu}{k_{\mathrm{B}}T}$ とおいて $K(E)$ を $\mu$ のまわりで2次まで展開すると，奇関数の1次項は積分で $0$ になります。2次の項に現れる標準積分を用いると，求める展開公式が得られます。

$$
\begin{aligned}
\int_{-\infty}^\infty \frac{x^2 e^x}{(e^x + 1)^2}\,\mathrm{d}x &= \frac{\pi^2}{3} \\
\int_0^\infty H(E) f(E)\,\mathrm{d}E &\approx \int_0^\mu H(E)\,\mathrm{d}E + \frac{\pi^2}{6}(k_{\mathrm{B}}T)^2 H'(\mu)
\end{aligned}
$$

まず全電子数 $N$ の積分に $H = D$ としてこの公式を当てはめ，絶対零度の電子数と等しいとおきます。微小なずれ $\mu - E_{\mathrm{F}}$ について整理すると，化学ポテンシャルの温度変化が求まります。

$$
\begin{aligned}
D(E_{\mathrm{F}})(\mu - E_{\mathrm{F}}) + \frac{\pi^2}{6}(k_{\mathrm{B}}T)^2 D'(E_{\mathrm{F}}) &\approx 0 \\
\mu(T) &\approx E_{\mathrm{F}} - \frac{\pi^2}{6}(k_{\mathrm{B}}T)^2\frac{D'(E_{\mathrm{F}})}{D(E_{\mathrm{F}})}
\end{aligned}
$$

3次元では $D(E) \propto \sqrt{E}$ より $\dfrac{D'(E_{\mathrm{F}})}{D(E_{\mathrm{F}})} = \dfrac{1}{2E_{\mathrm{F}}}$ なので，$\mu(T) \approx E_{\mathrm{F}}\left[1 - \dfrac{\pi^2}{12}\left(\dfrac{T}{T_{\mathrm{F}}}\right)^2\right]$ となります。温度が上がると状態密度が大きい高エネルギー側へ電子が逃げる分を補うように，$\mu$ がわずかに下がります。

続いて内部エネルギー $U(T)$ の積分に $H = E D$ として当てはめると，先ほど求めた $\mu - E_{\mathrm{F}}$ の項と $D'(E_{\mathrm{F}})$ の項がちょうど逆符号で打ち消し合います。

$$
\begin{aligned}
U(T) &\approx E_0 + E_{\mathrm{F}} D(E_{\mathrm{F}})(\mu - E_{\mathrm{F}}) + \frac{\pi^2}{6}(k_{\mathrm{B}}T)^2\left[D(E_{\mathrm{F}}) + E_{\mathrm{F}} D'(E_{\mathrm{F}})\right] \\
&= E_0 + \frac{\pi^2}{6}D(E_{\mathrm{F}})(k_{\mathrm{B}}T)^2
\end{aligned}
$$

これを温度 $T$ で微分すると，電子比熱 $C_{\mathrm{el}} = \gamma T$ が現れます。3次元の $D(E_{\mathrm{F}}) = \dfrac{3N}{2E_{\mathrm{F}}}$ を代入すれば，期待通り $T/T_{\mathrm{F}}$ に比例する結果になり，第5章の格子比熱 $\beta T^3$ と合わせて $C/T = \gamma + \beta T^2$ から実験的にも分離できます。

$$
C_{\mathrm{el}} = \gamma T = \frac{\pi^2}{3}k_{\mathrm{B}}^{\,2} D(E_{\mathrm{F}}) T = \frac{\pi^2}{2}N k_{\mathrm{B}}\frac{T}{T_{\mathrm{F}}}
$$

さらにエントロピー $S(T) = \gamma T$ とヘルムホルツ自由エネルギー $F(T) = E_0 - \dfrac{1}{2}\gamma T^2$ を計算すれば，有限温度の圧力 $p(T)$ まで一貫して導けます。

$$
p(T) = -\left(\frac{\partial F}{\partial V}\right)_T \approx p_0\left[1 + \frac{5\pi^2}{12}\left(\frac{T}{T_{\mathrm{F}}}\right)^2\right]
$$

<div class="tb-box" data-title="ゾンマーフェルト展開と低温の電子熱力学" markdown>
$$
\begin{aligned}
\int_0^\infty H(E) f(E)\,\mathrm{d}E &\approx \int_0^\mu H(E)\,\mathrm{d}E + \frac{\pi^2}{6}(k_{\mathrm{B}}T)^2 H'(\mu) \\
\mu(T) &\approx E_{\mathrm{F}} - \frac{\pi^2}{6}(k_{\mathrm{B}}T)^2\frac{D'(E_{\mathrm{F}})}{D(E_{\mathrm{F}})} \\
C_{\mathrm{el}} &= \frac{\pi^2}{3}k_{\mathrm{B}}^{\,2} D(E_{\mathrm{F}}) T \\
F(T) &\approx E_0 - \frac{1}{2}\gamma T^2
\end{aligned}
$$
</div>

ここで一つ自然な疑問が浮かびます。パウリの排他原理によって $99\%$ もの電子がフェルミ海の奥に閉じ込められているなら，なぜ第1節のドルーデ模型では**すべての**電子密度 $n$ を使った電気伝導度 $\sigma_0 = \dfrac{ne^2\tau}{m}$ が正しかったのでしょうか。

その答えは下の図のように波数空間を見るとすっきり理解できます。一様な電場 $\mathcal{E}$ がかかると，運動方程式 $\hbar\dot{\boldsymbol{k}} = -e\boldsymbol{\mathcal{E}}$ に従ってフェルミ球全体が波数空間の中で $\delta k_x = -\dfrac{e\mathcal{E}\tau}{\hbar}$ だけわずかにずれます。

<figure class="problem-figure" markdown>
![電場によるフェルミ球のわずかな移動](../../assets/figures/solid-state/06_000-t3-light.svg#only-light)
![電場によるフェルミ球のわずかな移動](../../assets/figures/solid-state/06_000-t3-dark.svg#only-dark)
</figure>

フェルミ球の内部では $+k_x$ と $-k_x$ の電子が対になって電流を打ち消し合うため，正味の電流を運んでいるのは確かにフェルミ面の端にある一部の電子だけです。ところがその一部の電子はフェルミ速度 $v_{\mathrm{F}}$ という巨大な速さで動くため，体積全体の寄与を計算すると，全電子数 $n$ がそろって小さなドリフト速度 $v_{\mathrm{d}}$ で動くのとまったく同じ電流密度 $j = \sigma_0\mathcal{E}$ に一致します。

<aside class="rigor-note" data-summary="フェルミ面のわずかな移動が全電子のドリフト電流に等しい理由" markdown>
フェルミ面の右端と左端のずれを平均すると，フェルミ速度 $v_{\mathrm{F}} = \dfrac{\hbar k_{\mathrm{F}}}{m}$ で動く電子の割合はおよそ $\dfrac{|\delta k_x|}{k_{\mathrm{F}}} = \dfrac{v_{\mathrm{d}}}{v_{\mathrm{F}}}$ です。したがって正味の電流密度は $j \sim n e v_{\mathrm{F}} \cdot \dfrac{v_{\mathrm{d}}}{v_{\mathrm{F}}} = n e v_{\mathrm{d}}$ となり，見かけ上は全電子 $n$ 個がドリフト速度 $v_{\mathrm{d}}$ で運ぶ式と一致します。
</aside>

こうして自由電子模型に量子論を組み合わせることで，電子比熱・縮退圧・電気伝導・光学反射が矛盾なくつながりました。ただしまだ一様な箱を考えているため，なぜ銅は金属でシリコンやダイヤモンドは絶縁体・半導体になるのか，なぜ正孔のような $R_{\mathrm{H}} > 0$ の物質があるのかまでは答えられません。次の第7章では結晶の原子核がつくる**周期ポテンシャル**を取り入れ，物質が金属と絶縁体に分かれる仕組みを見ていきます。

ゾンマーフェルト展開の導出と低温熱力学，そして実験データから電子とフォノンの比熱を分ける方法は，次の3題で確かめることができます。

<div class="textbook-problems" markdown>
- [電子比熱とゾンマーフェルト展開](06_030.md)
- [自由電子気体の低温熱力学](06_035.md)
- [金属の比熱：電子とフォノンの分離](06_070.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第7章 周期ポテンシャルとバンドの基本事項【物性物理学】](../07/00_textbook.md){ .related__link }</li>
<li markdown>[金属の熱電現象とヴィーデマン・フランツ則【物性物理学・総合問題】](../13/13_930.md){ .related__link }</li>
<li markdown>[ゾンマーフェルト展開と電子熱容量【統計力学】](../../05statistical_mechanics/07/07_040.md){ .related__link }</li>
</ul>
</section>
