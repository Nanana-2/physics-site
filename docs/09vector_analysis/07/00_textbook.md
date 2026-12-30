---
type: textbook
---

# ベクトル解析の応用の基本事項

これまで学んできた微分演算子，曲線座標，面積分・体積積分，そして発散定理やストークスの定理は，個別の公式としてではなく，物理学のさまざまな分野で法則を記述し計算を推し進める共通の言語として機能します。

この章では，電磁気学・流体力学・連続体力学および曲面・立体の幾何という4つの切り口から，ベクトル解析の道具が実際の物理現象や計算の中でどのように組み合わされるかを俯瞰します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第3章 曲線座標の基本事項【ベクトル解析】](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 積分定理の基本事項【ベクトル解析】](../05/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 デルタ関数とポテンシャル論の基本事項【ベクトル解析】](../06/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 曲面・立体とラプラシアンの計算

物理の問題では，空間に与えられた関数のラプラシアンを具体的に計算し，得られた曲面上で法線・接線ベクトルを組んだり面積分・体積積分を行ったりする基本操作が繰り返し問われます。

曲面がパラメータ表示 $\boldsymbol{r}(u, v)$ で与えられたときの面素ベクトルや，立体全体の質量と重心位置を求める体積積分では，系の対称性に合った座標系を見極めることが計算を簡潔にする鍵になります。また，点源を囲む任意の閉曲面から出る流束を立体角として解釈する視点は，具体的な積分の見通しをよくしてくれます。

<div class="textbook-problems" markdown>
- [ラプラシアンの計算](07_010.md)
- [パラメータ表示した曲面の面積分](07_020.md)
- [体積積分と重心](07_030.md)
- [曲面の法線と単位接ベクトル](07_080.md)
- [立体角と点電荷のフラックス](07_090.md)
</div>

## 流体力学における渦度と循環

流体の速度場 $\boldsymbol{v}(\boldsymbol{r}, t)$ の性質を特徴づける重要な量が**渦度** $\boldsymbol{\omega}$ と**循環** $\Gamma$ です。

$$
\begin{aligned}
\boldsymbol{\omega} &= \nabla \times \boldsymbol{v} \\
\Gamma &= \oint_C \boldsymbol{v} \cdot d\boldsymbol{r}
\end{aligned}
$$

ストークスの定理を速度場にあてはめると，閉曲線 $C$ に沿った循環が，その内部の開曲面 $S$ を貫く渦度の流束に等しいことがわかります。

$$
\Gamma = \int_S \boldsymbol{\omega} \cdot \boldsymbol{n}\,dS
$$

局所的な回転の指標である渦度 $\boldsymbol{\omega}$ と大域的な周回積分の指標である循環 $\Gamma$ を結ぶこの関係は，翼の揚力の起源や渦糸の保存則を議論する際の出発点になります。

<div class="textbook-problems" markdown>
- [流体の渦度と循環](07_040.md)
</div>

## 電磁気学のマクスウェル方程式とエネルギー保存

ベクトル解析の演算子を使って簡潔に書き表される基本法則の代表が，電場 $\boldsymbol{E}$ と磁束密度 $\boldsymbol{B}$ の時間変化と空間分布を結ぶ**マクスウェル方程式**です。電磁気学の基本法則は，任意の閉曲面や開曲面に対する積分形と，空間の各点で成り立つ微分形の2通りの姿で書き表せます。

<div class="tb-box" data-title="積分形と微分形を結ぶ視点" markdown>
発散定理は電束や磁束に関する積分形を $\nabla\cdot\boldsymbol{E}$ や $\nabla\cdot\boldsymbol{B}$ の微分形へ変換し，ストークスの定理はファラデーの法則やアンペール・マクスウェルの法則の周回積分を $\nabla\times\boldsymbol{E}$ や $\nabla\times\boldsymbol{B}$ の微分形へ変換します。
</div>

さらに，外積の発散に関する恒等式にマクスウェル方程式を代入すると，電磁場のエネルギー密度とエネルギー流束を表す**ポインティングベクトル** $\boldsymbol{S} = \boldsymbol{E}\times\boldsymbol{H}$ に関する**ポインティングの定理**が導かれます。

$$
\nabla\cdot(\boldsymbol{E}\times\boldsymbol{H}) = \boldsymbol{H}\cdot(\nabla\times\boldsymbol{E}) - \boldsymbol{E}\cdot(\nabla\times\boldsymbol{H})
$$

この定理は，電流によるジュール発熱の項を含めた電磁場の局所的なエネルギー保存則を与えます。

<div class="textbook-problems" markdown>
- [マクスウェル方程式の積分形と微分形](07_050.md)
- [ポインティングの定理の導出](07_060.md)
</div>

## 連続体力学と応力テンソルの入口

弾性体や粘性流体のような連続体の内部では，隣接する部分どうしが面を通して力を及ぼし合っています。媒質内の仮想的な切断面 $dS$ の単位法線ベクトルを $\boldsymbol{n}$ とするとき，その面に働く単位面積あたりの力であるトラクションベクトル $\boldsymbol{t}$ は，面の向き $\boldsymbol{n}$ に応じて向きも大きさも変わります。

<figure class="problem-figure" markdown>
![連続体内部の面素に作用する法線とトラクションベクトルの図](../../assets/figures/vector-analysis/07_000-t1-light.svg#only-light)
![連続体内部の面素に作用する法線とトラクションベクトルの図](../../assets/figures/vector-analysis/07_000-t1-dark.svg#only-dark)
</figure>

上の図のように，一般の応力状態ではせん断力が働くため $\boldsymbol{t}$ は $\boldsymbol{n}$ と平行になりません。この関係は2階の**応力テンソル** $T$ を用いて線形写像として表されます。

$$
t_i = \sum_{j=1}^3 T_{ij} n_j
$$

静止流体ではせん断応力がなく等方的な静水圧 $p$ のみが働くため $T_{ij} = -p\,\delta_{ij}$ となり，表面に働く力が $-\nabla p$ として体積力に換算されます。より一般的な電磁応力テンソルや弾性力学への橋渡しとして，面を介した力の発散を体積力に読み替える考え方がここでつながります。

<div class="textbook-problems" markdown>
- [応力テンソルの入口](07_070.md)
</div>

これでベクトル解析の全7章が完結しました。演習問題を通して手を動かしながら，物理のさまざまな場面で場の微分と積分を使いこなせる力を固めてください。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[ファラデーの法則と電磁誘導の基本事項【電磁気学】](../../02electromagnetism/06/00_textbook.md){ .related__link }</li>
<li markdown>[マクスウェル方程式と電磁波の基本事項【電磁気学】](../../02electromagnetism/07/00_textbook.md){ .related__link }</li>
<li markdown>[運動方程式と力学の基本事項【力学】](../../01mechanics/02/00_textbook.md){ .related__link }</li>
</ul>
</section>
