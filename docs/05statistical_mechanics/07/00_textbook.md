---
type: textbook
---

# フェルミ気体の基本事項

金属の中の自由電子は数密度が非常に高く，質量も軽いため，熱的ド・ブロイ波長が電子の平均間隔をはるかに上回ります。そのため室温であっても金属中の電子は古典気体ではなく，パウリの排他原理が強く効く**フェルミ気体**として振る舞います。

古典力学では金属の電子比熱が過大に見積もられたり，磁化率が温度に反比例すると誤って予測されたりしました。この章では，**フェルミエネルギー**と低温の**ゾンマーフェルト展開**を通じて，それらの謎がどのように解消されるかを見ます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第6章 量子統計の基礎](../06/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 絶対零度のフェルミ気体と縮退圧

第6章で導いたフェルミ・ディラック分布 $f(\epsilon) = \dfrac{1}{e^{\beta(\epsilon - \mu)} + 1}$ で温度を $T \to 0$，すなわち $\beta \to \infty$ に近づけます。すると $\epsilon < \mu$ では $e^{\beta(\epsilon - \mu)} \to 0$ で $f = 1$，$\epsilon > \mu$ では $e^{\beta(\epsilon - \mu)} \to \infty$ で $f = 0$ になります。

つまり絶対零度でもすべての電子が最低準位へ落ちることはできず，パウリの排他原理によって下から隙間なく状態が埋まっていきます。このときの境界となる最大のエネルギーを**フェルミエネルギー** $\epsilon_F$ といいます。

<figure class="problem-figure" markdown>
![絶対零度と有限低温におけるフェルミ・ディラック分布](../../assets/figures/statistical-mechanics/07_000-t1-light.svg#only-light)
![絶対零度と有限低温におけるフェルミ・ディラック分布](../../assets/figures/statistical-mechanics/07_000-t1-dark.svg#only-dark)
</figure>

電子のスピン自由度は $g = 2$ であるため，第6章の総数関数 $N(\epsilon)$ を2倍した量が全粒子数 $N$ に等しくなります。粒子密度を $\rho = \dfrac{N}{V}$ とおくと，フェルミエネルギーが次のように決まります。

$$
\epsilon_F = \frac{\hbar^2}{2m}\left(3\pi^2\rho\right)^{2/3}
$$

このエネルギーを温度に換算した $T_F = \dfrac{\epsilon_F}{k_{\mathrm{B}}}$ を**フェルミ温度**といいます。一般的な金属では $T_F$ が数万ケルビンにも達するため，室温 $T \simeq 300\,\mathrm{K}$ でも $T \ll T_F$ の極限がよく成り立ちます。

スピンを含めた全状態密度 $D(\epsilon) = \dfrac{4\pi V}{h^3}(2m)^{3/2}\sqrt{\epsilon}$ を使って $0$ から $\epsilon_F$ まで積分すると，絶対零度の内部エネルギー $U_0$ が求まります。

$$
U_0 = \int_0^{\epsilon_F} \epsilon D(\epsilon)\,d\epsilon = \frac{3}{5}N\epsilon_F
$$

絶対零度であっても電子はこれだけ大きな運動エネルギーを保っているため，$\epsilon_F \propto V^{-2/3}$ を微分すると有限の圧力 $P_0 = -\left(\dfrac{\partial U_0}{\partial V}\right)_N = \dfrac{2}{5}\rho\epsilon_F$ が生じます。これを**縮退圧**といい，白色矮星などが自重で潰れずに支えられる理由になります。

<div class="tb-box" data-title="3次元自由フェルミ気体の基底状態" markdown>
$$
\begin{aligned}
\epsilon_F &= \frac{\hbar^2}{2m}(3\pi^2\rho)^{2/3} \\
U_0 &= \frac{3}{5}N\epsilon_F \\
P_0 &= \frac{2}{5}\rho\epsilon_F
\end{aligned}
$$

ただしスピン自由度 $g = 2$ としています。
</div>

<div class="textbook-problems" markdown>
- [絶対零度のフェルミ気体](07_010.md)
- [フェルミ温度](07_020.md)
- [絶対零度での内部エネルギー](07_030.md)
- [フェルミ気体の圧力](07_050.md)
</div>

## 低温の熱励起と電子熱容量

古典気体の等分配則によれば，金属中の電子は1個あたり $\dfrac{3}{2}k_{\mathrm{B}}$ の熱容量をもつはずです。しかし実験では，室温での電子による熱容量は古典値の100分の1程度しか観測されません。

この理由は，フェルミ分布が階段関数から幅 $k_{\mathrm{B}}T$ だけなまる様子を見るとすぐにわかります。$\epsilon_F$ より深くに埋まった電子は，熱エネルギー $k_{\mathrm{B}}T$ を受け取ってもすぐ上の状態がすべて埋まっているため励起できません。

実際に熱を感じて動けるのは，フェルミエネルギーのまわり幅 $k_{\mathrm{B}}T$ のごく薄い層にいる電子だけです。その個数は全体の $\dfrac{T}{T_F}$ 倍程度であるため，1個が $k_{\mathrm{B}}T$ の熱をもらうと増えるエネルギーは $N\dfrac{T}{T_F}\cdot k_{\mathrm{B}}T \propto T^2$ になります。

<figure class="problem-figure" markdown>
![フェルミ面のまわり幅kBTの層だけが熱励起される様子](../../assets/figures/statistical-mechanics/07_000-t2-light.svg#only-light)
![フェルミ面のまわり幅kBTの層だけが熱励起される様子](../../assets/figures/statistical-mechanics/07_000-t2-dark.svg#only-dark)
</figure>

この直感を精密な計算にしたのが，低温 $T \ll T_F$ における**ゾンマーフェルト展開**です。滑らかな関数 $H(\epsilon)$ とフェルミ分布の積の積分は，次のように展開できます。

$$
\int_0^\infty H(\epsilon)f(\epsilon)\,d\epsilon \simeq \int_0^\mu H(\epsilon)\,d\epsilon + \frac{\pi^2}{6}k_{\mathrm{B}}^2 T^2 H'(\mu)
$$

$H(\epsilon) = D(\epsilon)$ とおいた粒子数保存の条件から化学ポテンシャル $\mu(T) \simeq \epsilon_F\left\{1 - \dfrac{\pi^2}{12}\left(\dfrac{T}{T_F}\right)^2\right\}$ が求まります。続いて $H(\epsilon) = \epsilon D(\epsilon)$ とおいて温度 $T$ で微分すると，電子熱容量が得られます。

$$
C_V \simeq \frac{\pi^2}{3}k_{\mathrm{B}}^2 D(\epsilon_F)\,T = \frac{\pi^2}{2}Nk_{\mathrm{B}}\frac{T}{T_F}
$$

電子熱容量は温度 $T$ に比例し，金属では $T \ll T_F$ のため古典値 $\dfrac{3}{2}Nk_{\mathrm{B}}$ に比べてずっと小さくなります。この比例関係は極低温の実験でよく確かめられています。

<figure class="problem-figure" markdown>
![フェルミ気体の電子熱容量と古典値の比較](../../assets/figures/statistical-mechanics/07_000-t3-light.svg#only-light)
![フェルミ気体の電子熱容量と古典値の比較](../../assets/figures/statistical-mechanics/07_000-t3-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="ゾンマーフェルト展開と電子熱容量" markdown>
$$
\begin{aligned}
\int_0^\infty H(\epsilon)f(\epsilon)\,d\epsilon &\simeq \int_0^\mu H(\epsilon)\,d\epsilon + \frac{\pi^2}{6}k_{\mathrm{B}}^2 T^2 H'(\mu) \\
C_V &\simeq \frac{\pi^2}{3}k_{\mathrm{B}}^2 D(\epsilon_F)\,T = \frac{\pi^2}{2}Nk_{\mathrm{B}}\frac{T}{T_F}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [ゾンマーフェルト展開と電子熱容量](07_040.md)
- [線形分散をもつ電子の低温比熱](07_070.md)
</div>

## パウリ常磁性

熱容量と同じように，金属の磁化率にもフェルミ面の効果が大きく現れます。孤立した電子スピンが磁場 $B$ を受けると，向きをそろえる効果が熱運動と競合するため磁化率が $\dfrac{1}{T}$ に比例するキュリーの法則に従います。

ところが金属中の自由電子では，磁場 $B$ をかけても磁気モーメントが磁場と平行な準位 $+$ のエネルギーが $\mu_{\mathrm{B}}B$ だけ下がり，反平行な準位 $-$ が $\mu_{\mathrm{B}}B$ だけ上がるだけです。

その結果，それぞれの状態密度は $D_+(\epsilon) = \dfrac{1}{2}D(\epsilon + \mu_{\mathrm{B}}B)$，$D_-(\epsilon) = \dfrac{1}{2}D(\epsilon - \mu_{\mathrm{B}}B)$ と上下にずれます。$T = 0$ では $\epsilon_F$ 以下の状態が埋まるため，反平行側の上端にあった幅 $\mu_{\mathrm{B}}B$ の電子だけが平行側の準位へ入ります。

<figure class="problem-figure" markdown>
![磁場によるスピン状態密度のずれとパウリ常磁性](../../assets/figures/statistical-mechanics/07_000-t4-light.svg#only-light)
![磁場によるスピン状態密度のずれとパウリ常磁性](../../assets/figures/statistical-mechanics/07_000-t4-dark.svg#only-dark)
</figure>

弱い磁場 $\mu_{\mathrm{B}}B \ll \epsilon_F$ では，2つのスピン状態の粒子数の差は次のように近似することができます。

$$
N_+ - N_- = \int_0^{\epsilon_F} \bigl\{D_+(\epsilon) - D_-(\epsilon)\bigr\}d\epsilon \simeq \mu_{\mathrm{B}}B\,D(\epsilon_F)
$$

したがって磁化は $M = \dfrac{\mu_{\mathrm{B}}(N_+ - N_-)}{V} \simeq \mu_{\mathrm{B}}^2\dfrac{D(\epsilon_F)}{V}B$ となり，磁化率 $\chi_P = \mu_0\mu_{\mathrm{B}}^2\dfrac{D(\epsilon_F)}{V}$ は温度 $T$ にほとんどよらない小さな一定値になります。これが**パウリ常磁性**です。

<div class="textbook-problems" markdown>
- [パウリ常磁性](07_060.md)
</div>

これでパウリの排他原理が生み出すフェルミ気体の性質がそろいました。続く第8章では，1つの状態に粒子がいくらでも集まることができる**ボース気体**と，その代表である光子・フォノンの統計を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第8章 ボース気体・光子・フォノン](../08/00_textbook.md){ .related__link }</li>
<li markdown>[ばね付きピストン内の古典気体とフェルミ気体【統計力学・総合問題】](../17/17_940.md){ .related__link }</li>
</ul>
</section>
