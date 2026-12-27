---
type: textbook
---

# 量子力学と対称性・群論の基本事項

第3章ではポテンシャルの左右対称性から波動関数が偶関数と奇関数に分かれることを見ましたし，第8章では回転対称性によって動径方向と角度方向が分離しました。このように系の形を変えない**対称操作**があると，微分方程式を最後まで解かなくてもエネルギー準位の縮退や遷移の有無がわかります。

系の具体的な形を離れて対称性そのものの構造を扱う数学が**群論**です。状態や演算子が対称操作に対してどう変換するかを**指標**で分類すると，摂動で対称性が下がったときに縮退がどう分裂するか，どの遷移がゼロになるかを計算の前から見抜くことができます。

この章ではまずユニタリー変換と保存則のつながりから出発し，対称操作の集まりが**群**をつくる仕組みを押さえたうえで，表現と指標を用いた結晶場分裂および**選択則**を順に見ていきます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第3章 1次元束縛問題](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 軌道角運動量と角運動量代数](../06/00_textbook.md){ .related__link }</li>
<li markdown>[第8章 中心力場と水素原子](../08/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 対称操作・保存量・点群

空間の並進や回転，鏡映といった操作を系に施すと，状態は $|\psi'\rangle = \hat{U}|\psi\rangle$ に変換されます。操作の前後で状態どうしの重なりや遷移確率 $|\langle\phi'|\psi'\rangle|^2 = |\langle\phi|\psi\rangle|^2$ が変わらないためには，$\hat{U}$ は $\hat{U}^\dagger\hat{U} = 1$ を満たす**ユニタリー演算子**でなければなりません。

あわせて演算子も $\hat{A}' = \hat{U}\hat{A}\hat{U}^\dagger$ と変換すれば期待値が保たれます。並進や回転のようにパラメータを連続的に変えられる変換は，恒等操作 $1$ のまわりで**生成元** $\hat{G}$ を用いて次のように展開できます。

$$
\hat{U}(\delta\theta) = 1 - \frac{i}{\hbar}\hat{G}\delta\theta + O\bigl((\delta\theta)^2\bigr)
$$

$-i/\hbar$ を括り出してあるため，ユニタリー性 $\hat{U}^\dagger\hat{U} = 1$ から $\hat{G}^\dagger = \hat{G}$ が導かれ，$\hat{G}$ は観測できる物理量になります。ハミルトニアンがこの操作で変わらない条件 $\hat{U}\hat{H}\hat{U}^\dagger = \hat{H}$ に展開式を入れると $[\hat{H}, \hat{G}] = 0$ が得られ，ハイゼンベルクの運動方程式 $\dfrac{d\hat{G}}{dt} = \dfrac{1}{i\hbar}[\hat{G}, \hat{H}]$ から $\hat{G}$ が**保存量**になります。並進対称性なら運動量，回転対称性なら角運動量の保存です。

<div class="tb-box" data-title="ユニタリー対称変換と保存量" markdown>
$$
\begin{aligned}
\hat{U}\hat{H}\hat{U}^\dagger = \hat{H} &\implies [\hat{H}, \hat{G}] = 0 \\
&\implies \frac{d\hat{G}}{dt} = 0
\end{aligned}
$$

連続的な対称変換の生成元は，ハミルトニアンと交換するとき時間に依存しない保存量になります。
</div>

鏡映や180度回転のような離散操作も含めて，ハミルトニアンを変えない操作を2つ続けて行ったり逆を行ったりしても，やはりハミルトニアンは変わりません。何もしない恒等操作 $\hat{E}$ も合わせると，対称操作の集まりは数学でいう**群**の条件をすべて満たします。とくに空間の1点を動かさない対称操作からなる群を**点群**といいます。

身近な例が水分子の対称性を表す **$C_{2v}$ 点群**です。$z$ 軸まわりの180度回転 $\hat{C}_2$，$xz$ 平面の鏡映 $\hat{\sigma}_v$，$yz$ 平面の鏡映 $\hat{\sigma}_v'$ を恒等操作 $\hat{E}$ に加えた4つの操作は，たとえば $\hat{\sigma}_v\hat{C}_2 = \hat{\sigma}_v'$ のようにどの2つを合成しても再びこの4つのどれかになり，1つの群をつくります。

<figure class="problem-figure" markdown>
![C2v点群の対称要素と合成操作の閉性](../../assets/figures/quantum-mechanics/14_000-t1-light.svg#only-light)
![C2v点群の対称要素と合成操作の閉性](../../assets/figures/quantum-mechanics/14_000-t1-dark.svg#only-dark)
</figure>

| | $\hat{E}$ | $\hat{C}_2$ | $\hat{\sigma}_v$ | $\hat{\sigma}_v'$ |
| :---: | :---: | :---: | :---: | :---: |
| **$\hat{E}$** | $\hat{E}$ | $\hat{C}_2$ | $\hat{\sigma}_v$ | $\hat{\sigma}_v'$ |
| **$\hat{C}_2$** | $\hat{C}_2$ | $\hat{E}$ | $\hat{\sigma}_v'$ | $\hat{\sigma}_v$ |
| **$\hat{\sigma}_v$** | $\hat{\sigma}_v$ | $\hat{\sigma}_v'$ | $\hat{E}$ | $\hat{C}_2$ |
| **$\hat{\sigma}_v'$** | $\hat{\sigma}_v'$ | $\hat{\sigma}_v$ | $\hat{C}_2$ | $\hat{E}$ |

<div class="textbook-problems" markdown>
- [対称操作による波動関数と演算子の変換](14_010.md)
- [対称性と保存量](14_020.md)
- [群の定義と対称操作の群](14_030.md)
- [点群と簡単な対称性の分類](14_040.md)
</div>

## 群の表現・縮退・結晶場分裂

基底を1組決めて群の各操作 $g$ を行列 $D(g)$ で表すと，操作の合成がそのまま行列の積 $D(g_1 g_2) = D(g_1)D(g_2)$ に対応します。この行列の組を**群の表現**といいます。基底を取り替えて小さなブロックに分かれる表現を**可約表現**，それ以上分解できない表現を**既約表現**とよびます。

基底を取り替えても対角和 $\chi(g) = \mathrm{Tr}\,D(g)$ は変わらないため，これを**指標**とよびます。表現を既約表現の直和 $D = \bigoplus_\mu n_\mu D^{(\mu)}$ に分けると指標は単なる足し算 $\chi(g) = \sum_\mu n_\mu \chi^{(\mu)}(g)$ になるため，変換行列をわざわざ求めなくてもどの既約表現がいくつ含まれるかを決められます。有限群では既約指標の直交性から $n_\mu = \dfrac{1}{|G|}\displaystyle\sum_{g\in G}\chi^{(\mu)*}(g)\chi(g)$ で求めることができます。

たとえば $C_{2v}$ では $(x, y, z)$ の変換行列がすべて対角になるため，3つの座標は互いに混ざらない1次元既約表現 $x \in B_1$，$y \in B_2$，$z \in A_1$ に分かれます。

| 既約表現 | $\hat{E}$ | $\hat{C}_2$ | $\hat{\sigma}_v$ | $\hat{\sigma}_v'$ |
| :---: | :---: | :---: | :---: | :---: |
| $A_1$ | $1$ | $1$ | $1$ | $1$ |
| $A_2$ | $1$ | $1$ | $-1$ | $-1$ |
| $B_1$ | $1$ | $-1$ | $1$ | $-1$ |
| $B_2$ | $1$ | $-1$ | $-1$ | $1$ |

これが量子力学で役に立つのは，ハミルトニアンとすべての対称操作が交換 $[\hat{H}, \hat{R}] = 0$ するとき，同じエネルギー $E$ の固有状態どうしは対称操作を掛けても同じエネルギー $E$ の範囲で移り合うからです。そのため同じエネルギーの固有空間が1つの表現をつくり，偶然の重なりを除けばその表現は既約になって，**準位の縮退度 $d$ は既約表現の次元 $d_{\mathrm{irr}}$ に等しくなります**。

したがって摂動によって系の対称性が下がると，元の既約表現が小さな群のもとでは可約になることがあります。このとき，縮退していた準位が部分群の既約表現の次元に応じて**分裂**します。

典型例が立方体結晶の中の $d$ 軌道に起きる**結晶場分裂**です。球対称な $SO(3)$ のもとで $l = 2$ は5重に縮退しています。回転角 $\theta$ に対する指標の公式

$$
\chi^{(l)}(\theta) = \sum_{m=-l}^{l} e^{-im\theta} = \frac{\sin\bigl[(l + \frac{1}{2})\theta\bigr]}{\sin(\theta/2)}
$$

に $l = 2$ を入れ，立方体点群 $O$ の操作 $\hat{E}, \hat{C}_3, \hat{C}_2, \hat{C}_4, \hat{C}_2'$ の回転角 $\theta = 0, \dfrac{2\pi}{3}, \pi, \dfrac{\pi}{2}, \pi$ で計算すると $\chi^{(2)} = (5, -1, 1, -1, 1)$ が得られます。これを次の指標表と比べるとちょうど $E$ と $T_2$ の行の和に一致し，直和分解 $D^{(2)}|_O = E \oplus T_2$ が求まります。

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

<div class="tb-box" data-title="表現の直和分解と縮退の分裂" markdown>
$$
\begin{aligned}
D(g) = \bigoplus_{\mu} n_\mu D^{(\mu)}(g) &\implies \chi(g) = \sum_{\mu} n_\mu \chi^{(\mu)}(g) \\
D^{(2)}\big|_{O} &= E \oplus T_2
\end{aligned}
$$

具体的な結晶場ポテンシャルの積分をしなくても，指標を足し合わせるだけで5重縮退が2重 $E$ と3重 $T_2$ に分かれることがわかります。
</div>

<div class="textbook-problems" markdown>
- [群の表現と既約表現](14_050.md)
- [ハミルトニアンの固有状態と既約表現](14_060.md)
- [摂動によるエネルギー準位の分裂](14_070.md)
</div>

## 対称性から決まる選択則

遷移確率は行列要素 $M_{fi} = \langle f|\hat{O}|i\rangle$ の絶対値の2乗に比例します。対称性を使えば，積分を計算しなくても $M_{fi} = 0$ になる禁止遷移をすぐに見分けることができます。

空間反転 $\hat{I}$ を対称性にもつ系で，状態が $\hat{I}|i\rangle = P_i|i\rangle$，$\hat{I}|f\rangle = P_f|f\rangle$，演算子が $\hat{I}^\dagger\hat{O}\hat{I} = P_O\hat{O}$ と符号 $P = \pm 1$ を掛けて変換するとします。$\hat{I}^\dagger = \hat{I}$ を用いて行列要素を両側の状態に作用させた場合と真ん中の演算子に作用させた場合で比べると，次の等式が成り立ちます。

$$
\langle f|\hat{I}^\dagger\hat{O}\hat{I}|i\rangle = P_f P_i M_{fi} = P_O M_{fi}
$$

$P_O^2 = 1$ より両辺に $P_O$ を掛けると $(P_f P_O P_i - 1)M_{fi} = 0$ が得られます。もし $P_f P_O P_i = -1$ なら $-2M_{fi} = 0$ すなわち $M_{fi} = 0$ となるため，遷移が起きるには **$P_f P_O P_i = 1$** でなければなりません。

第13章の電気双極子遷移では位置演算子 $\hat{\boldsymbol{r}}$ が空間反転で符号を変えるため $P_O = -1$ です。したがって **$P_f P_i = -1$**，つまりパリティが反対の状態を結ぶ遷移だけが許されます。これを**ラポルテの選択則**といいます。水素原子では角運動量 $l$ のパリティが $(-1)^l$ なので，$1s \to 2s$ は禁止され，$1s \to 2p$ は許容になります。

<figure class="problem-figure" markdown>
![始状態と終状態のパリティの積によって遷移積分がゼロになる場合と残る場合の比較](../../assets/figures/quantum-mechanics/14_000-t3-light.svg#only-light)
![始状態と終状態のパリティの積によって遷移積分がゼロになる場合と残る場合の比較](../../assets/figures/quantum-mechanics/14_000-t3-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="パリティによる選択則" markdown>
$$
P_f P_O P_i = 1
$$

電気双極子遷移では $P_O = -1$ のため，始状態と終状態のパリティが逆符号 $P_f P_i = -1$ のときだけ許されます。
</div>

<div class="textbook-problems" markdown>
- [選択則と対称性](14_080.md)
</div>

ここまでで非相対論的な量子力学の体系と対称性の扱い方がそろいました。次の第15章では，粒子が光速に近づいたときの特殊相対論を取り入れ，**ディラック方程式**からスピン $1/2$ や反粒子がどのように導かれるかを見ていきます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第15章 相対論的量子力学](../15/00_textbook.md){ .related__link }</li>
<li markdown>[磁場中の2次元調和振動子と異方摂動【量子力学・総合問題】](../17/17_920.md){ .related__link }</li>
</ul>
</section>
