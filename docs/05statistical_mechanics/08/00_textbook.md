---
type: textbook
---

# ボース気体・光子・フォノンの基本事項

第7章のフェルミ粒子は，パウリの排他原理によって同じ状態に2個以上入ることができませんでした。反対に**ボース粒子**は1つの状態に何個でも集まることができるため，温度を下げるとフェルミ気体とは正反対の現象が起きます。

この章では，低温で莫大な数の粒子が基底状態へ落ち込む**ボース・アインシュタイン凝縮**を整理します。さらに粒子数が保存しないボース粒子の代表として，空洞内の**光子気体**と固体の格子振動である**フォノン**の熱容量を扱います。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第6章 量子統計の基礎](../06/00_textbook.md){ .related__link }</li>
</ul>
</section>

## ボース・アインシュタイン凝縮

質量 $m$，スピン自由度 $1$ の3次元理想ボース気体を考えます。基底状態のエネルギーを $\epsilon_0 = 0$ に選ぶと，第6章で見た収束条件から化学ポテンシャルはつねに $\mu < 0$ でなければなりません。

温度 $T$ を一定のまま粒子数 $N$ を増やしていくと，化学ポテンシャル $\mu$ は上限である $0$ へ近づいていきます。ところが3次元自由粒子の状態密度 $D(\epsilon) = \dfrac{2\pi V}{h^3}(2m)^{3/2}\sqrt{\epsilon}$ は $\epsilon = 0$ で $0$ になるため，和をそのまま積分に置き換えると基底状態 $\epsilon_0 = 0$ にいる粒子の寄与を取りこぼしてしまいます。

そこで全粒子数を，基底状態にある粒子数 $N_0$ と，励起状態にある粒子数 $N_{\mathrm{ex}}$ の和 $N = N_0 + N_{\mathrm{ex}}$ に分けて考えます。励起状態の粒子数は $\mu \to 0^-$ の極限で次の最大値に達します。

$$
N_{\mathrm{ex}}^{\max}(T) = \int_0^\infty \frac{D(\epsilon)}{e^{\beta\epsilon} - 1}\,d\epsilon = \zeta\left(\frac{3}{2}\right)V\left(\frac{2\pi m k_{\mathrm{B}}T}{h^2}\right)^{3/2}
$$

ここで $\zeta(3/2) \simeq 2.612$ はリーマンのゼータ関数です。温度が下がると励起状態に収容できる上限 $N_{\mathrm{ex}}^{\max}(T)$ が $T^{3/2}$ で減っていきます。

$N_{\mathrm{ex}}^{\max}(T_c) = N$ となる**臨界温度** $T_c$ より低温では，励起状態に入りきらない粒子がすべてエネルギー $0$ の基底状態へなだれ込みます。これが**ボース・アインシュタイン凝縮**です。

$$
T_c = \frac{h^2}{2\pi m k_{\mathrm{B}}}\left\{\frac{N}{V\zeta(3/2)}\right\}^{2/3}
$$

$T < T_c$ では $N_{\mathrm{ex}} = N\left(\dfrac{T}{T_c}\right)^{3/2}$ となり，残りの割合が基底状態にマクロに集まります。

$$
\frac{N_0}{N} = 1 - \left(\frac{T}{T_c}\right)^{3/2}
$$

<figure class="problem-figure" markdown>
![ボース・アインシュタイン凝縮における基底状態占有率と励起状態占有率](../../assets/figures/statistical-mechanics/08_000-t1-light.svg#only-light)
![ボース・アインシュタイン凝縮における基底状態占有率と励起状態占有率](../../assets/figures/statistical-mechanics/08_000-t1-dark.svg#only-dark)
</figure>

なお2次元の自由ボース気体では状態密度が定数になるため，$\displaystyle\int_0^\infty \dfrac{d\epsilon}{e^{\beta\epsilon} - 1}$ が $\epsilon \to 0$ で発散します。そのため2次元の一様な系では有限温度でのボース・アインシュタイン凝縮は起こりません。

<div class="tb-box" data-title="ボース・アインシュタイン凝縮" markdown>
$$
\begin{aligned}
T_c &= \frac{h^2}{2\pi m k_{\mathrm{B}}}\left\{\frac{\rho}{\zeta(3/2)}\right\}^{2/3} \\
\frac{N_0}{N} &= 1 - \left(\frac{T}{T_c}\right)^{3/2}
\end{aligned}
$$

2式目は $T < T_c$ で成り立ち，$\rho = \dfrac{N}{V}$，$\zeta(3/2) \simeq 2.612$ です。
</div>

<div class="textbook-problems" markdown>
- [理想ボース気体の粒子数](08_010.md)
- [ボース・アインシュタイン凝縮](08_020.md)
- [二次元ボース気体](08_030.md)
</div>

## 光子気体とプランクの黒体放射法則

空洞の内部で壁と熱平衡にある電磁波は，角振動数 $\omega$ の光子がエネルギー $\hbar\omega$ を運ぶ**光子気体**として扱うことができます。光子はスピン $1$ のボース粒子であり，2つの偏光自由度があります。

通常の気体との決定的な違いは，光子が壁から自由に吸収・放出されて粒子数 $N$ が保存しない点です。一定の温度 $T$ と体積 $V$ のもとでヘルムホルツ自由エネルギー $F(T, V, N)$ が最小になる条件 $\left(\dfrac{\partial F}{\partial N}\right)_{T, V} = 0$ から，光子の化学ポテンシャルは厳密に **$\mu = 0$** になります。

したがって各モードの平均光子数は，ボース・アインシュタイン分布で $\mu = 0$ とおいたプランク分布になります。

$$
\langle n(\omega) \rangle = \frac{1}{e^{\beta\hbar\omega} - 1}
$$

空洞内の電磁波の状態密度は2つの偏光を含めて $D(\omega)\,d\omega = \dfrac{V\omega^2}{\pi^2 c^3}\,d\omega$ です。これに1光子のエネルギー $\hbar\omega$ と平均光子数を掛けると，単位体積あたりのエネルギー密度スペクトルである**プランクの黒体放射法則**が得られます。

$$
u(\omega)\,d\omega = \frac{\hbar}{\pi^2 c^3}\frac{\omega^3}{e^{\beta\hbar\omega} - 1}\,d\omega
$$

低振動数 $\hbar\omega \ll k_{\mathrm{B}}T$ では $e^{\beta\hbar\omega} - 1 \simeq \beta\hbar\omega$ となり古典的なレイリー・ジーンズの法則 $u(\omega) \propto \omega^2 T$ に一致します。一方，高振動数では指数関数が分母を急激に大きくするため発散せず，古典論の破綻が解消されます。

<figure class="problem-figure" markdown>
![プランクの黒体放射スペクトルと古典的レイリー・ジーンズ則の比較](../../assets/figures/statistical-mechanics/08_000-t2-light.svg#only-light)
![プランクの黒体放射スペクトルと古典的レイリー・ジーンズ則の比較](../../assets/figures/statistical-mechanics/08_000-t2-dark.svg#only-dark)
</figure>

全エネルギー密度を $x = \beta\hbar\omega$ で置換して積分すると，$\displaystyle\int_0^\infty \dfrac{x^3}{e^x - 1}\,dx = \dfrac{\pi^4}{15}$ より $u = \dfrac{\pi^2 k_{\mathrm{B}}^4}{15\hbar^3 c^3}T^4$ となり，黒体の放射エネルギーが $T^4$ に比例する**ステファン・ボルツマンの法則**が導かれます。

<div class="tb-box" data-title="プランク分布とステファン・ボルツマンの法則" markdown>
$$
\begin{aligned}
u(\omega) &= \frac{\hbar}{\pi^2 c^3}\frac{\omega^3}{e^{\beta\hbar\omega} - 1} \\
u &= \frac{\pi^2 k_{\mathrm{B}}^4}{15\hbar^3 c^3}T^4
\end{aligned}
$$

光子気体では粒子数 $N$ が保存しないため $\mu = 0$ になります。
</div>

<div class="textbook-problems" markdown>
- [光子気体と化学ポテンシャル](08_040.md)
- [プランクの黒体放射法則](08_050.md)
- [ステファン・ボルツマンの法則](08_060.md)
</div>

## フォノンと固体の熱容量

固体中の $N$ 個の原子は，つり合いの位置のまわりで3次元的に熱振動しています。古典的な等分配則によれば運動と位置の自由度がそれぞれ $3N$ 個あるため，固体の定積熱容量は温度によらず $C_V = 3Nk_{\mathrm{B}}$ の一定値になるはずです。

このデュロン・プティの法則は室温ではよく合いますが，低温では熱容量が急激に $0$ へ下がります。このずれを説明するために量子論を取り入れた模型が**アインシュタイン模型**と**デバイ模型**です。

**アインシュタイン模型**では，$3N$ 個の自由度をすべて共通の角振動数 $\omega_E$ をもつ独立な量子調和振動子とみなします。第3章で見た1振動子の熱容量を $3N$ 倍すると，高温極限 $k_{\mathrm{B}}T \gg \hbar\omega_E$ で $3Nk_{\mathrm{B}}$ に一致し，低温極限 $k_{\mathrm{B}}T \ll \hbar\omega_E$ では $e^{-\hbar\omega_E/(k_{\mathrm{B}}T)}$ で $0$ へ落ち込みます。

しかし実験で極低温の比熱を詳しく測ると，指数関数より緩やかな $T^3$ に比例して下がります。実際の固体では原子どうしがばねのように結ばれており，波長の長い集団的な音波モードが低いエネルギーで励起されやすいからです。

そこで格子振動の量子を**フォノン**という $\mu = 0$ のボース粒子として扱い，全モード数が $3N$ になる上限振動数 $\omega_D$ を設けるのが**デバイ模型**です。縦波1つと横波2つの3モードが音速 $c$ で伝わるとき，振動数 $\nu$ の状態密度は $D(\nu) = \dfrac{12\pi V}{c^3}\nu^2$ になります。

<figure class="problem-figure" markdown>
![デバイ模型におけるフォノンの状態密度と切断振動数](../../assets/figures/statistical-mechanics/08_000-t4-light.svg#only-light)
![デバイ模型におけるフォノンの状態密度と切断振動数](../../assets/figures/statistical-mechanics/08_000-t4-dark.svg#only-dark)
</figure>

全モード数 $\displaystyle\int_0^{\nu_D} D(\nu)\,d\nu = 3N$ からデバイ振動数 $\nu_D$ を決め，デバイ温度を $T_D = \dfrac{h\nu_D}{k_{\mathrm{B}}}$ と定義します。すると内部エネルギーは光子気体と同じ形の積分を上限 $x_D = \dfrac{T_D}{T}$ で止めた式になります。

$$
U = 9Nk_{\mathrm{B}}T\left(\frac{T}{T_D}\right)^3 \int_0^{T_D/T} \frac{x^3}{e^x - 1}\,dx
$$

高温 $T \gg T_D$ では $C_V \simeq 3Nk_{\mathrm{B}}$ に戻り，低温 $T \ll T_D$ では積分上限を $\infty$ と近似することができるため $U \propto T^4$ となり，熱容量が $T^3$ に比例する**デバイの $T^3$ 則** $C_V = \dfrac{12\pi^4}{5}Nk_{\mathrm{B}}\left(\dfrac{T}{T_D}\right)^3$ が導かれます。

<figure class="problem-figure" markdown>
![固体の熱容量におけるデュロン・プティ則・アインシュタイン模型・デバイ模型の比較](../../assets/figures/statistical-mechanics/08_000-t3-light.svg#only-light)
![固体の熱容量におけるデュロン・プティ則・アインシュタイン模型・デバイ模型の比較](../../assets/figures/statistical-mechanics/08_000-t3-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="デバイ模型の低温熱容量" markdown>
$$
C_V \simeq \frac{12\pi^4}{5}Nk_{\mathrm{B}}\left(\frac{T}{T_D}\right)^3
$$

上式は低温 $T \ll T_D$ での近似です。高温 $T \gg T_D$ では古典的なデュロン・プティの法則 $C_V = 3Nk_{\mathrm{B}}$ に一致します。
</div>

<div class="textbook-problems" markdown>
- [アインシュタイン模型による固体の熱容量](08_070.md)
- [デバイ模型による固体の熱容量](08_080.md)
</div>

これで古典理想気体からフェルミ気体，ボース気体まで相互作用のない系の統計力学がひと通りそろいました。続く第9章からは，**揺らぎと応答**，さらに相互作用が生み出す**相転移**の世界へ進みます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[エネルギー揺らぎ【統計力学】](../09/09_010.md){ .related__link }</li>
<li markdown>[相転移と秩序変数【統計力学】](../10/10_010.md){ .related__link }</li>
</ul>
</section>
