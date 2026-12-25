---
type: textbook
---

# 自由電子模型の基本事項

第5章までは，結晶をつくる原子の並びと格子振動の性質を見てきました。ここからは，結晶の中を動き回る**電子**の振る舞いに目を向けます。

金属の中では，各原子の価電子が特定の原子から離れて結晶全体の中を自由に動き回ります。この単純な自由電子の集まりを考えるだけでも，オームの法則や光の反射，金属に特有の低い比熱といった性質を定量的に追うことができます。この章では，古典的なドルーデ模型の到達点と限界を確認したうえで，量子統計を取り入れたフェルミ気体によって金属の基本性質を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[無限に深い井戸型ポテンシャル【量子力学】](../../04quantum_mechanics/03/03_010.md){ .related__link }</li>
<li markdown>[フェルミ・ディラック分布【統計力学】](../../05statistical_mechanics/06/06_030.md){ .related__link }</li>
<li markdown>[局所的なオームの法則とジュール熱【電磁気学】](../../02electromagnetism/04/04_020.md){ .related__link }</li>
<li markdown>[デバイ模型と T^3 則【物性物理学】](../05/05_030.md){ .related__link }</li>
</ul>
</section>

## 金属中の古典電子気体とドルーデ模型

電子の発見直後に提案された**ドルーデ模型**では，金属内の伝導電子を格子イオンの間を飛び回る古典的な気体とみなします。電子は平均して時間 $\tau$ に 1 回だけ格子欠陥や熱振動によって散乱され，そのたびに熱運動の向きがばらばらになると仮定します。

この散乱による抵抗力を平均速度に比例する摩擦項で表すと，電場 $\boldsymbol{\mathcal{E}}$ と磁束密度 $\boldsymbol{B}$ のもとで電子が従う平均の運動方程式が得られます。

$$
m\left(\frac{d\boldsymbol{v}}{dt} + \frac{\boldsymbol{v}}{\tau}\right) = -e(\boldsymbol{\mathcal{E}} + \boldsymbol{v}\times\boldsymbol{B})
$$

一様な直流電場 $\boldsymbol{\mathcal{E}}$ だけを加えた定常状態 $d\boldsymbol{v}/dt = \boldsymbol{0}$ では，電子は一定の平均速度である**ドリフト速度** $\boldsymbol{v}_{\mathrm{d}} = -\dfrac{e\tau}{m}\boldsymbol{\mathcal{E}}$ を保ちます。電子の数密度を $n$ とすると電流密度は $\boldsymbol{j} = -ne\boldsymbol{v}_{\mathrm{d}} = \sigma_0\boldsymbol{\mathcal{E}}$ となり，オームの法則が現れます。

ここに磁場 $\boldsymbol{B}$ を電流と垂直に加えると，電子はローレンツ力を受けて試料の横方向へ押され，側面に電荷が溜まって電場が生まれます。これが**ホール効果**です。横方向の力が釣り合う定常状態では，電流密度と横電場の比から**ホール係数** $R_{\mathrm{H}}$ が求まり，電子の符号に応じて負の値をとります。

$$
R_{\mathrm{H}} = -\frac{1}{ne}
$$

一方，角振動数 $\omega$ の交流電場 $\boldsymbol{\mathcal{E}}(t) \propto e^{-i\omega t}$ を加えると，時間微分が $-i\omega$ に置き換わるため交流電気伝導度は $\sigma(\omega) = \dfrac{\sigma_0}{1 - i\omega\tau}$ になります。マクスウェル方程式の電流項へ組み込むと，散乱を無視できる高い振動数 $\omega\tau \gg 1$ において金属の比誘電関数は次の形になります。

$$
\varepsilon_{\mathrm{r}}(\omega) = 1 - \frac{\omega_{\mathrm{p}}^{\,2}}{\omega^2}
$$

ここで $\omega_{\mathrm{p}} = \sqrt{\dfrac{ne^2}{\varepsilon_0 m}}$ を**プラズマ角振動数**といいます。下の図のように $\omega < \omega_{\mathrm{p}}$ の領域では $\varepsilon_{\mathrm{r}}(\omega) < 0$ となるため電磁波は金属の内部へ進めず表面で全反射されますが，紫外域の $\omega > \omega_{\mathrm{p}}$ に達すると $\varepsilon_{\mathrm{r}}(\omega) > 0$ に転じて金属は光を通すようになります。

<figure class="problem-figure" markdown>
![プラズマ角振動数の前後における比誘電関数の符号変化](../../assets/figures/solid-state/06_000-t2-light.svg#only-light)
![プラズマ角振動数の前後における比誘電関数の符号変化](../../assets/figures/solid-state/06_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="ドルーデ模型の基本式" markdown>
$$
\begin{aligned}
\sigma_0 &= \frac{ne^2\tau}{m} \\
R_{\mathrm{H}} &= -\frac{1}{ne} \\
\varepsilon_{\mathrm{r}}(\omega) &= 1 - \frac{\omega_{\mathrm{p}}^{\,2}}{\omega^2}
\end{aligned}
$$

プラズマ角振動数は $\omega_{\mathrm{p}} = \sqrt{\dfrac{ne^2}{\varepsilon_0 m}}$ で与えられます。
</div>

ドルーデ模型はこのように電気伝導や光学応答を見事に説明しました。しかし古典気体として電子を扱うと，1 原子あたり自由電子 1 個の金属でも室温で電子による定積比熱 $C_V = \dfrac{3}{2}Nk_{\mathrm{B}}$ が格子比熱 $3Nk_{\mathrm{B}}$ に上乗せされるはずですが，実際にはその $1\%$ 未満しか観測されません。さらにアルミニウムなどの一部の金属では，ホール係数 $R_{\mathrm{H}}$ が負ではなく正になるという謎も残ります。

<div class="textbook-problems" markdown>
- [ドルーデ模型と電気伝導度](06_040.md)
- [ホール効果](06_050.md)
- [交流伝導度とプラズマ周波数](06_060.md)
</div>

## 絶対零度の自由電子気体とフェルミ球

電子比熱の謎を解く鍵は，電子が**パウリの排他原理**に従うフェルミ粒子である点にあります。一辺 $L$，体積 $V = L^3$ の立方体の箱の中に $N$ 個の自由電子を入れ，周期境界条件を課すと，許される波数ベクトルは成分ごとに $\dfrac{2\pi}{L}$ 間隔の格子点上に並びます。

各波数 $\boldsymbol{k}$ の状態には上向きと下向きのスピンで 2 個の電子しか入れないため，絶対零度 $T = 0$ の電子は原点 $\boldsymbol{k} = \boldsymbol{0}$ を中心にエネルギー $E(\boldsymbol{k}) = \dfrac{\hbar^2 k^2}{2m}$ の低い状態から順に詰まっていきます。その結果，波数空間には半径 $k_{\mathrm{F}}$ の**フェルミ球**ができます。全電子数 $N$ を数え上げると，**フェルミ波数** $k_{\mathrm{F}}$ は電子の数密度 $n = N/V$ だけで決まります。

$$
k_{\mathrm{F}} = (3\pi^2 n)^{1/3}
$$

フェルミ球の表面に対応する最高占有エネルギー $E_{\mathrm{F}} = \dfrac{\hbar^2 k_{\mathrm{F}}^{\,2}}{2m}$ を**フェルミエネルギー**といい，温度に換算した $T_{\mathrm{F}} = \dfrac{E_{\mathrm{F}}}{k_{\mathrm{B}}}$ を**フェルミ温度**といいます。たとえば典型的な金属であるナトリウムでは $n \approx 2.65 \times 10^{28}\ \mathrm{m^{-3}}$ から $E_{\mathrm{F}} \approx 3.2\ \mathrm{eV}$，$T_{\mathrm{F}} \approx 3.8 \times 10^4\ \mathrm{K}$ となり，融点をはるかに超える高いエネルギースケールをもちます。

絶対零度であっても，電子は最低準位に固まることができず高い運動エネルギーをもちます。波数空間の球内を積分すると全運動エネルギー $E_0 = \dfrac{3}{5}NE_{\mathrm{F}}$ が得られ，体積微分 $p = -\dfrac{\partial E_0}{\partial V}$ から有限の**縮退圧**と**体積弾性率** $B = -V\dfrac{\partial p}{\partial V}$ が生じます。

$$
p = \frac{2}{5}nE_{\mathrm{F}}
$$

さらに，エネルギー $E$ と $E + dE$ の間にある状態数を表す**状態密度** $D(E)$ を用いると，今後の熱力学や磁性の計算が見通しよくなります。3 次元の自由電子では $D(E) \propto E^{1/2}$ となり，フェルミ面上の値だけで整理すると $D(E_{\mathrm{F}}) = \dfrac{3N}{2E_{\mathrm{F}}}$ の簡潔な関係が得られます。

<aside class="rigor-note" data-summary="次元ごとの自由電子の状態密度 $D(E)$" markdown>
スピン縮退 2 を含めた自由電子の状態密度 $D(E)$ は，空間の次元 $d$ によってエネルギー依存性が変わります。3 次元では $D(E) \propto E^{1/2}$，2 次元ではエネルギーによらない定数 $D(E) = \dfrac{mL^2}{\pi\hbar^2}$，1 次元では $D(E) \propto E^{-1/2}$ になります。とくにフェルミエネルギー $E_{\mathrm{F}}$ での値は，どの次元でも全電子数 $N$ を用いて $D(E_{\mathrm{F}}) = \dfrac{d\,N}{2E_{\mathrm{F}}}$ と統一して書くことができます。
</aside>

<div class="tb-box" data-title="絶対零度の自由電子気体" markdown>
$$
\begin{aligned}
k_{\mathrm{F}} &= (3\pi^2 n)^{1/3} \\
E_0 &= \frac{3}{5}N E_{\mathrm{F}} \\
p &= \frac{2}{5}n E_{\mathrm{F}} \\
D(E_{\mathrm{F}}) &= \frac{3N}{2E_{\mathrm{F}}}
\end{aligned}
$$

体積弾性率は $B = \dfrac{5}{3}p = \dfrac{2}{3}nE_{\mathrm{F}}$ となります。
</div>

<div class="textbook-problems" markdown>
- [箱の中の自由電子とフェルミ波数](06_010.md)
- [自由電子気体の圧力と体積弾性率](06_015.md)
- [状態密度とフェルミエネルギー](06_020.md)
</div>

## 有限温度の電子比熱とゾンマーフェルト展開

ナトリウムの例で見たように，金属中の電子は室温 $T \approx 300\ \mathrm{K}$ でも $T \ll T_{\mathrm{F}}$ の強い縮退状態にあります。温度を $0$ から $T$ へ上げても，フェルミ分布 $f(E) = \dfrac{1}{e^{(E - \mu)/(k_{\mathrm{B}}T)} + 1}$ が変化するのはフェルミ面付近の幅 $k_{\mathrm{B}}T$ の領域だけです。

<figure class="problem-figure" markdown>
![フェルミ・ディラック分布の熱による変化](../../assets/figures/solid-state/06_000-t1-light.svg#only-light)
![フェルミ・ディラック分布の熱による変化](../../assets/figures/solid-state/06_000-t1-dark.svg#only-dark)
</figure>

フェルミ海の奥深くにある電子はすぐ上の状態がすべて埋まっているため，熱エネルギーを受け取ることができません。励起に参加できるのは全電子 $N$ 個のうちおよそ $\dfrac{T}{T_{\mathrm{F}}}$ の割合だけで，それぞれが約 $k_{\mathrm{B}}T$ のエネルギーを得るため，電子比熱は $C_{\mathrm{el}} \sim N k_{\mathrm{B}}\dfrac{T}{T_{\mathrm{F}}}$ 程度に小さくなります。室温では $T/T_{\mathrm{F}} \sim 10^{-2}$ なので，これが古典値より 2 桁小さい理由です。

この見積もりを厳密にする計算手法が**ゾンマーフェルト展開**です。任意の滑らかな関数 $H(E)$ とフェルミ分布の積の積分を $k_{\mathrm{B}}T \ll \mu$ のもとで展開すると，$E = \mu$ での微係数に比例する $T^2$ の補正項が系統的に現れます。全粒子数 $N$ が保存される条件から化学ポテンシャル $\mu(T)$ は高温側へ行くにつれてわずかに下がり，内部エネルギー $U(T)$ には $D(E_{\mathrm{F}})(k_{\mathrm{B}}T)^2$ に比例する熱励起項が加わります。

<aside class="rigor-note" data-summary="ゾンマーフェルト展開における $(k_{\mathrm{B}}T)^2$ 項のしくみ" markdown>
状態密度 $D(E)$ がエネルギーとともに増える 3 次元では，化学ポテンシャル $\mu$ より上の空いた状態数が下の占有状態数より多いため，粒子数一定を保つと $\mu(T) \approx E_{\mathrm{F}}\left[1 - \dfrac{\pi^2}{12}\left(\dfrac{T}{T_{\mathrm{F}}}\right)^2\right]$ のように下がります。一方，内部エネルギー $U(T) = \displaystyle\int_0^\infty E\,D(E)f(E)\,dE$ を展開すると，$\mu(T)$ の低下に伴う項と熱分布の広がりによる項のうち $D'(E_{\mathrm{F}})$ に比例する部分が打ち消し合い，フェルミ面の状態密度 $D(E_{\mathrm{F}})$ だけで決まる $\Delta U = \dfrac{\pi^2}{6}D(E_{\mathrm{F}})(k_{\mathrm{B}}T)^2$ が残ります。
</aside>

その結果，自由電子気体の定積電子比熱 $C_{\mathrm{el}} = \dfrac{\partial U}{\partial T}$ は温度 $T$ に比例します。

$$
C_{\mathrm{el}} = \frac{\pi^2}{3}k_{\mathrm{B}}^{\,2} D(E_{\mathrm{F}})T = \frac{\pi^2}{2}N k_{\mathrm{B}}\frac{T}{T_{\mathrm{F}}}
$$

実際の金属を極低温まで冷やすと，第5章の格子振動による比熱 $A T^3$ と電子比熱 $\gamma T$ が同じ程度の大きさになります。したがって全比熱は $C_V = \gamma T + A T^3$ となり，$C_V/T$ を $T^2$ に対してプロットした直線の切片から電子比熱係数 $\gamma$，傾きからデバイ温度を実験的に分離することができます。

ここで 1 つの素朴な疑問が残ります。比熱に参加するのがフェルミ面付近のわずかな電子だけであるなら，なぜ第1節のドルーデ模型の電気伝導度 $\sigma_0 = \dfrac{ne^2\tau}{m}$ には全電子密度 $n$ が現れるのでしょうか。

<figure class="problem-figure" markdown>
![電場によるフェルミ球のわずかな移動](../../assets/figures/solid-state/06_000-t3-light.svg#only-light)
![電場によるフェルミ球のわずかな移動](../../assets/figures/solid-state/06_000-t3-dark.svg#only-dark)
</figure>

上の図のように電場 $\boldsymbol{\mathcal{E}}$ をかけると，定常状態ではフェルミ球全体が波数空間でわずかに $\delta k_x = -\dfrac{e\mathcal{E}\tau}{\hbar}$ だけずれます。内側では $+\boldsymbol{k}$ と $-\boldsymbol{k}$ の電子が対になって電流を打ち消し合うため，正味の電流を運んでいるのは確かにフェルミ面の端にあるごく一部の電子だけです。ところがその一部の電子は大きなフェルミ速度 $v_{\mathrm{F}}$ で動いているため，割合 $\dfrac{v_{\mathrm{d}}}{v_{\mathrm{F}}}$ に速度 $v_{\mathrm{F}}$ を掛けると $v_{\mathrm{F}}$ が打ち消し合い，結果として全電子数 $n$ にドリフト速度 $v_{\mathrm{d}}$ を掛けた古典式と同じ $\boldsymbol{j} = -ne\boldsymbol{v}_{\mathrm{d}}$ が成り立ちます。

<div class="tb-box" data-title="有限温度の自由電子気体" markdown>
$$
\begin{aligned}
\mu(T) &\approx E_{\mathrm{F}}\left[1 - \frac{\pi^2}{12}\left(\frac{T}{T_{\mathrm{F}}}\right)^2\right] \\
C_{\mathrm{el}} &= \frac{\pi^2}{3}k_{\mathrm{B}}^{\,2} D(E_{\mathrm{F}})T = \gamma T \\
\frac{C_V}{T} &= \gamma + A T^2
\end{aligned}
$$

極低温の比熱では $C_V/T$ を $T^2$ に対してプロットすることで電子の寄与 $\gamma$ と格子の寄与 $A$ を分けることができます。
</div>

<div class="textbook-problems" markdown>
- [電子比熱とゾンマーフェルト展開](06_030.md)
- [自由電子気体の低温熱力学](06_035.md)
- [金属の比熱：電子とフォノンの分離](06_070.md)
</div>

ここまで電子が自由空間を動く模型を見てきましたが，実際の結晶にあるイオンの周期ポテンシャルを取り入れると，物質が金属になるか絶縁体になるかの違いや正のホール係数の謎が見えてきます。続く第7章では，周期ポテンシャルによって生まれるエネルギーバンドの基本を学びます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第7章 周期ポテンシャルとバンドの基本事項【物性物理学】](../07/00_textbook.md){ .related__link }</li>
<li markdown>[金属の熱電現象とヴィーデマン・フランツ則【物性物理学・総合問題】](../13/13_930.md){ .related__link }</li>
<li markdown>[ゾンマーフェルト展開と電子熱容量【統計力学】](../../05statistical_mechanics/07/07_040.md){ .related__link }</li>
</ul>
</section>
