---
type: textbook
---

# 連成振動と小振動の基本事項

第5章では，1つの質点がばねにつながれて揺れる単振動を扱いました。しかし実際の分子や橋，結晶格子のように複数の物体がばねや相互作用でつながると，ある質点の動きが隣を引っ張り，運動方程式どうしが絡み合ってそのままでは別々に解けません。

この章では，質点どうしの変位をうまく組み合わせて，全体が同じ角振動数で揺れる**基準振動**を取り出す方法を学びます。さらに質点を一列に無限個つなげていくと，その基準振動がそのまま連続体の波動方程式と**分散関係**へつながることを見ます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第5章 単振動・減衰振動・強制振動](../05/00_textbook.md){ .related__link }</li>
<li markdown>[固有値と固有ベクトル【線形代数】](../../07linear_algebra/03/03_010.md){ .related__link }</li>
<li markdown>[実対称行列の直交対角化【線形代数】](../../07linear_algebra/04/04_050.md){ .related__link }</li>
</ul>
</section>

## 連立運動方程式から基準座標への分解

両端を壁に固定されたばね定数 $k$ のばねと，中央を結ぶばね定数 $k'$ のばねでつながれた質量 $m$ の2つの質点を考えます。つり合いの位置からの水平変位を $x_1, x_2$ とすると，各質点に働く復元力から運動方程式は次の連立式になります。

$$
\begin{aligned}
m\ddot{x}_1 &= -(k + k')x_1 + k'x_2 \\
m\ddot{x}_2 &= k'x_1 - (k + k')x_2
\end{aligned}
$$

左辺が $\ddot{x}_1$ の式に $x_2$ が入り，逆に $\ddot{x}_2$ の式に $x_1$ が入っているため，第5章のように1本ずつ積分することはできません。そこで2本の式の和と差をとり，新しい変数 $y_1 = x_1 + x_2$ と $y_2 = x_1 - x_2$ を作ってみます。

$$
\begin{aligned}
m\ddot{y}_1 &= -k y_1 \\
m\ddot{y}_2 &= -(k + 2k')y_2
\end{aligned}
$$

和と差に変えるだけで，$y_1$ と $y_2$ は互いに絡まない独立な単振動の方程式に分かれました。$y_2 = 0$ すなわち $x_1 = x_2$ のように2つの質点が同じ向きへ同じ大きさで揺れる運動では，中央のばね $k'$ がまったく伸び縮みしないため，角振動数は $\omega_1 = \sqrt{k/m}$ になります。反対に $y_1 = 0$ すなわち $x_1 = -x_2$ と逆向きに揺れると，中央のばねが両側から $2x_1$ だけ押し縮められるため復元力が強まり，より高い角振動数 $\omega_2 = \sqrt{(k+2k')/m}$ で振動します。

<figure class="problem-figure" markdown>
![2質点の基準振動モード](../../assets/figures/mechanics/06_000-t1-light.svg#only-light)
![2質点の基準振動モード](../../assets/figures/mechanics/06_000-t1-dark.svg#only-dark)
</figure>

このように系全体が同じ角振動数で単振動する特別な運動を**基準振動**といい，それぞれを独立に表す $y_1, y_2$ を**基準座標**と呼びます。一般の運動は，初期条件に応じてこれら2つの基準振動を重ね合わせたものとして表されます。

もっとも，2つの質点の質量 $m_1, m_2$ や両端のばね定数が異なるときは，和と差をとるだけではきれいに分かれません。そこで一般の多自由度系では，変位を並べた列ベクトル $\boldsymbol{x}$ に対して運動方程式を行列で書きます。

$$
\boldsymbol{M}\ddot{\boldsymbol{x}} = -\boldsymbol{K}\boldsymbol{x}
$$

ここで $\boldsymbol{M}$ は質量を並べた質量行列，$\boldsymbol{K}$ は平衡点まわりのポテンシャル $U$ の2階偏微分 $K_{ij} = \dfrac{\partial^2 U}{\partial x_i \partial x_j}$ から定まる剛性行列です。すべての座標が同じ角振動数 $\omega$ で揺れる解 $\boldsymbol{x}(t) = \boldsymbol{A}e^{i\omega t}$ を代入すると，微分方程式は振幅ベクトル $\boldsymbol{A}$ に関する行列の**固有値問題**へ変わります。

$$
(\boldsymbol{K} - \omega^2\boldsymbol{M})\boldsymbol{A} = \mathbf{0}
$$

$\boldsymbol{A} \neq \mathbf{0}$ となる解が存在するための条件 $\det(\boldsymbol{K} - \omega^2\boldsymbol{M}) = 0$ を解けば基準角振動数 $\omega$ が求まり，対応する固有ベクトルが各モードにおける変位の比と基準座標への変換を与えます。

<aside class="rigor-note" data-summary="質量が異なる系でも基準座標へ分解できる理由を見る" markdown>
質量行列 $\boldsymbol{M}$ と剛性行列 $\boldsymbol{K}$ がどちらも実対称行列であり，$\boldsymbol{M}$ が正定値であるとき，一般化固有値問題 $\boldsymbol{K}\boldsymbol{A}_r = \omega_r^2\boldsymbol{M}\boldsymbol{A}_r$ の固有値 $\omega_r^2$ は実数になります。

異なる固有値に対応する2つの固有ベクトル $\boldsymbol{A}_r, \boldsymbol{A}_s$ については，次の直交性が成り立ちます。

$$
\boldsymbol{A}_r^{\mathsf{T}}\boldsymbol{M}\boldsymbol{A}_s = 0
$$

この性質により，固有ベクトルを並べた行列で座標変換を行うと，運動エネルギー $T = \dfrac{1}{2}\dot{\boldsymbol{x}}^{\mathsf{T}}\boldsymbol{M}\dot{\boldsymbol{x}}$ とポテンシャルエネルギー $U = \dfrac{1}{2}\boldsymbol{x}^{\mathsf{T}}\boldsymbol{K}\boldsymbol{x}$ の両方が同時に対角化され，交差項のない独立な単振動の和へ分解できます。
</aside>

<div class="tb-box" data-title="多自由度の小振動と基準振動" markdown>
$$
\begin{aligned}
\boldsymbol{M}\ddot{\boldsymbol{x}} &= -\boldsymbol{K}\boldsymbol{x} \\
(\boldsymbol{K} - \omega^2\boldsymbol{M})\boldsymbol{A} &= \mathbf{0} \\
\det(\boldsymbol{K} - \omega^2\boldsymbol{M}) &= 0
\end{aligned}
$$

平衡点のまわりでは $K_{ij} = \dfrac{\partial^2 U}{\partial x_i \partial x_j}$ で剛性行列 $\boldsymbol{K}$ が定まり，固有値 $\omega^2$ から基準角振動数，固有ベクトル $\boldsymbol{A}$ から基準座標が決まります。
</div>

<div class="textbook-problems" markdown>
- [二つの質点の連成振動](06_010.md)
- [基準座標と基準振動](06_020.md)
- [固有値問題としての小振動](06_030.md)
</div>

## 格子振動から連続体の波動へ

同じ考え方を使って，質点の数を2個から無数に増やしてみます。図のように等間隔 $a$ で一列に並んだ質量 $m$ の質点が，隣り合う質点どうしでばね定数 $k$ のばねにより結ばれている系を考えます。

<figure class="problem-figure" markdown>
![等間隔aでばねにつながれた1次元格子鎖](../../assets/figures/mechanics/06_000-t3-light.svg#only-light)
![等間隔aでばねにつながれた1次元格子鎖](../../assets/figures/mechanics/06_000-t3-dark.svg#only-dark)
</figure>

$n$ 番目の質点の平衡位置からの変位を $y_n(t)$ とすると，左右のばねからの力より運動方程式は次のようになります。

$$
m\ddot{y}_n = k(y_{n+1} - 2y_n + y_{n-1})
$$

この離散的な系を調べるには2つの見方があります。1つは，波長が格子間隔 $a$ に比べて非常に長く，質点どうしの間隔を細かくしていった連続体の極限をとる方法です。$n$ 番目の位置を $x = na$ として $y_n(t) = y(x, t)$ と表し，$y_{n\pm 1} = y(x \pm a, t)$ を $a$ の2次までテイラー展開して代入すると，1階の偏微分が打ち消し合って2階の空間微分だけが残ります。線密度 $\rho = m/a$ と弾性定数 $T = ka$ を一定に保って $a \to 0$ の極限をとると，1次元の**波動方程式**が現れます。

$$
\frac{\partial^2 y}{\partial t^2} = \frac{T}{\rho}\frac{\partial^2 y}{\partial x^2}
$$

この極限では，波の伝わる速さは波長によらず一定の値 $v = \sqrt{T/\rho}$ になります。

もう1つは，格子間隔 $a$ を有限のまま残して波動解 $y_n(t) = A e^{i(k_x n a - \omega t)}$ をそのまま代入する方法です。すると角振動数 $\omega$ と波数 $k_x$ のあいだに次の**分散関係**が得られます。

$$
\omega(k_x) = 2\sqrt{\frac{k}{m}}\left|\sin\frac{k_x a}{2}\right|
$$

<figure class="problem-figure" markdown>
![1次元単原子格子の分散関係](../../assets/figures/mechanics/06_000-t2-light.svg#only-light)
![1次元単原子格子の分散関係](../../assets/figures/mechanics/06_000-t2-dark.svg#only-dark)
</figure>

上のグラフを見ると，波数 $k_x$ が小さい長波長領域 $k_x a \ll 1$ では $\sin(k_x a/2) \simeq k_x a/2$ と近似できるため，$\omega \simeq a\sqrt{k/m}\,k_x = v k_x$ と直線になり，連続体の波動方程式の結果とぴったり一致します。しかし波数が大きくなって波長が格子間隔 $a$ に近づくと曲線は寝ていき，波形の山の速さである**位相速度** $v_{\mathrm{p}} = \omega/k_x$ と波束の伝わる速さである**群速度** $v_{\mathrm{g}} = \mathrm{d}\omega/\mathrm{d}k_x$ がずれてきます。境界の $k_x = \pi/a$ では隣り合う質点が互いに逆向きに揺れる定在波となり，群速度が $0$ になってエネルギーを先へ運ばなくなります。

<div class="textbook-problems" markdown>
- [連続体への極限](06_050.md)
- [分散関係と波の伝播](06_060.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[連成振動の基準モード【線形代数】](../../07linear_algebra/06/06_010.md){ .related__link }</li>
<li markdown>[一次元単原子鎖の分散関係【物性物理学】](../../06solid_state/04/04_010.md){ .related__link }</li>
<li markdown>[東大理物 平成28年度 物理学 第2問：独立調和振動子と1次元連成振動子鎖の比熱【院試過去問】](../../pastexam/todai-ributsu/H28_butsuri_2.md){ .related__link }</li>
<li markdown>[東大理物 平成29年度 物理学 第3問：二重振り子の基準振動と断熱的パラメータ変化【院試過去問】](../../pastexam/todai-ributsu/H29_butsuri_3.md){ .related__link }</li>
</ul>
</section>
