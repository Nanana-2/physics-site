---
type: textbook
---

# 統計的推定の基本事項

前の章まででは，母集団の確率分布がわかっている状態でどのようなデータが得られやすいかを調べてきました。これに対して実際の実験や観測では，母平均 $\mu$ や崩壊定数 $\lambda$，物理法則の係数といった母集団のパラメータが未知であり，手元にあるのは有限個のデータ $X_1, X_2, \dots, X_n$ だけです。限られた標本から未知の母数を割り出し，その推定にどの程度の不確かさが伴うかを定量化するのが**統計的推定**の役割です。

この第4章では，標本平均と不偏分散による点推定，最尤推定，誤差の伝播，最小二乗法，カイ二乗検定，そして信頼区間というデータ解析の主要な手法を順に整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[代表的な確率分布の基本事項](../02/00_textbook.md){ .related__link }</li>
<li markdown>[多変数関数の微分の基本事項【微積分】](../../14calculus/05/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 標本平均と不偏分散，最尤推定

母平均 $\mu$，母分散 $\sigma^2$ をもつ母集団から互いに独立に抽出した大きさ $n$ の標本 $X_1, X_2, \dots, X_n$ を考えます。母平均の推定量として自然なのが**標本平均** $\bar{X} = (1/n)\sum_{i=1}^n X_i$ です。期待値の線形性より $E[\bar{X}] = \mu$ が成り立ち，推定量の期待値が真の母数と一致するため，標本平均は**不偏推定量**になっています。

一方，母分散 $\sigma^2$ を推定しようとして各データと標本平均の差の2乗平均 $(1/n)\sum_{i=1}^n (X_i - \bar{X})^2$ を計算すると，標本平均 $\bar{X}$ 自身がデータの重心に引き寄せられている分だけ，真の平均 $\mu$ からの偏差平方和よりも系統的に小さくなります。具体的には，恒等式を用いて期待値をとると真の分散の $(n-1)/n$ 倍になるため，分母を $n$ ではなく $n - 1$ で割った**不偏分散** $s^2$ を用いることで $E[s^2] = \sigma^2$ が回復します。

$$
\bar{X} = \frac{1}{n}\sum_{i=1}^n X_i, \qquad s^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar{X})^2
$$

より一般的な分布パラメータ $\theta$ を推定する標準的な方法が**最尤推定**です。独立な観測値 $x_1, \dots, x_n$ が得られたとき，パラメータ $\theta$ のもとでそのデータ組が実現する同時確率や確率密度の積を $\theta$ の関数とみなしたものを**尤度関数** $L(\theta)$ と呼びます。積のまま扱うより対数をとった**対数尤度関数** $\ln L(\theta)$ に直すほうが和の形になって微分しやすいため，次の最大化条件から最尤推定量 $\hat{\theta}$ を求めます。

$$
\ln L(\theta) = \sum_{i=1}^n \ln f(x_i; \theta), \qquad \frac{d \ln L(\theta)}{d\theta} = 0
$$

<aside class="rigor-note" data-summary="分散の最尤推定量に $n-1$ ではなく $n$ が現れる理由" markdown>
正規分布に対して平均と分散を最尤推定すると，分散の最尤推定量は分母が $n-1$ の不偏分散ではなく分母が $n$ の標本分散になります。最尤推定量はサンプル数 $n$ が大きくなると真の値へ収束する一致性をもっていますが，有限の $n$ では必ずしも不偏推定量になるとは限りません。
</aside>

<div class="tb-box" data-title="不偏推定量と最尤推定" markdown>
$$
\begin{aligned}
E[\bar{X}] &= \mu, & E[s^2] &= \sigma^2 \\
\ln L(\theta) &= \sum_{i=1}^n \ln f(x_i; \theta), & \frac{d \ln L(\theta)}{d\theta}\bigg|_{\theta = \hat{\theta}} &= 0
\end{aligned}
$$

自由度 $n-1$ の補正によって分散の不偏推定量が得られ，対数尤度関数の極大値からはデータに最も整合的なモデルパラメータが求まります。
</div>

<div class="textbook-problems" markdown>
- [標本平均と不偏分散](04_010.md)
- [最尤推定](04_020.md)
</div>

## 誤差の伝播と最小二乗法

物理実験では，直接測定した量 $X, Y$ の測定値とその標準偏差で表される不確かさ $\sigma_X, \sigma_Y$ から，関係式 $Z = f(X, Y)$ を通じて間接的に求めた物理量 $Z$ の不確かさ $\sigma_Z$ を評価したい場面が必ず生じます。

測定の不確かさが真値 $(x_0, y_0)$ のまわりに比べて十分小さいとき，$f(X, Y)$ を1次の偏微分までテイラー展開して線形近似できます。

$$
Z - f(x_0, y_0) \approx \frac{\partial f}{\partial x}(X - x_0) + \frac{\partial f}{\partial y}(Y - y_0)
$$

もし $X$ と $Y$ の測定誤差が互いに独立であれば共分散が $0$ になるため，和の分散の公式から交差項が消え，次の**誤差伝播の法則**が得られます。

$$
\sigma_Z^2 \approx \left(\frac{\partial f}{\partial x}\right)^2 \sigma_X^2 + \left(\frac{\partial f}{\partial y}\right)^2 \sigma_Y^2
$$

和や差では絶対不確かさの2乗和の平方根になり，積や商では相対不確かさ $\sigma_Z / Z$ の2乗和になることがこの式から見通せます。

もう1つの重要なデータ解析手法が，測定点 $(x_i, y_i)$ の集まりに理論曲線 $y = ax + b$ などを当てはめる**最小二乗法**です。

<figure class="problem-figure" markdown>
![測定データへの直線当てはめと垂直方向の残差](../../assets/figures/probability-statistics/04_000-t1-light.svg#only-light)
![測定データへの直線当てはめと垂直方向の残差](../../assets/figures/probability-statistics/04_000-t1-dark.svg#only-dark)
</figure>

各データ点における実測値とモデル予測値の差 $y_i - (ax_i + b)$ を**残差**と呼び，その2乗和

$$
S(a, b) = \sum_{i=1}^n \left(y_i - ax_i - b\right)^2
$$

を最小にするパラメータ $(a, b)$ を探します。$a$ と $b$ に関する偏微分をそれぞれ $0$ とおいた**正規方程式**を連立させると，傾き $a$ は $x$ と $y$ の共分散を $x$ の分散で割った形，切片 $b$ は曲線が標本平均 $(\bar{x}, \bar{y})$ を通る条件として一意に求まります。これは誤差がガウス分布に従う場合の最尤推定とも一致しています。

<div class="tb-box" data-title="誤差の伝播と最小二乗法" markdown>
$$
\begin{aligned}
\sigma_Z^2 &\approx \left(\frac{\partial f}{\partial x}\right)^2 \sigma_X^2 + \left(\frac{\partial f}{\partial y}\right)^2 \sigma_Y^2 \\
S(a, b) &= \sum_{i=1}^n (y_i - ax_i - b)^2, \qquad \frac{\partial S}{\partial a} = \frac{\partial S}{\partial b} = 0
\end{aligned}
$$

独立な誤差は2乗和の平方根で伝播し，最小二乗法ではデータ点からの縦方向の残差平方和を最小にする直線が選ばれます。
</div>

<div class="textbook-problems" markdown>
- [誤差の伝播](04_030.md)
- [最小二乗法によるフィット](04_040.md)
</div>

## カイ二乗分布と適合度検定，信頼区間

観測データが理論モデルの予測とどの程度合致しているかを判定する仮説検定や，推定値に不確かさの幅をもたせる区間推定では，標準正規分布やそこから導かれる**カイ二乗分布**が基準の尺度として使われます。

互いに独立に標準正規分布 $N(0, 1)$ に従う $k$ 個の確率変数 $Z_1, Z_2, \dots, Z_k$ の2乗和

$$
\chi^2 = \sum_{i=1}^k Z_i^2
$$

が従う分布を**自由度 $k$ のカイ二乗分布**といいます。各 $Z_i^2$ の期待値は $1$，分散は $2$ となるため，$E[\chi^2] = k$，$V[\chi^2] = 2k$ です。実験でカテゴリーごとの観測度数 $O_i$ と理論上の期待度数 $E_i$ を比較する**ピアソンのカイ二乗統計量** $\chi^2 = \sum_i (O_i - E_i)^2 / E_i$ は，サンプル数が十分大きいとき近似的にカイ二乗分布に従います。この値が分布の上側裾に入りすぎれば，観測と理論モデルの食い違いは偶然の範囲を超えていると判断できます。

一方，未知の母平均 $\mu$ を1点だけで言い当てるのではなく，ある確率で真の $\mu$ を含む区間として提示する方法が**信頼区間**です。分散 $\sigma^2$ が既知の正規分布から大きさ $n$ の標本をとるとき，標準化した統計量 $Z = (\bar{X} - \mu)/(\sigma/\sqrt{n})$ は標準正規分布 $N(0, 1)$ に従います。たとえば $\alpha = 0.05$ のように両側の裾の確率の合計が $\alpha$ になる臨界値 $z_{\alpha/2}$ をとると，確率 $1 - \alpha$ で $|Z| \le z_{\alpha/2}$ が成り立ちます。

<figure class="problem-figure" markdown>
![標準正規分布における両側確率と信頼係数](../../assets/figures/probability-statistics/04_000-t2-light.svg#only-light)
![標準正規分布における両側確率と信頼係数](../../assets/figures/probability-statistics/04_000-t2-dark.svg#only-dark)
</figure>

この不等式を未知の母平均 $\mu$ について整理すると，標本平均を中心とした信頼係数 $1 - \alpha$ の信頼区間が得られます。

$$
\bar{X} - z_{\alpha/2}\frac{\sigma}{\sqrt{n}} \le \mu \le \bar{X} + z_{\alpha/2}\frac{\sigma}{\sqrt{n}}
$$

区間の幅は $\sigma/\sqrt{n}$ に比例して狭くなるため，推定精度を2倍高めるには標本数 $n$ を4倍にする必要があることが読み取れます。

<div class="tb-box" data-title="カイ二乗統計量と信頼区間" markdown>
$$
\begin{aligned}
\chi^2 &= \sum_{i=1}^k Z_i^2, & E[\chi^2] &= k, & V[\chi^2] &= 2k \\
\bar{X} - z_{\alpha/2}\frac{\sigma}{\sqrt{n}} &\le \mu \le \bar{X} + z_{\alpha/2}\frac{\sigma}{\sqrt{n}}
\end{aligned}
$$

カイ二乗分布はモデルとデータの食い違いを測る検定の基準となり，標準正規分布の両側分位点 $z_{\alpha/2}$ は標本平均の信頼幅を与えます。
</div>

<div class="textbook-problems" markdown>
- [カイ二乗分布と適合度検定](04_050.md)
- [信頼区間](04_060.md)
</div>
