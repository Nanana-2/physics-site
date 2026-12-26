---
type: textbook
---

# 軌道角運動量と角運動量代数の基本事項

第5章までは1次元空間の粒子を扱ってきました。しかし原子のまわりの電子のように，実際の多くの物理系は3次元空間を運動しています。

中心からの距離 $r$ だけに依存するポテンシャル $V(r)$ の中では，座標系を回転させても系の形が変わりません。この回転対称性に対応して保存する量が**角運動量**です。

この章では，角運動量を演算子として定義し，成分どうしの交換関係から固有値や球面調和関数，行列表現を導きます。さらに2つの角運動量の合成や，遷移を制限する選択則までを順に整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 波動関数とシュレーディンガー方程式](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第2章 ブラケット記法と量子力学の描像](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 調和振動子](../05/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 軌道角運動量と交換関係

位置演算子 $\hat{\boldsymbol{r}} = (\hat{x}, \hat{y}, \hat{z})$ と運動量演算子 $\hat{\boldsymbol{p}} = (\hat{p}_x, \hat{p}_y, \hat{p}_z)$ の外積として，軌道角運動量演算子 $\hat{\boldsymbol{L}} = \hat{\boldsymbol{r}} \times \hat{\boldsymbol{p}}$ を定義します。

各成分を書き下すと次のようになります。

$$
\hat{L}_x = \hat{y}\hat{p}_z - \hat{z}\hat{p}_y, \qquad \hat{L}_y = \hat{z}\hat{p}_x - \hat{x}\hat{p}_z, \qquad \hat{L}_z = \hat{x}\hat{p}_y - \hat{y}\hat{p}_x
$$

各項に現れる位置と運動量は異なる座標軸の成分なので，互いに可換です。そのため積の順番を入れ替えても演算子は変わらず，3つの成分 $\hat{L}_x, \hat{L}_y, \hat{L}_z$ はすべてエルミート演算子になります。

次に，成分どうしが同時に確定した値をとれるかどうかを交換関係で調べます。正準交換関係 $[\hat{x}, \hat{p}_x] = [\hat{y}, \hat{p}_y] = [\hat{z}, \hat{p}_z] = i\hbar$ と公式 $[A, BC] = [A, B]C + B[A, C]$ を使います。

たとえば $\hat{L}_x$ と $\hat{y}, \hat{p}_y$ の交換関係では，可換な成分が落ちることで次の2式が得られます。

$$
[\hat{L}_x, \hat{y}] = -[\hat{z}\hat{p}_y, \hat{y}] = i\hbar\hat{z}, \qquad [\hat{L}_x, \hat{p}_y] = [\hat{y}\hat{p}_z, \hat{p}_y] = i\hbar\hat{p}_z
$$

添字を入れ替えれば $[\hat{L}_x, \hat{z}] = -i\hbar\hat{y}$ と $[\hat{L}_x, \hat{p}_z] = -i\hbar\hat{p}_y$ も求まります。これらを使って $[\hat{L}_x, \hat{L}_y] = [\hat{L}_x, \hat{z}\hat{p}_x - \hat{x}\hat{p}_z]$ を展開します。

$$
\begin{aligned}
[\hat{L}_x, \hat{L}_y] &= [\hat{L}_x, \hat{z}]\hat{p}_x - \hat{x}[\hat{L}_x, \hat{p}_z] \\
&= (-i\hbar\hat{y})\hat{p}_x - \hat{x}(-i\hbar\hat{p}_y) \\
&= i\hbar(\hat{x}\hat{p}_y - \hat{y}\hat{p}_x) = i\hbar\hat{L}_z
\end{aligned}
$$

成分を $x \to y \to z \to x$ と巡回させても同じ関係が成り立ちます。

$$
[\hat{L}_x, \hat{L}_y] = i\hbar\hat{L}_z, \qquad [\hat{L}_y, \hat{L}_z] = i\hbar\hat{L}_x, \qquad [\hat{L}_z, \hat{L}_x] = i\hbar\hat{L}_y
$$

運動量の成分どうし $[\hat{p}_x, \hat{p}_y] = 0$ とは違い，角運動量の異なる成分は互いに交換しません。つまり $L_x, L_y, L_z$ を同時に1つの値へ確定させることは不可能です。

一方で角運動量の大きさの2乗 $\hat{L}^2 = \hat{L}_x^2 + \hat{L}_y^2 + \hat{L}_z^2$ をとると，すべての成分と可換になります。実際に $\hat{L}_z$ との交換関係を計算すると，2項の符号が打ち消し合います。

$$
\begin{aligned}
[\hat{L}^2, \hat{L}_z] &= [\hat{L}_x^2, \hat{L}_z] + [\hat{L}_y^2, \hat{L}_z] \\
&= \left(\hat{L}_x(-i\hbar\hat{L}_y) + (-i\hbar\hat{L}_y)\hat{L}_x\right) + \left(\hat{L}_y(i\hbar\hat{L}_x) + i\hbar\hat{L}_x\hat{L}_y\right) = 0
\end{aligned}
$$

したがって**全角運動量の2乗** $\hat{L}^2$ と**1つの成分** $\hat{L}_z$ の組には同時固有状態が存在し，2つの量子数で状態を指定できます。

## 昇降演算子と角運動量固有値

前節で得た交換関係は，空間座標を使わなくても角運動量の固有値をすべて決める力をもっています。第5章で調和振動子を $\hat{a}, \hat{a}^\dagger$ で解いたように，ここでも昇降演算子を作って固有値の範囲を導きます。

$\hat{L}^2$ と $\hat{L}_z$ の同時固有状態を $|l, m\rangle$ と書き，固有値方程式を次のように置きます。

$$
\hat{L}^2|l, m\rangle = \lambda|l, m\rangle, \qquad \hat{L}_z|l, m\rangle = m\hbar|l, m\rangle
$$

ここで $\hat{L}_x$ と $\hat{L}_y$ を組み合わせた**昇降演算子** $\hat{L}_\pm$ を導入します。

$$
\hat{L}_+ = \hat{L}_x + i\hat{L}_y, \qquad \hat{L}_- = \hat{L}_x - i\hat{L}_y
$$

成分間の交換関係より，$[\hat{L}_z, \hat{L}_\pm] = \pm\hbar\hat{L}_\pm$ が成り立ちます。これを使って $\hat{L}_\pm|l, m\rangle$ に左から $\hat{L}_z$ を作用させると，次の式が得られます。

$$
\hat{L}_z(\hat{L}_\pm|l, m\rangle) = (\hat{L}_\pm\hat{L}_z \pm \hbar\hat{L}_\pm)|l, m\rangle = (m \pm 1)\hbar(\hat{L}_\pm|l, m\rangle)
$$

$\hat{L}^2$ は $\hat{L}_\pm$ とも可換であるため，$\hat{L}_+$ は $\lambda$ を変えずに $m$ を $1$ つ上げ，$\hat{L}_-$ は $1$ つ下げる働きをします。

次に積 $\hat{L}_-\hat{L}_+$ と $\hat{L}_+\hat{L}_-$ を展開し，交換関係 $[\hat{L}_x, \hat{L}_y] = i\hbar\hat{L}_z$ と $\hat{L}_x^2 + \hat{L}_y^2 = \hat{L}^2 - \hat{L}_z^2$ で整理します。

$$
\hat{L}_\mp\hat{L}_\pm = (\hat{L}_x \mp i\hat{L}_y)(\hat{L}_x \pm i\hat{L}_y) = \hat{L}_x^2 + \hat{L}_y^2 \pm i[\hat{L}_x, \hat{L}_y] = \hat{L}^2 - \hat{L}_z^2 \mp \hbar\hat{L}_z
$$

ここから状態 $\hat{L}_\pm|l, m\rangle$ のノルムの2乗を計算すると，その値は非負でなければなりません。

$$
\|\hat{L}_\pm|l, m\rangle\|^2 = \langle l, m|\hat{L}_\mp\hat{L}_\pm|l, m\rangle = \lambda - m(m \pm 1)\hbar^2 \ge 0
$$

固定された $\lambda$ のもとで $m^2\hbar^2 \le \lambda$ が保たれるため，$m$ を際限なく上げたり下げたりすることはできません。どこかで最大の値 $m_{\max} = l$ に達して $\hat{L}_+|l, l\rangle = 0$ となり，最小の値 $m_{\min}$ に達して $\hat{L}_-|l, m_{\min}\rangle = 0$ となります。

上端 $|l, l\rangle$ に $\hat{L}_-\hat{L}_+$ を作用させると左辺が $0$ になるため，$\hat{L}^2$ の固有値 $\lambda$ が $l$ で表されます。

$$
0 = \hat{L}_-\hat{L}_+|l, l\rangle = (\hat{L}^2 - \hat{L}_z^2 - \hbar\hat{L}_z)|l, l\rangle = \left(\lambda - l(l+1)\hbar^2\right)|l, l\rangle
$$

同様に下端 $\hat{L}_+\hat{L}_-|l, m_{\min}\rangle = 0$ より $m_{\min}(m_{\min}-1) = l(l+1)$ が従い，$m_{\min} \le l$ の条件から $m_{\min} = -l$ が求まります。

下端 $-l$ から昇降演算子で $1$ ずつステップを踏んで上端 $+l$ へ到達する必要があるため，差 $2l$ は非負の整数でなければなりません。こうして許容される量子数とその範囲が定まります。

$$
l = 0, \frac{1}{2}, 1, \frac{3}{2}, \dots, \qquad m = -l, -l+1, \dots, l-1, l
$$

1つの $l$ に対して $m$ は全部で $2l + 1$ 個の値をとります。またノルムの式に $\lambda = l(l+1)\hbar^2$ を戻せば，昇降演算子の作用の係数も得られます。

$$
\hat{L}_\pm|l, m\rangle = \sqrt{l(l+1) - m(m \pm 1)}\,\hbar|l, m \pm 1\rangle
$$

なお $l \gt 0$ では角運動量の大きさ $|\boldsymbol{L}| = \sqrt{l(l+1)}\hbar$ が $z$ 成分の最大値 $l\hbar$ より真に大きくなります。ベクトルが完全に $z$ 軸を向いてしまえば $L_x = L_y = 0$ となり非可換性 $[\hat{L}_x, \hat{L}_y] = i\hbar\hat{L}_z \neq 0$ に反するため，角運動量ベクトルは $z$ 軸まわりに傾いた円錐上を向いています。

<figure class="problem-figure" markdown>
![角運動量の空間量子化とベクトル模型](../../assets/figures/quantum-mechanics/06_000-t1-light.svg#only-light)
![角運動量の空間量子化とベクトル模型](../../assets/figures/quantum-mechanics/06_000-t1-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="角運動量の交換関係と固有値" markdown>
$$
\begin{aligned}
[\hat{L}_x, \hat{L}_y] &= i\hbar\hat{L}_z \quad (\text{巡回}), \qquad [\hat{L}^2, \hat{L}_z] = 0 \\
\hat{L}^2|l, m\rangle &= l(l+1)\hbar^2|l, m\rangle, \qquad \hat{L}_z|l, m\rangle = m\hbar|l, m\rangle \\
\hat{L}_\pm|l, m\rangle &= \sqrt{l(l+1) - m(m \pm 1)}\,\hbar|l, m \pm 1\rangle
\end{aligned}
$$

交換関係だけから固有値 $l(l+1)\hbar^2$ と $-l \le m \le l$ の構造が定まります。
</div>

交換関係の展開と昇降演算子による固有値の導出は，次の2題で手を動かして確認します。

<div class="textbook-problems" markdown>
- [角運動量演算子の交換関係](06_010.md)
- [昇降演算子と角運動量固有値](06_020.md)
</div>

## 球面調和関数と角運動量の行列表現

交換関係の議論だけでは $l$ に半整数 $\dfrac{1}{2}, \dfrac{3}{2}, \dots$ も含まれました。では実際の粒子が空間を回る**軌道角運動量**では，波動関数としてどのような関数が現れるでしょうか。

### 球面調和関数

極座標 $(r, \theta, \phi)$ を用いると，$z$ 成分の演算子は $\hat{L}_z = -i\hbar\dfrac{\partial}{\partial\phi}$ という簡単な形になります。固有値方程式 $\hat{L}_z\psi = m\hbar\psi$ を解くと，方位角 $\phi$ への依存性は $e^{im\phi}$ に比例します。

ここで角度 $\phi$ を $2\pi$ だけ回しても同じ点に戻るため，空間の波動関数は一価性 $e^{im(\phi+2\pi)} = e^{im\phi}$ を満たさなければなりません。この条件により，軌道角運動量では $m$ が整数に限られます。$l$ は非負の**整数** $l = 0, 1, 2, \dots$ になり，$m$ は $-l$ から $l$ までの値をとります。

半整数の場合は空間の回転運動ではなく，第7章で扱う粒子固有の**スピン角運動量**に対応します。

$\hat{L}^2$ と $\hat{L}_z$ の同時固有関数として単位球面上で定義される関数が**球面調和関数** $Y_l^m(\theta, \phi)$ です。

$$
\hat{L}^2 Y_l^m(\theta, \phi) = l(l+1)\hbar^2 Y_l^m(\theta, \phi), \qquad \hat{L}_z Y_l^m(\theta, \phi) = m\hbar Y_l^m(\theta, \phi)
$$

微小立体角 $d\Omega = \sin\theta\,d\theta\,d\phi$ について全立体角にわたって積分すると，異なる $(l, m)$ の間には正規直交関係が成り立ちます。

$$
\int_0^{2\pi} d\phi \int_0^\pi \sin\theta\,d\theta\,[Y_l^m(\theta, \phi)]^* Y_{l'}^{m'}(\theta, \phi) = \delta_{ll'}\delta_{mm'}
$$

最も単純な $l=0, m=0$ の状態は角度によらない定数であり，全立体角が $4\pi$ であることから $Y_0^0(\theta, \phi) = \dfrac{1}{\sqrt{4\pi}}$ となります。続く $l=1, m=0$ では方位角 $\phi$ によらない $Y_1^0(\theta, \phi) = \sqrt{\dfrac{3}{4\pi}}\cos\theta$ が現れ，$z \gt 0$ と $z \lt 0$ に逆符号の分布を作ります。

<figure class="problem-figure" markdown>
![昇降演算子の梯子と球面調和関数 Y_0^0, Y_1^0 の分布](../../assets/figures/quantum-mechanics/06_000-t2-light.svg#only-light)
![昇降演算子の梯子と球面調和関数 Y_0^0, Y_1^0 の分布](../../assets/figures/quantum-mechanics/06_000-t2-dark.svg#only-dark)
</figure>

### 角運動量の行列表現

一方，量子数 $l$ を1つ固定すると，状態空間は $2l+1$ 個の基底 $|l, l\rangle, |l, l-1\rangle, \dots, |l, -l\rangle$ で張られる有限次元ベクトル空間になります。

この有限個の基底をとれば，角運動量演算子を $(2l+1) \times (2l+1)$ の**行列**として書き表すことができます。

例として $l=1$ の場合，基底を $|1, 1\rangle, |1, 0\rangle, |1, -1\rangle$ の順に並べると，$\hat{L}_z$ は対角行列になります。昇降演算子 $\hat{L}_\pm$ は作用係数が $\sqrt{1(2) - m(m\pm 1)} = \sqrt{2}$ となるため，対角線の1つ上または下に成分が並びます。

$$
L_z = \hbar\begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & -1 \end{pmatrix}, \qquad L_+ = \hbar\begin{pmatrix} 0 & \sqrt{2} & 0 \\ 0 & 0 & \sqrt{2} \\ 0 & 0 & 0 \end{pmatrix}, \qquad L_- = \hbar\begin{pmatrix} 0 & 0 & 0 \\ \sqrt{2} & 0 & 0 \\ 0 & \sqrt{2} & 0 \end{pmatrix}
$$

ここで関係式 $\hat{L}_x = \dfrac{1}{2}(\hat{L}_+ + \hat{L}_-)$ と $\hat{L}_y = \dfrac{1}{2i}(\hat{L}_+ - \hat{L}_-)$ に代入すれば，直交成分の行列表現も求まります。

$$
L_x = \frac{\hbar}{\sqrt{2}}\begin{pmatrix} 0 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 0 \end{pmatrix}, \qquad L_y = \frac{\hbar}{\sqrt{2}}\begin{pmatrix} 0 & -i & 0 \\ i & 0 & -i \\ 0 & i & 0 \end{pmatrix}
$$

実際に積を計算すると交換関係 $[L_x, L_y] = i\hbar L_z$ が成り立ち，どの表現をとっても同じ角運動量の代数が保たれていることが確かめられます。

球面調和関数の積分計算と $l=1$ の行列表現は，次の2題で練習します。

<div class="textbook-problems" markdown>
- [球面調和関数](06_030.md)
- [角運動量の行列表現](06_040.md)
</div>

## 角運動量の合成と選択則

最後に，複数の角運動量を足し合わせる問題と，状態間の遷移に関する規則を見ます。どちらも第8章の水素原子や第10章の摂動論で繰り返し使われる道具です。

### 角運動量の合成

2つの独立な角運動量 $\hat{\boldsymbol{J}}_1$ と $\hat{\boldsymbol{J}}_2$ があるとき，その和 $\hat{\boldsymbol{J}} = \hat{\boldsymbol{J}}_1 + \hat{\boldsymbol{J}}_2$ を**全角運動量**と呼びます。

たとえば原子内の電子がもつ軌道角運動量とスピンの間に相互作用 $\hat{\boldsymbol{L}}\cdot\hat{\boldsymbol{S}}$ が働くと，個々の $z$ 成分 $m_1, m_2$ は保存しなくなります。しかし全角運動量 $\hat{\boldsymbol{J}}^2$ と $\hat{J}_z$ は依然として保存するため，直積基底 $|m_1, m_2\rangle$ を組み替えて全角運動量の同時固有状態 $|J, M\rangle$ を作るほうが扱いやすくなります。

合成後の量子数 $J$ は三角形の辺の条件に似た次の範囲を $1$ ずつ変化し，$z$ 成分は単純に和 $M = m_1 + m_2$ になります。

$$
|j_1 - j_2| \le J \le j_1 + j_2, \qquad -J \le M \le J
$$

具体的な作り方を見るため，$j_1 = \dfrac{1}{2}$ と $j_2 = \dfrac{1}{2}$ の2つを合成してみます。とりうる全角運動量は $J = 1$ と $J = 0$ であり，状態数の合計は $3 + 1 = 4$ 個となって直積基底の数 $2 \times 2 = 4$ と一致します。

$M$ が最大値 $1$ をとる組み合わせは1通りしかないため，上端の状態 $|1, 1\rangle = |+\dfrac{1}{2}, +\dfrac{1}{2}\rangle$ が一意に決まります。ここに全角運動量の下降演算子 $\hat{J}_- = \hat{J}_{1-} + \hat{J}_{2-}$ を作用させます。

左辺は係数 $\sqrt{1(2) - 1(0)}\hbar = \sqrt{2}\hbar$ を生み，右辺では各演算子がそれぞれの空間に別々に作用します。両辺を $\sqrt{2}\hbar$ で割ると，$M=0$ の三重項状態が得られます。

$$
|1, 0\rangle = \frac{1}{\sqrt{2}}\left(\left|+\frac{1}{2}, -\frac{1}{2}\right\rangle + \left|-\frac{1}{2}, +\frac{1}{2}\right\rangle\right)
$$

残る一重項状態 $|0, 0\rangle$ は同じ $M=0$ の部分空間に属し，かつ $|1, 0\rangle$ と直交しなければなりません。規格化条件と直交条件を連立させると，符号が逆転した反対称な組み合わせが決まります。

$$
|0, 0\rangle = \frac{1}{\sqrt{2}}\left(\left|+\frac{1}{2}, -\frac{1}{2}\right\rangle - \left|-\frac{1}{2}, +\frac{1}{2}\right\rangle\right)
$$

このように直積基底 $|m_1, m_2\rangle$ を全角運動量基底 $|J, M\rangle$ へ展開するときの展開係数を**クレブシュ・ゴルダン係数**と呼びます。

<figure class="problem-figure" markdown>
![2つのスピン1/2角運動量の合成による三重項と一重項](../../assets/figures/quantum-mechanics/06_000-t3-light.svg#only-light)
![2つのスピン1/2角運動量の合成による三重項と一重項](../../assets/figures/quantum-mechanics/06_000-t3-dark.svg#only-dark)
</figure>

### 交換関係から導く選択則

粒子が光を吸収したり放出したりするときの遷移確率は，遷移前後の状態 $|j, m\rangle$ と $|j', m'\rangle$ で双極子演算子などを挟んだ行列要素の大きさで決まります。

第5章では調和振動子の行列要素 $\langle m|\hat{x}|n\rangle$ が $m = n \pm 1$ 以外で $0$ になることを見ました。3次元の回転対称な系でも，角運動量演算子との交換関係を使うだけで波動関数の積分をせずに**選択則**を導けます。

たとえば位置演算子の成分 $\hat{z}$ は $z$ 軸まわりの回転に対して変わらないため，$[\hat{J}_z, \hat{z}] = 0$ を満たします。この交換関係を遷移前後の状態で挟んで展開します。

$$
\langle j', m'|(\hat{J}_z\hat{z} - \hat{z}\hat{J}_z)|j, m\rangle = (m' - m)\hbar\langle j', m'|\hat{z}|j, m\rangle = 0
$$

右辺が $0$ であることから，行列要素 $\langle j', m'|\hat{z}|j, m\rangle$ が $0$ にならないためには $m' = m$ が必要になります。

同様に $\hat{x} \pm i\hat{y}$ は交換関係 $[\hat{J}_z, \hat{x} \pm i\hat{y}] = \pm\hbar(\hat{x} \pm i\hat{y})$ を満たします。同じように状態ベクトルで挟んで整理すると，別の選択則が得られます。

$$
(m' - m \mp 1)\hbar\langle j', m'|(\hat{x} \pm i\hat{y})|j, m\rangle = 0 \implies m' = m \pm 1
$$

これらの選択則により，電気双極子遷移では磁気量子数の変化が $\Delta m = 0, \pm 1$ の組み合わせだけが許されます。

<div class="tb-box" data-title="角運動量の合成と選択則" markdown>
$$
\begin{aligned}
|j_1 - j_2| &\le J \le j_1 + j_2, \qquad M = m_1 + m_2 \\
[\hat{J}_z, \hat{z}] = 0 &\implies \Delta m = 0, \qquad [\hat{J}_z, \hat{x} \pm i\hat{y}] = \pm\hbar(\hat{x} \pm i\hat{y}) \implies \Delta m = \pm 1
\end{aligned}
$$

下降演算子による合成構成と交換関係による選択則が，どちらも演算子の交換関係だけから導けます。
</div>

クレブシュ・ゴルダン係数の導出と選択則の計算は，最後の2題で実践します。

<div class="textbook-problems" markdown>
- [角運動量の合成](06_050.md)
- [選択則と角運動量](06_060.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[中心力場での変数分離](../08/08_010.md){ .related__link }</li>
<li markdown>[スピン1/2の行列表現](../07/07_010.md){ .related__link }</li>
</ul>
</section>
