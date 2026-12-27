---
type: textbook
---

# 連立方程式と相平面の基本事項

第2章までの1変数の常微分方程式から一歩進み，複数の変数が互いに影響し合いながら時間発展する系を考えます。2階の微分方程式も，位置と速度を別の変数におけば2変数の連立1階方程式に書き直すことができます。

この章では，まず連立1階線形方程式を行列の固有値問題として解く手順と，解の軌道を平面に描いた**相平面**における平衡点の見分け方を整理します。続いて非線形な系の平衡点まわりの線形化と保存系の相図を調べ，最後に方程式を解かずに安定性を判定できるリアプノフ関数を学びます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[固有値と固有ベクトル【線形代数】](../../07linear_algebra/03/03_010.md){ .related__link }</li>
<li markdown>[行列の指数関数【線形代数】](../../07linear_algebra/03/03_060.md){ .related__link }</li>
</ul>
</section>

## 連立1階線形方程式と平衡点の分類

定数行列 $A$ による連立1階線形微分方程式は，ベクトル $\boldsymbol{x}(t)$ を用いて次のように書くことができます。

$$
\frac{d\boldsymbol{x}}{dt} = A\boldsymbol{x}
$$

解として $\boldsymbol{x}(t) = e^{\lambda t}\boldsymbol{v}$ を試すと固有値問題 $A\boldsymbol{v} = \lambda\boldsymbol{v}$ に帰し，$A$ が対角化できるときは固有値 $\lambda_i$ と固有ベクトル $\boldsymbol{v}_i$ の重ね合わせで一般解が表せます。2次元系では次の形になります。

$$
\boldsymbol{x}(t) = c_1 e^{\lambda_1 t}\boldsymbol{v}_1 + c_2 e^{\lambda_2 t}\boldsymbol{v}_2
$$

複素固有値 $\lambda = \alpha \pm i\beta$ が現れたときは，オイラーの公式によって解の実部と虚部を取り出すことで，振幅が $e^{\alpha t}$ で変化しながら角振動数 $\beta$ で回転する実数解が得られます。

2変数の系では，状態 $(x(t), y(t))$ の時間変化を平面上の曲線として描くことができ，これを**相図**，描く平面を**相平面**といいます。時間微分が $0$ になる点 $A\boldsymbol{x} = \boldsymbol{0}$ を**平衡点**といい，そのまわりの軌道の形は $A$ の固有値の符号と虚部の有無によって分類されます。

<figure class="problem-figure" markdown>
![相平面における安定結節点・鞍点・安定渦状点の軌道](../../assets/figures/differential-equations/03_000-t1-light.svg#only-light)
![相平面における安定結節点・鞍点・安定渦状点の軌道](../../assets/figures/differential-equations/03_000-t1-dark.svg#only-dark)
</figure>

上の図のように，固有値がともに負の実数ならすべての軌道が原点へ吸い込まれる**安定結節点**になり，実固有値の符号が異なればある方向に近づいて別の方向に離れていく**鞍点**になります。また固有値が複素共役になると平衡点のまわりを回転し，実部が負なら内向きに巻き込む**安定渦状点**，実部が $0$ なら閉じた軌道を回り続ける**中心**になります。

<div class="tb-box" data-title="2次正方行列のトレース・行列式と平衡点" markdown>
2次正方行列 $A$ のトレース $\tau = \operatorname{tr} A$ と行列式 $\Delta = \det A$ を用いると，固有方程式は次のように書くことができます。

$$
\lambda^2 - \tau\lambda + \Delta = 0
$$

- $\Delta < 0$ のとき，実固有値の符号が異なり**鞍点**になります。
- $\Delta > 0$ かつ $\tau < 0$ のとき，すべての固有値の実部が負で**安定**になります。
- $\Delta > 0$ かつ $\tau > 0$ のとき，すべての固有値の実部が正で**不安定**になります。
</div>

<div class="textbook-problems" markdown>
- [連立1階線形方程式](03_010.md)
- [平衡点の分類](03_020.md)
</div>

## 非線形系の線形化と保存系

現実の物理や生態系のモデルでは，変数どうしの積や三角関数を含む非線形方程式 $\dot{\boldsymbol{x}} = \boldsymbol{f}(\boldsymbol{x})$ がほとんどです。非線形系は一般解を初等関数で書けないことが多いですが，$\boldsymbol{f}(\boldsymbol{x}^*) = \boldsymbol{0}$ を満たす平衡点 $\boldsymbol{x}^*$ のまわりの微小変位 $\boldsymbol{\xi} = \boldsymbol{x} - \boldsymbol{x}^*$ に注目すると，1次テイラー展開によって線形系に近似できます。

$$
\begin{aligned}
\frac{d\boldsymbol{\xi}}{dt} &= J\boldsymbol{\xi} \\
J_{ij} &= \left.\frac{\partial f_i}{\partial x_j}\right|_{\boldsymbol{x} = \boldsymbol{x}^*}
\end{aligned}
$$

この係数行列 $J$ を**ヤコビ行列**といいます。$J$ の固有値の実部がすべて $0$ でない平衡点では，線形化した系の軌道の構造が元の非線形系の平衡点付近の振る舞いと一致します。

一方，摩擦のない振り子のように保存量 $E(x, y)$ をもつ**保存系**では，軌道に沿って時間微分 $dE/dt = 0$ が成り立ちます。そのため軌道は $E(x, y) = \text{const.}$ の等高線の上を動き，相図全体の大域的な形や周期軌道の有無を等高線の様子から直接読み取ることができます。

<div class="textbook-problems" markdown>
- [非線形系の線形化](03_030.md)
- [保存系と相図](03_040.md)
</div>

## リアプノフ関数による安定性

線形化で固有値の実部が $0$ になってしまった場合や，平衡点から離れた大域的な安定性を確かめたい場合には，エネルギーの一般化である**リアプノフ関数** $V(\boldsymbol{x})$ を構成します。

<figure class="problem-figure" markdown>
![リアプノフ関数の等高線を内向きに横切って平衡点へ収束する軌道](../../assets/figures/differential-equations/03_000-t2-light.svg#only-light)
![リアプノフ関数の等高線を内向きに横切って平衡点へ収束する軌道](../../assets/figures/differential-equations/03_000-t2-dark.svg#only-dark)
</figure>

平衡点 $\boldsymbol{x}^*$ で $V(\boldsymbol{x}^*) = 0$ をとり，そのまわりで $V(\boldsymbol{x}) > 0$ を満たす関数 $V(\boldsymbol{x})$ について，軌道に沿った時間変化を連鎖律で計算します。

$$
\frac{dV}{dt} = \nabla V \cdot \dot{\boldsymbol{x}} = \frac{\partial V}{\partial x}\dot{x} + \frac{\partial V}{\partial y}\dot{y}
$$

上の図のように，任意の軌道に沿って $dV/dt \le 0$ ならば軌道は等高線の外へ飛び出すことができず平衡点は安定になり，さらに $\boldsymbol{x} \neq \boldsymbol{x}^*$ で $dV/dt < 0$ ならば平衡点の近くから出発すると，時間がたつにつれて平衡点へ吸い込まれる**漸近安定**であることがわかります。

<aside class="rigor-note" data-summary="線形化で判定できない場合へのリアプノフ関数の役割" markdown>
ヤコビ行列の固有値の実部が $0$ の中心になるとき，無視した2次以上の非線形項の符号によって実際には内側へ巻き込むことも外側へ発散することもあります。リアプノフ関数は高次の項まで含めた正確な $dV/dt$ の符号を見るため，線形化だけでは決まらない境界のケースも確実に判定できます。
</aside>

<div class="textbook-problems" markdown>
- [リアプノフ関数と安定性](03_050.md)
</div>

ここまでで連立微分方程式の解法と相平面での見方がそろいました。次の第4章では，係数が変数を含む2階方程式をべき級数で解く方法と，境界条件のもとでの固有関数展開・グリーン関数へ進みます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第4章 級数解法と境界値問題の基本事項【微分方程式】](../04/00_textbook.md){ .related__link }</li>
<li markdown>[減衰振動の分類【力学】](../../01mechanics/05/05_040.md){ .related__link }</li>
<li markdown>[位相空間と軌道【力学】](../../01mechanics/10/10_090.md){ .related__link }</li>
</ul>
</section>
