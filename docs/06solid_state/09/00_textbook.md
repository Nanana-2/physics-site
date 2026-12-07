---
type: textbook
---

# 誘電性と光学的性質の基本事項

第7章と第8章では，結晶の中を動き回る電子が直流の電気伝導やバンドの性質を決める様子をみてきました。一方，原子やイオンに束縛された電荷は電流として遠くまで流れなくても，電場に応じて位置をわずかにずらし，物質の中に**分極** $\boldsymbol{P}$ をつくります。

この章では，電場に対する電荷の応答を**比誘電関数** $\varepsilon_{\mathrm{r}}(\omega)$ としてまとめます。分極のミクロな仕組みから出発すると，可視光や赤外線の吸収・反射，強誘電体の相転移，さらに金属の自由電子のプラズマ反射までを同じ枠組みで統一して扱うことができます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[誘電体と分極の基本事項【電磁気学】](../../02electromagnetism/03/00_textbook.md){ .related__link }</li>
<li markdown>[媒質中の電磁波【電磁気学】](../../02electromagnetism/07/07_060.md){ .related__link }</li>
<li markdown>[2原子1次元鎖と光学フォノン【物性物理学】](../04/04_020.md){ .related__link }</li>
<li markdown>[強制振動と共鳴【力学】](../../01mechanics/04/04_030.md){ .related__link }</li>
</ul>
</section>

## 分極の機構と局所電場

結晶に電場を加えたときに現れる分極は，主に次の3つのミクロな機構の和として理解できます。

1. **電子分極**：原子核に対して電子雲が反対向きにわずかにずれます。電子はきわめて軽いため紫外域の高い振動数まで電場に追随できます。
2. **イオン分極**：イオン結晶で陽イオンと陰イオンの格子が互いに逆向きに変位します。イオンの質量は電子よりずっと重いため，赤外域の光学フォノン付近に応答が現れます。
3. **配向分極**：水分子などの永久双極子モーメント $\boldsymbol{p}_0$ が熱揺らぎに抗して電場方向へそろいます。回転には時間がかかるためマイクロ波領域より低い振動数で主にはたらきます。

<figure class="problem-figure" markdown>
![電子分極とイオン分極および配向分極の模式図](../../assets/figures/solid-state/09_000-t1-light.svg#only-light)
![電子分極とイオン分極および配向分極の模式図](../../assets/figures/solid-state/09_000-t1-dark.svg#only-dark)
</figure>

熱平衡にある永久双極子は，配向エネルギー $-p_0\mathcal{E}_{\mathrm{loc}}\cos\theta$ のボルツマン平均から高温極限で分極率 $\alpha_{\mathrm{d}} = \dfrac{p_0^{\,2}}{3k_{\mathrm{B}}T}$ を与えます。交流電場に対しては緩和時間 $\tau$ で追随するため，実部 $\varepsilon'(\omega)$ は $\omega \sim \tau^{-1}$ で一段下がり，虚部 $\varepsilon''(\omega)$ に緩和ピークが現れます。

振動数をさらに上げていくと，$\omega_{\mathrm{T}}$ 付近のイオン共鳴と $\omega_0$ 付近の電子共鳴を越えるたびに分極の寄与が1つずつ追随できなくなり，比誘電率の実部 $\varepsilon'(\omega)$ は階段状に下がって最終的に真空の値 $1$ に近づきます。

<figure class="problem-figure" markdown>
![配向とイオンおよび電子の寄与による誘電率の振動数依存性](../../assets/figures/solid-state/09_000-t2-light.svg#only-light)
![配向とイオンおよび電子の寄与による誘電率の振動数依存性](../../assets/figures/solid-state/09_000-t2-dark.svg#only-dark)
</figure>

希薄な気体と異なり，固体では各原子が感じる電場 $\boldsymbol{\mathcal{E}}_{\mathrm{loc}}$ が巨視的な電場 $\boldsymbol{\mathcal{E}}$ と一致しません。着目する原子を中心に球形の空洞を切り出して周りの分極電荷を計算すると，立方対称の結晶ではローレンツの**局所電場**が得られます。

$$
\boldsymbol{\mathcal{E}}_{\mathrm{loc}} = \boldsymbol{\mathcal{E}} + \frac{\boldsymbol{P}}{3\varepsilon_0}
$$

各原子の双極子モーメントを $\boldsymbol{p} = \alpha\boldsymbol{\mathcal{E}}_{\mathrm{loc}}$ とおいて $\boldsymbol{P} = N\boldsymbol{p}$ と $\varepsilon_{\mathrm{r}} = 1 + P/(\varepsilon_0\mathcal{E})$ に代入すると，ミクロな分極率 $\alpha$ とマクロな比誘電率 $\varepsilon_{\mathrm{r}}$ を結ぶ**クラウジウス・モソッティの式**が求まります。

$$
\frac{\varepsilon_{\mathrm{r}} - 1}{\varepsilon_{\mathrm{r}} + 2} = \frac{N\alpha}{3\varepsilon_0}
$$

配向分極の温度変化とデバイ緩和，および局所電場からクラウジウス・モソッティの式を導く計算は次の2題で確かめます。

<div class="textbook-problems" markdown>
- [配向分極とデバイ緩和](09_005.md)
- [局所電場とクラウジウス・モソッティの式](09_020.md)
</div>

## 複素誘電関数と電磁波の伝播

振動数 $\omega$ の交流電場 $\boldsymbol{\mathcal{E}} \propto e^{-i\omega t}$ に対して，束縛電子を共鳴角振動数 $\omega_0$，減衰率 $\gamma$ の調和振動子で表す模型を**ローレンツ模型**といいます。プラズマ角振動数 $\omega_{\mathrm{p}} = \sqrt{Ne^2/(\varepsilon_0 m)}$ を用いると，比誘電関数は複素数 $\varepsilon_{\mathrm{r}}(\omega) = \varepsilon'(\omega) + i\varepsilon''(\omega)$ で表されます。

$$
\varepsilon_{\mathrm{r}}(\omega) = 1 + \frac{\omega_{\mathrm{p}}^{\,2}}{\omega_0^{\,2} - \omega^2 - i\gamma\omega}
$$

マクスウェル方程式から導かれる波動方程式 $c^2 k^2\boldsymbol{\mathcal{E}} - c^2(\boldsymbol{k}\cdot\boldsymbol{\mathcal{E}})\boldsymbol{k} = \omega^2\varepsilon_{\mathrm{r}}(\omega)\boldsymbol{\mathcal{E}}$ を比べると，結晶中の電磁波は横波と縦波でまったく異なる振る舞いをみせます。

- **横波** $\boldsymbol{k} \perp \boldsymbol{\mathcal{E}}$：複素屈折率 $N = n_{\mathrm{r}} + i\kappa = \sqrt{\varepsilon_{\mathrm{r}}(\omega)}$ を通じて $ck = \omega N$ を満たします。$\varepsilon'' > 0$ の共鳴付近では減衰係数 $\kappa > 0$ が大きくなって光が吸収され，$\varepsilon' < 0$ の領域では光が内部へ進めず全反射されます。
- **縦波** $\boldsymbol{k} \parallel \boldsymbol{\mathcal{E}}$：外部の自由電荷がないときガウスの法則 $\nabla\cdot\boldsymbol{D} = i\varepsilon_0\varepsilon_{\mathrm{r}}(\omega)\boldsymbol{k}\cdot\boldsymbol{\mathcal{E}} = 0$ が成り立つため，縦波の固有振動数は $\varepsilon_{\mathrm{r}}(\omega) = 0$ の解として決まります。

<div class="tb-box" data-title="複素誘電関数と横波・縦波の条件" markdown>
$$
\begin{aligned}
\varepsilon_{\mathrm{r}}(\omega) &= \varepsilon'(\omega) + i\varepsilon''(\omega) = 1 + \frac{\omega_{\mathrm{p}}^{\,2}}{\omega_0^{\,2} - \omega^2 - i\gamma\omega} \\
\frac{c^2 k^2}{\omega^2} &= \varepsilon_{\mathrm{r}}(\omega) \quad (\text{横波の分散関係}) \\
\varepsilon_{\mathrm{r}}(\omega) &= 0 \quad (\text{縦波の固有振動条件})
\end{aligned}
$$

実部 $\varepsilon'$ は屈折率と分散を，虚部 $\varepsilon''$ は共鳴吸収とエネルギー散逸を決めます。
</div>

ローレンツ模型の分散曲線と吸収ピークの積分則は，次の問題で計算して確かめます。

<div class="textbook-problems" markdown>
- [ローレンツ模型と誘電関数](09_010.md)
</div>

## 光学フォノンと強誘電転移

正と負のイオンが交互に並ぶイオン結晶では，長波長の光学フォノンが巨視的な分極をつくって電磁場と直接結びつきます。

イオンが波数ベクトル $\boldsymbol{k}$ に垂直に変位する横波光学モードでは，長波長静電近似の範囲で反電場が生じないため振動数は $\omega_{\mathrm{T}}$ のままです。一方，$\boldsymbol{k}$ に平行に変位する縦波光学モードでは，隣り合う面電荷の層が分極と逆向きの電場をつくるため復元力が増し，縦波の振動数 $\omega_{\mathrm{L}}$ は $\omega_{\mathrm{T}}$ より高くなります。

電子分極だけが残る高振動数の比誘電率を $\varepsilon_\infty$ とおくと，$\varepsilon_{\mathrm{r}}(\omega_{\mathrm{L}}) = 0$ の条件から静的な比誘電率 $\varepsilon_{\mathrm{r}}(0)$ と光学フォノンの振動数比を結ぶ**リデイン・ザックス・テラーの関係**が導かれます。

$$
\begin{aligned}
\varepsilon_{\mathrm{r}}(\omega) &= \varepsilon_\infty\frac{\omega_{\mathrm{L}}^{\,2} - \omega^2}{\omega_{\mathrm{T}}^{\,2} - \omega^2} \\
\frac{\omega_{\mathrm{L}}^{\,2}}{\omega_{\mathrm{T}}^{\,2}} &= \frac{\varepsilon_{\mathrm{r}}(0)}{\varepsilon_\infty}
\end{aligned}
$$

波数 $k$ がさらに小さく光の波数 $\omega_{\mathrm{T}}/c$ に近づくと，横波光学フォノンと横波の電磁波が混ざり合って**フォノン・ポラリトン**の2つの枝 $\omega_{\pm}(k)$ に分裂します。間の $\omega_{\mathrm{T}} < \omega < \omega_{\mathrm{L}}$ では $\varepsilon_{\mathrm{r}}(\omega) < 0$ となるため光が侵入できず，結晶表面で強く反射される**残留線帯**が現れます。

<div class="tb-box" data-title="イオン結晶の誘電関数と LST 関係" markdown>
$$
\begin{aligned}
\varepsilon_{\mathrm{r}}(\omega) &= \varepsilon_\infty\frac{\omega_{\mathrm{L}}^{\,2} - \omega^2}{\omega_{\mathrm{T}}^{\,2} - \omega^2} \\
\frac{\omega_{\mathrm{L}}^{\,2}}{\omega_{\mathrm{T}}^{\,2}} &= \frac{\varepsilon_{\mathrm{r}}(0)}{\varepsilon_\infty}
\end{aligned}
$$

$\omega_{\mathrm{T}} < \omega < \omega_{\mathrm{L}}$ の範囲では $\varepsilon_{\mathrm{r}}(\omega) < 0$ となり，光は伝播できずに全反射されます。
</div>

強誘電体になる結晶では，温度を下げて転移温度 $T_0$ に近づくと横波光学フォノンの振動数 $\omega_{\mathrm{T}}$ が 0 に向かって低下します。このモードを**ソフトモード**といい，LST 関係や局所電場の分極破局 $N\alpha/(3\varepsilon_0) \to 1$ を通じて静的な比誘電率が $\varepsilon_{\mathrm{r}}(0) \propto 1/(T - T_0)$ と発散する**キュリー・ワイス則**が現れます。

$T < T_0$ に下がると $P = 0$ の常誘電状態が不安定になり，電場がなくても有限の自発分極 $\pm P_{\mathrm{s}}$ をもつ強誘電相へ移ります。この自由エネルギーの変化を下図に示します。

<figure class="problem-figure" markdown>
![強誘電転移前後のランダウ自由エネルギー](../../assets/figures/solid-state/09_000-t3-light.svg#only-light)
![強誘電転移前後のランダウ自由エネルギー](../../assets/figures/solid-state/09_000-t3-dark.svg#only-dark)
</figure>

<aside class="rigor-note" data-summary="ランダウ自由エネルギーとキュリー・ワイス則" markdown>
自発分極 $P$ の対称性 $F(-P) = F(P)$ に基づき，転移点付近の自由エネルギーを $P$ の偶関数で展開します。

$$
F(P) = F_0 + \frac{1}{2}a(T - T_0)P^2 + \frac{1}{4}bP^4 \qquad (a > 0,\ b > 0)
$$

一様な電場 $\mathcal{E}$ のもとでの平衡条件 $\dfrac{\partial F}{\partial P} = \mathcal{E}$ より，$a(T - T_0)P + bP^3 = \mathcal{E}$ が成り立ちます。

- $T > T_0$ では微弱電場に対して $P \approx \dfrac{\mathcal{E}}{a(T - T_0)}$ となり，電気感受率 $\chi_{\mathrm{e}} = \dfrac{1}{\varepsilon_0 a(T - T_0)}$ がキュリー・ワイス則に従います。
- $T < T_0$ では $\mathcal{E} = 0$ でも極小点が $P = \pm\sqrt{\dfrac{a(T_0 - T)}{b}}$ に移り，自発分極 $\pm P_{\mathrm{s}}$ が現れます。
</aside>

イオン結晶の誘電関数，フォノン・ポラリトンの分散，そして強誘電転移のソフトモードは次の3題で計算して確かめます。

<div class="textbook-problems" markdown>
- [イオン結晶の光学フォノンと LST 関係](09_040.md)
- [フォノン・ポラリトン](09_042.md)
- [ソフトモードと強誘電転移](09_045.md)
</div>

## 金属のプラズマ振動と光学応答

第6章で扱った金属の自由電子気体は，束縛がないためローレンツ模型で $\omega_0 = 0$ とおいた特別な場合にあたります。散乱を無視した電子気体の比誘電関数は次の形になります。

$$
\varepsilon_{\mathrm{r}}(\omega) = 1 - \frac{\omega_{\mathrm{p}}^{\,2}}{\omega^2}
$$

電子気体が一様に少しずれると両側の表面に逆符号の電荷が現れ，内部の一様な電場が電子全体を元の位置へ引き戻します。この集団振動が $\varepsilon_{\mathrm{r}}(\omega) = 0$ の条件を満たす**プラズマ振動**であり，その角振動数 $\omega_{\mathrm{p}} = \sqrt{n_0 e^2/(\varepsilon_0 m)}$ を**プラズマ角振動数**といいます。

横波の電磁波に対しては $\omega < \omega_{\mathrm{p}}$ で $\varepsilon_{\mathrm{r}}(\omega) < 0$ となるため金属は光を強く反射し，$\omega > \omega_{\mathrm{p}}$ の紫外域では $\varepsilon_{\mathrm{r}}(\omega) > 0$ となって透明になります。有限の緩和時間 $\tau$ を含めると，低振動数 $\omega\tau \ll 1$ のハーゲン・ルーベンス領域から $\omega \sim \omega_{\mathrm{p}}$ の反射率急落まで同じドルーデ模型の誘電関数で結びつきます。

プラズマ振動の導出と金属の反射率の計算は，次の2題で確かめます。

<div class="textbook-problems" markdown>
- [プラズマ振動](09_030.md)
- [金属の反射率](09_050.md)
</div>

これで誘電体と金属に共通する誘電関数と光学応答の基礎がそろいました。続く第10章では，磁場に対する電子のスピンと軌道運動の応答として常磁性・反磁性・強磁性を学びます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第6章 電気伝導とドルーデ模型【物性物理学】](../06/06_040.md){ .related__link }</li>
<li markdown>[第10章 常磁性とキュリーの法則【物性物理学】](../10/10_020.md){ .related__link }</li>
<li markdown>[第10章 平均場近似による強磁性【物性物理学】](../10/10_040.md){ .related__link }</li>
<li markdown>[微粒子の分極と光の吸収【電磁気学・総合問題】](../../02electromagnetism/09/09_930.md){ .related__link }</li>
</ul>
</section>
