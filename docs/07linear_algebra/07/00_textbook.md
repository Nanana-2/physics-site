---
type: textbook
---

# 計算の技法の基本事項

第2章では余因子行列やクラメルの公式を使って逆行列や連立方程式の解を表しました。しかし行列のサイズが大きくなると行列式を何度も計算するのは現実的ではなく，手順を整理した計算技法が必要になります。

この章では，基本変形を系統立てて逆行列を求める**掃き出し法**と，同じ係数行列で右辺を変えながら何度も連立方程式を解くときに効率よく計算できる **LU 分解**を学びます。最後に代数の条件 $P^2 = P$ だけで空間の射影を表す**べき等行列**の性質を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[階数と解の存在【線形代数】](../02/02_040.md){ .related__link }</li>
<li markdown>[核と像，次元定理【線形代数】](../01/01_040.md){ .related__link }</li>
</ul>
</section>

## 掃き出し法と LU 分解

正則行列 $A$ の逆行列 $A^{-1}$ を手で計算するときには，右側に単位行列 $I$ を並べた拡大行列 $[A \mid I]$ に対して行基本変形を繰り返す**掃き出し法**を使います。左側の $A$ が単位行列 $I$ に変わったとき，右側の列の集まりがそのまま $A^{-1}$ になります。

一方，シミュレーションのように係数行列 $A$ は同じまま右辺ベクトル $\boldsymbol{b}$ だけを何度も変えて $A\boldsymbol{x} = \boldsymbol{b}$ を解きたい場面では，あらかじめ $A$ を下三角行列 $L$ と上三角行列 $U$ の積に分解しておく **LU 分解**が便利です。

$$
A = LU
$$

$A = LU$ と分解できていれば，連立方程式 $LU\boldsymbol{x} = \boldsymbol{b}$ は途中のベクトル $\boldsymbol{y} = U\boldsymbol{x}$ を介して2段階の三角行列の方程式に分けることができます。

$$
\begin{aligned}
L\boldsymbol{y} &= \boldsymbol{b} \\
U\boldsymbol{x} &= \boldsymbol{y}
\end{aligned}
$$

三角行列では未知数を上から，あるいは下から順番に代入するだけで解が決まるため，連立方程式を高速に解くことができます。

<aside class="rigor-note" data-summary="LU 分解とピボット選択" markdown>
ガウスの消去法を進める途中で対角成分が $0$ になると割り算ができなくなるため，実際には行の入れ替えを表す置換行列 $P$ を補った $PA = LU$ の形で分解を行います。数値計算では丸め誤差を抑えるために，絶対値が最大の成分を対角に持ってくるピボット選択を合わせて行います。
</aside>

<div class="textbook-problems" markdown>
- [掃き出し法による逆行列](07_010.md)
- [LU 分解と連立方程式](07_020.md)
</div>

## べき等行列と射影

2乗しても自分自身と等しいままになる次の性質を満たす正方行列 $P$ を**べき等行列**といい，空間を特定の部分空間へ移す射影を表します。

$$
P^2 = P
$$

この式に固有ベクトルを掛けると $\lambda^2 = \lambda$ が従うため，べき等行列の固有値は $0$ か $1$ のいずれかに限られます。また $Q = I - P$ とおくと $Q^2 = Q$ かつ $PQ = QP = O$ が成り立ちます。

<figure class="problem-figure" markdown>
![べき等行列 P による空間の直和分解の図](../../assets/figures/linear-algebra/07_000-t1-light.svg#only-light)
![べき等行列 P による空間の直和分解の図](../../assets/figures/linear-algebra/07_000-t1-dark.svg#only-dark)
</figure>

上の図のように，任意のベクトル $\boldsymbol{x}$ は $P\boldsymbol{x} \in \operatorname{Im} P$ と $(I - P)\boldsymbol{x} \in \operatorname{Ker} P$ の和としてただ1通りに分解されます。

<div class="tb-box" data-title="べき等行列による直和分解" markdown>
$P^2 = P$ を満たす正方行列 $P$ に対して，任意のベクトル $\boldsymbol{x}$ は像と核の成分に一意に分解できます。

$$
\boldsymbol{x} = P\boldsymbol{x} + (I - P)\boldsymbol{x}
$$
</div>

さらに $P$ が対称行列またはエルミート行列であれば $\operatorname{Im} P$ と $\operatorname{Ker} P$ が直交し，直交射影になります。これは量子力学の測定で状態を固有空間へ射影する**射影演算子**そのものです。

<div class="textbook-problems" markdown>
- [べき等行列と射影](07_030.md)
</div>

これで線形代数の基本事項が一通りそろいました。ここで扱ったベクトル空間・対角化・内積・射影の考え方は，続く微分方程式の連立系や量子力学の状態空間でそのまま使われます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[連立1階線形方程式【微分方程式】](../../08differential_equations/03/03_010.md){ .related__link }</li>
<li markdown>[ブラケット記法の基本【量子力学】](../../04quantum_mechanics/02/02_010.md){ .related__link }</li>
<li markdown>[固有値問題の変分による特徴づけ【特殊関数・変分法】](../../12special_functions/05/05_120.md){ .related__link }</li>
</ul>
</section>
