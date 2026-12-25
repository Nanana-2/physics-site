---
type: textbook
---

# 格子比熱と熱伝導の基本事項

第4章では，結晶中の格子振動を独立な調和振動子の集まりである**フォノン**として量子化しました。では，このフォノンの描像を使うと，結晶が熱をどれだけ蓄えるか，温めたときにどれだけ膨張するか，そして熱をどの速さで伝えるかはどこまで説明できるでしょうか。

この章ではまず，比熱について古典極限のデュロン・プティの法則からアインシュタイン模型，デバイ模型へと進み，低温の $T^3$ 則が音響モードの状態密度から決まることを確かめます。さらに後半では，純粋な調和ポテンシャルの枠内では熱膨張もフォノンどうしの散乱も起きないことに着目し，3次の非調和性とウムクラップ過程から熱膨張と熱伝導率の温度変化を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[一次元単原子鎖の分散関係【物性物理学】](../04/04_010.md){ .related__link }</li>
<li markdown>[フォノンの状態密度【物性物理学】](../04/04_030.md){ .related__link }</li>
<li markdown>[調和振動子の平均エネルギーと固体の比熱【統計力学】](../../05statistical_mechanics/03/03_040.md){ .related__link }</li>
</ul>
</section>

## 格子比熱：古典極限からアインシュタイン・デバイ模型へ

$N$ 個の原子からなる結晶の格子振動は，調和近似の範囲で $3N$ 個の独立な1次元調和振動子の和に分解されます。古典統計力学では振動数 $\omega$ によらず1個の調和振動子の平均エネルギーが $k_{\mathrm{B}}T$ になるため，定積比熱は温度によらない一定値になります。

$$
C_V = 3Nk_{\mathrm{B}}
$$

これを**デュロン・プティの法則**といいます。しかし室温より低温へ冷やすと実際の結晶の比熱は 0 に向かって下がっていくため，量子力学を取り入れる必要があります。

振動子を量子化すると，各振動子の熱エネルギーの平均はプランク分布 $\dfrac{\hbar\omega}{e^{\hbar\omega/(k_{\mathrm{B}}T)} - 1}$ で与えられます。すべての原子が同じ振動数 $\omega_{\mathrm{E}}$ で独立に振動するとみなす**アインシュタイン模型**では，1つの振動数だけを残して $3N$ 倍することで比熱が低温で急激に減る様子を捉えることができます。ただし温度 $\Theta_{\mathrm{E}} = \hbar\omega_{\mathrm{E}}/k_{\mathrm{B}}$ よりずっと低い温度では $C_V \propto e^{-\Theta_{\mathrm{E}}/T}$ と指数関数的に減るため，実測の $T^3$ に比例する緩やかな減り方とは合いません。

このずれは，アインシュタイン模型に波長が長く振動数の低い音響モードが含まれていないためです。そこで第4章で求めた3次元音響波の状態密度 $D(\omega) = \dfrac{9N\omega^2}{\omega_{\mathrm{D}}^{\,3}}$ を導入して上限のデバイ振動数 $\omega_{\mathrm{D}}$ まで積分するモデルが**デバイ模型**です。

<figure class="problem-figure" markdown>
![デバイ模型とアインシュタイン模型の格子比熱の比較](../../assets/figures/solid-state/05_000-t1-light.svg#only-light)
![デバイ模型とアインシュタイン模型の格子比熱の比較](../../assets/figures/solid-state/05_000-t1-dark.svg#only-dark)
</figure>

低温 $T \ll \Theta_{\mathrm{D}}$ では熱エネルギー $k_{\mathrm{B}}T$ 程度で励起できるモードだけが寄与し，その割合が $(T/\Theta_{\mathrm{D}})^3$ に比例するため，比熱は**デバイの $T^3$ 則**に従います。逆に高温 $T \gg \Theta_{\mathrm{D}}$ ではすべてのモードが励起され，古典極限の $3Nk_{\mathrm{B}}$ へ滑らかに近づきます。

<div class="tb-box" data-title="格子比熱の代表的な模型" markdown>
$x = \Theta_{\mathrm{E}}/T$，$\Theta_{\mathrm{D}} = \hbar\omega_{\mathrm{D}}/k_{\mathrm{B}}$ とおくと，各模型の定積比熱は次の式で表されます。

$$
\begin{aligned}
C_V^{\mathrm{DP}} &= 3Nk_{\mathrm{B}} \\
C_V^{\mathrm{E}} &= 3Nk_{\mathrm{B}}\frac{x^2 e^x}{(e^x - 1)^2} \\
C_V^{\mathrm{D}} &\approx \frac{12\pi^4}{5}Nk_{\mathrm{B}}\left(\frac{T}{\Theta_{\mathrm{D}}}\right)^3
\end{aligned}
$$

ただし $C_V^{\mathrm{D}}$ の表式は $T \ll \Theta_{\mathrm{D}}$ の低温極限です。$d$ 次元結晶で線形分散 $\omega = vk$ をとるときは状態密度が $\omega^{d-1}$ に比例し，低温比熱は $T^d$ に比例します。
</div>

<div class="textbook-problems" markdown>
- [デュロン・プティの法則](05_010.md)
- [アインシュタイン模型](05_020.md)
- [デバイ模型と T^3 則](05_030.md)
- [低次元系の比熱](05_060.md)
</div>

## 調和近似の限界と非調和性：熱膨張

前節の調和近似だけでは説明できない現象が2つあります。1つは結晶の**熱膨張**であり，もう1つは有限の**熱伝導率**です。

対ポテンシャルを平衡点 $r = a$ のまわりで2次まで展開した調和ポテンシャル $V(x) = \dfrac{1}{2}Kx^2$ は左右対称なので，どれだけ温度を上げて激しく振動させても変位の熱平均 $\langle x\rangle$ は 0 のまま変わりません。さらに体積 $V$ を変えてもばね定数や角振動数 $\omega_s$ が変化しないため，格子振動から体積を押し広げる圧力は生じません。

そこでポテンシャルの3次の非調和項 $\dfrac{c}{6}x^3$ を取り入れます。通常の結合ポテンシャルでは原子間が縮む側の反発が急で伸びる側が緩やかなため $c = \varphi'''(a) < 0$ となり，温度が上がるにつれて平均位置が外側へずれて $\langle x\rangle \propto T$ の熱膨張が起こります。

同じ3次の非調和性によって，体積 $V$ が増えると振動数 $\omega_s$ が下がります。その変化の度合いを表す無次元量が**グリュナイゼン定数**です。

$$
\gamma_{\mathrm{G}} = -\frac{d\ln\omega_s}{d\ln V}
$$

ヘルムホルツ自由エネルギーを体積で微分すると，格子振動が結晶を押し広げる熱圧力 $\gamma_{\mathrm{G}}E_{\mathrm{vib}}/V$ が現れます。静的体積弾性率 $B_0$ を使って釣り合いを求めると，体膨張係数 $\alpha_V$ は定積比熱 $C_V$ に比例する**グリュナイゼンの関係式**になります。

$$
\alpha_V = \frac{\gamma_{\mathrm{G}} C_V}{B_0 V_0}
$$

この式から低温で $C_V \propto T^3$ とともに熱膨張係数も $T^3$ に比例して 0 へ近づくことがわかります。

<div class="textbook-problems" markdown>
- [熱膨張とグリュナイゼン定数](05_040.md)
- [非調和性とグリュナイゼン定数](05_045.md)
</div>

## フォノンによる熱伝導とウムクラップ過程

絶縁体の結晶で熱を運ぶ主役はフォノンです。フォノンを速さ $v$，単位体積あたりの熱容量 $c$，平均自由行程 $\ell = v\tau$ をもつ粒子気体とみなして温度勾配に沿った熱流を計算すると，熱伝導率 $\kappa$ は次の形になります。

$$
\kappa = \frac{1}{3}cv\ell
$$

ここでも3次の非調和性が重要な役割を果たします。純粋な調和近似では異なる基準モードどうしが互いに影響を及ぼさないため，フォノンは散乱されずに端から端まで素通りしてしまいます。非調和項が入ることで初めて2つのフォノンが合体したり1つが分裂したりする衝突が起き，有限の平均自由行程 $\ell$ が定まります。

ただし，すべてのフォノン衝突が熱の流れを邪魔するわけではありません。下の図の (a) のように衝突前後の波数の和 $k_1 + k_2 = k_3$ が第1ブリルアンゾーンの内部にとどまる**正常過程**では，結晶運動量の総和が保たれるため熱流そのものは減衰しません。これに対して (b) のように和がゾーンの外に出て逆格子ベクトル $\boldsymbol{G} \neq \boldsymbol{0}$ だけ折り返される**ウムクラップ過程**では，波数の向きが反転して熱抵抗が生じます。

<figure class="problem-figure" markdown>
![正常過程とウムクラップ過程における波数の変化](../../assets/figures/solid-state/05_000-t2-light.svg#only-light)
![正常過程とウムクラップ過程における波数の変化](../../assets/figures/solid-state/05_000-t2-dark.svg#only-dark)
</figure>

その結果，絶縁体結晶の熱伝導率 $\kappa(T)$ は下の図のように温度によって3つの領域に分かれます。極低温ではウムクラップ過程に必要な高いエネルギーのフォノンが激減するため平均自由行程は試料の太さ $D$ で抑えられ，$\kappa \propto c \propto T^3$ で増加します。少し温度が上がるとウムクラップ過程が $\ell_{\mathrm{U}} \propto e^{\Theta_{\mathrm{D}}/(2T)}$ の形で急に強まり，さらに高温 $T \gg \Theta_{\mathrm{D}}$ ではフォノン数 $\langle n\rangle \propto T$ に反比例して $\ell \propto 1/T$ となるため，熱伝導率は極大をとったあと $1/T$ に従って下がっていきます。

<figure class="problem-figure" markdown>
![絶縁体結晶におけるフォノン熱伝導率の温度変化](../../assets/figures/solid-state/05_000-t3-light.svg#only-light)
![絶縁体結晶におけるフォノン熱伝導率の温度変化](../../assets/figures/solid-state/05_000-t3-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="非調和性による熱膨張とフォノン熱伝導" markdown>
$$
\begin{aligned}
\gamma_{\mathrm{G}} &= -\frac{d\ln\omega_s}{d\ln V} \\
\alpha_V &= \frac{\gamma_{\mathrm{G}} C_V}{B_0 V_0} \\
\kappa &= \frac{1}{3}cv\ell
\end{aligned}
$$

- 低温では試料境界による散乱で $\ell \approx D$ となり，$\kappa \propto T^3$ です。
- ウムクラップ過程が効き始める温度域では $\ell_{\mathrm{U}} \propto e^{\Theta_{\mathrm{D}}/(2T)}$ に従い，高温 $T \gg \Theta_{\mathrm{D}}$ では $\kappa \propto 1/T$ です。
</div>

<div class="textbook-problems" markdown>
- [フォノンによる熱伝導](05_050.md)
- [低温の熱伝導とウムクラップ過程](05_055.md)
</div>

これで結晶格子の静的な構造から振動と熱的性質までを一通り扱い終えました。続く第6章では金属の中の自由電子へ目を移し，電子が低温の比熱や電気伝導・熱伝導にどのように関わるかを調べていきます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第4章 フォノンの状態密度【物性物理学】](../04/04_030.md){ .related__link }</li>
<li markdown>[第6章 電子比熱とゾンマーフェルト展開【物性物理学】](../06/06_030.md){ .related__link }</li>
<li markdown>[第6章 金属の比熱：電子とフォノンの分離【物性物理学】](../06/06_070.md){ .related__link }</li>
</ul>
</section>
