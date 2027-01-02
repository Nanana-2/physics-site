---
type: textbook
---

# 確率分布と統計的推測の基本事項

<section class="related related--prereq" markdown>

## 前提とする基本事項

* [確率の基本と期待値・条件付き確率の基本事項](../03/00_textbook.md)
* [データの分析と相関の基本事項](../05/00_textbook.md)

</section>

離散的な確率変数だけでなく連続な値をとる現象まで含めて確率の分布を整理すると，観測データから元の母集団の性質を推し量る**統計的推測**へとつながります。
二項分布を例にとると，試行回数 $n$ を大きくしたときに正規分布へ近づいたり，成功確率 $p$ が小さいときにポアソン分布へ近づいたりする極限の振る舞いが現れます。
本章では離散分布と連続分布の基本から始めて大数の法則・正規近似・区間推定・仮説検定までをまとめ，大学の数理統計学へ接続します。

---

## 離散確率分布から連続確率密度関数へ

独立な確率変数 $X, Y$ の和については期待値の線形性 $E(aX + bY) = a E(X) + b E(Y)$ だけでなく分散の加法性 $V(aX + bY) = a^2 V(X) + b^2 V(Y)$ が成り立つため，二項分布 $B(n, p)$ の期待値 $np$ と分散 $np(1 - p)$ をベルヌーイ試行の和として計算できます。
また成功確率が小さく試行回数が多い極限では**ポアソン分布**が現れ，有限の標本平均が真の平均へ近づく仕組みはチェビシェフの不等式と大数の弱法則で確かめることができます。

連続な区間上で値をとる確率変数 $X$ では，特定の $1$ 点の確率ではなく区間 $[a, b]$ に入る確率を**確率密度関数** $f(x) \ge 0$ の定積分で表します。

![確率密度関数の曲線と区間確率の面積](../../assets/figures/hs-sequences-probability/06_000-t1-light.svg#only-light){ .figure-svg }
![確率密度関数の曲線と区間確率の面積](../../assets/figures/hs-sequences-probability/06_000-t1-dark.svg#only-dark){ .figure-svg }

<div class="tb-box" data-title="連続型確率変数の基本式" markdown>

* 確率密度関数 $f(x) \ge 0$ の規格化と区間確率

$$
\begin{aligned}
\int_{-\infty}^{\infty} f(x)\,dx &= 1 \\
P(a \le X \le b) &= \int_a^b f(x)\,dx
\end{aligned}
$$

* 期待値と分散

$$
\begin{aligned}
E(X) &= \int_{-\infty}^{\infty} x f(x)\,dx \\
V(X) &= \int_{-\infty}^{\infty} \{x - E(X)\}^2 f(x)\,dx
\end{aligned}
$$

</div>

待ち時間を表す指数分布 $f(x) = \lambda e^{-\lambda x}$ のように，過去からの経過時間に依存しない**無記憶性**をもつ分布も積分によって扱うことができます。

<div class="textbook-problems" markdown>

* [離散確率分布表の期待値と分散の計算](06_010.md)
* [独立な確率変数の和の期待値・分散](06_020.md)
* [二項分布の期待値・分散と計算](06_030.md)
* [チェビシェフの不等式と大数の弱法則](06_040.md)
* [ポアソン分布への極限（まれな事象の極限）](06_050.md)
* [連続型確率変数と確率密度関数](06_060.md)
* [指数分布と無記憶性](06_070.md)

</div>

---

## 正規分布・標本平均と統計的推測

平均 $m$，標準偏差 $\sigma$ の**正規分布** $N(m, \sigma^2)$ に従う確率変数 $X$ は，**標準化** $Z = \dfrac{X - m}{\sigma}$ によってつねに平均 $0$，分散 $1$ の標準正規分布 $N(0, 1)$ へそろえることができます。
二項分布 $B(n, p)$ も $n$ が十分大きいときは平均 $np$，標準偏差 $\sqrt{np(1 - p)}$ の正規分布で精度よく近似できます。

さらに母集団から抽出した大きさ $n$ の標本平均 $\overline{X}$ は，期待値が母平均 $m$ に等しく標準偏差が $\dfrac{\sigma}{\sqrt{n}}$ に縮みます。
$n$ が大きければ元の母集団の分布によらず $\overline{X}$ が正規分布に近づくため，標準正規分布表の境界値 $z_{\alpha/2}$ を用いて母平均や母比率の**信頼区間**の構成と**仮説検定**の判定を行うことができます。

![標準正規分布における両側信頼区間と棄却域](../../assets/figures/hs-sequences-probability/06_000-t2-light.svg#only-light){ .figure-svg }
![標準正規分布における両側信頼区間と棄却域](../../assets/figures/hs-sequences-probability/06_000-t2-dark.svg#only-dark){ .figure-svg }

<div class="tb-box" data-title="母平均の信頼度95%信頼区間" markdown>

母標準偏差 $\sigma$，大きさ $n$ の標本の標本平均 $\bar{x}$ に対する母平均 $m$ の信頼度 $95\%$ 信頼区間

$$
\bar{x} - 1.96\frac{\sigma}{\sqrt{n}} \le m \le \bar{x} + 1.96\frac{\sigma}{\sqrt{n}}
$$

</div>

<aside class="rigor-note" data-summary="中心極限定理と大標本での正規近似" markdown>

母平均 $m$，母分散 $\sigma^2$ が有限である母集団から互いに独立に抽出した確率変数 $X_1, X_2, \dots, X_n$ の標本平均 $\overline{X}$ を標準化した量

$$
Z_n = \frac{\overline{X} - m}{\dfrac{\sigma}{\sqrt{n}}}
$$

の分布は，$n \to \infty$ で標準正規分布 $N(0, 1)$ に収束します。
これを**中心極限定理**といいます。

そのため二項分布の正規近似だけでなく，一般の母集団に対しても標本の大きさ $n$ が十分大きければ標準正規分布表を用いた区間推定や仮説検定を行うことができます。

</aside>

<div class="textbook-problems" markdown>

* [正規分布の標準化と確率の計算](06_080.md)
* [二項分布の正規近似](06_090.md)
* [標本平均の分布と中心極限定理の入口](06_100.md)
* [母平均の区間推定（信頼区間）](06_110.md)
* [母比率の区間推定と必要標本サイズ](06_120.md)
* [統計的仮説検定（片側検定・両側検定）](06_130.md)

</div>

<section class="related" markdown>

## 関連する基本事項

* [代表的な確率分布の基本事項](../../13probability_statistics/02/00_textbook.md)
* [極限定理とランダムウォークの基本事項](../../13probability_statistics/03/00_textbook.md)
* [統計的推定の基本事項](../../13probability_statistics/04/00_textbook.md)

</section>
