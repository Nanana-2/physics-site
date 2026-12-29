---
type: textbook
---

# 交流回路と電磁波の基本事項

第5章では磁束の変化によって生じる誘導起電力を学び，一様磁場中でコイルを回転させると向きと大きさが周期的に変わる交流電圧が得られることを確認しました。この章では，抵抗・コイル・コンデンサーを含む交流回路の応答，変圧器による電力輸送，LC 回路の電気振動，そして電場と磁場が空間を伝わる電磁波の基本性質を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
- [電磁誘導の基本事項](../05/00_textbook.md)
- [波の表し方と重ね合わせの基本事項](../../17hs_waves/01/00_textbook.md)
</section>

## 正弦波交流と実効値・リアクタンス

電圧が $V(t) = V_0\sin(\omega t)$ のように正弦波状に時間変化する電流・電圧を**交流**といいます。ここで $V_0$ を最大値，$f$ を周波数，$T$ を周期と呼び，角振動数 $\omega$ は

$$
\begin{aligned}
\omega &= 2\pi f \\
&= \frac{2\pi}{T}
\end{aligned}
$$

と表すことができます。交流を抵抗 $R$ に加えたとき，1 周期にわたる平均消費電力が同じ大きさになるような直流の電圧・電流を**実効値**といいます。正弦波交流では実効値 $V_{\mathrm{e}}$，$I_{\mathrm{e}}$ は最大値 $V_0$，$I_0$ の $\dfrac{1}{\sqrt{2}}$ 倍になります。

コイル $L$ やコンデンサー $C$ に交流をつなぐと，それぞれの自己誘導や充放電の遅れによって，電流と電圧の間に $\dfrac{\pi}{2}$ の位相差が生じます。コイルでは電流の位相が電圧より $\dfrac{\pi}{2}$ 遅れ，コンデンサーでは電流の位相が電圧より $\dfrac{\pi}{2}$ 進みます。また最大値の比で定義される交流に対する流れにくさを**リアクタンス**といい，それぞれ $X_L = \omega L$，$X_C = \dfrac{1}{\omega C}$ で与えられます。理想的なコイルとコンデンサーでは電圧と電流の積の平均が $0$ となり，電力を消費しません。

<figure class="problem-figure" markdown>
![抵抗・コイル・コンデンサーに交流電圧を加えたときの電流と電圧の位相差](../../assets/figures/hs-electromagnetism/06_000-t1-light.svg#only-light)
![抵抗・コイル・コンデンサーに交流電圧を加えたときの電流と電圧の位相差](../../assets/figures/hs-electromagnetism/06_000-t1-dark.svg#only-dark)
<figcaption markdown="span">抵抗では電圧と電流は同位相，コイルでは電流が電圧より $\pi/2$ 遅れ，コンデンサーでは電流が電圧より $\pi/2$ 進みます。</figcaption>
</figure>

<div class="tb-box" data-title="交流の実効値とリアクタンス" markdown>
正弦波交流における最大値と実効値の関係，およびコイルとコンデンサーのリアクタンスは

$$
\begin{aligned}
V_{\mathrm{e}} &= \frac{V_0}{\sqrt{2}} \\
I_{\mathrm{e}} &= \frac{I_0}{\sqrt{2}} \\
X_L &= \omega L \\
X_C &= \frac{1}{\omega C}
\end{aligned}
$$

となります。
</div>

<div class="textbook-problems" markdown>
- [交流の実効値と抵抗の消費電力](06_010.md)
- [コイルとコンデンサーのリアクタンスと位相差](06_020.md)
- [ダイオードを含む整流回路の交流応答](06_080.md)
</div>

## RLC 交流回路・共振・電気振動と変圧器

抵抗 $R$，コイル $L$，コンデンサー $C$ を直列につないだ回路では各素子に共通の電流が流れるため，各素子の電圧の最大値を位相を考慮したベクトル図で足し合わせることで電源電圧の最大値 $V_0$ と電流の最大値 $I_0$ の比すなわち**インピーダンス** $Z$ が求まります。並列回路では各枝に同じ電圧がかかるため，各枝の電流をベクトル図で合成します。

誘導リアクタンスと容量リアクタンスが等しくなる角振動数 $\omega_0 = \dfrac{1}{\sqrt{LC}}$ ではインピーダンスが最小値 $R$ となり，直列回路の電流が極大になる**共振**が起こります。一方，電源を切り離して充電されたコンデンサーとコイルをつなぐと，静電エネルギーと磁気エネルギーが互いに移り変わりながら固有周波数 $f_0 = \dfrac{1}{2\pi\sqrt{LC}}$ で**電気振動**を起こします。また相互誘導を利用した**変圧器**では 1 次コイルと 2 次コイルの電圧比が巻数比と等しくなり，高電圧で送電することで送電線のジュール熱損失を大幅に減らすことができます。

<figure class="problem-figure" markdown>
![RLC直列回路の電圧のベクトル図とLC回路の電気振動](../../assets/figures/hs-electromagnetism/06_000-t2-light.svg#only-light)
![RLC直列回路の電圧のベクトル図とLC回路の電気振動](../../assets/figures/hs-electromagnetism/06_000-t2-dark.svg#only-dark)
<figcaption markdown="span">左は RLC 直列回路の電圧のベクトル合成，右はコンデンサーとコイルの間でエネルギーが往復する LC 電気振動です。</figcaption>
</figure>

<div class="tb-box" data-title="RLC 直列回路のインピーダンスと共振周波数" markdown>
RLC 直列回路のインピーダンス $Z$，共振角振動数 $\omega_0$，および共振周波数 $f_0$ は

$$
\begin{aligned}
Z &= \sqrt{R^2 + \left(\omega L - \frac{1}{\omega C}\right)^2} \\
\omega_0 &= \frac{1}{\sqrt{LC}} \\
f_0 &= \frac{1}{2\pi\sqrt{LC}}
\end{aligned}
$$

と表されます。
</div>

<div class="textbook-problems" markdown>
- [RLC直列回路のインピーダンスと位相図](06_030.md)
- [RLC直列回路の共振](06_040.md)
- [RLC並列回路の電流合成と反共振](06_050.md)
- [理想変圧器と電力輸送の損失](06_060.md)
- [LC回路の電気振動と固有振動数](06_070.md)
- [コンデンサーとコイルの混在回路の電気振動](06_100.md)
</div>

## 電磁波と複素インピーダンスへの発展

時間変化する電場は磁場を生み出し，時間変化する磁場は電場を生み出します。この相互作用が空間を波として伝わる現象が**電磁波**であり，電場ベクトル $\boldsymbol{E}$ と磁束密度ベクトル $\boldsymbol{B}$ は互いに直交しながら進行方向に対しても垂直に振動する横波として真空中を光速 $c \fallingdotseq 3.0 \times 10^8\,\mathrm{m/s}$ で伝わります。アンテナの LC 共振回路で容量を調節すると特定の周波数の電波だけを取り出すことができます。

大学電磁気学では，三角関数の代わりに複素指数関数 $e^{i\omega t}$ と複素インピーダンス $Z_L = i\omega L$，$Z_C = \dfrac{1}{i\omega C}$ を用いて交流回路を直流回路とまったく同じ代数計算で扱います。また共振の鋭さを表す $Q$ 値は力学の強制振動と共通の構造をもちます。

<div class="textbook-problems" markdown>
- [電磁波の性質と受信アンテナの共振](06_090.md)
- [複素インピーダンスによる交流回路計算](06_110.md)
- [RLC回路の強制振動とQ値](06_120.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
- [交流回路と複素インピーダンス](../../02electromagnetism/06/06_070.md)
- [マクスウェル方程式と電磁波の基本事項](../../02electromagnetism/07/00_textbook.md)
- [変位電流とアンペール・マクスウェルの法則](../../02electromagnetism/07/07_010.md)
- [電磁波の波動方程式](../../02electromagnetism/07/07_030.md)
- [平面電磁波の性質](../../02electromagnetism/07/07_040.md)
- [Q値と共鳴特性](../../01mechanics/05/05_070.md)
</section>
