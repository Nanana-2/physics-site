---
type: textbook
---

# 内積空間と直交化の基本事項

ここまでのベクトル空間には，ベクトルの長さや2つのベクトルのなす角度という概念がありませんでした。しかし物理で変位の直交成分を取り出したり，実験データに最も合う近似式を探したりするには，距離と角度の物差しが必要です。

この章では，**内積とノルム**を導入して直交性の枠組みをつくります。続いて任意の基底を直交基底に整える**グラム・シュミットの直交化**と近似解を与える**直交射影**を学び，最後に実対称行列の直交対角化によって2次形式の主軸を揃える方法を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[一次独立と基底【線形代数】](../01/01_010.md){ .related__link }</li>
<li markdown>[固有値と固有ベクトル【線形代数】](../03/03_010.md){ .related__link }</li>
</ul>
</section>

## 内積・ノルムと正規直交基底

実ベクトル空間 $V$ の2つの元 $\boldsymbol{x}, \boldsymbol{y}$ に対して実数を対応させ，対称性・双線形性・正定値性を満たす演算を**内積** $(\boldsymbol{x}, \boldsymbol{y})$ といいます。内積を使うとベクトルの長さである**ノルム**が定まります。

$$
\|\boldsymbol{x}\| = \sqrt{(\boldsymbol{x}, \boldsymbol{x})}
$$

すべての実数 $t$ に対して $\|\boldsymbol{x} + t\boldsymbol{y}\|^2 \ge 0$ が成り立つことから，内積の大きさを長さの積で押さえる**コーシー・シュワルツの不等式**が導かれます。

$$
|(\boldsymbol{x}, \boldsymbol{y})| \le \|\boldsymbol{x}\|\,\|\boldsymbol{y}\|
$$

この不等式のおかげで三角不等式が保証され，2つのベクトルのなす角を無理なく定義できます。とくに $(\boldsymbol{x}, \boldsymbol{y}) = 0$ のとき2つのベクトルは**直交**するといい，互いに直交し長さも $1$ にそろえた基底を**正規直交基底**といいます。

正規直交基底 $\{\boldsymbol{e}_1, \dots, \boldsymbol{e}_n\}$ を使う最大の利点は，任意のベクトル $\boldsymbol{v}$ の展開係数が連立方程式を解かずに内積だけで直ちに求まる点にあります。

$$
\boldsymbol{v} = \sum_{i=1}^n (\boldsymbol{v}, \boldsymbol{e}_i)\boldsymbol{e}_i
$$

一般の一次独立な基底 $\{\boldsymbol{a}_1, \dots, \boldsymbol{a}_n\}$ から正規直交基底をつくり直す手順が**グラム・シュミットの直交化**です。

<figure class="problem-figure" markdown>
![グラム・シュミットの直交化で射影成分を差し引く図](../../assets/figures/linear-algebra/04_000-t1-light.svg#only-light)
![グラム・シュミットの直交化で射影成分を差し引く図](../../assets/figures/linear-algebra/04_000-t1-dark.svg#only-dark)
</figure>

上の図のように，すでにできた直交基底の方向への射影成分を次のベクトルから順に差し引くことで，残りの成分がすべてと直交するようになります。

<div class="textbook-problems" markdown>
- [内積とノルム](04_010.md)
- [グラム・シュミットの直交化](04_020.md)
</div>

## 直交射影と最小二乗法

方程式の本数が未知数より多い連立1次方程式 $A\boldsymbol{x} = \boldsymbol{b}$ には，ぴったりの解が存在しないのが普通です。このとき残差 $\|\boldsymbol{b} - A\boldsymbol{x}\|$ を最も小さくする近似解 $\hat{\boldsymbol{x}}$ を求めるのが**最小二乗法**です。

図形的には，$\boldsymbol{b}$ から部分空間 $\operatorname{Im} A$ へ垂線を下ろした足 $\hat{\boldsymbol{b}} = A\hat{\boldsymbol{x}}$ が最も近い点になります。残差ベクトル $\boldsymbol{b} - A\hat{\boldsymbol{x}}$ が $A$ のすべての列ベクトルと直交するという条件から，**正規方程式**が導かれます。

$$
A^{\mathsf{T}} A \hat{\boldsymbol{x}} = A^{\mathsf{T}} \boldsymbol{b}
$$

これによって，厳密解をもたない過剰なデータからも一意に近似曲線や最適パラメータを取り出すことができます。

<div class="textbook-problems" markdown>
- [直交射影と最小二乗法](04_030.md)
</div>

## 直交行列と実対称行列の対角化

標準内積を保ち，したがって長さと角度を変えない線形変換を表す実行列 $Q$ を**直交行列**といいます。直交行列の定義は転置行列がそのまま逆行列になることです。

$$
Q^{\mathsf{T}} Q = Q Q^{\mathsf{T}} = I
$$

幾何的には原点まわりの回転や鏡映を表し，列ベクトル全体がそのまま正規直交基底をなしています。

ここで $A^{\mathsf{T}} = A$ を満たす**実対称行列**を考えると，異なる固有値に属する固有ベクトルが必ず互いに直交し，固有値もすべて実数になります。さらに直交行列 $Q$ を使って必ず次のように**直交対角化**できます。

<div class="tb-box" data-title="実対称行列の直交対角化と二次形式の標準形" markdown>
実対称行列 $A$ は適当な直交行列 $Q$ を用いて対角化できます。

$$
Q^{\mathsf{T}} A Q = \operatorname{diag}(\lambda_1, \dots, \lambda_n)
$$

座標変換 $\boldsymbol{x} = Q\boldsymbol{y}$ を行うと，二次形式 $\boldsymbol{x}^{\mathsf{T}} A \boldsymbol{x}$ は交差項のない平方和の標準形に直せます。

$$
\boldsymbol{x}^{\mathsf{T}} A \boldsymbol{x} = \sum_{i=1}^n \lambda_i y_i^{\,2}
$$
</div>

<figure class="problem-figure" markdown>
![直交変換によって二次形式の主軸を座標軸に揃える図](../../assets/figures/linear-algebra/04_000-t2-light.svg#only-light)
![直交変換によって二次形式の主軸を座標軸に揃える図](../../assets/figures/linear-algebra/04_000-t2-dark.svg#only-dark)
</figure>

上の図のように，傾いた楕円や双曲線を表す二次形式 $\boldsymbol{x}^{\mathsf{T}} A \boldsymbol{x} = c$ も，直交行列 $Q$ で固有ベクトルの向きに座標軸を回転させれば，交差項 $x_i x_j$ が消えて形や凹凸がひと目でわかる標準形になります。

<aside class="rigor-note" data-summary="直交対角化では逆行列と転置が一致する利点" markdown>
一般の対角化では $P^{-1} A P$ を計算するために逆行列 $P^{-1}$ を求める手間がかかります。しかし実対称行列の直交対角化では，正規直交な固有ベクトルを並べるだけで $P^{-1} = Q^{\mathsf{T}}$ となるため，転置するだけで変換が行えます。
</aside>

<div class="textbook-problems" markdown>
- [直交行列と回転](04_040.md)
- [実対称行列の直交対角化](04_050.md)
- [二次形式の標準形](04_060.md)
</div>

ここまでで実ベクトル空間での直交基底と対称行列の扱いが整いました。次の第5章ではこれを複素ベクトル空間へ広げ，量子力学の土台になるエルミート行列とユニタリー行列を学びます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第5章 エルミート行列とユニタリー行列の基本事項【線形代数】](../05/00_textbook.md){ .related__link }</li>
<li markdown>[偏微分と全微分【微積分】](../../14calculus/05/05_010.md){ .related__link }</li>
<li markdown>[固有関数の直交性と展開【微分方程式】](../../08differential_equations/04/04_050.md){ .related__link }</li>
</ul>
</section>
