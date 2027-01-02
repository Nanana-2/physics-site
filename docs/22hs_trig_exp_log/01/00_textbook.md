---
type: textbook
---

# 三角比と図形への応用の基本事項

<section class="related related--prereq" markdown>

## 前提とする基本事項

* [図形の性質の要所の基本事項](../../21hs_functions_geometry/03/00_textbook.md)
* [点・直線と円の方程式の基本事項](../../21hs_functions_geometry/04/00_textbook.md)

</section>

直角三角形の辺の比を角度の関数として整理したものが**三角比**です。
辺の比に名前を付けておくと，図形の中に隠れた長さと角度の関係を数の計算へ置き換えることができます。
本章では，$0^\circ$ から $180^\circ$ までの三角比の定義を出発点として，正弦定理・余弦定理・面積公式，そして空間のベクトル内積とのつながりまでを順に整理します。

---

## 直角三角形から半円上の座標へ

鋭角 $0^\circ < \theta < 90^\circ$ に対しては，斜辺の長さが $r$，角 $\theta$ に対する対辺が $y$，隣辺が $x$ の直角三角形を考えます。
このとき $\sin\theta = \dfrac{y}{r}$，$\cos\theta = \dfrac{x}{r}$，$\tan\theta = \dfrac{y}{x}$ と定めます。

この定義を鈍角 $90^\circ < \theta < 180^\circ$ まで広げるために，座標平面上で原点 $O$ を中心とする半径 $r$ の上半円を考えます。
半円上の点 $P(x, y)$ をとれば，鋭角のときと同じ式で鈍角の三角比も定めることができます。

![単位半円上の点Pと三角比の定義](../../assets/figures/hs-trig-exp-log/01_000-t1-light.svg#only-light){ .figure-svg }
![単位半円上の点Pと三角比の定義](../../assets/figures/hs-trig-exp-log/01_000-t1-dark.svg#only-dark){ .figure-svg }

とくに半径を $r = 1$ とした単位半円上では，点 $P$ の座標そのものが $(\cos\theta, \sin\theta)$ になります。
したがって $90^\circ < \theta \le 180^\circ$ では $x$ 座標が負になるため，$\cos\theta$ と $\tan\theta$ は負の値をとります。
また，単位半円上で $y$ 軸に関して対称な $2$ 点を見比べれば，補角 $180^\circ - \theta$ に対して $\sin(180^\circ - \theta) = \sin\theta$，$\cos(180^\circ - \theta) = -\cos\theta$ が成り立つことがわかります。

---

## 三角比の相互関係

半円上の点 $P(\cos\theta, \sin\theta)$ は円の方程式 $x^2 + y^2 = 1$ を満たします。
この幾何学的な条件と傾き $\tan\theta = \dfrac{y}{x}$ を組み合わせると，三角比どうしを結ぶ $3$ つの基本関係式が出てきます。

<div class="tb-box" data-title="三角比の相互関係" markdown>

* $0^\circ \le \theta \le 180^\circ$ に対して次の $2$ 式が成り立ちます。

$$
\sin^2\theta + \cos^2\theta = 1
$$

* さらに $\theta \ne 90^\circ$ のとき次の $2$ 式が成り立ちます。

$$
\begin{aligned}
\tan\theta &= \frac{\sin\theta}{\cos\theta} \\
1 + \tan^2\theta &= \frac{1}{\cos^2\theta}
\end{aligned}
$$

</div>

$3$ 番目の式は，$\sin^2\theta + \cos^2\theta = 1$ の両辺を $\cos^2\theta$ で割ると得ることができます。
この $3$ 式を用いると，$\sin\theta$，$\cos\theta$，$\tan\theta$ のうち $1$ つの値がわかれば残りの $2$ つの値も計算できます。
ただし平方根をとるときは，$\theta$ が鋭角か鈍角かによって $\cos\theta$ と $\tan\theta$ の符号を確かめる必要があります。

---

## 正弦定理・余弦定理と面積公式

任意の $\triangle ABC$ において，外接円の中心 $O'$ から直径 $BD$ を引くと，円周角の定理より $\angle A = \angle D$ かつ $\angle BCD = 90^\circ$ となります。
この直角三角形 $\triangle BCD$ の辺の比をとれば $a = 2R\sin A$ が導かれ，残りの角についても同じ形が成り立ちます。

![外接円の直径を用いた正弦定理の導出](../../assets/figures/hs-trig-exp-log/01_000-t2-light.svg#only-light){ .figure-svg }
![外接円の直径を用いた正弦定理の導出](../../assets/figures/hs-trig-exp-log/01_000-t2-dark.svg#only-dark){ .figure-svg }

また，頂点 $C$ から対辺 $AB$ またはその延長へ垂線を下ろして三平方の定理を当てはめると，$3$ 辺と $1$ つの角を結ぶ余弦定理が出てきます。
三角形の面積 $S$ も垂線の長さ $b\sin A$ を用いて表すことができます。

<div class="tb-box" data-title="正弦定理・余弦定理と面積公式" markdown>

* 正弦定理と外接円の半径 $R$

$$
\begin{aligned}
\frac{a}{\sin A} &= \frac{b}{\sin B} \\
&= \frac{c}{\sin C} \\
&= 2R
\end{aligned}
$$

* 余弦定理

$$
a^2 = b^2 + c^2 - 2bc\cos A
$$

* 面積公式と内接円の半径 $r$

$$
\begin{aligned}
S &= \frac{1}{2}bc\sin A \\
&= \frac{1}{2}r(a + b + c)
\end{aligned}
$$

</div>

辺と対角のペアがわかっている場面では正弦定理を，$2$ 辺とその間の角または $3$ 辺がわかっている場面では余弦定理を選びます。
この使い分けを意識すると，平面上の四角形や空間の測量問題でも必要な辺と角を順に取り出すことができます。

---

## 内積と行列式への橋渡し

余弦定理 $c^2 = a^2 + b^2 - 2ab\cos\theta$ の右辺にある積 $ab\cos\theta$ は，大学で学ぶベクトル空間の**内積** $\boldsymbol{a}\cdot\boldsymbol{b}$ そのものです。
空間内で $2$ 本のベクトル $\boldsymbol{a}, \boldsymbol{b}$ が張る三角形に余弦定理を当てはめると，成分どうしの積の和だけで $2$ つのベクトルのなす角を測ることができます。

<aside class="rigor-note" data-summary="余弦定理と面積公式のベクトル・行列式による表現" markdown>

始点をそろえた $2$ つのベクトル $\boldsymbol{a}, \boldsymbol{b}$ の先端を結ぶ辺は差ベクトル $\boldsymbol{b} - \boldsymbol{a}$ で表されます。
この三角形に余弦定理を使うと，内積 $\boldsymbol{a}\cdot\boldsymbol{b} = |\boldsymbol{a}||\boldsymbol{b}|\cos\theta$ が次の関係で結び付きます。

$$
\begin{aligned}
|\boldsymbol{b} - \boldsymbol{a}|^2 &= |\boldsymbol{a}|^2 + |\boldsymbol{b}|^2 - 2|\boldsymbol{a}||\boldsymbol{b}|\cos\theta \\
&= |\boldsymbol{a}|^2 + |\boldsymbol{b}|^2 - 2\boldsymbol{a}\cdot\boldsymbol{b}
\end{aligned}
$$

ここで $3$ 次元空間の成分 $\boldsymbol{a} = (a_1, a_2, a_3)$，$\boldsymbol{b} = (b_1, b_2, b_3)$ を用いて左辺を展開すると，内積の成分表示 $\boldsymbol{a}\cdot\boldsymbol{b} = a_1 b_1 + a_2 b_2 + a_3 b_3$ が導かれます。

また，面積公式 $S = \dfrac{1}{2}|\boldsymbol{a}||\boldsymbol{b}|\sin\theta$ は，大学線形代数学や力学で登場する外積の大きさ $|\boldsymbol{a} \times \boldsymbol{b}|$ の半分にあたります。
平面ベクトル $\boldsymbol{a} = (a_1, a_2)$，$\boldsymbol{b} = (b_1, b_2)$ の場合には，$2 \times 2$ 行列の行列式を用いて次の形に書くこともできます。

$$
\begin{aligned}
S &= \frac{1}{2}\sqrt{|\boldsymbol{a}|^2|\boldsymbol{b}|^2 - (\boldsymbol{a}\cdot\boldsymbol{b})^2} \\
&= \frac{1}{2}|a_1 b_2 - a_2 b_1|
\end{aligned}
$$

このように三角比の計算は，座標成分による高次元の角度や体積の計算へそのまま拡張することができます。

</aside>

---

## 演習問題

<div class="textbook-problems" markdown>

* [鋭角と鈍角の三角比の定義](01_010.md)
* [有名角の三角比と相互関係の計算練習](01_020.md)
* [三角比の相互関係と対称式の値](01_030.md)
* [鈍角を含む三角方程式と不等式](01_040.md)
* [正弦定理と外接円の半径](01_050.md)
* [余弦定理と辺・角の計算](01_060.md)
* [三角形の形状判定と辺角の等式](01_070.md)
* [三角形の面積公式と内接円の半径](01_080.md)
* [円に内接する四角形の対角線と面積](01_090.md)
* [空間図形の測量と四面体の体積](01_100.md)
* [角の二等分線の長さと面積分割](01_110.md)
* [ヘロンの公式と空間の余弦定理への接続](01_120.md)

</div>

<section class="related" markdown>

## 関連する基本事項

* [内積空間と直交化の基本事項](../../07linear_algebra/04/00_textbook.md)
* [ベクトルの代数と微分の基本事項](../../09vector_analysis/01/00_textbook.md)

</section>
