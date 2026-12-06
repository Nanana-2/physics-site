---
type: textbook
---

# 自由電子模型の基本事項

第5章までは，結晶を構成する原子の格子振動とフォノンが熱や比熱を担う仕組みをみました。ところが金属では，原子から離れた価電子が結晶全体を自由に動き回ります。この価電子の集まりを古典的な理想気体として扱うと，電子1個あたり $\dfrac{3}{2}k_{\mathrm{B}}$ の比熱が加わるはずですが，実際の金属の比熱にはそれほどの寄与が見当たりません。

この食い違いを解消するのが，電子に**パウリの排他原理**を取り入れた量子論的な**自由電子模型**です。電子をイオン芯から受ける周期ポテンシャルをならした箱の中の気体とみなすと，なぜ低温で電子の比熱が小さく温度に比例するのか，そしてなぜ金属が電気をよく通し光を反射するのかを一つの枠組みで説明できます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[無限に深い井戸型ポテンシャル【量子力学】](../../04quantum_mechanics/03/03_010.md){ .related__link }</li>
<li markdown>[フェルミ・ディラック分布【統計力学】](../../05statistical_mechanics/06/06_030.md){ .related__link }</li>
<li markdown>[局所的なオームの法則とジュール熱【電磁気学】](../../02electromagnetism/04/04_020.md){ .related__link }</li>
<li markdown>[デバイ模型と T^3 則【物性物理学】](../05/05_030.md){ .related__link }</li>
</ul>
</section>

## フェルミ気体の基底状態とフェルミ球

一辺 $L$，体積 $V = L^3$ の立方体の箱に $N$ 個の自由電子を入れ，周期境界条件を課します。すると許される波数ベクトル $\boldsymbol{k}$ の各成分は $2\pi/L$ の整数倍に限られ，波数空間には体積 $(2\pi/L)^3$ ごとに1つの状態が並びます。

絶対零度では，エネルギー $\dfrac{\hbar^2 k^2}{2m}$ の低い状態から順にスピン上向き・下向きの2個ずつ電子が詰まります。こうして波数空間の原点を中心とする半径 $k_{\mathrm{F}}$ の球の内部がすべて占有されます。この球を**フェルミ球**，その表面を**フェルミ面**といいます。

<div class="tb-box" data-title="フェルミ波数とフェルミエネルギー" markdown>
数密度 $n = N/V$ の3次元自由電子気体では，フェルミ波数 $k_{\mathrm{F}}$ とフェルミエネルギー $E_{\mathrm{F}}$ は次で決まります。

$$
\begin{aligned}
k_{\mathrm{F}} &= \left(3\pi^2 n\right)^{1/3} \\
E_{\mathrm{F}} &= \frac{\hbar^2 k_{\mathrm{F}}^{\,2}}{2m}
\end{aligned}
$$

絶対零度の全エネルギー $E_0$，縮退圧 $p$，体積弾性率 $B$ は $E_{\mathrm{F}}$ だけで表せます。

$$
\begin{aligned}
E_0 &= \frac{3}{5}N E_{\mathrm{F}} \\
p &= \frac{2}{5}n E_{\mathrm{F}} \\
B &= \frac{2}{3}n E_{\mathrm{F}}
\end{aligned}
$$
</div>

実際の金属では $E_{\mathrm{F}}$ が数 $\mathrm{eV}$ になり，フェルミ温度 $T_{\mathrm{F}} = E_{\mathrm{F}}/k_{\mathrm{B}}$ は数万 $\mathrm{K}$ に達します。そのため室温 $T \approx 300\ \mathrm{K}$ であっても $T \ll T_{\mathrm{F}}$ が成り立ち，電子気体はほぼ絶対零度の状態に保たれます。また，パウリの排他原理で高い運動量の状態まで詰まっているため，絶対零度でも電子気体には正の圧力と体積弾性率が生じます。

<div class="textbook-problems" markdown>
- [箱の中の自由電子とフェルミ波数](06_010.md)
- [自由電子気体の圧力と体積弾性率](06_015.md)
</div>

## 状態密度と次元依存性

有限温度での性質を調べるには，エネルギー $E$ と $E + \mathrm{d}E$ の間にいくつの状態があるかを表す**状態密度** $D(E)$ が要ります。エネルギー $E$ 以下の状態数 $\mathcal{N}(E)$ を数えて $E$ で微分すると，空間の次元 $d = 1, 2, 3$ に応じて異なるエネルギー依存性が現れます。

どの次元でも $\mathcal{N}(E)$ は $E^{d/2}$ に比例するため，フェルミエネルギーにおける状態密度は共通の形で書くことができます。

$$
D(E_{\mathrm{F}}) = \frac{dN}{2E_{\mathrm{F}}}
$$

3次元では $D(E) \propto \sqrt{E}$，2次元では $D(E)$ がエネルギーによらない定数，1次元では $D(E) \propto 1/\sqrt{E}$ になることも押さえておくと，低次元の量子井戸や細線の議論にもそのままつながります。

<div class="textbook-problems" markdown>
- [状態密度とフェルミエネルギー](06_020.md)
</div>

## ゾンマーフェルト展開と低温の熱力学

温度を $0$ から $T$（$k_{\mathrm{B}}T \ll E_{\mathrm{F}}$）へ上げても，フェルミ面のずっと下にある電子は上の状態が空いていないためエネルギーを受け取れません。下の図のように，フェルミ・ディラック分布 $f(E)$ が変化して熱励起に参加できるのは，化学ポテンシャル $\mu \approx E_{\mathrm{F}}$ のまわり幅 $\sim k_{\mathrm{B}}T$ にある一部の電子だけです。

<figure class="problem-figure" markdown>
![フェルミ・ディラック分布の熱による変化](../../assets/figures/solid-state/06_000-t1-light.svg#only-light)
![フェルミ・ディラック分布の熱による変化](../../assets/figures/solid-state/06_000-t1-dark.svg#only-dark)
</figure>

熱統計力学の量を求めるとき，状態密度やエネルギーにフェルミ分布 $f(E)$ を掛けて全エネルギーにわたって積分します。ここで部分積分をして $-\dfrac{\partial f}{\partial E}$ をつくりだすと，被積分関数が $E = \mu$ のまわりに鋭く局在するため，$H(E)$ の原始関数を $\mu$ のまわりで展開する**ゾンマーフェルト展開**が使えます。

<div class="tb-box" data-title="ゾンマーフェルト展開と電子比熱" markdown>
$k_{\mathrm{B}}T \ll \mu$ の低温で滑らかな関数 $H(E)$ を含む積分は，$T^2$ の項まで次の式で近似できます。

$$
\int_0^\infty H(E) f(E)\,\mathrm{d}E \approx \int_0^\mu H(E)\,\mathrm{d}E + \frac{\pi^2}{6}(k_{\mathrm{B}}T)^2 H'(\mu)
$$

これを用いると，化学ポテンシャル $\mu$，内部エネルギー $U$，電子比熱 $C_{\mathrm{el}} = \gamma T$ が次で与えられます。

$$
\begin{aligned}
\mu(T) &\approx E_{\mathrm{F}} - \frac{\pi^2}{6}(k_{\mathrm{B}}T)^2\frac{D'(E_{\mathrm{F}})}{D(E_{\mathrm{F}})} \\
U(T) &\approx E_0 + \frac{\pi^2}{6}D(E_{\mathrm{F}})(k_{\mathrm{B}}T)^2 \\
C_{\mathrm{el}} &= \gamma T = \frac{\pi^2}{3}k_{\mathrm{B}}^{\,2} D(E_{\mathrm{F}}) T
\end{aligned}
$$
</div>

電子数が一定になる条件から $\mu(T)$ の温度変化が決まります。3次元自由電子気体では $D \propto \sqrt{E}$ で $D'(E_{\mathrm{F}}) > 0$ のため，温度が上がると $\mu(T) \approx E_{\mathrm{F}}\left[1 - \dfrac{\pi^2}{12}\left(\dfrac{T}{T_{\mathrm{F}}}\right)^2\right]$ となってわずかに下がります。一方，内部エネルギー $U(T)$ では $\mu - E_{\mathrm{F}}$ による項と $D'(E_{\mathrm{F}})$ の項が打ち消し合い，$C_{\mathrm{el}} = \gamma T$ になります。さらに $S(T) = \gamma T$ からヘルムホルツ自由エネルギー $F(T) = E_0 - \dfrac{1}{2}\gamma T^2$ と有限温度の圧力 $p(T)$ まで一貫して導くことができます。

第5章のデバイ模型で得た格子比熱 $\beta T^3$ と合わせると，低温の金属の比熱は $C = \gamma T + \beta T^3$ になります。両辺を $T$ で割って $C/T = \gamma + \beta T^2$ の直線を描けば，実験データから電子の寄与 $\gamma$ とデバイ温度 $\Theta_{\mathrm{D}}$ に直結する $\beta$ を切り分けることができます。

<aside class="rigor-note" data-summary="部分積分からゾンマーフェルト展開を導く要点" markdown>
原始関数 $K(E)$ を用いて部分積分を行うと，境界項が消えて次の形になります。

$$
\begin{aligned}
K(E) &= \int_0^E H(E')\,\mathrm{d}E' \\
\int_0^\infty H(E) f(E)\,\mathrm{d}E &= \int_0^\infty K(E)\left(-\frac{\partial f}{\partial E}\right)\mathrm{d}E
\end{aligned}
$$

ここで $x = \dfrac{E - \mu}{k_{\mathrm{B}}T}$ とおき，$K(E)$ を $\mu$ のまわりで2次まで展開すると1次の奇関数項が消えます。2次の項に現れる標準積分を用いると，$(k_{\mathrm{B}}T)^2$ の係数 $\dfrac{\pi^2}{6}$ が得られます。

$$
\int_{-\infty}^\infty \frac{x^2 e^x}{(e^x + 1)^2}\,\mathrm{d}x = \frac{\pi^2}{3}
$$
</aside>

<div class="textbook-problems" markdown>
- [電子比熱とゾンマーフェルト展開](06_030.md)
- [自由電子気体の低温熱力学](06_035.md)
- [金属の比熱：電子とフォノンの分離](06_070.md)
</div>

## ドルーデ模型と伝導・光学応答

今度は外から電場 $\boldsymbol{\mathcal{E}}$ や磁束密度 $\boldsymbol{B}$ をかけたときの電子の流れ方をみます。平均的な電子の速度 $\boldsymbol{v}$ が不純物や格子振動による散乱で緩和時間 $\tau$ にわたって減衰するとみなす古典的な運動方程式のモデルを**ドルーデ模型**といいます。

$$
m\frac{\mathrm{d}\boldsymbol{v}}{\mathrm{d}t} = q\left(\boldsymbol{\mathcal{E}} + \boldsymbol{v} \times \boldsymbol{B}\right) - \frac{m}{\tau}\boldsymbol{v}
$$

一様な直流電場だけをかけた定常状態では，電場による加速と散乱による摩擦がつり合ってオームの法則 $j = \sigma_0 \mathcal{E}$ が得られます。さらに磁場を加えるとローレンツ力を打ち消す向きの**ホール電場**が生じ，ホール係数 $R_{\mathrm{H}} = 1/(nq)$ からキャリアの電荷の符号と数密度 $n$ を測ることができます。

角振動数 $\omega$ の交流電場に対しては複素数表示 $e^{-i\omega t}$ を使って交流伝導度 $\sigma(\omega) = \dfrac{\sigma_0}{1 - i\omega\tau}$ が求まり，変位電流と合わせた比誘電関数は次の形になります。

<div class="tb-box" data-title="ドルーデ模型の伝導度とプラズマ角振動数" markdown>
直流伝導度 $\sigma_0$，交流伝導度 $\sigma(\omega)$，高周波極限 $\omega\tau \gg 1$ での比誘電関数 $\varepsilon_{\mathrm{r}}(\omega)$ は次で表されます。

$$
\begin{aligned}
\sigma_0 &= \frac{ne^2\tau}{m} \\
\sigma(\omega) &= \frac{\sigma_0}{1 - i\omega\tau} \\
\varepsilon_{\mathrm{r}}(\omega) &\approx 1 - \frac{\omega_{\mathrm{p}}^{\,2}}{\omega^2}
\end{aligned}
$$

ここで $\omega_{\mathrm{p}} = \sqrt{\dfrac{ne^2}{\varepsilon_0 m}}$ を**プラズマ角振動数**といいます。
</div>

<figure class="problem-figure" markdown>
![プラズマ角振動数の前後における比誘電関数の符号変化](../../assets/figures/solid-state/06_000-t2-light.svg#only-light)
![プラズマ角振動数の前後における比誘電関数の符号変化](../../assets/figures/solid-state/06_000-t2-dark.svg#only-dark)
</figure>

上の図のように，$\omega < \omega_{\mathrm{p}}$ では $\varepsilon_{\mathrm{r}}(\omega) < 0$ となって電磁波は金属の内部を進めず反射されます。反対に $\omega > \omega_{\mathrm{p}}$ の高い振動数では $\varepsilon_{\mathrm{r}}(\omega) > 0$ に転じるため，アルカリ金属などは紫外光に対して透明になります。

<div class="textbook-problems" markdown>
- [ドルーデ模型と電気伝導度](06_040.md)
- [ホール効果](06_050.md)
- [交流伝導度とプラズマ周波数](06_060.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[周期ポテンシャルとバンドの基本事項【物性物理学】](../07/00_textbook.md){ .related__link }</li>
<li markdown>[金属の熱電現象とヴィーデマン・フランツ則【物性物理学・総合問題】](../13/13_930.md){ .related__link }</li>
<li markdown>[ゾンマーフェルト展開と電子熱容量【統計力学】](../../05statistical_mechanics/07/07_040.md){ .related__link }</li>
</ul>
</section>
