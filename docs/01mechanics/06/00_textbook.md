---
type: textbook
---

# 連成振動と小振動の基本事項

第5章では，1つの質点がばねにつながれて揺れる単振動を扱いました。しかし分子や結晶格子のように複数の物体がばねや相互作用でつながると，ある質点の動きが隣を引っ張り，運動方程式どうしが絡み合ってそのままでは別々に解くことができません。

この章では，変位をうまく組み合わせて全体が同じ角振動数で揺れる**基準振動**を取り出す方法を整理します。さらに質点を一列にたくさんつなげていくと，その基準振動が連続体の波動方程式と**分散関係**へつながることを見ます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第5章 単振動・減衰振動・強制振動](../05/00_textbook.md){ .related__link }</li>
<li markdown>[固有値と固有ベクトル【線形代数】](../../07linear_algebra/03/03_010.md){ .related__link }</li>
<li markdown>[実対称行列の直交対角化【線形代数】](../../07linear_algebra/04/04_050.md){ .related__link }</li>
</ul>
</section>

## 2質点の連成振動と基準モード

両端を壁に固定したばね定数 $k$ のばねと，中央を結ぶばね定数 $k'$ のばねでつながれた質量 $m$ の2質点を考えます。つり合いの位置からの水平変位を $x_1, x_2$ とすると，運動方程式は次の連立式になります。

$$
\begin{aligned}
m\ddot{x}_1 &= -(k + k')x_1 + k'x_2 \\
m\ddot{x}_2 &= k'x_1 - (k + k')x_2
\end{aligned}
$$

1本目の式に $x_2$ が入り，2本目の式に $x_1$ が入っているため，1本ずつ独立に積分することはできません。そこで2本の式の和と差をとり，新しい変数 $y_1 = x_1 + x_2$ と $y_2 = x_1 - x_2$ を作ります。

$$
\begin{aligned}
m\ddot{y}_1 &= -k y_1 \\
m\ddot{y}_2 &= -(k + 2k')y_2
\end{aligned}
$$

和と差に変えるだけで，$y_1$ と $y_2$ は独立な単振動の方程式に分かれました。

- **同位相モード** $y_2 = 0$：2質点が同じ向きに同じ大きさで揺れます。中央のばね $k'$ は伸び縮みしないため，角振動数は $\omega_1 = \sqrt{\dfrac{k}{m}}$ です。
- **逆位相モード** $y_1 = 0$：2質点が逆向きに揺れます。中央のばねが $2x_1$ だけ伸縮するため復元力が強まり，角振動数は $\omega_2 = \sqrt{\dfrac{k + 2k'}{m}}$ に上がります。

<figure class="problem-figure" markdown>
![2質点の基準振動モード](../../assets/figures/mechanics/06_000-t1-light.svg#only-light)
![2質点の基準振動モード](../../assets/figures/mechanics/06_000-t1-dark.svg#only-dark)
</figure>

このように系全体が同じ角振動数で単振動する特別な運動を**基準振動**といいます。それぞれを独立に表す $y_1, y_2$ を**基準座標**といい，一般の運動は2つの基準振動の重ね合わせとして表されます。

## 多自由度系の固有値問題

質量 $m_1, m_2$ や両端のばね定数が異なるときは，単純な和と差だけでは分離できません。そこで一般の多自由度系では，変位を並べた列ベクトル $\boldsymbol{x}$ に対して運動方程式を行列で書きます。

$$
\boldsymbol{M}\ddot{\boldsymbol{x}} = -\boldsymbol{K}\boldsymbol{x}
$$

ここで $\boldsymbol{M}$ は質量行列，$\boldsymbol{K}$ は平衡点まわりのポテンシャル $U$ の2階偏微分 $K_{ij} = \dfrac{\partial^2 U}{\partial x_i \partial x_j}$ から定まる剛性行列です。

すべての座標が同じ角振動数 $\omega$ で揺れる解 $\boldsymbol{x}(t) = \boldsymbol{A}e^{i\omega t}$ を代入します。すると微分方程式は，振幅ベクトル $\boldsymbol{A}$ に関する行列の**固有値問題**へ変わります。

$$
(\boldsymbol{K} - \omega^2\boldsymbol{M})\boldsymbol{A} = \mathbf{0}
$$

$\boldsymbol{A} \neq \mathbf{0}$ の解が存在する条件 $\det(\boldsymbol{K} - \omega^2\boldsymbol{M}) = 0$ から基準角振動数 $\omega$ が求まります。対応する固有ベクトル $\boldsymbol{A}$ が，各モードの変位の比と基準座標への変換を与えます。

<aside class="rigor-note" data-summary="質量が異なる系でも基準座標へ分解できる理由を見る" markdown>
質量行列 $\boldsymbol{M}$ と剛性行列 $\boldsymbol{K}$ がどちらも実対称行列であり，$\boldsymbol{M}$ が正定値であるとき，固有値 $\omega_r^2$ は実数になります。

異なる固有値 $\omega_r^2 \neq \omega_s^2$ に対応する固有ベクトル $\boldsymbol{A}_r, \boldsymbol{A}_s$ については，次の直交性が成り立ちます。

$$
\boldsymbol{A}_r^{\mathsf{T}}\boldsymbol{M}\boldsymbol{A}_s = 0
$$

このため固有ベクトルを並べた行列で座標変換すると，運動エネルギー $T = \dfrac{1}{2}\dot{\boldsymbol{x}}^{\mathsf{T}}\boldsymbol{M}\dot{\boldsymbol{x}}$ とポテンシャルエネルギー $U = \dfrac{1}{2}\boldsymbol{x}^{\mathsf{T}}\boldsymbol{K}\boldsymbol{x}$ が同時に対角化され，独立な単振動の和へ分解できます。
</aside>

<div class="tb-box" data-title="多自由度の小振動と基準振動" markdown>
$$
\begin{aligned}
\boldsymbol{M}\ddot{\boldsymbol{x}} &= -\boldsymbol{K}\boldsymbol{x} \\
(\boldsymbol{K} - \omega^2\boldsymbol{M})\boldsymbol{A} &= \mathbf{0} \\
\det(\boldsymbol{K} - \omega^2\boldsymbol{M}) &= 0
\end{aligned}
$$

平衡点のまわりで $K_{ij} = \dfrac{\partial^2 U}{\partial x_i \partial x_j}$ とおくと，固有値 $\omega^2$ から基準角振動数が求まります。
</div>

<div class="textbook-problems" markdown>
- [二つの質点の連成振動](06_010.md)
- [基準座標と基準振動](06_020.md)
- [固有値問題としての小振動](06_030.md)
</div>

## 格子振動と連続体の波動

同じ考え方を使って，質点の数を2個からたくさんに増やします。等間隔 $a$ で一列に並んだ質量 $m$ の質点が，隣り合う質点どうしでばね定数 $k$ のばねにより結ばれている系を考えます。

<figure class="problem-figure" markdown>
![等間隔aでばねにつながれた1次元格子鎖](../../assets/figures/mechanics/06_000-t3-light.svg#only-light)
![等間隔aでばねにつながれた1次元格子鎖](../../assets/figures/mechanics/06_000-t3-dark.svg#only-dark)
</figure>

$n$ 番目の質点の変位を $y_n(t)$ とすると，左右のばねからの力より運動方程式は次のようになります。

$$
m\ddot{y}_n = k(y_{n+1} - 2y_n + y_{n-1})
$$

まず波長が格子間隔 $a$ より十分長い連続体極限を見ます。$x = na$ として $y_n(t) = y(x, t)$ とおき，$y(x \pm a, t)$ を $a$ の2次までテイラー展開すると，$y_{n+1} - 2y_n + y_{n-1} \simeq a^2\dfrac{\partial^2 y}{\partial x^2}$ となります。

線密度 $\rho = \dfrac{m}{a}$ と弾性定数 $T = ka$ を一定に保って $a \to 0$ とすると，1次元の**波動方程式**が現れます。

$$
\frac{\partial^2 y}{\partial t^2} = \frac{T}{\rho}\frac{\partial^2 y}{\partial x^2}
$$

この極限では，波の速さは波長によらず一定の値 $v = \sqrt{\dfrac{T}{\rho}}$ になります。

次に格子間隔 $a$ を有限のまま残し，波動解 $y_n(t) = A e^{i(k_x n a - \omega t)}$ を運動方程式に代入します。オイラーの公式 $e^{ik_x a} + e^{-ik_x a} = 2\cos(k_x a)$ と半角の公式を使うと，次の関係が得られます。

$$
-m\omega^2 = k\left(2\cos(k_x a) - 2\right) = -4k\sin^2\frac{k_x a}{2}
$$

したがって角振動数 $\omega$ と波数 $k_x$ を結ぶ**分散関係**は次の形になります。

$$
\omega(k_x) = 2\sqrt{\frac{k}{m}}\left|\sin\frac{k_x a}{2}\right|
$$

<figure class="problem-figure" markdown>
![1次元単原子格子の分散関係](../../assets/figures/mechanics/06_000-t2-light.svg#only-light)
![1次元単原子格子の分散関係](../../assets/figures/mechanics/06_000-t2-dark.svg#only-dark)
</figure>

波数が小さい $k_x a \ll 1$ の領域では $\sin\dfrac{k_x a}{2} \simeq \dfrac{k_x a}{2}$ となるため，$\omega \simeq a\sqrt{\dfrac{k}{m}}\,k_x = v k_x$ と連続体の結果に一致します。

一方，波長が格子間隔 $a$ に近づくと曲線は寝ていき，**位相速度** $v_{\mathrm{p}} = \dfrac{\omega}{k_x}$ と**群速度** $v_{\mathrm{g}} = \dfrac{d\omega}{dk_x}$ がずれてきます。境界の $k_x = \dfrac{\pi}{a}$ では隣り合う質点が逆向きに揺れる定在波となり，群速度が $0$ になってエネルギーを先へ運ばなくなります。

<div class="textbook-problems" markdown>
- [連続体への極限](06_050.md)
- [分散関係と波の伝播](06_060.md)
</div>

これで直線上の連成振動から連続体の波までのつながりがそろいました。続く第7章では，惑星運動のように力が常に原点方向を向く中心力場での軌道を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第7章 中心力場と軌道運動](../07/00_textbook.md){ .related__link }</li>
<li markdown>[連成振動の基準モード【線形代数】](../../07linear_algebra/06/06_010.md){ .related__link }</li>
<li markdown>[一次元単原子鎖の分散関係【物性物理学】](../../06solid_state/04/04_010.md){ .related__link }</li>
<li markdown>[東大理物 平成28年度 物理学 第2問：独立調和振動子と1次元連成振動子鎖の比熱【院試過去問】](../../pastexam/todai-ributsu/H28_butsuri_2.md){ .related__link }</li>
<li markdown>[東大理物 平成29年度 物理学 第3問：二重振り子の基準振動と断熱的パラメータ変化【院試過去問】](../../pastexam/todai-ributsu/H29_butsuri_3.md){ .related__link }</li>
</ul>
</section>
