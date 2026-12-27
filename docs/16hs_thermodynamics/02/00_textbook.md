---
type: textbook
---

# 気体分子運動論の基本事項

第1章では，理想気体の圧力 $P$，体積 $V$，温度 $T$ を結ぶ状態方程式 $PV = nRT$ を実験法則として学びました。しかし「なぜ温度を上げると圧力が上がるのか」「なぜ同じ温度の気体は種類によらず同じ $PV/T$ をもつのか」は，マクロな変数だけを眺めていても見えてきません。

この章では，気体を多数の微小な粒子の集まりとみなし，力学の**運動量と力積**および**運動エネルギー**を用いて壁を押す圧力と絶対温度の正体をミクロな視点から導き出します。ミクロな粒子運動とマクロな内部エネルギーをつなぐこの考え方は，熱力学第一法則の根拠であり，統計力学へもそのままつながります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 熱と温度・状態方程式](../01/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 気体の圧力と分子の平均運動エネルギー

1辺の長さ $L$（体積 $V = L^3$）の立方体容器の中に，質量 $m$ の気体分子が $N$ 個入っているとします。分子どうしの衝突を無視し，壁との衝突は完全弾性衝突であると仮定します。

$x$ 軸，$y$ 軸，$z$ 軸を容器の辺に平行にとり，速度成分が $(v_x, v_y, v_z)$ の1個の分子が $x = L$ の壁に衝突するとき，壁に垂直な速度成分だけが $-v_x$ に反転します。したがって分子が1回の衝突で壁から受ける力積の大きさ（＝壁が分子から受ける力積）は $2m|v_x|$ です。この分子が反対側の壁で跳ね返って再び同じ壁に到達するまでの時間は $\Delta t = \dfrac{2L}{|v_x|}$ であるため，1個の分子が単位時間あたりに壁に与える平均の力 $\overline{f}$ は次のようになります。

$$
\overline{f} = \frac{2m|v_x|}{\Delta t} = \frac{mv_x^2}{L}
$$

<figure class="problem-figure" markdown>
![1辺Lの立方体容器の壁に弾性衝突する気体分子](../../assets/figures/hs-thermodynamics/02_000-t1-light.svg#only-light)
![1辺Lの立方体容器の壁に弾性衝突する気体分子](../../assets/figures/hs-thermodynamics/02_000-t1-dark.svg#only-dark)
</figure>

すべての $N$ 個の分子からの力を足し合わせて壁の面積 $S = L^2$ で割ると，圧力 $P = \dfrac{Nm\overline{v_x^2}}{V}$ が得られます。容器内の分子の運動に方向の偏りがない（等方性）ことから $\overline{v_x^2} = \overline{v_y^2} = \overline{v_z^2}$ であり，$v^2 = v_x^2 + v_y^2 + v_z^2$ より $\overline{v_x^2} = \dfrac{1}{3}\overline{v^2}$ となります。これを用いると，圧力 $P$ は分子の数密度 $\dfrac{N}{V}$ と2乗平均速度 $\overline{v^2}$ で次のように表されます。

$$
P = \frac{Nm\overline{v^2}}{3V}
$$

この式を $PV = nRT$（$n = \dfrac{N}{N_{\mathrm{A}}}$，$N_{\mathrm{A}}$ はアボガドロ定数）と比較すると，分子1個の平均並進運動エネルギーと絶対温度 $T$ を結ぶ基本関係が得られます。

$$
\frac{1}{2}m\overline{v^2} = \frac{3}{2}\frac{R}{N_{\mathrm{A}}}T = \frac{3}{2}k_{\mathrm{B}}T
$$

ここで $k_{\mathrm{B}} = \dfrac{R}{N_{\mathrm{A}}} \approx 1.38 \times 10^{-23}\,\mathrm{J/K}$ を**ボルツマン定数**といいます。この式から，**絶対温度 $T$ は分子1個あたりの平均並進運動エネルギーの尺度そのもの**であり，同じ温度なら分子の質量にかかわらず $\dfrac{1}{2}m\overline{v^2}$ が等しくなるため，軽い分子ほど2乗平均平方根速度 $v_{\mathrm{rms}} = \sqrt{\overline{v^2}} = \sqrt{\dfrac{3RT}{M}}$ が速くなることがわかります。

<div class="tb-box" data-title="気体の圧力と分子の平均運動エネルギー" markdown>
$$
P = \frac{Nm\overline{v^2}}{3V}, \qquad \frac{1}{2}m\overline{v^2} = \frac{3}{2}k_{\mathrm{B}}T, \qquad v_{\mathrm{rms}} = \sqrt{\frac{3k_{\mathrm{B}}T}{m}} = \sqrt{\frac{3RT}{M}}
$$

圧力は単位体積あたりの並進運動エネルギーに比例し，分子の平均並進運動エネルギーは絶対温度 $T$ のみによって定まります。
</div>

<aside class="rigor-note" data-summary="マクスウェル・ボルツマンの速度分布とエフュージョンの精密な係数" markdown>
ここでの導出では「壁との衝突で他分子とぶつからない」と仮定しましたが，実際には分子どうしが互いに衝突して速度を交換し合い，温度 $T$ における平衡分布である**マクスウェル・ボルツマン分布**へと落ち着きます。速さ $v$ をもつ確率密度は次の式で表されます。

$$
f(v) = 4\pi\left(\frac{m}{2\pi k_{\mathrm{B}}T}\right)^{3/2} v^2 \exp\!\left(-\frac{mv^2}{2k_{\mathrm{B}}T}\right)
$$

この分布を用いても各速度成分の分散 $\overline{v_x^2} = \dfrac{k_{\mathrm{B}}T}{m}$ から $P = \dfrac{Nm\overline{v^2}}{3V}$ が厳密に再現されるだけでなく，平均の速さ $\overline{v} = \sqrt{\dfrac{8k_{\mathrm{B}}T}{\pi m}}$ や最確速さ $v_{\mathrm{p}} = \sqrt{\dfrac{2k_{\mathrm{B}}T}{m}}$ との違い，壁の微小な穴から単位時間に飛び出す分子数 $\dfrac{1}{4}\dfrac{N}{V}\overline{v}A$ も正確に計算することができます。
</aside>

<div class="textbook-problems" markdown>
- [1個の分子が壁に与える力積](02_010.md)
- [気体の圧力と二乗平均速度](02_020.md)
- [絶対温度と分子の平均運動エネルギー](02_030.md)
- [二乗平均平方根速度の比較](02_040.md)
- [細い穴からの気体の流出とエフュージョン](02_080.md)
</div>

## 自由度・等分配則と理想気体の内部エネルギー

分子間に相互作用が働かない理想気体では，系全体のエネルギーは各分子がもつ運動エネルギーの総和になります。このエネルギーを気体の**内部エネルギー** $U$ といいます。

単原子分子理想気体（$\mathrm{He}$，$\mathrm{Ar}$ など）の運動エネルギーは3方向の並進運動のみであるため，$N = nN_{\mathrm{A}}$ 個の分子を足し合わせると内部エネルギーは絶対温度 $T$ だけの関数になります。

$$
U = N \cdot \frac{1}{2}m\overline{v^2} = \frac{3}{2}nRT
$$

一方，2つの原子が結びついた二原子分子理想気体（$\mathrm{N_2}$，$\mathrm{O_2}$ など）は，重心の並進運動（3つの自由度）に加えて分子軸に垂直な2つの軸まわりの回転運動（2つの自由度）ももつため，合計5つの自由度が温度 $T$ で励起されます。運動エネルギーの式において独立な2乗項（1自由度）あたり $\dfrac{1}{2}k_{\mathrm{B}}T$（1モルあたり $\dfrac{1}{2}RT$）が分配されるという**エネルギー等分配則**により，二原子分子の内部エネルギーは常温付近で $U = \dfrac{5}{2}nRT$ になります。

<figure class="problem-figure" markdown>
![温度T1とT2におけるマクスウェル速度分布の比較](../../assets/figures/hs-thermodynamics/02_000-t2-light.svg#only-light)
![温度T1とT2におけるマクスウェル速度分布の比較](../../assets/figures/hs-thermodynamics/02_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="理想気体の内部エネルギー" markdown>
$$
U = \frac{f}{2}nRT
$$

理想気体の内部エネルギー $U$ は圧力や体積によらず，物質量 $n$ と絶対温度 $T$ だけで決まります。並進運動のみをもつ単原子分子では自由度が $f = 3$（$U = \dfrac{3}{2}nRT$），並進と回転をもつ二原子分子では常温付近で $f = 5$（$U = \dfrac{5}{2}nRT$）となります。
</div>

<aside class="rigor-note" data-summary="エネルギー等分配則の根拠と量子力学による自由度の凍結" markdown>
古典統計力学のカノニカル分布において，ハミルトニアンが $H = \alpha q^2 + H'$ のようにある変数 $q$（または運動量 $p$）の2次形式を含んでいるとき，ガウス積分 $\displaystyle\int_{-\infty}^{\infty} \alpha q^2 e^{-\alpha q^2 / k_{\mathrm{B}}T}\,dq \Big/ \displaystyle\int_{-\infty}^{\infty} e^{-\alpha q^2 / k_{\mathrm{B}}T}\,dq = \dfrac{1}{2}k_{\mathrm{B}}T$ が成り立ちます。これがエネルギー等分配則であり，並進3自由度に加えて直線分子の回転2自由度がそれぞれ $\dfrac{1}{2}k_{\mathrm{B}}T$ を担います。

しかし実際の二原子分子では，低温（数十 $\mathrm{K}$ 以下）になると回転のエネルギー準位間隔が $k_{\mathrm{B}}T$ より大きくなって回転自由度が凍結し，比熱は単原子分子と同じ $\dfrac{3}{2}R$ に下がります。逆に数千 $\mathrm{K}$ 以上の高温になると分子内の振動自由度（運動エネルギーと位置エネルギーで2自由度分）が励起され，$U = \dfrac{7}{2}nRT$ へと段階的に変化します。
</aside>

<div class="textbook-problems" markdown>
- [単原子分子理想気体の内部エネルギー](02_050.md)
- [二原子分子の自由度と内部エネルギー](02_060.md)
- [動くピストンとの衝突と断熱変化](02_070.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[理想気体の内部エネルギー【熱力学】](../../03thermodynamics/02/02_020.md){ .related__link }</li>
<li markdown>[多原子分子気体の比熱【熱力学】](../../03thermodynamics/02/02_050.md){ .related__link }</li>
<li markdown>[古典極限と等分配則【統計力学】](../../05statistical_mechanics/03/03_070.md){ .related__link }</li>
<li markdown>[マクスウェル速度分布【統計力学】](../../05statistical_mechanics/05/05_030.md){ .related__link }</li>
<li markdown>[平均速度・最確速度・二乗平均平方根速度【統計力学】](../../05statistical_mechanics/05/05_040.md){ .related__link }</li>
</ul>
</section>
