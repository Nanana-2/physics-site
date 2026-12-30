---
type: textbook
---

# フーリエ変換の応用の基本事項

フーリエ変換が物理学と工学でこれほど重用されるのは，微分方程式が波数空間では単純な掛け算や1階の式へ姿を変えるだけでなく，光の回折パターンや時間信号のサンプリングといった物理現象そのものがフーリエ変換の構造をとるからです。

この章では，強制振動・熱伝導方程式・ポアソン方程式のグリーン関数という微分方程式への応用を数式で追いかけ，続いて光学のフラウンホーファー回折と信号処理のサンプリング定理におけるフーリエ変換の役割を学びます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第3章 フーリエ変換の基本事項【積分変換】](../03/00_textbook.md){ .related__link }</li>
<li markdown>[2階線形常微分方程式の基本事項【微分方程式】](../../08differential_equations/02/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 微分方程式とグリーン関数

時間に関する定数係数の線形微分方程式，たとえば外力 $f(t)$ を受ける減衰振動子の運動方程式を時刻についてフーリエ変換すると，時間微分 $d/dt$ が $i\omega$ の掛け算に置き換わります。

$$
m\frac{d^2x}{dt^2} + \gamma\frac{dx}{dt} + kx = f(t)
$$

$$
\left(-m\omega^2 + i\gamma\omega + k\right)\tilde{x}(\omega) = \tilde{f}(\omega)
$$

ここから，外力の各周波数成分に対する応答の比 $\chi(\omega) = 1/(-m\omega^2 + i\gamma\omega + k)$ を求め，逆変換または畳み込みを行うことで非周期的な任意の外力に対する解が得られます。

空間変数をフーリエ変換する方法は偏微分方程式でも同じように働きます。無限領域の熱伝導方程式 $\partial_t u = D\,\partial_x^2 u$ を $x$ についてフーリエ変換すると，空間2階微分が $-k^2$ になり，波数 $k$ ごとに独立な1階の常微分方程式へ分解されます。

$$
\frac{d\tilde{u}(k, t)}{dt} = -D k^2 \tilde{u}(k, t)
$$

$$
\tilde{u}(k, t) = \tilde{u}(k, 0)e^{-Dk^2 t}
$$

ガウス関数のフーリエ逆変換と畳み込み定理を組み合わせると，初期温度分布 $u(x, 0)$ に対する時刻 $t > 0$ の解が熱核 $G(x, t)$ を用いて

$$
G(x, t) = \frac{1}{\sqrt{4\pi D t}}\exp\!\left(-\frac{x^2}{4Dt}\right)
$$

と明示的に書き下すことができます。

$$
u(x, t) = \int_{-\infty}^{\infty} G(x - x', t)u(x', 0)\,dx'
$$

<figure class="problem-figure" markdown>
![熱核のガウス分布が時間経過とともに広がる様子を示す図](../../assets/figures/integral-transforms/04_000-t1-light.svg#only-light)
![熱核のガウス分布が時間経過とともに広がる様子を示す図](../../assets/figures/integral-transforms/04_000-t1-dark.svg#only-dark)
</figure>

図のように，時刻 $t = 0$ で1点に局在した熱は時間とともにガウス分布の幅 $\sqrt{2Dt}$ を広げながら滑らかに拡散していきます。

同様に，3次元のポアソン方程式 $-\nabla^2 G(\boldsymbol{r}) = \delta(\boldsymbol{r})$ の解である**グリーン関数**も，3次元フーリエ変換をとると $\nabla^2 \to -|\boldsymbol{k}|^2$ によって像空間の代数式がすぐ求まります。

$$
|\boldsymbol{k}|^2 \tilde{G}(\boldsymbol{k}) = 1 \implies \tilde{G}(\boldsymbol{k}) = \frac{1}{|\boldsymbol{k}|^2}
$$

$$
G(\boldsymbol{r}) = \frac{1}{(2\pi)^3}\int \frac{e^{i\boldsymbol{k}\cdot\boldsymbol{r}}}{|\boldsymbol{k}|^2}\,d^3k = \frac{1}{4\pi r}
$$

波数空間での割り算を実空間へ逆変換するだけで，点源が作る逆距離ポテンシャルが現れます。

<div class="tb-box" data-title="フーリエ変換による方程式解法の流れ" markdown>
1. 方程式と初期条件をフーリエ変換し，微分演算子 $\nabla$ を $i\boldsymbol{k}$ に置き換える。
2. 波数空間で割り算または各 $k$ ごとに独立な常微分方程式を解く。
3. フーリエ逆変換または畳み込み定理を使って実空間の解へ戻す。
</div>

<div class="textbook-problems" markdown>
- [強制振動とフーリエ変換](04_010.md)
- [熱方程式の解法](04_020.md)
- [ポアソン方程式のグリーン関数](04_030.md)
</div>

## 回折とサンプリング定理

物理学では，計算の便宜としてではなく現象そのものがフーリエ変換になっている例があります。その代表が**フラウンホーファー回折**です。波長 $\lambda$，波数 $k = 2\pi/\lambda$ の平行光が開口関数 $g(x)$ のスリットを通過して十分遠方のスクリーン上の角度 $\theta$ 方向に届くとき，ホイヘンスの原理による干渉波の重ね合わせは空間周波数 $k_x = k\sin\theta$ におけるフーリエ変換そのものになります。

$$
U(k_x) \propto \int_{-\infty}^{\infty} g(x)e^{-ik_x x}\,dx
$$

またデジタル信号処理や計測の基礎を支える**サンプリング定理**も，フーリエ変換とデルタ関数列から導かれます。角周波数帯域が $|\omega| \le \omega_{\mathrm{m}}$ に限られた連続信号 $f(t)$ に，周期 $T$ のデルタ関数列 $s(t) = \sum_{n=-\infty}^{\infty} \delta(t - nT)$ を掛けて標本化信号 $f_s(t) = f(t)s(t)$ を作ると，周波数空間の畳み込みによって元のスペクトル $\tilde{f}(\omega)$ がサンプリング角周波数 $\omega_s = 2\pi / T$ ごとに並びます。

$$
\tilde{f}_s(\omega) = \frac{1}{T}\sum_{m=-\infty}^{\infty} \tilde{f}(\omega - m\omega_s)
$$

<figure class="problem-figure" markdown>
![サンプリングによるスペクトルの周期的複製とローパスフィルタの図](../../assets/figures/integral-transforms/04_000-t2-light.svg#only-light)
![サンプリングによるスペクトルの周期的複製とローパスフィルタの図](../../assets/figures/integral-transforms/04_000-t2-dark.svg#only-dark)
</figure>

上の図のように，複製された隣り合うスペクトルが互いに重なり合わなければ，中心の帯域 $|\omega| \le \omega_{\mathrm{m}}$ だけを通すことで，離散的な標本値 $\{f(nT)\}$ から元の連続信号 $f(t)$ を過不足なく復元できます。

<div class="tb-box" data-title="サンプリング定理の条件と復元式" markdown>
最高角周波数 $\omega_{\mathrm{m}}$ に帯域制限された信号をサンプリング周期 $T$，すなわちサンプリング角周波数 $\omega_s = 2\pi/T$ で標本化するとき，折り返し雑音なしに元の信号を復元できる条件は

$$
\omega_s > 2\omega_{\mathrm{m}}
$$

となります。

このとき元の連続信号は標本点での値から

$$
f(t) = \sum_{n=-\infty}^{\infty} f(nT)\,\frac{\sin\bigl(\pi(t - nT)/T\bigr)}{\pi(t - nT)/T}
$$

と再構成されます。

</div>

最高周波数の2倍を超える速さで測れば十分というこの結論は，計測器のサンプリング設計における最も基本的な基準になっています。

<div class="textbook-problems" markdown>
- [単スリットの回折](04_040.md)
- [サンプリング定理](04_050.md)
</div>

ここまでで実数直線全体にわたるフーリエ変換の応用を見ました。次の第5章では，$t \ge 0$ の片側領域で定義され初期条件を最初から式の中に含められる**ラプラス変換**を学びます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第5章 ラプラス変換の基本事項【積分変換】](../05/00_textbook.md){ .related__link }</li>
<li markdown>[単振動・減衰振動・強制振動の基本事項【力学】](../../01mechanics/05/00_textbook.md){ .related__link }</li>
<li markdown>[円形領域のラプラス方程式【微分方程式】](../../08differential_equations/06/06_010.md){ .related__link }</li>
</ul>
</section>
