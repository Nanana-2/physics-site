---
type: textbook
---

# 量子力学と対称性・群論の基本事項

第3章ではポテンシャルの左右対称性から波動関数が偶関数と奇関数に分かれることを見ましたし，第8章では回転対称性によって動径方向と角度方向が分離できました。系の形を変えない**対称操作**があると，微分方程式をすべて解ききらなくてもエネルギー準位の縮退や遷移の有無を見通せます。

このような対称操作の性質を系の具体的な形から切り離して整理した枠組みが**群論**です。状態や演算子の対称性と**指標**を使うと，摂動で対称性が低下したときに縮退がどう分裂するか，どの遷移の行列要素がゼロになるかを計算の前から判定できます。

この章ではユニタリー変換と保存則から出発し，なぜ対称操作の集まりが群をつくるのかを確かめたうえで，表現行列と指標を用いた結晶場分裂および**選択則**を順に導きます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第3章 1次元束縛問題](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 軌道角運動量と角運動量代数](../06/00_textbook.md){ .related__link }</li>
<li markdown>[第8章 中心力場と水素原子](../08/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 対称操作・保存量・点群

空間の並進や回転，鏡映といった操作を系に施すと，状態ベクトル $|\psi\rangle$ と $|\phi\rangle$ はそれぞれ新しい状態 $|\psi'\rangle = \hat{U}|\psi\rangle$，$|\phi'\rangle = \hat{U}|\phi\rangle$ へ変換されます。

操作の前後で状態の重なりや遷移確率 $|\langle\phi'|\psi'\rangle|^2 = |\langle\phi|\psi\rangle|^2$ が保たれるには，内積 $\langle\phi'|\psi'\rangle = \langle\phi|\hat{U}^\dagger\hat{U}|\psi\rangle$ が任意の状態に対して元の $\langle\phi|\psi\rangle$ に一致する必要があります。そのため対称操作を表す演算子 $\hat{U}$ は $\hat{U}^\dagger\hat{U} = 1$ を満たす**ユニタリー演算子**でなければなりません。

物理量 $\hat{A}$ については，状態だけを変えた期待値 $\langle\psi'|\hat{A}|\psi'\rangle = \langle\psi|\hat{U}^\dagger\hat{A}\hat{U}|\psi\rangle$ は一般にもとの値と異なります。そこで状態と同時に演算子も $\hat{A}'$ へ変換して期待値を保つ条件 $\langle\psi'|\hat{A}'|\psi'\rangle = \langle\psi|\hat{A}|\psi\rangle$ を課すと，$\hat{A} = \hat{U}^\dagger\hat{A}'\hat{U}$ より演算子の変換則が定まります。

$$
\hat{A}' = \hat{U}\hat{A}\hat{U}^\dagger = \hat{U}\hat{A}\hat{U}^{-1}
$$

具体例として，座標を $a$ だけずらす1次元並進演算子 $\hat{T}(a) = e^{-i\hat{p}a/\hbar}$ を位置演算子 $\hat{x}$ に作用させてみます。$\hat{T}^\dagger(a) = \hat{T}(-a)$ と $\hat{T}(a)|x\rangle = |x + a\rangle$ を使うと，任意の位置固有状態に対して次が成り立ちます。

$$
\hat{T}(a)\hat{x}\hat{T}^\dagger(a)|x\rangle = \hat{T}(a)\hat{x}|x - a\rangle = (x - a)\hat{T}(a)|x - a\rangle = (\hat{x} - a)|x\rangle
$$

状態を正の向きへ $a$ だけずらすと，位置演算子は $\hat{x}' = \hat{x} - a$ に変わることがわかります。

並進や回転のようにパラメータ $\theta$ を連続的に変えられる操作では，$\theta = 0$ が何もしない恒等操作 $1$ に対応します。先の並進演算子 $\hat{T}(\delta a) = e^{-i\hat{p}\delta a/\hbar} \approx 1 - \dfrac{i}{\hbar}\hat{p}\delta a$ と同様に，$-i/\hbar$ を括り出して $1$ のまわりで展開すると演算子 $\hat{G}$ が取り出せます。

$$
\hat{U}(\delta\theta) = 1 - \frac{i}{\hbar}\hat{G}\delta\theta + O\bigl((\delta\theta)^2\bigr)
$$

これをユニタリー性 $\hat{U}^\dagger\hat{U} = 1$ に代入すると $\hat{G}^\dagger = \hat{G}$ が導かれ，$-i/\hbar$ を付けたおかげで $\hat{G}$ が実の固有値をもつエルミート演算子すなわち物理量として定まります。この $\hat{G}$ を連続変換の**生成元**とよびます。

ハミルトニアンがこの操作で変わらない条件 $\hat{U}\hat{H}\hat{U}^\dagger = \hat{H}$ すなわち $\hat{U}\hat{H} = \hat{H}\hat{U}$ に上の展開式を入れると，$\delta\theta$ の1次の項から交換関係 $[\hat{H}, \hat{G}] = 0$ が得られます。

第2章の時間依存シュレーディンガー方程式 $i\hbar\dfrac{\partial}{\partial t}|\psi(t)\rangle = \hat{H}|\psi(t)\rangle$ から時間に依らない演算子 $\hat{G}$ の期待値の時間微分をとると，$\dfrac{d}{dt}\langle\hat{G}\rangle = \dfrac{1}{i\hbar}\langle[\hat{G}, \hat{H}]\rangle$ となります。ハイゼンベルク描像では演算子自身が $\dfrac{d\hat{G}}{dt} = \dfrac{1}{i\hbar}[\hat{G}, \hat{H}]$ に従うため，$[\hat{H}, \hat{G}] = 0$ が成り立てば $\hat{G}$ の期待値は時間に依らず一定に保たれます。

<div class="tb-box" data-title="ユニタリー対称変換と保存量" markdown>
$$
|\psi'\rangle = \hat{U}|\psi\rangle, \qquad \hat{A}' = \hat{U}\hat{A}\hat{U}^\dagger
$$

$$
\hat{U}\hat{H}\hat{U}^\dagger = \hat{H} \implies [\hat{H}, \hat{G}] = 0 \implies \frac{d\hat{G}}{dt} = 0
$$

並進対称性からは生成元である運動量 $\hat{\boldsymbol{p}}$ の保存が，回転対称性からは生成元である軌道角運動量 $\hat{\boldsymbol{L}}$ の保存が導かれます。
</div>

次に，連続とは限らない一般的な対称操作の集まりを考えます。$\hat{U}_1$ と $\hat{U}_2$ がどちらもハミルトニアンを変えないならば，続けて行う合成操作 $\hat{U}_1\hat{U}_2$ も，何もしない恒等操作 $\hat{E}$ も，操作を元に戻す逆操作 $\hat{U}_1^{-1}$ も，やはりハミルトニアンを変えません。

このように合成の結合法則に加えて閉性・単位元の存在・逆元の存在の4条件を自然に満たす集合を**群**とよびます。空間反転 $\hat{I}$ をもつ系なら $G = \{\hat{E}, \hat{I}\}$ が最小の例となり，$\hat{I}^2 = \hat{E}$ より逆元は $\hat{I}^{-1} = \hat{I}$ 自身です。

分子や結晶のように空間の1点を動かさない対称操作からなる群は**点群**とよばれます。具体例として水分子の対称性を表す **$C_{2v}$ 点群**を調べます。

$z$ 軸まわりの180度回転 $\hat{C}_2$，$xz$ 平面による鏡映 $\hat{\sigma}_v$，$yz$ 平面による鏡映 $\hat{\sigma}_v'$ を点 $(x, y, z)$ へ作用させると次のようになります。

$$
\hat{C}_2(x, y, z) = (-x, -y, z), \qquad \hat{\sigma}_v(x, y, z) = (x, -y, z), \qquad \hat{\sigma}_v'(x, y, z) = (-x, y, z)
$$

ここで $\hat{C}_2$ に続けて $\hat{\sigma}_v$ を行う合成操作 $\hat{\sigma}_v\hat{C}_2$ を計算すると，$\hat{\sigma}_v(-x, -y, z) = (-x, y, z) = \hat{\sigma}_v'(x, y, z)$ となり，もう一方の鏡映に一致します。同じ操作の2乗はいずれも $\hat{E}$ へ戻るため，積表は次の通り閉じます。

<figure class="problem-figure" markdown>
![C2v点群の対称要素と合成操作の閉性](../../assets/figures/quantum-mechanics/14_000-t1-light.svg#only-light)
![C2v点群の対称要素と合成操作の閉性](../../assets/figures/quantum-mechanics/14_000-t1-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="群の公理と $C_{2v}$ 点群の積表" markdown>
| | $\hat{E}$ | $\hat{C}_2$ | $\hat{\sigma}_v$ | $\hat{\sigma}_v'$ |
| :---: | :---: | :---: | :---: | :---: |
| **$\hat{E}$** | $\hat{E}$ | $\hat{C}_2$ | $\hat{\sigma}_v$ | $\hat{\sigma}_v'$ |
| **$\hat{C}_2$** | $\hat{C}_2$ | $\hat{E}$ | $\hat{\sigma}_v'$ | $\hat{\sigma}_v$ |
| **$\hat{\sigma}_v$** | $\hat{\sigma}_v$ | $\hat{\sigma}_v'$ | $\hat{E}$ | $\hat{C}_2$ |
| **$\hat{\sigma}_v'$** | $\hat{\sigma}_v'$ | $\hat{\sigma}_v$ | $\hat{C}_2$ | $\hat{E}$ |

どの2つの操作も順序を入れ替えて同じ結果になるため，$C_{2v}$ は4つの元からなる可換群になります。
</div>

対称操作の変換則，保存量の導出，および点群の積表の構成は，次の4題で確認します。

<div class="textbook-problems" markdown>
- [対称操作による波動関数と演算子の変換](14_010.md)
- [対称性と保存量](14_020.md)
- [群の定義と対称操作の群](14_030.md)
- [点群と簡単な対称性の分類](14_040.md)
</div>

## 群の表現・縮退・対称性の低下による準位分裂

量子力学の状態ベクトルや座標関数に対称操作が線形に作用するとき，基底を1組選べば各操作 $g \in G$ を正方行列 $D(g)$ で表せます。操作の合成に対応して行列の積 $D(g_1 g_2) = D(g_1)D(g_2)$ が保たれるとき，この対応を**群の表現**とよびます。

$C_{2v}$ の各操作を3次元座標 $\boldsymbol{r} = (x, y, z)^T$ に作用させる表現行列を書き出すと，どれも対角行列になります。

$$
D(\hat{C}_2) = \begin{pmatrix} -1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad D(\hat{\sigma}_v) = \begin{pmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad D(\hat{\sigma}_v') = \begin{pmatrix} -1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$

これは $x, y, z$ が互いに混ざらずに独立な1次元部分空間へ分かれることを表しています。このように基底の変換 $P^{-1}D(g)P$ によって小さなブロックに分けられる表現を**可約表現**，これ以上分解できない表現を**既約表現**といいます。

一般の基底では成分が混ざってブロックがすぐに見えませんが，基底を取り替えても行列表現の対角和 $\chi(g) = \mathrm{Tr}\,D(g)$ は $\mathrm{Tr}(P^{-1}D(g)P) = \mathrm{Tr}\,D(g)$ より不変に保たれます。この対角和を**指標**とよびます。

行列をブロック対角化したときの全体の対角和は各ブロックの対角和の足し算になるため，指標を比べるだけで可約表現がどの既約表現をいくつ含むかがわかります。先の $C_{2v}$ には次の4つの1次元既約表現があり，各座標の対角成分の符号と比べると $x \in B_1$，$y \in B_2$，$z \in A_1$ に分類できます。

| 既約表現 | $\hat{E}$ | $\hat{C}_2$ | $\hat{\sigma}_v$ | $\hat{\sigma}_v'$ |
| :---: | :---: | :---: | :---: | :---: |
| $A_1$ | $1$ | $1$ | $1$ | $1$ |
| $A_2$ | $1$ | $1$ | $-1$ | $-1$ |
| $B_1$ | $1$ | $-1$ | $1$ | $-1$ |
| $B_2$ | $1$ | $-1$ | $-1$ | $1$ |

<div class="tb-box" data-title="群の表現・直和分解・指標" markdown>
$$
D(g_1 g_2) = D(g_1)D(g_2), \qquad \chi(g) = \mathrm{Tr}\,D(g)
$$

$$
D(g) = \bigoplus_{\mu} n_\mu D^{(\mu)}(g) \implies \chi(g) = \sum_{\mu} n_\mu \chi^{(\mu)}(g)
$$

基底の選び方によらない指標を使うと，変換行列 $P$ を実際に求めなくても既約表現への分解が定まります。
</div>

では，なぜ既約表現の次元がエネルギー準位の縮退度に一致するのでしょうか。ハミルトニアンが対称群 $G$ のすべての操作 $\hat{R}$ と交換 $[\hat{H}, \hat{R}] = 0$ するとき，エネルギー $E$ に属する固有状態 $|\psi_i\rangle$ へ $\hat{R}$ を作用させると次が成り立ちます。

$$
\hat{H}(\hat{R}|\psi_i\rangle) = \hat{R}\hat{H}|\psi_i\rangle = E(\hat{R}|\psi_i\rangle)
$$

つまり $\hat{R}|\psi_i\rangle$ も同じエネルギー $E$ の固有状態であるため，同じエネルギー $E$ を張る $d$ 個の固有状態 $|\psi_1\rangle, \dots, |\psi_d\rangle$ の線形結合で展開できます。

$$
\hat{R}|\psi_i\rangle = \sum_{j=1}^{d} |\psi_j\rangle D_{ji}(\hat{R})
$$

2つの操作 $\hat{A}, \hat{B}$ を続けて作用させると $\hat{A}\hat{B}|\psi_i\rangle = \sum_{k} |\psi_k\rangle \sum_{j} D_{kj}(\hat{A})D_{ji}(\hat{B})$ となり，固有空間の変換行列そのものが群の表現 $D(\hat{A}\hat{B}) = D(\hat{A})D(\hat{B})$ をつくります。

もしこの表現が可約で独立な2つの空間に分かれるなら，対称性は両者のエネルギーを等しく保つ理由を与えないため，一致は偶然にすぎません。反対に既約表現であれば，どの状態も対称操作を通じて空間内の他の状態と結び付くため，準位の縮退度 $d$ は既約表現の次元 $d_{\mathrm{irr}}$ に等しくなります。

この関係を使うと，原子を結晶中へ置いたときの**結晶場分裂**を具体的に計算できます。球対称な自由原子の $d$ 軌道は $l = 2$ より $2l + 1 = 5$ 重に縮退し，3次元回転群 $SO(3)$ の5次元既約表現 $D^{(2)}$ をつくります。

回転角 $\theta$ の回転は，どの回転軸を選んでも座標軸を回す相似変換 $\hat{R}'(\theta) = \hat{g}\hat{R}_z(\theta)\hat{g}^{-1}$ で移り合うため，対角和である指標は回転角 $\theta$ だけで決まります。

そこで代表として $z$ 軸まわりの回転をとると，球面調和関数 $Y_{lm}$ は位相因子 $e^{-im\theta}$ を受けて自分自身に比例するため，等比数列の和から指標の一般式が得られます。

$$
\chi^{(l)}(\theta) = \sum_{m=-l}^{l} e^{-im\theta} = \frac{\sin\left[\left(l + \frac{1}{2}\right)\theta\right]}{\sin\frac{\theta}{2}}
$$

この原子を立方体結晶の中に置くと，系の対称性は $SO(3)$ から部分群である立方体点群 $O$ へ低下します。上式に $l = 2$ を代入し，点群 $O$ の代表元 $\hat{E}, \hat{C}_3, \hat{C}_2, \hat{C}_4, \hat{C}_2'$ の回転角 $\theta = 0, \dfrac{2\pi}{3}, \pi, \dfrac{\pi}{2}, \pi$ について指標を計算します。

$$
\chi^{(2)}(0) = 5, \quad \chi^{(2)}\left(\frac{2\pi}{3}\right) = -1, \quad \chi^{(2)}(\pi) = 1, \quad \chi^{(2)}\left(\frac{\pi}{2}\right) = -1
$$

操作の順に並べた $\chi^{(2)} = (5, -1, 1, -1, 1)$ を次の点群 $O$ の指標表と比べると，2次元既約表現 $E$ の行と3次元既約表現 $T_2$ の行の和にぴったり一致し，直和分解 $D^{(2)} = E \oplus T_2$ が得られます。

| 既約表現 | $\hat{E}$ | $\hat{C}_3$ | $\hat{C}_2$ | $\hat{C}_4$ | $\hat{C}_2'$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $A_1$ | $1$ | $1$ | $1$ | $1$ | $1$ |
| $A_2$ | $1$ | $1$ | $1$ | $-1$ | $-1$ |
| $E$ | $2$ | $-1$ | $2$ | $0$ | $0$ |
| $T_1$ | $3$ | $0$ | $-1$ | $1$ | $-1$ |
| $T_2$ | $3$ | $0$ | $-1$ | $-1$ | $1$ |

<figure class="problem-figure" markdown>
![回転群SO(3)の5次元d軌道が立方体点群Oの結晶場で2重縮退Eと3重縮退T2へ分裂する様子](../../assets/figures/quantum-mechanics/14_000-t2-light.svg#only-light)
![回転群SO(3)の5次元d軌道が立方体点群Oの結晶場で2重縮退Eと3重縮退T2へ分裂する様子](../../assets/figures/quantum-mechanics/14_000-t2-dark.svg#only-dark)
</figure>

こうして結晶場のポテンシャル積分を計算する前から，5重に縮退していた $d$ 軌道は2重縮退の $E$ 準位と3重縮退の $T_2$ 準位へ分裂することがわかります。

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

状態 $|i\rangle, |f\rangle$ は空間反転 $\hat{I}$ の固有状態であり，$\hat{I}|i\rangle = P_i|i\rangle$，$\hat{I}|f\rangle = P_f|f\rangle$ を満たします。ここで $P_i, P_f$ は偶パリティの $+1$ か奇パリティの $-1$ のいずれかです。

空間反転は $\hat{I}^2 = \hat{E}$ を満たすユニタリー演算子 $\hat{I}^\dagger = \hat{I}^{-1} = \hat{I}$ なので，第1節の演算子変換 $\hat{I}\hat{O}\hat{I}^\dagger$ は $\hat{I}^\dagger\hat{O}\hat{I}$ と一致します。演算子 $\hat{O}$ が空間反転のもとで $\hat{I}^\dagger\hat{O}\hat{I} = P_O\hat{O}$ と変換するとき，行列要素 $\langle f|\hat{I}^\dagger\hat{O}\hat{I}|i\rangle$ を両側の状態へ作用させた値と，中央の演算子を置き換えた値は等しくなります。

$$
\langle f|\hat{I}^\dagger\hat{O}\hat{I}|i\rangle = P_f P_i\langle f|\hat{O}|i\rangle = P_O\langle f|\hat{O}|i\rangle
$$

両辺に $P_O$ を掛けて $P_O^2 = 1$ を使うと，次の等式が得られます。

$$
(P_f P_O P_i - 1)M_{fi} = 0
$$

したがって $M_{fi}$ が $0$ でない値をもつには，3つのパリティの積が $P_f P_O P_i = 1$ を満たさなければなりません。積が $-1$ になる組では $-2M_{fi} = 0$ より $M_{fi} = 0$ が強制され，遷移が禁じられます。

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
