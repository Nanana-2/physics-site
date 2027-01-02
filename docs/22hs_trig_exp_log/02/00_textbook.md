---
type: textbook
---

# 一般角と三角関数の基本性質の基本事項

<section class="related related--prereq" markdown>

## 前提とする基本事項

* [三角比と図形への応用の基本事項](../01/00_textbook.md)
* [いろいろな関数とグラフの基本事項](../../21hs_functions_geometry/06/00_textbook.md)

</section>

図形の辺の比を測るために導入した三角比も，角度の測り方を円周上の弧の長さへ移すと，実数全体で定義された周期関数へと広がります。
本章では，弧度法と一般角による三角関数の定義から始めて，単位円を用いた周期性・対称性・グラフの平行移動，さらに物理の単振動やフーリエ級数の直交性への入口までを整理します。

---

## 弧度法と扇形の計量

半径 $r$ の円において，長さが $r$ に等しい弧に対する中心角の大きさを **$1$ ラジアン**といい，この角度の表し方を**弧度法**といいます。
半円の弧の長さは $\pi r$ であるため，$180^\circ$ が $\pi$ ラジアンに対応します。

![1ラジアンの定義と扇形の弧の長さ](../../assets/figures/hs-trig-exp-log/02_000-t1-light.svg#only-light){ .figure-svg }
![1ラジアンの定義と扇形の弧の長さ](../../assets/figures/hs-trig-exp-log/02_000-t1-dark.svg#only-dark){ .figure-svg }

弧度法を用いると，半径 $r$，中心角 $\theta$ ラジアンの扇形の弧の長さ $l$ と面積 $S$ は，$l = r\theta$ および $S = \dfrac{1}{2}r^2\theta = \dfrac{1}{2}rl$ という簡単な式で表されます。
角度がそのまま長さの比 $\theta = \dfrac{l}{r}$ を表すため，微積分や物理の円運動・単振動でも弧度法を標準の角の単位として使います。

---

## 一般角と単位円上の三角関数

平面上で始線 $OX$ から動径 $OP$ を反時計回りに回転させた角を正の角，時計回りに回転させた角を負の角といいます。
$1$ 回転分の $2\pi$ を何度でも足し引きできるため，同じ位置にある動径が表す角を**一般角** $\alpha + 2n\pi$ ただし $n$ は整数 としてまとめます。

![単位円上の一般角と座標](../../assets/figures/hs-trig-exp-log/02_000-t2-light.svg#only-light){ .figure-svg }
![単位円上の一般角と座標](../../assets/figures/hs-trig-exp-log/02_000-t2-dark.svg#only-dark){ .figure-svg }

原点を中心とする半径 $1$ の単位円と動径 $OP$ の交点を $P(x, y)$ とおくと，任意の一般角 $\theta$ に対して次の関係で三角関数を定義します。

<div class="tb-box" data-title="三角関数の定義と基本性質" markdown>

* 単位円上の点 $P(x, y)$ と動径の角 $\theta$ の関係

$$
\begin{aligned}
\cos\theta &= x \\
\sin\theta &= y \\
\tan\theta &= \frac{y}{x}
\end{aligned}
$$

* 周期性と偶奇性

$$
\begin{aligned}
\sin(\theta + 2\pi) &= \sin\theta \\
\cos(\theta + 2\pi) &= \cos\theta \\
\tan(\theta + \pi) &= \tan\theta
\end{aligned}
$$

$$
\begin{aligned}
\sin(-\theta) &= -\sin\theta \\
\cos(-\theta) &= \cos\theta \\
\tan(-\theta) &= -\tan\theta
\end{aligned}
$$

</div>

ただし $\tan\theta$ は $\cos\theta \ne 0$ すなわち $\theta \ne \dfrac{\pi}{2} + n\pi$ で定義されます。
単位円の対称性を使うと，$\theta + \pi$ や $\theta + \dfrac{\pi}{2}$ に関する変換公式も図からそのまま読み取ることができます。

---

## 三角関数のグラフと波形

横軸に角 $\theta$ をとり，縦軸に $\sin\theta$ と $\cos\theta$ の値をとると，周期 $2\pi$ ごとに同じ形をくり返す波のグラフが現れます。
$y = \cos\theta$ のグラフは，$y = \sin\theta$ を左へ $\dfrac{\pi}{2}$ だけ平行移動した曲線と一致します。

![y = sin theta と y = cos theta のグラフ](../../assets/figures/hs-trig-exp-log/02_000-t3-light.svg#only-light){ .figure-svg }
![y = sin theta と y = cos theta のグラフ](../../assets/figures/hs-trig-exp-log/02_000-t3-dark.svg#only-dark){ .figure-svg }

一般の波を表す関数 $y = A\sin(\omega x + \phi)$ ただし $A > 0$，$\omega > 0$ では，$A$ が振動の振れ幅である**振幅**を，$T = \dfrac{2\pi}{\omega}$ が $1$ 回振動するのにかかる**周期**を表します。
位相 $\omega x + \phi$ を $\omega\left(x + \dfrac{\phi}{\omega}\right)$ とくくり出せば，元のグラフ $y = A\sin(\omega x)$ からの横方向のずれを読み取ることができます。

---

## 単振動からフーリエ級数への入口

時間の関数として表された単振動 $x(t) = A\sin(\omega t + \alpha)$ では，三角関数の角を時間変化の位相として扱います。
さらに大学物理数学では，周期的な一般の波形を異なる整数倍の角振動数をもつ $\sin(nx)$ と $\cos(nx)$ の和として分解します。

<aside class="rigor-note" data-summary="三角関数系の直交性とフーリエ級数展開" markdown>

異なる自然数 $m, n$ に対して $\sin(mx)\cos(nx)$ や $\cos(mx)\cos(nx)$ を $1$ 周期 $-\pi \le x \le \pi$ にわたって積分すると，$0$ になります。
とくに $\sin(mx)\cos(nx)$ は奇関数であるため，正の領域と負の領域の符号付き面積が原点に関して対称に打ち消し合います。

$$
\begin{aligned}
\int_{-\pi}^{\pi} \sin(mx)\cos(nx)\,dx &= 0 \\
\int_{-\pi}^{\pi} \cos(mx)\cos(nx)\,dx &= \pi\delta_{mn} \\
\int_{-\pi}^{\pi} \sin(mx)\sin(nx)\,dx &= \pi\delta_{mn}
\end{aligned}
$$

ここで $\delta_{mn}$ は $m = n$ のとき $1$，$m \ne n$ のとき $0$ をとるクロネッカーのデルタです。
ベクトルの直交座標で各成分を内積によって取り出すように，周期関数ではこの**直交性**を使って各振動数成分の係数を求めることができ，それが**フーリエ級数**の基礎になります。

</aside>

---

## 演習問題

<div class="textbook-problems" markdown>

* [弧度法と扇形の弧長・面積](02_010.md)
* [単位円と一般角の三角関数](02_020.md)
* [一般角の三角関数の値計算練習](02_030.md)
* [三角関数の周期性と偶奇性・対称性](02_040.md)
* [三角関数のグラフの拡大と平行移動](02_050.md)
* [基本的な三角方程式・不等式の計算練習](02_060.md)
* [一般角の基本三角方程式と周期解](02_070.md)
* [単位円を用いた三角不等式の解法](02_080.md)
* [2次式を含む三角方程式と最大最小](02_090.md)
* [正弦と余弦の対称式による関数の最大最小](02_100.md)
* [単振動の変位・位相グラフの読み取り](02_110.md)
* [三角関数の直交性とフーリエ級数への入口](02_120.md)

</div>

<section class="related" markdown>

## 関連する基本事項

* [単振動の基本事項](../../15hs_mechanics/07/00_textbook.md)
* [波の表し方と重ね合わせの基本事項](../../17hs_waves/01/00_textbook.md)
* [フーリエ級数の基本事項](../../10integral_transforms/01/00_textbook.md)

</section>
