---
type: textbook
---

# ベッセル関数と球面調和関数の基本事項

太鼓の膜の振動や円筒導波管内の電磁波のように円筒対称な系を解くと，多項式ではなく無限級数で定義される**ベッセル関数**が現れます。一方，3次元の球対称な系で角度依存性を取り出すと，球面上の固有振動モードである**球面調和関数**と，動径方向の**球ベッセル関数**が登場します。

この章では，フロベニウスの級数解法によるベッセル関数の構成と漸近形，円形膜の固有振動数の決定，3次元問題の球ベッセル関数，そして球面調和関数の具体的な形と加法定理を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 ガンマ関数とベータ関数の基本事項【特殊関数・変分法】](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第2章 直交多項式の基本事項【特殊関数・変分法】](../02/00_textbook.md){ .related__link }</li>
</ul>
</section>

## ベッセル関数と円形膜の振動

円筒座標の波動方程式やヘルムホルツ方程式を動径 $\rho$ について変数分離すると，次の**ベッセルの微分方程式**が現れます。

$$
x^2 \frac{d^2 y}{dx^2} + x\frac{dy}{dx} + (x^2 - \nu^2)y = 0
$$

原点 $x = 0$ は確定特異点であるため，フロベニウスの方法によってべき級数 $y = \sum_{m=0}^\infty a_m x^{m+\rho}$ を代入すると，決定方程式 $\rho^2 - \nu^2 = 0$ から $\rho = \pm \nu$ が得られます。$\nu \ge 0$ に対し原点で有限な解を与える指数 $\rho = \nu$ を選んで規格化したものが**第1種ベッセル関数** $J_\nu(x)$ です。

$$
J_\nu(x) = \sum_{k=0}^{\infty} \frac{(-1)^k}{k!\,\Gamma(k + \nu + 1)}\left(\frac{x}{2}\right)^{2k + \nu}
$$

<figure class="problem-figure" markdown>
![ベッセル関数 J0, J1, J2 の減衰振動と零点の図](../../assets/figures/special-functions/03_000-t1-light.svg#only-light)
![ベッセル関数 J0, J1, J2 の減衰振動と零点の図](../../assets/figures/special-functions/03_000-t1-dark.svg#only-dark)
</figure>

図に示したように，$J_\nu(x)$ は振幅が少しずつ減衰しながら正負に振動し，無限個の零点をもちます。$y = u(x)/\sqrt{x}$ と置換すると1階微分の項が消え，遠方 $x \gg 1$ では $1/x^2$ の項が無視できるため，次の漸近形が得られます。

$$
J_\nu(x) \simeq \sqrt{\frac{2}{\pi x}}\cos\!\left(x - \frac{\nu\pi}{2} - \frac{\pi}{4}\right) \quad (x \gg 1)
$$

半径 $a$ の円形膜を固定端 $u(a, \theta) = 0$ の条件で振動させると，波数 $k$ が $J_m(ka) = 0$ を満たす離散値に制限されるため，ベッセル関数の零点がそのまま太鼓の固有振動数の比を決めることになります。

<div class="textbook-problems" markdown>
- [ベッセル関数の級数解](03_010.md)
- [ベッセル関数の漸近形](03_020.md)
- [円形膜の振動数](03_030.md)
</div>

## 球ベッセル関数と球面調和関数

3次元球座標 $(\,r, \theta, \phi\,)$ でヘルムホルツ方程式 $(\nabla^2 + k^2)\psi = 0$ や定数ポテンシャル中のシュレーディンガー方程式を変数分離すると，動径方程式には $2/r$ の項を含む次の方程式が現れます。

$$
\frac{d^2 R}{dr^2} + \frac{2}{r}\frac{dR}{dr} + \left(k^2 - \frac{l(l + 1)}{r^2}\right)R = 0
$$

ここで $x = kr$ として $R(r) = u(x)/x$ と変換するか，あるいは半整数次数のベッセル関数に $\sqrt{\pi/(2x)}$ を掛けたものが**球ベッセル関数** $j_l(x)$ です。

$$
j_l(x) = \sqrt{\frac{\pi}{2x}} J_{l+1/2}(x)
$$

特に $l = 0, 1$ では $j_0(x) = \sin x / x$，$j_1(x) = \sin x / x^2 - \cos x / x$ のように初等関数だけで書き表せます。

一方，角度 $(\theta, \phi)$ 方向の固有関数をまとめたものが**球面調和関数** $Y_l^m(\theta, \phi)$ であり，**ルジャンドル陪関数** $P_l^m(x)$ を用いて次のように定義されます。

<div class="tb-box" data-title="球面調和関数の定義と加法定理" markdown>
整数 $l \ge 0$ と $0 \le m \le l$ に対して，ルジャンドル陪関数と球面調和関数は次式で定まります。

$$
\begin{aligned}
P_l^m(x) &= (1 - x^2)^{m/2}\frac{d^m}{dx^m}P_l(x) \\
Y_l^m(\theta, \phi) &= (-1)^m\sqrt{\frac{2l + 1}{4\pi}\frac{(l - m)!}{(l + m)!}}P_l^m(\cos\theta)e^{im\phi}
\end{aligned}
$$

負の $m$ には $Y_l^{-m}(\theta, \phi) = (-1)^m [Y_l^m(\theta, \phi)]^*$ と定めます。また2つの単位ベクトル $\boldsymbol{n}_1(\theta_1, \phi_1)$ と $\boldsymbol{n}_2(\theta_2, \phi_2)$ のなす角 $\gamma$ について次の**加法定理**が成り立ちます。

$$
P_l(\cos\gamma) = \frac{4\pi}{2l + 1}\sum_{m=-l}^{l} Y_l^m(\theta_1, \phi_1)[Y_l^m(\theta_2, \phi_2)]^*
$$
</div>

<figure class="problem-figure" markdown>
![球面上の2つの単位ベクトル n1 と n2 がなす角 gamma の図](../../assets/figures/special-functions/03_000-t2-light.svg#only-light)
![球面上の2つの単位ベクトル n1 と n2 がなす角 gamma の図](../../assets/figures/special-functions/03_000-t2-dark.svg#only-dark)
</figure>

図のように，加法定理は 2 点の方向角だけに依るルジャンドル多項式 $P_l(\boldsymbol{n}_1\cdot\boldsymbol{n}_2)$ を各座標系の球面調和関数の積の和に分解するため，$1/|\boldsymbol{r} - \boldsymbol{r}'|$ の多重極展開や原子物理の角運動量結合で不可欠な道具になります。

<div class="textbook-problems" markdown>
- [球ベッセル関数](03_040.md)
- [球面調和関数の具体形](03_050.md)
- [球面調和関数の加法定理](03_060.md)
</div>

ここまでで物理学の対称性から現れる主要な特殊関数がそろいました。次の第4章では，関数そのものを変数として最適化する**変分法**を学びます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第4章 変分法の基本事項【特殊関数・変分法】](../04/00_textbook.md){ .related__link }</li>
<li markdown>[軌道角運動量と角運動量代数の基本事項【量子力学】](../../04quantum_mechanics/06/00_textbook.md){ .related__link }</li>
<li markdown>[境界値問題と発展的話題の基本事項【電磁気学】](../../02electromagnetism/08/00_textbook.md){ .related__link }</li>
</ul>
</section>
