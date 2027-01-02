---
type: textbook
---

# データの分析と相関の基本事項

<section class="related related--prereq" markdown>

## 前提とする基本事項

* [数列と和・数学的帰納法の基本事項](../01/00_textbook.md)
* [確率の基本と期待値・条件付き確率の基本事項](../03/00_textbook.md)

</section>

集めた数値の組をそのまま眺めるだけでは特徴がつかみにくいため，中心の位置を表す**代表値**や散らばりの度合いを表す**分散**などの指標に要約します。
また $2$ 種類の変量の間に関係があるかどうかを調べるときは，積の平均である**共分散**や無次元化した**相関係数**，さらに最小二乗法による直線への当てはめを用います。
本章では $1$ 変量の要約統計量から始めて変量変換と相関の仕組み，最小二乗法と統計的推定への接続までを整理します。

---

## 代表値・四分位数と分散・標準偏差

データ全体の位置をつかむ指標には，合計を個数で割った**平均値** $\bar{x}$，小さい順に並べて中央にくる**中央値**，最も度数の多い**最頻値**があります。
散らばりを順位から捉えるときは，データを小さい順に $4$ 等分する区切りである**第 $1$ 四分位数** $Q_1$ と**第 $3$ 四分位数** $Q_3$ を求め，その差 $\mathrm{IQR} = Q_3 - Q_1$ を**四分位範囲**として箱ひげ図に表します。

![箱ひげ図と四分位数・四分位範囲の配置](../../assets/figures/hs-sequences-probability/05_000-t1-light.svg#only-light){ .figure-svg }
![箱ひげ図と四分位数・四分位範囲の配置](../../assets/figures/hs-sequences-probability/05_000-t1-dark.svg#only-dark){ .figure-svg }

平均値まわりの散らばりを測るには偏差 $x_i - \bar{x}$ の $2$ 乗の平均をとった**分散** $s^2$ と，その平方根である**標準偏差** $s$ を用います。
展開して整理すると $s^2 = \overline{x^2} - (\bar{x})^2$ となるため，仮平均を引く変換 $u_i = x_i - x_0$ と組み合わせると桁の大きい数値でも手計算がしやすくなります。

<div class="tb-box" data-title="分散と標準偏差および変量変換" markdown>

* 分散の定義と $2$ 乗の平均による公式

$$
\begin{aligned}
s^2 &= \frac{1}{n}\sum_{i=1}^{n} (x_i - \bar{x})^2 \\
&= \overline{x^2} - (\bar{x})^2
\end{aligned}
$$

* 変量変換 $y_i = a x_i + b$ に対する平均と標準偏差

$$
\begin{aligned}
\bar{y} &= a\bar{x} + b \\
s_y &= |a|s_x
\end{aligned}
$$

</div>

<div class="textbook-problems" markdown>

* [代表値（平均・中央値・最頻値）と四分位数](05_010.md)
* [小規模データの平均・分散・共分散の計算](05_020.md)
* [分散・標準偏差の計算と変量変換](05_030.md)
* [定義式と2乗の平均を用いた分散計算](05_040.md)
* [データの結合と全体の平均・分散](05_050.md)
* [部分データの欠損と復元](05_110.md)

</div>

---

## 相関係数・最小二乗法とベクトルの視点

$2$ 変量 $(x_i, y_i)$ の組を座標平面に描いた**散布図**上で，点群の平均 $(\bar{x}, \bar{y})$ を基準に各点のずれ $(x_i - \bar{x})(y_i - \bar{y})$ を平均した量が**共分散** $s_{xy}$ です。
共分散をそれぞれの標準偏差の積 $s_x s_y$ で割ると単位や尺度によらない**相関係数** $r = \dfrac{s_{xy}}{s_x s_y}$ が得られます。

![散布図と平均および回帰直線の関係](../../assets/figures/hs-sequences-probability/05_000-t2-light.svg#only-light){ .figure-svg }
![散布図と平均および回帰直線の関係](../../assets/figures/hs-sequences-probability/05_000-t2-dark.svg#only-dark){ .figure-svg }

偏差を並べた $n$ 次元のベクトル $\boldsymbol{a} = (x_1 - \bar{x}, \dots, x_n - \bar{x})$ と $\boldsymbol{b} = (y_1 - \bar{y}, \dots, y_n - \bar{y})$ を導入すると，相関係数は $2$ つのベクトルのなす角の余弦 $\cos\theta$ に一致します。
この視点から $-1 \le r \le 1$ がシュワルツの不等式によって成り立つこと，さらに残差平方和を最小にする回帰直線が $(\bar{x}, \bar{y})$ を通る直交射影として求まることも確かめることができます。

<div class="tb-box" data-title="共分散・相関係数と回帰直線" markdown>

* 共分散と相関係数

$$
\begin{aligned}
s_{xy} &= \frac{1}{n}\sum_{i=1}^{n} (x_i - \bar{x})(y_i - \bar{y}) \\
r &= \frac{s_{xy}}{s_x s_y}
\end{aligned}
$$

* 最小二乗法による回帰直線 $y = ax + b$

$$
\begin{aligned}
a &= \frac{s_{xy}}{s_x^2} \\
b &= \bar{y} - a\bar{x}
\end{aligned}
$$

</div>

<aside class="rigor-note" data-summary="誤差の直交分解と決定係数" markdown>

回帰直線による予測値 $\hat{y}_i = a x_i + b$ と残差 $e_i = y_i - \hat{y}_i$ を導入すると，予測値の偏差ベクトルと残差ベクトルは内積が $\displaystyle\sum_{i=1}^{n} (\hat{y}_i - \bar{y})e_i = 0$ となって直交します。

そのため三平方の定理から全変動が回帰変動と残差変動の和へ分解されます。

$$
\sum_{i=1}^{n} (y_i - \bar{y})^2 = \sum_{i=1}^{n} (\hat{y}_i - \bar{y})^2 + \sum_{i=1}^{n} e_i^2
$$

全変動のうち回帰直線で説明された割合である**決定係数** $R^2$ は，相関係数の $2$ 乗 $r^2$ に一致します。

</aside>

<div class="textbook-problems" markdown>

* [共分散と相関係数の計算](05_060.md)
* [相関係数の値域とシュワルツの不等式](05_070.md)
* [変量変換が共分散・相関係数に与える影響](05_080.md)
* [最小二乗法による回帰直線の導出](05_090.md)
* [決定係数と誤差の分散分解](05_100.md)

</div>

<section class="related" markdown>

## 関連する基本事項

* [式と証明・二項定理の基本事項](../../20hs_algebra_integers/03/00_textbook.md)
* [統計的推定の基本事項](../../13probability_statistics/04/00_textbook.md)

</section>
