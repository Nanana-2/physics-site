---
type: textbook
---

# 平面上のベクトルと内積の基本事項

<section class="related related--prereq" markdown>

## 前提とする基本事項

* [三角関数の定義と性質の基本事項](../../22hs_trig_exp_log/01/00_textbook.md)
* [図形と方程式の基本事項](../../21hs_functions_geometry/05/00_textbook.md)

</section>

平面上の位置や変位・力のように大きさと向きをあわせもつ量を**ベクトル**といいます。
座標軸を固定した式だけに頼らず，ベクトルどうしの足し算・実数倍・**内積**を使うと，直線の交点や垂直条件，点と直線の距離，図形の面積までを座標系の選び方によらない形で表すことができます。
本章では平面ベクトルの基本演算から図形・物理への応用までを順に整理します。

---

## ベクトルの演算・一次独立と分点公式

ゼロでない $2$ つのベクトル $\vec{a}, \vec{b}$ が平行でないとき，平面上の任意のベクトル $\vec{p}$ は $\vec{p} = s\vec{a} + t\vec{b}$ となる実数の組 $(s, t)$ ただ $1$ 通りで表されます。
この性質を**一次独立**といい，$s\vec{a} + t\vec{b} = \vec{0}$ ならば $s = t = 0$ が成り立つことから $2$ 直線の交点の位置を求める決め手になります。

![ベクトルの和と差の平行四辺形](../../assets/figures/hs-vectors-complex-curves/01_000-t1-light.svg#only-light){ .figure-svg }
![ベクトルの和と差の平行四辺形](../../assets/figures/hs-vectors-complex-curves/01_000-t1-dark.svg#only-dark){ .figure-svg }

また $2$ 点 $\mathrm{A}(\vec{a}), \mathrm{B}(\vec{b})$ を結ぶ線分を $m : n$ に内分する点 $\mathrm{P}$ の位置ベクトルは $\vec{p} = \dfrac{n\vec{a} + m\vec{b}}{m + n}$ と表され，特に点 $\mathrm{P}$ が直線 $\mathrm{AB}$ 上にあることは係数和が $1$ となる式 $\vec{p} = (1 - t)\vec{a} + t\vec{b}$ と同じ条件になります。

<div class="tb-box" data-title="一次独立と分点公式" markdown>

* $\vec{a} \ne \vec{0}$，$\vec{b} \ne \vec{0}$ で $\vec{a} \nparallel \vec{b}$ のとき

$$
s\vec{a} + t\vec{b} = s'\vec{a} + t'\vec{b}
$$

ならば $s = s'$ かつ $t = t'$ となります。

* 線分 $\mathrm{AB}$ を $m : n$ に内分する点 $\mathrm{P}$ の位置ベクトル

$$
\overrightarrow{\mathrm{OP}} = \frac{n\overrightarrow{\mathrm{OA}} + m\overrightarrow{\mathrm{OB}}}{m + n}
$$

</div>

<div class="textbook-problems" markdown>

* [平面ベクトルの成分と大きさの計算練習](01_010.md)
* [ベクトルの演算と一次独立](01_020.md)
* [成分表示と大きさの最小値](01_030.md)
* [分点公式と共線条件](01_070.md)
* [終点の存在範囲と斜交座標](01_090.md)

</div>

---

## 内積・正射影と図形・物理への応用

$2$ つのベクトル $\vec{a}, \vec{b}$ のなす角を $\theta$ ただし $0 \le \theta \le \pi$ とするとき，$\vec{a}\cdot\vec{b} = |\vec{a}||\vec{b}|\cos\theta$ を**内積**といいます。
成分が $\vec{a} = (a_1, a_2),\ \vec{b} = (b_1, b_2)$ で与えられたときは余弦定理から $\vec{a}\cdot\vec{b} = a_1 b_1 + a_2 b_2$ と一致し，とくに直交条件 $\vec{a} \perp \vec{b} \iff \vec{a}\cdot\vec{b} = 0$ が成り立ちます。

![内積と正射影ベクトルの関係](../../assets/figures/hs-vectors-complex-curves/01_000-t2-light.svg#only-light){ .figure-svg }
![内積と正射影ベクトルの関係](../../assets/figures/hs-vectors-complex-curves/01_000-t2-dark.svg#only-dark){ .figure-svg }

さらに $\vec{b}$ から $\vec{a}$ への**正射影ベクトル** $\dfrac{\vec{b}\cdot\vec{a}}{|\vec{a}|^2}\vec{a}$ は，点と直線の距離や力学における力の成分分解・仕事 $W = \vec{F}\cdot\overrightarrow{\mathrm{AB}}$ と同じ構造をもっています。

<div class="tb-box" data-title="内積・面積公式・正射影" markdown>

* 成分表示の内積と大きさ

$$
\begin{aligned}
\vec{a}\cdot\vec{b} &= a_1 b_1 + a_2 b_2 \\
&= |\vec{a}||\vec{b}|\cos\theta
\end{aligned}
$$

* $\vec{a} = (a_1, a_2),\ \vec{b} = (b_1, b_2)$ が張る三角形の面積

$$
\begin{aligned}
S &= \frac{1}{2}\sqrt{|\vec{a}|^2|\vec{b}|^2 - (\vec{a}\cdot\vec{b})^2} \\
&= \frac{1}{2}|a_1 b_2 - a_2 b_1|
\end{aligned}
$$

</div>

<aside class="rigor-note" data-summary="外積と行列式へのつながり" markdown>

面積公式に現れた $a_1 b_2 - a_2 b_1$ は $2$ 行 $2$ 列の行列式 $\det(\vec{a},\ \vec{b})$ にあたり，向きの情報を含めた符号付き面積を表します。
次章の空間ベクトルではこの量を $3$ 次元へ広げた**外積**を扱います。

</aside>

<div class="textbook-problems" markdown>

* [ベクトルの内積となす角の基本計算](01_040.md)
* [内積の定義と二ベクトルのなす角](01_050.md)
* [正射影ベクトルと点と直線の距離](01_060.md)
* [ベクトル方程式と直線・円](01_080.md)
* [三角形の重心・外心・垂心・内心](01_100.md)
* [面積公式と符号付き面積](01_110.md)
* [ベクトルと内積の最大最小](01_120.md)
* [三角比とベクトルによる幾何証明の定量化](01_130.md)
* [力の分解・仕事とベクトル](01_140.md)

</div>

<section class="related" markdown>

## 関連する基本事項

* [ベクトル解析の基本事項](../../09vector_analysis/01/00_textbook.md)
* [質点の運動学の基本事項](../../01mechanics/01/00_textbook.md)

</section>
