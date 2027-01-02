---
type: textbook
---

# 定積分の応用（面積・体積・弧長）の基本事項

<section class="related related--prereq" markdown>

## 前提とする基本事項

* [不定積分と定積分の計算技法の基本事項](../05/00_textbook.md)
* [微分の応用とグラフの概形の基本事項](../04/00_textbook.md)

</section>

第 $5$ 章では置換積分法や部分積分法を用いて定積分の値を計算できるようになりました。
本章では定積分のもう $1$ つの側面である微小量を足し合わせる操作に立ち返り，平面図形の面積，回転体や断面積のわかる立体の体積，そして曲線の長さへと応用を広げます。
さらに微小短冊の和と極限を結ぶ**区分求積法**，および物理の変位・移動距離や図形の重心とのつながりを整理します。

---

## 平面図形の面積と媒介変数・極座標

$2$ つの曲線 $y = f(x)$ と $y = g(x)$ に挟まれた領域の面積は，区間 $[a, b]$ を幅 $\Delta x$ の細い縦の短冊に分け，高さ $|f(x) - g(x)|$ と幅 $\Delta x$ の積を足し合わせた極限として計算できます。
また曲線が媒介変数 $\theta$ で表されているときは $dx = x'(\theta)\,d\theta$ と置換し，極座標 $r = r(\theta)$ で表されているときは中心角 $\Delta\theta$ の微小な扇形の面積 $\dfrac{1}{2}r^2\Delta\theta$ を積み上げて積分します。

![2曲線で囲まれた領域と微小短冊](../../assets/figures/hs-calculus/06_000-t1-light.svg#only-light){ .figure-svg }
![2曲線で囲まれた領域と微小短冊](../../assets/figures/hs-calculus/06_000-t1-dark.svg#only-dark){ .figure-svg }

<div class="tb-box" data-title="直交座標と極座標の面積公式" markdown>

* 2曲線 $y = f(x)$，$y = g(x)$ と $x = a$，$x = b$ で囲まれた面積

$$
S = \int_a^b |f(x) - g(x)|\,dx
$$

* 極方程式 $r = r(\theta)$ ただし $\alpha \le \theta \le \beta$ が掃く面積

$$
S = \frac{1}{2}\int_\alpha^\beta \{r(\theta)\}^2\,d\theta
$$

</div>

<div class="textbook-problems" markdown>

* [直線と放物線・3次曲線で囲まれた面積](06_010.md)
* [曲線群で囲まれた面積の等分と最大最小](06_020.md)
* [媒介変数表示された曲線の面積](06_030.md)
* [極方程式で表された曲線の面積](06_040.md)

</div>

---

## 立体の体積・曲線の長さと区分求積法

立体の体積は，座標軸に垂直な断面で切った断面積 $S(x)$ に厚み $dx$ を掛けて区間全体で積分することで求まります。
とくに $x$ 軸のまわりの回転体では断面が半径 $|f(x)|$ の円板になるため $S(x) = \pi\{f(x)\}^2$ となり，逆に $y$ 軸まわりの回転体では円筒殻の体積 $2\pi x |f(x)|\,dx$ を足し合わせる**円筒殻法**が計算の見通しをよくする場面が多くあります。

![回転体の円板断面と体積積分](../../assets/figures/hs-calculus/06_000-t2-light.svg#only-light){ .figure-svg }
![回転体の円板断面と体積積分](../../assets/figures/hs-calculus/06_000-t2-dark.svg#only-dark){ .figure-svg }

さらに曲線の長さは微小線分 $\sqrt{(dx)^2 + (dy)^2}$ の和として計算でき，区間 $[0, 1]$ の $n$ 等分から得られる無限和の極限 $\displaystyle\lim_{n\to\infty}\frac{1}{n}\sum_{k=1}^{n} f\left(\frac{k}{n}\right)$ を定積分 $\displaystyle\int_0^1 f(x)\,dx$ に変換する手法を**区分求積法**といいます。

<div class="tb-box" data-title="体積・弧長・区分求積法の基本式" markdown>

* 断面積 $S(x)$ の立体の体積と $x$ 軸まわりの回転体の体積

$$
\begin{aligned}
V &= \int_a^b S(x)\,dx \\
V_x &= \pi\int_a^b \{f(x)\}^2\,dx
\end{aligned}
$$

* 媒介変数曲線 $(x(t), y(t))$ の長さ

$$
L = \int_\alpha^\beta \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt
$$

* 区分求積法

$$
\lim_{n \to \infty} \frac{1}{n}\sum_{k=1}^{n} f\left(\frac{k}{n}\right) = \int_0^1 f(x)\,dx
$$

</div>

<aside class="rigor-note" data-summary="重心とパップス・ギュルダンの定理" markdown>

平面図形の重心 $(x_G, y_G)$ は座標を面積で重みづけ平均した積分で定まり，回転体の体積 $V = 2\pi y_G S$ が断面積 $S$ と重心が描く円周の長さ $2\pi y_G$ の積に等しい関係が成り立ちます。
これを**パップス・ギュルダンの定理**といい，直線のまわりの回転体の体積を見直す手がかりになります。

</aside>

<div class="textbook-problems" markdown>

* [座標軸まわりの回転体の体積](06_050.md)
* [円筒殻法による回転体の体積](06_060.md)
* [斜めの直線のまわりの回転体の体積](06_070.md)
* [断面積を積分する非回転体の体積](06_080.md)
* [曲線の長さと弧長積分](06_090.md)
* [定積分と和による不等式の評価](06_100.md)
* [区分求積法と無限和の極限](06_110.md)
* [速度の積分と変位・移動距離](06_120.md)
* [パップス・ギュルダンの定理と重心積分](06_130.md)

</div>

<section class="related" markdown>

## 関連する基本事項

* [1変数の積分の基本事項](../../14calculus/04/00_textbook.md)
* [質点の運動学の基本事項](../../01mechanics/01/00_textbook.md)

</section>
