---
type: textbook
---

# 中心力場と水素原子の基本事項

第7章まででは1次元のポテンシャルや角運動量・スピンの代数を個別に扱ってきました。これらを組み合わせると，3次元空間のポテンシャルの中を運動する実際の原子を解くことができます。

原子核が電子を引きつけるクーロンポテンシャルのように，中心からの距離 $r$ だけに依存する場を**中心力場**と呼びます。中心力場では座標系を回転させても系が変わらないため角運動量が保存し，角度方向の運動と動径方向の運動を切り離して解けます。

この章では球面調和関数を用いた変数分離と有効ポテンシャルから出発し，水素原子のエネルギー準位と波動関数を導きます。後半ではクーロン場特有の縮退を生む隠れた対称性と，準位を分裂させるスピン軌道相互作用を扱います。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第5章 調和振動子](../05/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 軌道角運動量と角運動量代数](../06/00_textbook.md){ .related__link }</li>
<li markdown>[第7章 スピンと二準位系](../07/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 中心力場での変数分離と有効ポテンシャル

中心力場 $V(r)$ の中にある質量 $m$ の粒子に対して，時間に依存しない3次元シュレーディンガー方程式は次の形をとります。

$$
\left[-\frac{\hbar^2}{2m}\nabla^2 + V(r)\right]\psi(r, \theta, \phi) = E\psi(r, \theta, \phi)
$$

球座標 $(r, \theta, \phi)$ を用いると，ラプラシアン $\nabla^2$ の角度微分の部分は第6章の軌道角運動量演算子の2乗 $\hat{\boldsymbol{L}}^2$ で書き表せます。

$$
\nabla^2 = \frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial}{\partial r}\right) - \frac{\hat{\boldsymbol{L}}^2}{\hbar^2 r^2}
$$

波動関数を動径関数 $R(r)$ と球面調和関数 $Y_{l,m}(\theta, \phi)$ の積 $\psi(r, \theta, \phi) = R(r)Y_{l,m}(\theta, \phi)$ と置くと，$\hat{\boldsymbol{L}}^2 Y_{l,m} = l(l+1)\hbar^2 Y_{l,m}$ より角度依存性が消去されます。さらに動径関数を $u(r) = r R(r)$ に置き換えると，1階微分の項が消えて1次元と同じ形になります。

<div class="tb-box" data-title="動径方程式と有効ポテンシャル" markdown>
$$
\left[-\frac{\hbar^2}{2m}\frac{d^2}{dr^2} + V_{\text{eff}}(r)\right]u(r) = E u(r), \qquad V_{\text{eff}}(r) = V(r) + \frac{\hbar^2 l(l+1)}{2mr^2}
$$

全波動関数が原点で有限にとどまるため，境界条件として $u(0) = 0$ が課されます。
</div>

<aside class="rigor-note" data-summary="u(r) = rR(r) による動径微分の変形を確認する" markdown>
$u(r) = rR(r)$ を $r$ で2回微分すると次のようになります。

$$
\frac{du}{dr} = R + r\frac{dR}{dr}, \qquad \frac{d^2 u}{dr^2} = 2\frac{dR}{dr} + r\frac{d^2 R}{dr^2}
$$

一方，ラプラシアンの動径部分を展開すると次のようになり，両者は一致します。

$$
\frac{1}{r^2}\frac{d}{dr}\left(r^2\frac{dR}{dr}\right) = \frac{d^2 R}{dr^2} + \frac{2}{r}\frac{dR}{dr} = \frac{1}{r}\frac{d^2 u}{dr^2}
$$
</aside>

有効ポテンシャル $V_{\text{eff}}(r)$ の第2項 $\dfrac{\hbar^2 l(l+1)}{2mr^2}$ は，角運動量をもつ粒子が中心から遠ざかろうとする**遠心力ポテンシャル**です。

引力クーロン場 $V(r) = -\dfrac{k}{r}$ を例にとると，$l = 0$ では遠心力項がなく原点へ向かって $-\infty$ へ落ち込みます。一方 $l \ge 1$ では原点付近で正の $r^{-2}$ 項が勝つため高い障壁ができ，途中に極小値 $V_{\min} = -\dfrac{mk^2}{2\hbar^2 l(l+1)}$ をもつ谷が作られます。

<figure class="problem-figure" markdown>
![引力クーロン場における有効ポテンシャルの l 依存性](../../assets/figures/quantum-mechanics/08_000-t1-light.svg#only-light)
![引力クーロン場における有効ポテンシャルの l 依存性](../../assets/figures/quantum-mechanics/08_000-t1-dark.svg#only-dark)
</figure>

中心力場での変数分離と有効ポテンシャルの性質は，次の2題で計算します。

<div class="textbook-problems" markdown>
- [中心力場での変数分離](08_010.md)
- [動径方程式と有効ポテンシャル](08_020.md)
</div>

## 水素原子のエネルギー準位と波動関数

ここからは具体的な中心力場として，水素原子のクーロンポテンシャル $V(r) = -\dfrac{e^2}{4\pi\varepsilon_0 r}$ を解きます。原子核は電子に比べて十分重いため静止していると近似し，束縛状態に対応する負のエネルギー $E \lt 0$ を調べます。

### 無次元化とエネルギーの量子化

エネルギーと長さの尺度を整理するため，次の無次元変数 $\rho$ と無次元パラメータ $\lambda$ を導入します。

$$
\rho = \frac{\sqrt{8m|E|}}{\hbar}r, \qquad \lambda = \frac{me^2}{4\pi\varepsilon_0\hbar\sqrt{2m|E|}}
$$

すると動径方程式は次の標準形になります。

$$
\frac{d^2 u}{d\rho^2} = \left[\frac{1}{4} - \frac{\lambda}{\rho} + \frac{l(l+1)}{\rho^2}\right]u
$$

遠方 $\rho \to \infty$ では $\dfrac{d^2 u}{d\rho^2} \approx \dfrac{1}{4}u$ となり，規格化できる解として $e^{-\rho/2}$ が選ばれます。また原点付近 $\rho \to 0$ では $\dfrac{d^2 u}{d\rho^2} \approx \dfrac{l(l+1)}{\rho^2}u$ に $u \sim \rho^s$ を代入して $s(s-1) = l(l+1)$ が得られ，$R(r) = u/r$ が発散しない解 $s = l + 1$ が選ばれます。

そこで両端の振る舞いを括り出して $u(\rho) = \rho^{l+1}e^{-\rho/2}v(\rho)$ と置き，残りの関数 $v(\rho)$ をべき級数 $v(\rho) = \sum_{k=0}^\infty a_k \rho^k$ で展開します。調和振動子のときと同じように，もし級数が無限に続くと遠方で $v(\rho)$ が $e^{+\rho}$ のように増大し，波動関数が発散してしまいます。

<aside class="rigor-note" data-summary="動径多項式の微分方程式と打ち切り条件を確認する" markdown>
$u(\rho) = \rho^{l+1}e^{-\rho/2}v(\rho)$ を動径方程式へ代入すると，次の方程式が得られます。

$$
\rho\frac{d^2 v}{d\rho^2} + [2(l+1) - \rho]\frac{dv}{d\rho} + (\lambda - l - 1)v = 0
$$

級数展開から係数の漸化式が次の通り従います。

$$
a_{k+1} = \frac{k + l + 1 - \lambda}{(k+1)(k+2l+2)}a_k
$$

$k \to \infty$ で $a_{k+1}/a_k \to 1/k$ となり $e^{\rho}$ と同じ増え方をするため，有限次数 $k = N \ge 0$ で打ち切る条件 $\lambda = N + l + 1$ が必要になります。
</aside>

したがって級数はある整数 $N \ge 0$ で止まらなければならず，$\lambda = N + l + 1 \equiv n$ は正の整数に限られます。この整数 $n$ を**主量子数**といい，1つの $n$ に対して軌道角運動量量子数 $l$ は $0 \le l \le n - 1$ の値をとります。

$\lambda$ の定義式を $E$ について解くと，水素原子のエネルギー準位と特徴的な長さスケールである**ボーア半径** $a_0$ が求まります。

<div class="tb-box" data-title="水素原子のエネルギー準位とボーア半径" markdown>
$$
E_n = -\frac{me^4}{2(4\pi\varepsilon_0)^2\hbar^2 n^2} = -\frac{e^2}{8\pi\varepsilon_0 a_0}\frac{1}{n^2}, \qquad a_0 = \frac{4\pi\varepsilon_0\hbar^2}{me^2}
$$

エネルギー準位は $n$ だけで決まり，基底状態 $n = 1$ の結合エネルギーは約 $13.6\,\mathrm{eV}$ です。
</div>

電子が広がる平均的な半径を $r$ とすると，不確定性関係による運動エネルギーは $\dfrac{\hbar^2}{2mr^2}$ 程度で増え，クーロン引力による位置エネルギーは $-\dfrac{e^2}{4\pi\varepsilon_0 r}$ で下がります。この2つの和が最小になる半径がちょうどボーア半径 $a_0$ であり，原子の大きさが量子力学の定数から自然に決まります。

### 波動関数と動径分布関数

定常状態の波動関数は $\psi_{n,l,m}(r, \theta, \phi) = R_{n,l}(r)Y_{l,m}(\theta, \phi)$ と表されます。たとえば $n=2, l=1, m=0$ の状態では動径部分と角度部分が次のようになります。

$$
R_{2,1}(r) = \frac{1}{\sqrt{24}a_0^{3/2}}\frac{r}{a_0}e^{-r/(2a_0)}, \qquad Y_{1,0}(\theta, \phi) = \sqrt{\frac{3}{4\pi}}\cos\theta
$$

角度部分 $|Y_{1,0}|^2 \propto \cos^2\theta$ は $z$ 軸方向 $\theta = 0, \pi$ で最大になり，赤道面 $\theta = \dfrac{\pi}{2}$ で $0$ になるため，$2p$ 軌道は空間的な向きをもちます。

一方，中心からの距離 $r$ と $r + dr$ の間の薄い球殻に見出される確率を求めるには，体積要素 $r^2\sin\theta\,dr\,d\theta\,d\phi$ を角度で積分します。球面調和関数はすでに全立体角で規格化されているため，距離 $r$ に関する確率密度は $|R_{n,l}(r)|^2$ に球殻の面積因子 $r^2$ を掛けた**動径分布関数** $D(r)$ で与えられます。

<div class="tb-box" data-title="動径分布関数と電子の広がり" markdown>
$$
D(r) = r^2|R_{n,l}(r)|^2, \qquad \int_0^\infty D(r)\,dr = 1
$$

$1s$ 状態ではボーア半径 $r = a_0$ で極大になり，$2p$ 状態では $r = 4a_0$ で極大になります。
</div>

遠心力障壁のない $s$ 軌道は原子核の近くにも確率をもつのに対し，$l \ge 1$ の軌道では因子 $r^{l+1}$ によって原点付近の存在確率が抑えられます。下の図は $1s$，$2s$，$2p$ の動径分布関数の違いを示しています。

<figure class="problem-figure" markdown>
![水素原子の 1s, 2s, 2p 状態の動径分布関数](../../assets/figures/quantum-mechanics/08_000-t2-light.svg#only-light)
![水素原子の 1s, 2s, 2p 状態の動径分布関数](../../assets/figures/quantum-mechanics/08_000-t2-dark.svg#only-dark)
</figure>

水素原子のエネルギー固有値と動径分布関数の計算は，次の2題で確認します。

<div class="textbook-problems" markdown>
- [水素原子のエネルギー準位](08_030.md)
- [水素原子の波動関数](08_040.md)
</div>

## 隠れた対称性とスピン軌道相互作用

得られたエネルギー固有値 $E_n \propto -1/n^2$ を見ると，主量子数 $n$ だけで値が決まり，軌道角運動量量子数 $l$ によってエネルギーが変わりません。たとえば $n=2$ では $2s$ 状態 $|0, 0\rangle$ と3つの $2p$ 状態 $|1, \pm 1\rangle, |1, 0\rangle$ が同じエネルギーに縮退しています。

回転対称性から保証されるのは磁気量子数 $m$ に関する縮退だけなので，$l$ が異なる状態どうしの縮退は，クーロン場が単なる回転より大きな対称性をもっていることの現れです。

### ルンゲ・レンツ対称性

古典力学のケプラー運動では，軌道が楕円のまま閉じていることに対応して，角運動量のほかに長軸の向きを指す**ルンゲ・レンツベクトル**が保存します。

量子力学でもハミルトニアンと可換なルンゲ・レンツ演算子 $\hat{\boldsymbol{M}}$ を定義でき，束縛状態のエネルギー $E \lt 0$ に対して $\hat{\boldsymbol{K}} = \sqrt{-\dfrac{m}{2E}}\hat{\boldsymbol{M}}$ と規格化すると，次の交換関係を満たします。

$$
[\hat{L}_i, \hat{K}_j] = i\hbar\sum_k \epsilon_{ijk}\hat{K}_k, \qquad [\hat{K}_i, \hat{K}_j] = i\hbar\sum_k \epsilon_{ijk}\hat{L}_k
$$

$\hat{K}_z$ は $\hat{L}_z$ と可換ですが $\hat{\boldsymbol{L}}^2$ とは交換しないため，同じエネルギー $E_n$ と同じ $m$ を保ったまま異なる $l$ の状態を結びつけます。その結果，$n=2$ の $|0, 0\rangle$ と $|1, 0\rangle$ は互いに混ざり合う固有空間を作ります。

### スピン軌道相互作用による分裂

現実の原子では電子がスピン $\hat{\boldsymbol{S}}$ をもつため，完全に縮退した準位がわずかに分裂します。電子とともに動く座標系から見ると，正の電荷をもつ原子核が電子のまわりを回って磁場を作っており，電子のスピン磁気モーメントとその磁場が結びつく**スピン軌道相互作用**が働きます。

$$
\hat{H}_{\text{SO}} = \xi(r)\hat{\boldsymbol{L}}\cdot\hat{\boldsymbol{S}}, \qquad \xi(r) = \frac{1}{2m^2c^2}\frac{1}{r}\frac{dV(r)}{dr}
$$

この相互作用があると $\hat{\boldsymbol{L}}$ と $\hat{\boldsymbol{S}}$ は別々には保存せず，第6章の角運動量の合成で導入した**全角運動量** $\hat{\boldsymbol{J}} = \hat{\boldsymbol{L}} + \hat{\boldsymbol{S}}$ が保存します。$\hat{\boldsymbol{J}}^2 = \hat{\boldsymbol{L}}^2 + \hat{\boldsymbol{S}}^2 + 2\hat{\boldsymbol{L}}\cdot\hat{\boldsymbol{S}}$ を変形して同時固有状態 $|n, l, s, j, m_j\rangle$ に作用させると，固有値が $j$ に応じて決まります。

<div class="tb-box" data-title="スピン軌道相互作用の固有値" markdown>
$$
\hat{\boldsymbol{L}}\cdot\hat{\boldsymbol{S}} = \frac{1}{2}\left(\hat{\boldsymbol{J}}^2 - \hat{\boldsymbol{L}}^2 - \hat{\boldsymbol{S}}^2\right) \implies \frac{\hbar^2}{2}\left[j(j+1) - l(l+1) - \frac{3}{4}\right]
$$

$l = 1$ の $2p$ 軌道は $j = \dfrac{3}{2}$ と $j = \dfrac{1}{2}$ の2通りの全角運動量に分かれ，1次のエネルギーシフト $\Delta E_{\text{SO}}$ はそれぞれ $+\dfrac{1}{2}\hbar^2\zeta_{2,1}$ と $-\hbar^2\zeta_{2,1}$ になります。
</div>

ここで $\zeta_{n,l} = \langle\xi(r)\rangle_{n,l}$ は動径部分での期待値です。下の図のように，クーロン場の縮退とスピン軌道相互作用による微細構造の分裂が整理できます。

<figure class="problem-figure" markdown>
![水素原子のエネルギー縮退と 2p 状態のスピン軌道分裂](../../assets/figures/quantum-mechanics/08_000-t3-light.svg#only-light)
![水素原子のエネルギー縮退と 2p 状態のスピン軌道分裂](../../assets/figures/quantum-mechanics/08_000-t3-dark.svg#only-dark)
</figure>

クーロン場の隠れた対称性とスピン軌道相互作用のエネルギー分裂は，最後の2題で確かめます。

<div class="textbook-problems" markdown>
- [水素原子の隠れた対称性と縮退の計算](08_050.md)
- [スピン軌道相互作用](08_060.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第6章 軌道角運動量と角運動量代数](../06/00_textbook.md){ .related__link }</li>
<li markdown>[第7章 スピンと二準位系](../07/00_textbook.md){ .related__link }</li>
</ul>
</section>
