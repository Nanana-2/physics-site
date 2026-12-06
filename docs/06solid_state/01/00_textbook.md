---
type: textbook
---

# 結晶構造と逆格子の基本事項

固体の中には $10^{23}$ 個規模の原子が集まっているため，すべての原子の位置を個別に追うことは現実的ではありません。しかし結晶では，同じ原子のまとまりが空間の3方向に一定の周期で繰り返されています。この並進の周期性を使うと，膨大な自由度をもつ結晶の幾何学を少数の基本ベクトルだけで表すことができます。

この章では，まず実空間の結晶を周期の枠組みであるブラベー格子と各格子点に置く原子の組である基底に分けて整理します。そのうえで，空間の詰まり方や並進と両立する回転対称性を調べ，第3章の回折現象や第7章の電子のバンド理論で必要になる逆格子と第1ブリルアンゾーンを導入します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[一次独立と基底【線形代数】](../../07linear_algebra/01/01_010.md){ .related__link }</li>
<li markdown>[行列式の性質【線形代数】](../../07linear_algebra/02/02_010.md){ .related__link }</li>
<li markdown>[フーリエ級数の計算【積分変換】](../../10integral_transforms/01/01_010.md){ .related__link }</li>
</ul>
</section>

## ブラベー格子と結晶構造

どの格子点から見ても周囲の原子の配置がまったく同じに見える点の集まりを**ブラベー格子**といいます。1次独立な3つのベクトル $\boldsymbol{a}_1, \boldsymbol{a}_2, \boldsymbol{a}_3$ と整数 $n_1, n_2, n_3$ を用いると，ブラベー格子の格子点 $\boldsymbol{R}$ は次のように表すことができます。

$$
\boldsymbol{R} = n_1\boldsymbol{a}_1 + n_2\boldsymbol{a}_2 + n_3\boldsymbol{a}_3
$$

この組 $\boldsymbol{a}_1, \boldsymbol{a}_2, \boldsymbol{a}_3$ を**基本並進ベクトル**といいます。ただし実際の結晶は，必ずしもすべての原子の位置が単独のブラベー格子に一致するわけではありません。たとえば2次元のハニカム格子では，下図のように隣り合う A サイトと B サイトで結合の伸びる向きが上下逆になっており，純粋な平行移動だけでは A と B を重ねることができません。

<figure class="problem-figure" markdown>
![ブラベー格子と基底から結晶構造をつくる模式図](../../assets/figures/solid-state/01_000-t1-light.svg#only-light)
![ブラベー格子と基底から結晶構造をつくる模式図](../../assets/figures/solid-state/01_000-t1-dark.svg#only-dark)
</figure>

このような場合でも，基準となるブラベー格子の各点に複数個の原子の組である**基底**を配置すると見なせば，全体の構造を並進対称性の枠組みに収めることができます。同じ見方はダイヤモンド構造や六方最密構造にもそのまま当てはまります。

基本並進ベクトル $\boldsymbol{a}_1, \boldsymbol{a}_2, \boldsymbol{a}_3$ が張る平行六面体を**基本単位胞**といい，その体積は $V = |\boldsymbol{a}_1\cdot(\boldsymbol{a}_2\times\boldsymbol{a}_3)|$ で与えられます。基本単位胞には格子点がちょうど1個だけ含まれます。ただし，下図の上段のように基本並進ベクトルの選び方は1通りではありません。

そこで対称性を保ったまま一意に単位胞を決める方法として，ある格子点から周囲の他の格子点よりも近い領域を切り出した**ウィグナー・ザイツ胞**を用います。下図の下段のように，着目する格子点と周囲の格子点を結ぶ線分の垂直二等分面で囲まれる領域がウィグナー・ザイツ胞であり，これも格子点を1個だけ含む基本単位胞になります。

<figure class="problem-figure" markdown>
![基本単位胞の選び方とウィグナー・ザイツ胞](../../assets/figures/solid-state/01_000-t2-light.svg#only-light)
![基本単位胞の選び方とウィグナー・ザイツ胞](../../assets/figures/solid-state/01_000-t2-dark.svg#only-dark)
</figure>

体心立方格子や面心立方格子では，基本並進ベクトルが斜めに交わるため立方体の対称性が見えにくくなります。そのため実用上は，格子点を2個や4個含んでいても辺が直交する立方体を**慣用単位胞**として使うことが多くあります。

結晶の中で原子がどれだけ密に並んでいるかは，最近接原子の数である**配位数** $z$ と，原子を剛体球とみなしたときの体積占有割合である**充填率** $f$ で比べることができます。

2次元で球を最も密に並べた層 A の上にくぼみが2組あり，その一方のくぼみ B に次の層を置きます。3層目を再び A の真上に積むと **hcp 構造** になり，もう一方のくぼみ C に置いて3層周期で積むと **FCC 構造** になります。どちらも配位数は $z = 12$，充填率は同一の最大値 $f = \dfrac{\sqrt{2}\pi}{6} \approx 0.740$ をとります。これに対して共有結合をもつダイヤモンド構造は正四面体の向きを保つため，充填率は $f = \dfrac{\sqrt{3}\pi}{16} \approx 0.340$ と小さくなります。

<figure class="problem-figure" markdown>
![最密充填におけるくぼみと積層の違い](../../assets/figures/solid-state/01_000-t3-light.svg#only-light)
![最密充填におけるくぼみと積層の違い](../../assets/figures/solid-state/01_000-t3-dark.svg#only-dark)
</figure>

基本単位胞の扱い，充填率と配位数の計算，および格子と基底の切り分けは次の3題で確かめます。

<div class="textbook-problems" markdown>
- [ブラベー格子と基本並進ベクトル](01_010.md)
- [充填率と配位数](01_020.md)
- [六方最密構造と格子・基底](01_025.md)
</div>

## 結晶の並進対称性と回転対称性

結晶は空間の並進について周期的であるため，どのような回転対称性でも許されるわけではありません。たとえば正五角形を隙間なく平面に敷き詰めることができないように，並進対称性と両立する回転角 $\theta = 2\pi/n$ には強い制限がつきます。

その理由は図形として直感的に確かめることができます。ブラベー格子の中で最短の格子間隔 $a$ で隣り合う2つの格子点 $P, Q$ をとり，線分 $PQ$ を表すベクトルを $\boldsymbol{a}$ とします。格子が角度 $\theta$ の回転対称性をもつなら，各格子点のまわりの $\pm\theta$ 回転でも格子全体が重なります。

そこで $P$ を中心に $Q$ を角 $+\theta$ だけ回転した格子点を $Q'$，$Q$ を中心に $P$ を角 $-\theta$ だけ回転した格子点を $P'$ とします。すると $Q'$ と $P'$ を結ぶベクトル $\boldsymbol{a}'$ は $\boldsymbol{a}$ と平行であり，その長さは $|2\cos\theta - 1|a$ になります。

<figure class="problem-figure" markdown>
![回転対称性と最短格子間隔の両立条件](../../assets/figures/solid-state/01_000-t4-light.svg#only-light)
![回転対称性と最短格子間隔の両立条件](../../assets/figures/solid-state/01_000-t4-dark.svg#only-dark)
</figure>

$Q'$ と $P'$ はどちらも格子点なので，$\boldsymbol{a}'$ は格子並進ベクトルでなければなりません。したがってその長さは $a$ の整数倍になる必要があり，$2\cos\theta - 1$ が整数，すなわち $2\cos\theta$ が整数という条件が課されます。たとえば $n = 5$ のときは $0 < |\boldsymbol{a}'| < a$ となり，$a$ が最短の格子間隔であることに反します。

<aside class="rigor-note" data-summary="3次元の結晶でも許される回転の次数が同じになる理由" markdown>
3次元の回転操作も，回転軸を $z$ 軸にとった直交座標の表現行列で書くと対角和は $1 + 2\cos\theta$ になります。一方，基本並進ベクトル $\boldsymbol{a}_1, \boldsymbol{a}_2, \boldsymbol{a}_3$ を基底とした表現行列 $M$ はすべての成分が整数であり，基底を取り換えても対角和は変わらないため $1 + 2\cos\theta \in \mathbb{Z}$ が成り立ちます。よって3次元でも $2\cos\theta$ は整数に限られ，可能な回転対称性は $n = 1, 2, 3, 4, 6$ の5通りだけになります。
</aside>

行列を用いた証明の詳細は次の問題で計算して確かめます。

<div class="textbook-problems" markdown>
- [結晶の回転対称性](01_060.md)
</div>

## 逆格子とフーリエ展開

実空間で周期をもつ関数は，位置 $\boldsymbol{r}$ のまま追うよりも波数空間で考えたほうが離散的な成分の和にまとまるため扱いやすくなります。X線回折における散乱振幅，結晶中の電子のポテンシャル，電子密度 $n(\boldsymbol{r})$ のように，結晶の中で扱う多くの物理量は格子と同じ周期をもちます。

$$
f(\boldsymbol{r} + \boldsymbol{R}) = f(\boldsymbol{r})
$$

周期的な関数を平面波でフーリエ展開すると，$f(\boldsymbol{r}) = \sum_{\boldsymbol{G}} f_{\boldsymbol{G}} e^{i\boldsymbol{G}\cdot\boldsymbol{r}}$ の形になります。この展開が任意の格子ベクトル $\boldsymbol{R}$ の平行移動に対して不変であるためには，すべての項で位相因子が $e^{i\boldsymbol{G}\cdot\boldsymbol{R}} = 1$ を満たす必要があります。

$\boldsymbol{R} = n_1\boldsymbol{a}_1 + n_2\boldsymbol{a}_2 + n_3\boldsymbol{a}_3$ が任意の整数 $n_i$ を動くことから，これは $\boldsymbol{G}\cdot\boldsymbol{a}_i$ がそれぞれ $2\pi$ の整数倍になる条件と同じです。そこで次の直交関係を基準にして逆空間の基底 $\boldsymbol{b}_1, \boldsymbol{b}_2, \boldsymbol{b}_3$ を定めます。

$$
\boldsymbol{a}_i \cdot \boldsymbol{b}_j = 2\pi \delta_{ij} \qquad (i, j = 1, 2, 3)
$$

これを用いると，フーリエ展開に許される波数ベクトル $\boldsymbol{G}$ は整数 $h, k, l$ によって $\boldsymbol{G} = h\boldsymbol{b}_1 + k\boldsymbol{b}_2 + l\boldsymbol{b}_3$ と表すことができます。このベクトル $\boldsymbol{G}$ が張る波数空間の格子を**逆格子**といい，$\boldsymbol{b}_1, \boldsymbol{b}_2, \boldsymbol{b}_3$ を逆格子の基本ベクトルといいます。

$\boldsymbol{b}_1$ は $\boldsymbol{a}_2, \boldsymbol{a}_3$ の両方に直交して $\boldsymbol{a}_1\cdot\boldsymbol{b}_1 = 2\pi$ を満たすため，基本単位胞の体積 $V = \boldsymbol{a}_1\cdot(\boldsymbol{a}_2\times\boldsymbol{a}_3)$ を使って外積の形で具体的に構成できます。

<div class="tb-box" data-title="逆格子の基本ベクトルと性質" markdown>
基本並進ベクトル $\boldsymbol{a}_1, \boldsymbol{a}_2, \boldsymbol{a}_3$ と基本単位胞の体積 $V = \boldsymbol{a}_1\cdot(\boldsymbol{a}_2\times\boldsymbol{a}_3)$ に対し，逆格子の基本ベクトルは次の式で与えられます。

$$
\begin{aligned}
\boldsymbol{b}_1 &= \frac{2\pi}{V}\,\boldsymbol{a}_2\times\boldsymbol{a}_3 \\
\boldsymbol{b}_2 &= \frac{2\pi}{V}\,\boldsymbol{a}_3\times\boldsymbol{a}_1 \\
\boldsymbol{b}_3 &= \frac{2\pi}{V}\,\boldsymbol{a}_1\times\boldsymbol{a}_2
\end{aligned}
$$

逆格子ベクトル $\boldsymbol{G} = h\boldsymbol{b}_1 + k\boldsymbol{b}_2 + l\boldsymbol{b}_3$ とすべての実空間格子点 $\boldsymbol{R}$ は $e^{i\boldsymbol{G}\cdot\boldsymbol{R}} = 1$ を満たし，逆格子の基本単位胞の体積は $V^* = \dfrac{(2\pi)^3}{V}$ になります。
</div>

逆格子ベクトルの長さは実空間の格子定数に反比例するため，実空間で格子が広がると逆格子は縮み，実空間で格子が詰まると逆格子は広がります。また立方晶では，単純立方格子の逆格子は再び単純立方格子になり，面心立方格子の逆格子は体心立方格子に，体心立方格子の逆格子は面心立方格子になります。

<div class="textbook-problems" markdown>
- [逆格子ベクトルの構成](01_030.md)
</div>

## ミラー指数と格子面

結晶の断面や X 線回折で反射を起こす平行な原子面の族を指定するには，**ミラー指数** $(hkl)$ を用います。3つの整数 $h, k, l$ は最大公約数が 1 になるように選び，基本並進ベクトルに沿って $\boldsymbol{a}_1/h$，$\boldsymbol{a}_2/k$，$\boldsymbol{a}_3/l$ で軸を切る平面に平行な面の族を $(hkl)$ 面とよびます。ある軸と平行で交わらない場合は，その成分の指数を $0$ にします。

逆格子ベクトル $\boldsymbol{G}_{hkl} = h\boldsymbol{b}_1 + k\boldsymbol{b}_2 + l\boldsymbol{b}_3$ を導入すると，実空間の格子面の向きと間隔を直交関係の計算だけで扱うことができます。まず平面上にある2つのベクトル $\boldsymbol{a}_1/h - \boldsymbol{a}_2/k$ と $\boldsymbol{a}_1/h - \boldsymbol{a}_3/l$ の内積を $\boldsymbol{G}_{hkl}$ ととるとどちらも $2\pi - 2\pi = 0$ になるため，$\boldsymbol{G}_{hkl}$ は $(hkl)$ 面に垂直な法線ベクトルを与えます。

さらに任意の格子点 $\boldsymbol{R} = n_1\boldsymbol{a}_1 + n_2\boldsymbol{a}_2 + n_3\boldsymbol{a}_3$ に対して $\boldsymbol{G}_{hkl}\cdot\boldsymbol{R} = 2\pi(hn_1 + kn_2 + ln_3)$ となることから，平行な格子面の族は法線に沿って一定値 $2\pi m$ の等間隔で並びます。その結果，隣り合う $(hkl)$ 面の間隔 $d_{hkl}$ は法線方向の逆格子ベクトルの長さの逆数だけで表すことができます。

$$
d_{hkl} = \frac{2\pi}{|\boldsymbol{G}_{hkl}|}
$$

たとえば一辺 $a$ の単純立方格子では $d_{hkl} = \dfrac{a}{\sqrt{h^2 + k^2 + l^2}}$ となります。ただし体心立方格子や面心立方格子では，慣用単位胞の軸をそのまま使った指数 $(hkl)$ が必ずしも最短の逆格子ベクトルに対応しないため，逆格子の基本ベクトルから最短の $\boldsymbol{G}$ を確かめる必要があります。

<div class="textbook-problems" markdown>
- [ミラー指数と格子面間隔](01_040.md)
</div>

## 第1ブリルアンゾーンと状態数

逆格子空間の原点 $\Gamma$ を中心としてつくったウィグナー・ザイツ胞を**第1ブリルアンゾーン**といいます。原点と他の逆格子点 $\boldsymbol{G}$ を結ぶ線分の垂直二等分面は，波数ベクトル $\boldsymbol{k}$ を使って次の式で表されます。

$$
\boldsymbol{k}\cdot\left(\frac{1}{2}\boldsymbol{G}\right) = \left|\frac{1}{2}\boldsymbol{G}\right|^2 \iff 2\boldsymbol{k}\cdot\boldsymbol{G} = |\boldsymbol{G}|^2
$$

この面は第3章で扱う X 線のブラッグ反射の条件そのものであり，第7章で電子のバンドギャップが開く境界にも対応しています。

さらに第1ブリルアンゾーンは，格子上の波の自由度を過不足なく数える役割をもちます。波数 $\boldsymbol{k}$ を逆格子ベクトル $\boldsymbol{G}$ だけずらした $\boldsymbol{k}' = \boldsymbol{k} - \boldsymbol{G}$ をとっても，格子点 $\boldsymbol{R}$ における位相因子は $e^{i\boldsymbol{G}\cdot\boldsymbol{R}} = 1$ のため変わりません。そのため任意の波数 $\boldsymbol{k}$ は，下図のように適切な逆格子ベクトルを引くことで第1ブリルアンゾーンの内部へ折り畳むことができます。

<figure class="problem-figure" markdown>
![第1ブリルアンゾーンへの波数ベクトルの折り畳み](../../assets/figures/solid-state/01_000-t5-light.svg#only-light)
![第1ブリルアンゾーンへの波数ベクトルの折り畳み](../../assets/figures/solid-state/01_000-t5-dark.svg#only-dark)
</figure>

各方向に単位胞が $N_1, N_2, N_3$ 個だけ並んだ結晶を考え，単位胞の総数を $N = N_1 N_2 N_3$，全体の体積を $V_{\mathrm{sys}} = NV$ とおきます。周期境界条件を課すと，許される波数ベクトルは $\boldsymbol{b}_1, \boldsymbol{b}_2, \boldsymbol{b}_3$ をそれぞれ $N_1, N_2, N_3$ 等分した格子点上に並びます。第1ブリルアンゾーンは逆格子の基本単位胞と同じ体積 $V^*$ をもつため，その内部にある独立な波数 $\boldsymbol{k}$ の総数は単位胞の総数 $N$ にちょうど一致します。

<div class="tb-box" data-title="第1ブリルアンゾーンと独立な波数の数" markdown>
逆格子空間の波数1個が占める体積 $\Delta V_k$ と，第1ブリルアンゾーン内の独立な波数 $\boldsymbol{k}$ の総数 $N_{\mathrm{BZ}}$ は次のようになります。

$$
\begin{aligned}
\Delta V_k &= \frac{V^*}{N_1 N_2 N_3} = \frac{(2\pi)^3}{V_{\mathrm{sys}}} \\
N_{\mathrm{BZ}} &= \frac{V^*}{\Delta V_k} = N_1 N_2 N_3 = N
\end{aligned}
$$

第1ブリルアンゾーンの境界では $|\boldsymbol{k}| = |\boldsymbol{k} - \boldsymbol{G}|$ が成り立ちます。
</div>

この数え上げは，第4章の格子振動の基準振動数や第6章の自由電子気体の状態数の根拠になります。さらに第7章で1つのエネルギーバンドに入る電子数が $2N$ 個になることも，この結果から導かれます。2次元三角格子のブリルアンゾーンの形と $\boldsymbol{k}$ 点の数え方は，次の問題で確かめます。

<div class="textbook-problems" markdown>
- [ブリルアンゾーン](01_050.md)
</div>

これで結晶の実空間の配置と波数空間の枠組みがそろいました。続いて第2章では原子が一定の格子間隔で結びつく仕組みを凝集エネルギーから調べ，第3章では逆格子を使って X 線の回折条件を導きます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第2章 結合と凝集エネルギーの基本事項【物性物理学】](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第3章 ラウエ条件とエバルト球【物性物理学】](../03/03_020.md){ .related__link }</li>
<li markdown>[第7章 周期ポテンシャルとバンドの基本事項【物性物理学】](../07/00_textbook.md){ .related__link }</li>
<li markdown>[ハニカム格子のバンド構造と低温電子物性【物性物理学・総合問題】](../13/13_910.md){ .related__link }</li>
</ul>
</section>
