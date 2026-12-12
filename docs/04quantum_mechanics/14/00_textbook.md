---
type: textbook
---

# 量子力学と対称性・群論の基本事項

第3章ではポテンシャルの左右対称性から波動関数が偶関数と奇関数に分かれることを見ましたし，第8章では回転対称性によって動径方向と角度方向が分離できました。系の形を変えない**対称操作**があると，微分方程式をすべて解ききらなくてもエネルギー準位の縮退や遷移の有無を見通せます。

このような対称操作を数学的に整理した枠組みが**群論**です。表現行列と**指標**を使うと，摂動で対称性が下がったときに縮退がどう分裂するか，どの遷移の行列要素がゼロになるかを計算の前から系統的に判定できます。

この章では量子状態や演算子のユニタリー変換と保存則から出発し，点群の定義と表現を経て，結晶場分裂や**選択則**を具体的な計算とともに順に確かめます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第3章 1次元束縛問題](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 軌道角運動量と角運動量代数](../06/00_textbook.md){ .related__link }</li>
<li markdown>[第8章 中心力場と水素原子](../08/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 対称操作・保存量・点群

空間の並進や回転，鏡映といった対称操作を施すと，量子状態 $|\psi\rangle$ は新しい状態 $|\psi'\rangle = \hat{U}|\psi\rangle$ に変わります。内積や遷移確率を保つため，$\hat{U}$ は $\hat{U}^\dagger\hat{U} = 1$ を満たすユニタリー演算子でなければなりません。

状態と観測量 $\hat{A}$ を同時に変換しても物理的な期待値が変わらない条件 $\langle\psi'|\hat{A}'|\psi'\rangle = \langle\psi|\hat{A}|\psi\rangle$ を課すと，$\langle\psi|\hat{U}^\dagger\hat{A}'\hat{U}|\psi\rangle = \langle\psi|\hat{A}|\psi\rangle$ より演算子の変換則が得られます。

$$
\hat{A}' = \hat{U}\hat{A}\hat{U}^\dagger = \hat{U}\hat{A}\hat{U}^{-1}
$$

具体例として，位置を $a$ だけずらす1次元並進演算子 $\hat{T}(a) = e^{-i\hat{p}a/\hbar}$ を位置演算子 $\hat{x}$ に作用させてみます。$\hat{T}^\dagger(a) = \hat{T}(-a)$ と $\hat{T}(a)|x\rangle = |x + a\rangle$ を使うと，任意の位置固有状態に対して次が成り立ちます。

$$
\hat{T}(a)\hat{x}\hat{T}^\dagger(a)|x\rangle = \hat{T}(a)\hat{x}|x - a\rangle = (x - a)\hat{T}(a)|x - a\rangle = (\hat{x} - a)|x\rangle
$$

状態を正の向きへ $a$ だけずらすと，位置演算子は $\hat{x}' = \hat{x} - a$ に変わることがわかります。

連続的な対称操作では，微小パラメータ $\delta\theta$ とエルミートな**生成元** $\hat{G}$ を用いて次のように展開できます。

$$
\hat{U} = 1 - \frac{i}{\hbar}\hat{G}\delta\theta + O\bigl((\delta\theta)^2\bigr)
$$

ハミルトニアンが不変である条件 $\hat{U}\hat{H}\hat{U}^\dagger = \hat{H}$ すなわち $\hat{U}\hat{H} = \hat{H}\hat{U}$ にこれを代入すると，$\delta\theta$ の1次の項から $[\hat{H}, \hat{G}] = 0$ が得られます。

ハイゼンベルクの運動方程式 $\dfrac{d\hat{G}}{dt} = \dfrac{1}{i\hbar}[\hat{G}, \hat{H}]$ と合わせると，生成元 $\hat{G}$ の時間変化がゼロになり，対称性に対応する物理量が保存します。

<div class="tb-box" data-title="ユニタリー対称変換と保存量" markdown>
$$
|\psi'\rangle = \hat{U}|\psi\rangle, \qquad \hat{A}' = \hat{U}\hat{A}\hat{U}^\dagger
$$

$$
\hat{U}\hat{H}\hat{U}^\dagger = \hat{H} \implies [\hat{H}, \hat{G}] = 0 \implies \frac{d\hat{G}}{dt} = 0
$$

並進対称性からは運動量 $\hat{\boldsymbol{p}}$ の保存が，回転対称性からは軌道角運動量 $\hat{\boldsymbol{L}}$ の保存が導かれます。
</div>

ある系を不変に保つ対称操作を集めると，2つの操作を続けて行う合成もまた対称操作になり，**群**をなします。群 $G$ は積に関する閉性，結合法則 $(ab)c = a(bc)$，単位元 $e$ の存在，および各元 $a$ に対する逆元 $a^{-1}$ の存在の4条件を満たします。

最も単純な例は恒等変換 $\hat{E}$ と空間反転 $\hat{I}$ からなる2元の群 $\{\hat{E}, \hat{I}\}$ で，$\hat{I}^2 = \hat{E}$ より逆元は $\hat{I}^{-1} = \hat{I}$ です。

分子や結晶のように空間の1点を動かさない対称操作の集まりは**点群**とよばれます。具体例として水分子の対称性を表す **$C_{2v}$ 点群**を調べます。

$z$ 軸まわりの180度回転 $\hat{C}_2$，$xz$ 平面による鏡映 $\hat{\sigma}_v$，$yz$ 平面による鏡映 $\hat{\sigma}_v'$ を点 $(x, y, z)$ へ作用させると次のようになります。

$$
\hat{C}_2(x, y, z) = (-x, -y, z), \qquad \hat{\sigma}_v(x, y, z) = (x, -y, z), \qquad \hat{\sigma}_v'(x, y, z) = (-x, y, z)
$$

ここで $\hat{C}_2$ に続けて $\hat{\sigma}_v$ を行う合成操作 $\hat{\sigma}_v\hat{C}_2$ を計算すると，$\hat{\sigma}_v(-x, -y, z) = (-x, y, z) = \hat{\sigma}_v'(x, y, z)$ となり，もう一方の鏡映に一致します。同じ操作の2乗はいずれも $\hat{E}$ へ戻るため，積表は次の通り閉じます。

<figure class="problem-figure" markdown>
![C2v点群の対称要素と合成操作の閉性](../../assets/figures/quantum-mechanics/14_000-t1-light.svg#only-light)
![C2v点群の対称要素と合成操作の閉性](../../assets/figures/quantum-mechanics/14_000-t1-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="群の公理と C_{2v} 点群の積表" markdown>
| | $\hat{E}$ | $\hat{C}_2$ | $\hat{\sigma}_v$ | $\hat{\sigma}_v'$ |
| :---: | :---: | :---: | :---: | :---: |
| **$\hat{E}$** | $\hat{E}$ | $\hat{C}_2$ | $\hat{\sigma}_v$ | $\hat{\sigma}_v'$ |
| **$\hat{C}_2$** | $\hat{C}_2$ | $\hat{E}$ | $\hat{\sigma}_v'$ | $\hat{\sigma}_v$ |
| **$\hat{\sigma}_v$** | $\hat{\sigma}_v$ | $\hat{\sigma}_v'$ | $\hat{E}$ | $\hat{C}_2$ |
| **$\hat{\sigma}_v'$** | $\hat{\sigma}_v'$ | $\hat{\sigma}_v$ | $\hat{C}_2$ | $\hat{E}$ |

積の順序を入れ替えても結果が変わらないため，$C_{2v}$ は4つの元からなる可換群になります。
</div>

対称操作の変換則，保存量の導出，および点群の積表の構成は，次の4題で確認します。

<div class="textbook-problems" markdown>
- [対称操作による波動関数と演算子の変換](14_010.md)
- [対称性と保存量](14_020.md)
- [群の定義と対称操作の群](14_030.md)
- [点群と簡単な対称性の分類](14_040.md)
</div>

## 群の表現・縮退・対称性の低下による準位分裂

群 $G$ の各元 $g$ に対して，積の関係 $D(g_1 g_2) = D(g_1)D(g_2)$ を保つ正方行列 $D(g)$ を割り当てたものを**群の表現**とよびます。

$C_{2v}$ の各操作を3次元座標ベクトル $\boldsymbol{r} = (x, y, z)^T$ に作用させる表現行列を書き出すと，どれも対角行列になります。

$$
D(\hat{C}_2) = \begin{pmatrix} -1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad D(\hat{\sigma}_v) = \begin{pmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad D(\hat{\sigma}_v') = \begin{pmatrix} -1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$

これは $x, y, z$ が互いに混ざらずに別々の1次元表現へ分解されることを示しています。基底を取り替えてもこれ以上小さなブロックに分けられない表現を**既約表現**，分解できる表現を**可約表現**といいます。

基底の取り替え $P^{-1}D(g)P$ を行っても行列の対角和 $\chi(g) = \mathrm{Tr}\,D(g)$ は変わらないため，各元の**指標**を並べた組を見れば可約表現の分解が一意に決まります。先ほどの $C_{2v}$ では，各座標の変換が指標表の $x \in B_1$，$y \in B_2$，$z \in A_1$ にそれぞれ対応します。

<div class="tb-box" data-title="群の表現・直和分解・指標" markdown>
$$
D(g_1 g_2) = D(g_1)D(g_2), \qquad \chi(g) = \mathrm{Tr}\,D(g)
$$

$$
D(g) = \bigoplus_{\mu} n_\mu D^{(\mu)}(g) \implies \chi(g) = \sum_{\mu} n_\mu \chi^{(\mu)}(g)
$$

可約表現の指標は，含まれる既約表現の指標を重複度 $n_\mu$ 倍して足し合わせた和に一致します。
</div>

ここで量子力学のエネルギー準位と既約表現がどう結び付くかを確かめます。対称群 $G$ のすべての操作 $\hat{R}$ とハミルトニアンが可換 $[\hat{H}, \hat{R}] = 0$ であるとし，エネルギー $E$ に $d$ 個の線形独立な固有状態 $|\psi_1\rangle, \dots, |\psi_d\rangle$ が縮退しているとします。

$\hat{H}(\hat{R}|\psi_i\rangle) = \hat{R}\hat{H}|\psi_i\rangle = E(\hat{R}|\psi_i\rangle)$ より，対称操作を施した状態も同じエネルギー $E$ をもつため，元の固有空間の中で線形結合として展開できます。

$$
\hat{R}|\psi_i\rangle = \sum_{j=1}^{d} |\psi_j\rangle D_{ji}(\hat{R})
$$

続いて2つの操作 $\hat{A}, \hat{B}$ を順に作用させて比較すると，変換行列が積の関係を満たします。

$$
\hat{A}\hat{B}|\psi_i\rangle = \sum_{k=1}^{d}|\psi_k\rangle\sum_{j=1}^{d} D_{kj}(\hat{A})D_{ji}(\hat{B}) = \sum_{k=1}^{d}|\psi_k\rangle D_{ki}(\hat{A}\hat{B})
$$

偶然の縮退がなければこの空間はさらに不変部分空間へ分かれない既約表現になり，エネルギー準位の縮退度 $d$ は対応する既約表現の次元 $d_{\mathrm{irr}}$ に等しくなります。

この性質を使うと，原子を結晶中へ置いたときの**結晶場分裂**を具体的に計算できます。球対称な自由原子の $d$ 軌道は $l = 2$ より $2l + 1 = 5$ 重に縮退し，3次元回転群 $SO(3)$ の5次元既約表現 $D^{(2)}$ をつくります。

この原子を立方体結晶の中に置くと，系の対称性は $SO(3)$ から部分群である立方体点群 $O$ へ低下します。回転角 $\theta$ に対する指標公式 $\chi^{(l)}(\theta) = \dfrac{\sin[(l + 1/2)\theta]}{\sin(\theta/2)}$ に $l = 2$ を代入し，点群 $O$ の各操作について指標を求めます。

$$
\chi^{(2)}(0) = 5, \quad \chi^{(2)}\left(\frac{2\pi}{3}\right) = -1, \quad \chi^{(2)}(\pi) = 1, \quad \chi^{(2)}\left(\frac{\pi}{2}\right) = -1
$$

操作の順 $(\hat{E}, \hat{C}_3, \hat{C}_2, \hat{C}_4, \hat{C}_2')$ に並べると $\chi^{(2)} = (5, -1, 1, -1, 1)$ となります。点群 $O$ の指標表にある2次元既約表現 $E$ の指標 $(2, -1, 2, 0, 0)$ と3次元既約表現 $T_2$ の指標 $(3, 0, -1, -1, 1)$ を足すと $(5, -1, 1, -1, 1)$ にぴったり一致するため，直和分解 $D^{(2)} = E \oplus T_2$ が得られます。

<figure class="problem-figure" markdown>
![回転群SO(3)の5次元d軌道が立方体点群Oの結晶場で2重縮退Eと3重縮退T2へ分裂する様子](../../assets/figures/quantum-mechanics/14_000-t2-light.svg#only-light)
![回転群SO(3)の5次元d軌道が立方体点群Oの結晶場で2重縮退Eと3重縮退T2へ分裂する様子](../../assets/figures/quantum-mechanics/14_000-t2-dark.svg#only-dark)
</figure>

したがって，結晶場の具体的なポテンシャル積分を計算しなくても，5重に縮退していた $d$ 軌道は2重縮退の $E$ 準位と3重縮退の $T_2$ 準位の2本に分裂することがわかります。

<aside class="rigor-note" data-summary="指標の直交性から重複度を求める一般式を確認する" markdown>
有限群 $G$ の既約指標の間には次の直交関係が成り立ちます。ここで $|G|$ は群の元の総数です。

$$
\frac{1}{|G|}\sum_{g\in G}\chi^{(\mu)*}(g)\chi^{(\nu)}(g) = \delta_{\mu\nu}
$$

これを用いると，一般の可約表現 $\chi$ に既約表現 $\mu$ が何回含まれるかは次の内積で計算できます。

$$
n_\mu = \frac{1}{|G|}\sum_{g\in G}\chi^{(\mu)*}(g)\chi(g)
$$

元の総数 $|O| = 24$ と類ごとの元の数 $1, 8, 3, 6, 6$ を点群 $O$ に当てはめても，$n_E = n_{T_2} = 1$ が確かめられます。
</aside>

<div class="tb-box" data-title="固有状態の縮退度と対称性の低下" markdown>
$$
d = d_{\mathrm{irr}}, \qquad D^{(2)}\big|_{O} = E \oplus T_2
$$

対称性が $SO(3)$ から点群 $O$ へ下がると，元の既約表現 $D^{(2)}$ は可約になり，部分群の既約表現の次元に応じた準位へ分裂します。
</div>

表現行列の構成，縮退度と既約表現の関係，および $d$ 軌道の結晶場分裂は，次の3題で演習します。

<div class="textbook-problems" markdown>
- [群の表現と既約表現](14_050.md)
- [ハミルトニアンの固有状態と既約表現](14_060.md)
- [摂動によるエネルギー準位の分裂](14_070.md)
</div>

## 対称性から決まる選択則

第13章で見た光と物質の遷移確率は，始状態 $|i\rangle$ と終状態 $|f\rangle$ を遷移演算子 $\hat{O}$ で挟んだ行列要素 $M_{fi} = \langle f|\hat{O}|i\rangle$ の絶対値の2乗で与えられます。対称性を用いると，積分を計算せずに $M_{fi} = 0$ となる禁止遷移を見分けられます。

ハミルトニアンが空間反転対称性をもつ系を考えます。

状態 $|i\rangle, |f\rangle$ はパリティの固有状態であり，$\hat{I}|i\rangle = P_i|i\rangle$，$\hat{I}|f\rangle = P_f|f\rangle$ を満たします。ここで $P_i, P_f$ は $+1$ または $-1$ のいずれかです。

また演算子 $\hat{O}$ が空間反転のもとで $\hat{I}^\dagger\hat{O}\hat{I} = P_O\hat{O}$ と変換するならば，変換された行列要素 $M'_{fi} = \langle f|\hat{I}^\dagger\hat{O}\hat{I}|i\rangle$ を状態側から評価した場合と演算子側から評価した場合が一致しなければなりません。

$$
\langle f|\hat{I}^\dagger\hat{O}\hat{I}|i\rangle = P_f P_i\langle f|\hat{O}|i\rangle = P_O\langle f|\hat{O}|i\rangle
$$

両辺に $P_O$ を掛けて $P_O^2 = 1$ を使うと，次の等式が得られます。

$$
(P_f P_O P_i - 1)M_{fi} = 0
$$

したがって $M_{fi}$ が $0$ でない値をもつには，3つのパリティの積が $P_f P_O P_i = 1$ を満たさなければなりません。積が $-1$ になる組では $M_{fi} = 0$ が強制され，遷移が禁じられます。

これを第13章の長波長近似における電気双極子遷移へ当てはめます。位置演算子 $\hat{\boldsymbol{r}}$ は空間反転で符号が変わるため $\hat{I}^\dagger\hat{\boldsymbol{r}}\hat{I} = -\hat{\boldsymbol{r}}$，すなわち $P_O = -1$ となります。

よって電気双極子遷移が許される条件は $P_f(-1)P_i = 1$ すなわち $P_f P_i = -1$ となり，始状態と終状態のパリティが互いに反対でなければなりません。この規則を**ラポルテの選択則**とよびます。

たとえば水素原子では角運動量 $l$ の状態のパリティが $(-1)^l$ であるため，偶パリティどうしを結ぶ $1s \to 2s$ 遷移は被積分関数 $\psi_f^*\boldsymbol{r}\psi_i$ が奇関数となって打ち消し合い禁止されるのに対し，$1s \to 2p$ 遷移はパリティが反転するため許容となります。

<figure class="problem-figure" markdown>
![始状態と終状態のパリティの積によって遷移積分がゼロになる場合と残る場合の比較](../../assets/figures/quantum-mechanics/14_000-t3-light.svg#only-light)
![始状態と終状態のパリティの積によって遷移積分がゼロになる場合と残る場合の比較](../../assets/figures/quantum-mechanics/14_000-t3-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="パリティと電気双極子遷移の選択則" markdown>
$$
P_f P_O P_i = 1 \qquad \Longrightarrow \qquad P_f P_i = -1 \quad (P_O = -1)
$$

位置演算子のパリティが負であるため，電気双極子遷移では状態のパリティが反転する遷移だけが許されます。
</div>

パリティを用いた選択則の一般的な導出と電気双極子遷移への応用は，最後の問題で確かめます。

<div class="textbook-problems" markdown>
- [選択則と対称性](14_080.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第10章 摂動論・変分法・WKB近似](../10/00_textbook.md){ .related__link }</li>
<li markdown>[第13章 電磁場の量子化](../13/00_textbook.md){ .related__link }</li>
<li markdown>[磁場中の2次元調和振動子と異方摂動【量子力学・総合問題】](../17/17_920.md){ .related__link }</li>
</ul>
</section>
