---
type: textbook
---

# ポテンシャル障壁とトンネル効果の基本事項

第3章では，ポテンシャルの谷に閉じ込められた束縛状態を扱い，境界条件によってエネルギーが飛び飛びの値に量子化される仕組みを見ました。

では，粒子のエネルギーが遠くのポテンシャルより高く，粒子が無限遠から飛んできて別の場所へ飛び去る状況ではどうなるでしょうか。遠くでも波動関数が発散せずに振動し続けられるため，エネルギーは連続な値をとれるようになり，問題は**散乱問題**に変わります。

この章ではまず**確率流密度**をものさしにして反射率と透過率を定義し，ステップや障壁の境界接続から**トンネル効果**と**共鳴透過**を導きます。後半では滑らかな障壁に対する **WKB 近似**と，障壁を周期的に並べた結晶での**エネルギーバンド**形成まで追っていきます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 波動関数とシュレーディンガー方程式](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第3章 1次元束縛問題](../03/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 散乱状態と確率流密度による反射・透過

無限遠から飛んでくる粒子を表す平面波 $\psi(x) = A e^{ikx}$ は，全空間で確率密度が $|\psi(x)|^2 = |A|^2$ と一定になります。そのため全空間での積分 $\int_{-\infty}^{\infty} |\psi(x)|^2\,dx$ は発散してしまい，束縛状態のような確率 $1$ の規格化が使えません。

そこで散乱状態では，粒子がどこにいるかという静止した存在確率ではなく，単位時間あたりにその場所を通過する確率の流量を比べます。ここで登場するのが第1章で導いた**確率流密度**です。

$$
J(x) = \frac{\hbar}{2mi}\left(\psi^*\frac{d\psi}{dx} - \frac{d\psi^*}{dx}\psi\right)
$$

実際に右向きに進む平面波 $\psi(x) = A e^{ikx}$ を代入して計算してみます。$\dfrac{d\psi}{dx} = ik A e^{ikx}$，$\dfrac{d\psi^*}{dx} = -ik A^* e^{-ikx}$ となるため

$$
\begin{aligned}
J &= \frac{\hbar}{2mi}\Bigl(A^* e^{-ikx}(ik A e^{ikx}) - (-ik A^* e^{-ikx})A e^{ikx}\Bigr) \\
&= \frac{\hbar k}{m}|A|^2
\end{aligned}
$$

が得られます。

ここで $\dfrac{\hbar k}{m} = \dfrac{p}{m} = v$ は粒子の速さにあたります。つまり確率流密度は確率密度 $|A|^2$ と速さ $v$ の積になっており，まさに単位時間に断面を通り抜ける確率の流れを表しています。

では左側の領域 I で入射波と反射波が重なり $\psi_{\mathrm{I}}(x) = A e^{ik_1 x} + B e^{-ik_1 x}$ となっているときはどうなるでしょうか。そのまま $J$ に代入すると，入射波と反射波の交差項 $A^*B$ と $B^*A$ がちょうど打ち消し合って消えます。

$$
J_{\mathrm{I}} = \frac{\hbar k_1}{m}\left(|A|^2 - |B|^2\right)
$$

右側の領域 II に透過波 $\psi_{\mathrm{II}}(x) = C e^{ik_2 x}$ だけが進むとすれば，右側の確率流密度は $J_{\mathrm{II}} = \dfrac{\hbar k_2}{m}|C|^2$ です。定常状態では時間変化 $\dfrac{\partial\rho}{\partial t} = 0$ のため連続の式 $\dfrac{\partial J}{\partial x} = 0$ が成り立ち，左から来た正味の流れと右へ抜ける流れが等しくなります。

$$
\frac{\hbar k_1}{m}\left(|A|^2 - |B|^2\right) = \frac{\hbar k_2}{m}|C|^2
$$

この保存則の両辺を入射波の流れ $J_{\mathrm{inc}} = \dfrac{\hbar k_1}{m}|A|^2$ で割ると，**反射率** $R$ と**透過率** $T$ が自然に定義できます。

$$
\begin{aligned}
R &= \frac{|J_{\mathrm{ref}}|}{J_{\mathrm{inc}}} = \frac{|B|^2}{|A|^2} \\
T &= \frac{J_{\mathrm{trans}}}{J_{\mathrm{inc}}} = \frac{k_2}{k_1}\frac{|C|^2}{|A|^2}
\end{aligned}
$$

透過率 $T$ に速さの比 $k_2/k_1$ が掛かるのは，左右でポテンシャルの高さが違うと波の進む速さが変わるためです。この定義により $R + T = 1$ がつねに保証されます。

最も簡単な例として，境界 $x = 0$ で高さ $V_0$ へ上がる**ポテンシャルステップ**に入射エネルギー $E > V_0$ で入る場合を解いてみます。$x = 0$ で $\psi$ と $\psi'$ をつなぐと $A + B = C$ および $k_1(A - B) = k_2 C$ となり，反射率と透過率は

$$
\begin{aligned}
R &= \left(\frac{k_1 - k_2}{k_1 + k_2}\right)^2 \\
T &= \frac{4k_1 k_2}{(k_1 + k_2)^2}
\end{aligned}
$$

と求まります。

古典力学なら $E > V_0$ の粒子は $100\%$ 段差を越えて進みます。ところが量子力学では，波数が $k_1$ から $k_2$ へ急に変わる境界で必ず一部の波が跳ね返されます。

## 障壁のトンネル効果と共鳴透過

次に，幅 $a$・高さ $V_0 > 0$ の長方形の**ポテンシャル障壁**へ，壁より低いエネルギー $0 < E < V_0$ の粒子を入射させる場面を考えます。古典力学なら運動エネルギーが壁の高さに届かないため，$100\%$ 手前で跳ね返されます。

領域 I の $x < 0$，領域 II の $0 \le x \le a$，領域 III の $x > a$ における波動関数は

$$
\begin{aligned}
\psi_{\mathrm{I}}(x) &= A e^{ikx} + B e^{-ikx} \\
\psi_{\mathrm{II}}(x) &= C e^{-\kappa x} + D e^{\kappa x} \\
\psi_{\mathrm{III}}(x) &= F e^{ikx}
\end{aligned}
$$

とおくことができます。

ここで波数と減衰率はそれぞれ $k = \sqrt{\dfrac{2mE}{\hbar^2}}$，$\kappa = \sqrt{\dfrac{2m(V_0 - E)}{\hbar^2}}$ です。

<figure class="problem-figure" markdown>
![ポテンシャル障壁における波の反射・減衰とトンネル効果](../../assets/figures/quantum-mechanics/04_000-t1-light.svg#only-light)
![ポテンシャル障壁における波の反射・減衰とトンネル効果](../../assets/figures/quantum-mechanics/04_000-t1-dark.svg#only-dark)
</figure>

注意したいのは，領域 II の解で $e^{-\kappa x}$ だけでなく増加する指数項 $e^{\kappa x}$ も残すことです。領域 II は幅 $a$ の有限な区間であって無限遠を含まないため $e^{\kappa x}$ は発散せず，右端 $x = a$ で透過波とつなぐために不可欠な成分になります。

境界 $x = 0$ と $x = a$ で波動関数とその微分を連続につないだ4本の式を連立して解くと，左右の波数がともに $k$ であることから透過率 $T = |F|^2/|A|^2$ が厳密に求まります。

$$
T = \left[1 + \frac{V_0^2}{4E(V_0 - E)}\sinh^2(\kappa a)\right]^{-1}
$$

壁の高さよりエネルギーが低くても $T > 0$ となり，粒子が壁をすり抜けて向こう側へ現れます。この現象が**トンネル効果**です。

障壁が十分に厚くて $\kappa a \gg 1$ を満たすときは，$\sinh(\kappa a) \simeq \dfrac{1}{2}e^{\kappa a}$ と近似できるため，分母の $1$ を無視して指数関数的減衰の式が得られます。

$$
T \approx \frac{16 k^2 \kappa^2}{(k^2 + \kappa^2)^2} e^{-2\kappa a}
$$

透過率は指数因子 $e^{-2\kappa a}$ によって支配されるため，壁の幅 $a$ や高さの差 $V_0 - E$，粒子の質量 $m$ が大きくなるほど急激に通りにくくなります。

<aside class="rigor-note" data-summary="厚い障壁 κa >> 1 での近似的な連立解法を見る" markdown>
$\kappa a \gg 1$ のときは左端 $x = 0$ から右端へ向かう間に $e^{-\kappa x}$ が大きく減衰するため，右端からの反射に対応する成分 $D$ は $x = 0$ では $C$ に比べて無視できるほど小さくなります。

そこで $x = 0$ の条件では $D \approx 0$ とおいて $A + B \approx C$ および $ik(A - B) \approx -\kappa C$ から $C \approx \dfrac{2ik}{ik - \kappa}A$ を得ます。

一方，右端 $x = a$ では $C e^{-\kappa a}$ と $D e^{\kappa a}$ が同程度の大きさになるため両方を残して接続すると $F e^{ika} \approx \dfrac{2\kappa}{\kappa - ik} C e^{-\kappa a}$ が得られ，2つを掛け合わせて上式の $T$ が導かれます。
</aside>

一方，ポテンシャルが深さ $V_0$ の井戸 $V = -V_0$ で $E > 0$ のときは，領域 II の波動関数も波数 $q = \sqrt{\dfrac{2m(E + V_0)}{\hbar^2}}$ で振動します。

境界接続の式では先ほどの $\kappa$ が $-iq$ に置き換わり，透過率の $\sinh(\kappa a)$ が $\sin(qa)$ に変わります。その結果，井戸の幅に半波長の整数倍がぴったり収まる $qa = n\pi$ のエネルギーでは $\sin(qa) = 0$ となって $T = 1$ に達します。

入口と出口の壁で反射された波どうしが逆位相で打ち消し合うこの現象を**共鳴透過**と呼びます。

<div class="tb-box" data-title="確率流密度による反射・透過とトンネル因子" markdown>
$$
\begin{aligned}
R &= \frac{|B|^2}{|A|^2} \\
T &= \frac{k_2}{k_1}\frac{|C|^2}{|A|^2} \\
T_{\mathrm{tunnel}} &\approx \frac{16k^2\kappa^2}{(k^2+\kappa^2)^2}e^{-2\kappa a}
\end{aligned}
$$

障壁が厚いときは指数因子 $e^{-2\kappa a}$ が透過確率の大きさをほぼ決めます。
</div>

ステップと障壁での境界接続，共鳴透過の条件，確率流密度による透過係数の定義は次の4題で実際に計算して身につけます。

<div class="textbook-problems" markdown>
- [ポテンシャルステップでの反射と透過](04_010.md)
- [有限ポテンシャル障壁とトンネル効果](04_020.md)
- [共鳴透過](04_030.md)
- [確率流密度と透過係数](04_040.md)
</div>

## WKB 近似と周期ポテンシャルのエネルギーバンド

ここまでは形が平らな長方形の障壁を扱いましたが，現実のポテンシャル障壁は位置によって滑らかに形が変わります。たとえば原子核の**アルファ崩壊**では，$\alpha$ 粒子の前にクーロン反発力 $V(r) \propto 1/r$ の緩やかな斜面が壁になります。

このような滑らかな障壁を見積もる手法が **WKB 近似**です。$V(x) > E$ となる古典的な禁制領域 $x_1 < x < x_2$ を，幅 $dx$ のごく薄い長方形障壁の集まりに分割して考えます。

<figure class="problem-figure" markdown>
![滑らかなポテンシャル障壁と古典的転回点 x1, x2](../../assets/figures/quantum-mechanics/04_000-t2-light.svg#only-light)
![滑らかなポテンシャル障壁と古典的転回点 x1, x2](../../assets/figures/quantum-mechanics/04_000-t2-dark.svg#only-dark)
</figure>

各位置 $x$ における局所的な減衰率を $\kappa(x) = \dfrac{\sqrt{2m[V(x) - E]}}{\hbar}$ とおきます。おおまかには，微小区間 $dx$ を通過するたびに透過確率に因子 $e^{-2\kappa(x)\,dx}$ が掛かると考えることができます。それらを転回点 $x_1$ から $x_2$ まで掛け合わせた積が指数の積分になり，透過確率の公式

$$
T \approx \exp\left(-\frac{2}{\hbar}\int_{x_1}^{x_2} \sqrt{2m[V(x) - E]}\,dx\right)
$$

が得られます。

アルファ崩壊では脱出点 $V(r_c) = E$ までこの積分を計算することで，崩壊エネルギー $E$ がわずかに変わるだけで原子核の寿命が何桁も変わる現象を説明できます。

最後に，障壁を1つではなく結晶の中の原子列のように周期 $L = a + b$ で無限に繰り返した系を考えます。

第3章の二重井戸では2個の井戸がトンネル効果で結びつくことでエネルギー準位が2本に分かれました。もし井戸が結晶のように無数に並べば，準位は無数に分裂して連続したエネルギーの帯になります。

周期ポテンシャル $V(x + L) = V(x)$ のもとでは**ブロッホの定理**により，固有関数は結晶波数 $k$ を使って $\psi(x + L) = e^{ikL}\psi(x)$ の関係を満たします。この周期条件のおかげで，無限に続く結晶全体を1周期分だけの境界接続にまとめられます。

幅 $a$ で $V = 0$ の井戸と幅 $b$ で $V = V_0$ の障壁を並べた**クローニッヒ・ペニー模型**を考えます。$b \to 0,\ V_0 \to \infty$ かつ積 $V_0 b$ 一定の極限をとると，解が存在する条件は

$$
P\frac{\sin(\alpha a)}{\alpha a} + \cos(\alpha a) = \cos(kL)
$$

の1本にまとまります。

ここで $P = \dfrac{maV_0 b}{\hbar^2}$ は障壁の強さを表す無次元定数，$\alpha = \sqrt{\dfrac{2mE}{\hbar^2}}$ です。

<figure class="problem-figure" markdown>
![クローニッヒ・ペニー模型におけるエネルギーバンドとバンドギャップ](../../assets/figures/quantum-mechanics/04_000-t3-light.svg#only-light)
![クローニッヒ・ペニー模型におけるエネルギーバンドとバンドギャップ](../../assets/figures/quantum-mechanics/04_000-t3-dark.svg#only-dark)
</figure>

結晶全体を自由に広がる波が存在するには結晶波数 $k$ が実数でなければならず，右辺は $-1 \le \cos(kL) \le 1$ に限られます。したがって左辺のグラフが $[-1, +1]$ の帯の中に収まる区間だけが許される**エネルギーバンド**となり，この範囲を外れる領域は電子が存在できない**バンドギャップ**になります。

<div class="tb-box" data-title="WKB 近似と周期ポテンシャルのバンド条件" markdown>
$$
\begin{aligned}
T &\approx \exp\left(-\frac{2}{\hbar}\int_{x_1}^{x_2} \sqrt{2m[V(x) - E]}\,dx\right) \\
\psi(x + L) &= e^{ikL}\psi(x) \\
P\frac{\sin(\alpha a)}{\alpha a} + \cos(\alpha a) &= \cos(kL)
\end{aligned}
$$

右辺の条件 $|\cos(kL)| \le 1$ によって許容帯と禁制帯の交互の並びが生まれます。
</div>

WKB 近似の応用や周期ポテンシャルのバンド計算は，次の3題で取り組みます。

<div class="textbook-problems" markdown>
- [WKB近似によるトンネル確率](04_050.md)
- [アルファ崩壊のトンネル模型](04_060.md)
- [クローニッヒ・ペニー模型とエネルギーバンド](04_070.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第3章 1次元束縛問題](../03/00_textbook.md){ .related__link }</li>
<li markdown>[井戸型ポテンシャルの散乱長【量子力学・総合問題】](../17/17_930.md){ .related__link }</li>
<li markdown>[東大理物 令和8年度 第1問：1次元周期ポテンシャル【院試過去問】](../../pastexam/todai-ributsu/R8_1.md){ .related__link }</li>
</ul>
</section>
