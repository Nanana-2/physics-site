---
type: textbook
---

# 曲線座標の基本事項

電線まわりの磁場や点電荷がつくる電場のように，多くの物理系は円柱や球の対称性をもっています。こうした系を無理に直交座標 $(x, y, z)$ で書き下すと式が複雑になりますが，対称性に合わせた**曲線座標**を選ぶと式の見通しがよくなり，計算も簡単になります。

この章では，座標線が互いに直交する一般の**直交曲線座標**から出発して，長さ・面積・体積の微小要素を表すスケール因子を導入します。そのうえで，勾配・発散・回転・ラプラシアンを一般形で導き，よく使われる円筒座標と球座標の公式へ落とし込みます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[重積分の基本事項【微積分】](../../14calculus/06/00_textbook.md){ .related__link }</li>
<li markdown>[第2章 勾配・発散・回転の基本事項【ベクトル解析】](../02/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 一般の直交曲線座標とスケール因子

3次元の位置ベクトル $\boldsymbol{r}(u_1, u_2, u_3)$ が3つのパラメータで表されるとき，各座標をわずかに動かした変位 $d\boldsymbol{r}$ は偏微分の和で与えられます。

$$
d\boldsymbol{r} = \frac{\partial \boldsymbol{r}}{\partial u_1}du_1 + \frac{\partial \boldsymbol{r}}{\partial u_2}du_2 + \frac{\partial \boldsymbol{r}}{\partial u_3}du_3
$$

座標軸どうしが至るところで直交するとき，各座標の増加方向を向く単位ベクトル $\boldsymbol{e}_i$ と，正の比例係数である**スケール因子** $h_i$ を用いて

$$
h_i = \left|\frac{\partial \boldsymbol{r}}{\partial u_i}\right|
$$

と表されます。

$$
d\boldsymbol{r} = h_1 du_1\,\boldsymbol{e}_1 + h_2 du_2\,\boldsymbol{e}_2 + h_3 du_3\,\boldsymbol{e}_3
$$

ここで $\boldsymbol{e}_1 \times \boldsymbol{e}_2 = \boldsymbol{e}_3$ を満たす右手系の正規直交基底を選びます。座標の変化量 $du_i$ に対する実際の空間距離は $h_i du_i$ になる点が重要であり，角度座標のように次元が長さでない変数も $h_i$ が長さに換算してくれます。

<figure class="problem-figure" markdown>
![直交曲線座標の微小直方体とスケール因子の図](../../assets/figures/vector-analysis/03_000-t1-light.svg#only-light)
![直交曲線座標の微小直方体とスケール因子の図](../../assets/figures/vector-analysis/03_000-t1-dark.svg#only-dark)
</figure>

上の図に示した微小な直方体の各辺の長さが $h_1 du_1$，$h_2 du_2$，$h_3 du_3$ となるため，体積要素 $dV$ と $u_3 = \text{const.}$ 面上の面積要素 $dS_3$ などは即座に読み取れます。

<div class="tb-box" data-title="直交曲線座標の線要素と体積要素" markdown>
スケール因子 $h_1, h_2, h_3$ を用いると，線素の2乗と体積要素は

$$
\begin{aligned}
ds^2 &= |d\boldsymbol{r}|^2 = h_1^2 du_1^2 + h_2^2 du_2^2 + h_3^2 du_3^2 \\
dV &= h_1 h_2 h_3\,du_1 du_2 du_3
\end{aligned}
$$

の形になります。

</div>

直交座標からの変数変換で現れるヤコビアン $\partial(x,y,z)/\partial(u_1,u_2,u_3)$ の絶対値は，この $h_1 h_2 h_3$ にほかなりません。また曲面の面積要素は，曲面を張る2つの接ベクトルの外積の大きさからも求められます。

<div class="textbook-problems" markdown>
- [体積要素と面積要素](03_040.md)
</div>

## 曲線座標での微分演算子

直交座標と異なり，曲線座標では基底ベクトル $\boldsymbol{e}_1, \boldsymbol{e}_2, \boldsymbol{e}_3$ 自身が場所によって向きを変えます。そのため，勾配・発散・回転・ラプラシアンの成分表現にはスケール因子 $h_i$ の微分が入り込みます。

まず勾配は，全微分関係 $df = \nabla f \cdot d\boldsymbol{r}$ と $d\boldsymbol{r}$ の展開式を比較するだけで得られます。

$$
\nabla f = \frac{1}{h_1}\frac{\partial f}{\partial u_1}\boldsymbol{e}_1 + \frac{1}{h_2}\frac{\partial f}{\partial u_2}\boldsymbol{e}_2 + \frac{1}{h_3}\frac{\partial f}{\partial u_3}\boldsymbol{e}_3
$$

発散や回転は，各座標面に垂直な基底ベクトルが勾配を使って表せることとナブラの恒等式を組み合わせる方法，あるいは後で学ぶ発散定理・ストークスの定理を微小領域にあてはめる方法によって一般的な形で導けます。

<div class="tb-box" data-title="一般の直交曲線座標における発散・回転・ラプラシアン" markdown>
$\boldsymbol{A} = A_1\boldsymbol{e}_1 + A_2\boldsymbol{e}_2 + A_3\boldsymbol{e}_3$ に対して

$$
\nabla \cdot \boldsymbol{A} = \frac{1}{h_1 h_2 h_3}\left[\frac{\partial}{\partial u_1}(h_2 h_3 A_1) + \frac{\partial}{\partial u_2}(h_3 h_1 A_2) + \frac{\partial}{\partial u_3}(h_1 h_2 A_3)\right]
$$

が成り立ちます。

$$
\begin{aligned}
(\nabla \times \boldsymbol{A})_1 &= \frac{1}{h_2 h_3}\left[\frac{\partial}{\partial u_2}(h_3 A_3) - \frac{\partial}{\partial u_3}(h_2 A_2)\right] \\
\nabla^2 f &= \frac{1}{h_1 h_2 h_3}\left[\frac{\partial}{\partial u_1}\left(\frac{h_2 h_3}{h_1}\frac{\partial f}{\partial u_1}\right) + \frac{\partial}{\partial u_2}\left(\frac{h_3 h_1}{h_2}\frac{\partial f}{\partial u_2}\right) + \frac{\partial}{\partial u_3}\left(\frac{h_1 h_2}{h_3}\frac{\partial f}{\partial u_3}\right)\right]
\end{aligned}
$$
</div>

$\nabla \times \boldsymbol{A}$ の第2成分と第3成分は，添字 $(1, 2, 3)$ を巡回的に入れ替えるだけで得られます。すべてを丸暗記するのではなく，一般式の構造を押さえておくと，円柱座標や球座標など異なる座標系にも同じ手順で書き直せます。

<div class="textbook-problems" markdown>
- [一般の直交曲線座標](03_030.md)
</div>

## 円筒座標と球座標の公式

物理で最もよく登場するのは**円筒座標** $(\rho, \varphi, z)$ と**球座標** $(r, \theta, \varphi)$ です。それぞれの座標変換とスケール因子を押さえておけば，一般公式に代入するだけですべての微分演算子が手に入ります。

円筒座標は軸からの距離 $\rho \ge 0$，方位角 $0 \le \varphi < 2\pi$，高さ $z$ で位置を表します。

$$
x = \rho\cos\varphi,\quad y = \rho\sin\varphi,\quad z = z
$$

このときスケール因子は $(h_\rho, h_\varphi, h_z) = (1, \rho, 1)$ であり，体積要素は $dV = \rho\,d\rho d\varphi dz$ です。勾配と発散は

$$
\begin{aligned}
\nabla f &= \frac{\partial f}{\partial \rho}\boldsymbol{e}_\rho + \frac{1}{\rho}\frac{\partial f}{\partial \varphi}\boldsymbol{e}_\varphi + \frac{\partial f}{\partial z}\boldsymbol{e}_z \\
\nabla \cdot \boldsymbol{A} &= \frac{1}{\rho}\frac{\partial}{\partial \rho}(\rho A_\rho) + \frac{1}{\rho}\frac{\partial A_\varphi}{\partial \varphi} + \frac{\partial A_z}{\partial z}
\end{aligned}
$$

の形をとります。

一方，球座標では原点からの距離 $r \ge 0$，$z$ 軸正方向からの天頂角 $0 \le \theta \le \pi$，$xy$ 平面内の方位角 $0 \le \varphi < 2\pi$ を用います。

<figure class="problem-figure" markdown>
![球座標と局所直交基底ベクトルの図](../../assets/figures/vector-analysis/03_000-t2-light.svg#only-light)
![球座標と局所直交基底ベクトルの図](../../assets/figures/vector-analysis/03_000-t2-dark.svg#only-dark)
</figure>

$$
x = r\sin\theta\cos\varphi,\quad y = r\sin\theta\sin\varphi,\quad z = r\cos\theta
$$

図の幾何関係から円弧の微小長さを読むと，スケール因子は $(h_r, h_\theta, h_\varphi) = (1, r, r\sin\theta)$ となり，体積要素は $dV = r^2 \sin\theta\,dr d\theta d\varphi$ が得られます。一般公式から球座標のラプラシアンを書き下すと

$$
\nabla^2 f = \frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial f}{\partial r}\right) + \frac{1}{r^2\sin\theta}\frac{\partial}{\partial \theta}\left(\sin\theta\frac{\partial f}{\partial \theta}\right) + \frac{1}{r^2\sin^2\theta}\frac{\partial^2 f}{\partial \varphi^2}
$$

となります。

特に $r$ だけに依存する球対称な関数 $f(r)$ に対しては，角度微分の項がすべて落ちて常微分方程式へまとまり，クーロンポテンシャルなどの解を容易に見つけられます。

<div class="textbook-problems" markdown>
- [円筒座標の勾配と発散](03_010.md)
- [球座標のラプラシアン](03_020.md)
</div>

ここまでで曲線座標の微分と微小要素が出そろいました。次の第4章では，空間内の曲線や曲面に沿ってベクトル場を足し合わせる線積分と面積分を学びます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第4章 線積分と面積分の基本事項【ベクトル解析】](../04/00_textbook.md){ .related__link }</li>
<li markdown>[クーロンの法則とガウスの法則の基本事項【電磁気学】](../../02electromagnetism/01/00_textbook.md){ .related__link }</li>
<li markdown>[中心力場と軌道運動の基本事項【力学】](../../01mechanics/07/00_textbook.md){ .related__link }</li>
</ul>
</section>
