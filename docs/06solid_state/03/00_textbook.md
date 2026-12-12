---
type: textbook
---

# X線回折の基本事項

第1章では結晶の周期性をブラベー格子と逆格子で表し，第2章では結合によって決まる平衡間隔 $R_0$ を調べました。では，実際の結晶がどの格子型をとり格子定数が何ナノメートルであるかは，実験からどうやって決めるのでしょうか。

結晶内の原子間隔はおよそ $0.1\ \mathrm{nm}$ から $0.5\ \mathrm{nm}$ の大きさであり，これを見分けるには同じ程度以下の波長をもつ波を当てて干渉を調べる必要があります。この章では，実空間のブラッグ条件を逆格子空間のラウエ条件へ移して回折が起こる位置を整理し，続いて単位胞内の干渉，原子内の電子分布，熱振動が回折強度をどう変えるかを順に追っていきます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[逆格子ベクトルの構成【物性物理学】](../01/01_030.md){ .related__link }</li>
<li markdown>[ミラー指数と格子面間隔【物性物理学】](../01/01_040.md){ .related__link }</li>
<li markdown>[フーリエ級数の計算【積分変換】](../../10integral_transforms/01/01_010.md){ .related__link }</li>
</ul>
</section>

## 実空間のブラッグ条件と逆空間のラウエ条件

間隔 $d$ で平行に並ぶ格子面に，波長 $\lambda$ のX線が視角 $\theta$ で入射して鏡面反射するときを考えます。下の図のように上の面で反射する波と下の面で反射する波を比べると，下の面を通る波は入射側と反射側でそれぞれ $d\sin\theta$ だけ長い経路を進みます。

<figure class="problem-figure" markdown>
![ブラッグ反射における隣り合う格子面からの光路差](../../assets/figures/solid-state/03_000-t1-light.svg#only-light)
![ブラッグ反射における隣り合う格子面からの光路差](../../assets/figures/solid-state/03_000-t1-dark.svg#only-dark)
</figure>

すべての格子面からの反射波が同位相で強め合うには，隣り合う面の経路差 $2d\sin\theta$ が波長 $\lambda$ の整数倍になる必要があります。これを**ブラッグ条件**といいます。

$$
2d\sin\theta = n\lambda \qquad (n = 1, 2, 3, \ldots)
$$

ここで $\sin\theta \le 1$ であるため，1次の反射であっても $\lambda \le 2d$ を満たす短い波長でなければ回折は起きません。これが可視光ではなくX線や熱中性子線を用いる理由です。

ブラッグ条件は1つの格子面族だけを見るには明快ですが，3次元結晶でどの向きの面から同時に反射が起きるかを一度に調べるには，第1章で導入した逆格子空間へ移したほうが整理しやすくなります。入射波数ベクトルを $\boldsymbol{k}$，散乱波数ベクトルを $\boldsymbol{k}'$，散乱ベクトルを $\Delta\boldsymbol{k} = \boldsymbol{k}' - \boldsymbol{k}$ とおくと，すべての格子点 $\boldsymbol{R}$ からの散乱振幅の和は次の形になります。

$$
F = \sum_{\boldsymbol{R}} e^{-i\Delta\boldsymbol{k}\cdot\boldsymbol{R}}
$$

各項の位相がそろって強い散乱を起こすには，すべての格子点 $\boldsymbol{R}$ に対して $e^{-i\Delta\boldsymbol{k}\cdot\boldsymbol{R}} = 1$ が成り立つ必要があります。これは第1章で見た通り，$\Delta\boldsymbol{k}$ が**逆格子ベクトル** $\boldsymbol{G}$ に一致する条件にほかなりません。この関係 $\Delta\boldsymbol{k} = \boldsymbol{G}$ を**ラウエ条件**といいます。

X線回折は原子の重心を変えない弾性散乱なので，$|\boldsymbol{k}'| = |\boldsymbol{k}| = k_0 = \dfrac{2\pi}{\lambda}$ が保たれます。これを $\boldsymbol{k}' = \boldsymbol{k} + \boldsymbol{G}$ に代入して整理すると，回折が起こる波数 $\boldsymbol{k}$ の幾何学的な条件が得られます。

$$
|\boldsymbol{k} + \boldsymbol{G}|^2 = |\boldsymbol{k}|^2 \iff 2\boldsymbol{k}\cdot\boldsymbol{G} + |\boldsymbol{G}|^2 = 0
$$

すなわち始点を逆格子点にとったとき，$\boldsymbol{k}$ の先端が原点と $-\boldsymbol{G}$ の垂直二等分面の上に乗るときに回折が起こります。さらに $\boldsymbol{k}, \boldsymbol{k}', \boldsymbol{G}$ がつくる二等辺三角形の底辺の長さから $|\boldsymbol{G}| = 2k_0\sin\theta$ となり，第1章の面間隔の関係 $|\boldsymbol{G}| = n\cdot\dfrac{2\pi}{d}$ を代入するとブラッグ条件 $2d\sin\theta = n\lambda$ がそのまま導かれます。

逆格子空間で中心を $-\boldsymbol{k}$ にとり，半径 $k_0 = \dfrac{2\pi}{\lambda}$ の球を描くと，この球面が原点以外に別の逆格子点 $\boldsymbol{G}$ を通るたびにラウエ条件が満たされます。この球を**エバルト球**といい，波長を変えたり結晶を回転させたりしたときにどの反射が現れるかを図上で確かめることができます。

<div class="tb-box" data-title="ブラッグ条件とラウエ条件" markdown>
面間隔 $d$ と波長 $\lambda$ に関する実空間の条件と，逆格子ベクトル $\boldsymbol{G}$ に関する逆空間の条件は同じ内容を表します。

$$
\begin{aligned}
2d\sin\theta &= n\lambda \\
\Delta\boldsymbol{k} = \boldsymbol{k}' - \boldsymbol{k} &= \boldsymbol{G} \\
2\boldsymbol{k}\cdot\boldsymbol{G} + |\boldsymbol{G}|^2 &= 0
\end{aligned}
$$

弾性散乱のもとで回折が生じるには，原点以外の最短の逆格子ベクトルの大きさ $G_{\min}$ が $G_{\min} \le \dfrac{4\pi}{\lambda}$ を満たす必要があります。
</div>

ブラッグ条件とラウエ条件の対応，およびエバルト球を用いた波長条件の計算は次の2題で確かめます。

<div class="textbook-problems" markdown>
- [ブラッグ条件](03_010.md)
- [ラウエ条件とエバルト球](03_020.md)
</div>

## 結晶構造因子と消滅則

ラウエ条件は格子点 $\boldsymbol{R}$ の周期性だけで決まるため，結晶が同じブラベー格子をもつ限り同じ位置に反射の候補が現れます。しかし体心立方格子や面心立方格子を慣用単位胞で表したときや，単位胞の内部に複数の基底原子がある結晶では，単位胞内の原子どうしが散乱波を打ち消し合って特定のピークが消えることがあります。

格子点 $\boldsymbol{R}$ に属する単位胞内の $j$ 番目の原子の位置を $\boldsymbol{r}_j$，原子形状因子を $f_j$ として全原子の和をとると，散乱振幅は格子和と単位胞内の和の積に分かれます。

$$
F(\Delta\boldsymbol{k}) = \left(\sum_{\boldsymbol{R}} e^{-i\Delta\boldsymbol{k}\cdot\boldsymbol{R}}\right)\left(\sum_j f_j\,e^{-i\Delta\boldsymbol{k}\cdot\boldsymbol{r}_j}\right)
$$

ラウエ条件 $\Delta\boldsymbol{k} = \boldsymbol{G}_{hkl} = \dfrac{2\pi}{a}(h\boldsymbol{e}_x + k\boldsymbol{e}_y + l\boldsymbol{e}_z)$ を満たすとき，第2因子の単位胞内の和を**結晶構造因子** $S_{hkl}$ といいます。相対座標 $\boldsymbol{r}_j = a(x_j\boldsymbol{e}_x + y_j\boldsymbol{e}_y + z_j\boldsymbol{e}_z)$ を用いると次の形になります。

$$
S_{hkl} = \sum_j f_j \exp\!\left[-2\pi i(hx_j + ky_j + lz_j)\right]
$$

たとえば同種原子からなる体心立方格子では，慣用単位胞の中に $(0,0,0)$ と $(1/2, 1/2, 1/2)$ の2個があるため，$S_{hkl} = f\left[1 + (-1)^{h+k+l}\right]$ になります。下の図のように，$(100)$ 面では頂点の面と中心の面から来る波の位相差が $\pi$ となって $S_{100} = 0$ で消えますが，$(110)$ 面では両者が同位相になって強め合います。

<figure class="problem-figure" markdown>
![体心立方格子の構造因子による打ち消し合いと強め合い](../../assets/figures/solid-state/03_000-t2-light.svg#only-light)
![体心立方格子の構造因子による打ち消し合いと強め合い](../../assets/figures/solid-state/03_000-t2-dark.svg#only-dark)
</figure>

このように特定のミラー指数で $S_{hkl} = 0$ となり反射が消える規則を**消滅則**といいます。主な立方晶の構造では次の条件を満たす反射だけが観測されます。

<div class="tb-box" data-title="代表的な立方晶の消滅則" markdown>
- 体心立方格子：$h + k + l$ が偶数
- 面心立方格子：$h, k, l$ がすべて偶数またはすべて奇数
- ダイヤモンド構造：$h, k, l$ がすべて奇数，またはすべて偶数かつ $h + k + l$ が $4$ の倍数
</div>

多結晶の粉末試料に単色X線を当てると，あらゆる向きの微結晶が同時に混ざっているため，$\sin^2\theta = \dfrac{\lambda^2}{4a^2}(h^2 + k^2 + l^2)$ を満たす円錐状の回折リングが観測されます。第1ピークに対する $\sin^2\theta$ の比を消滅則と比べることで，未知の粉末試料の格子型と格子定数 $a$ を一度に決めることができます。

消滅則の計算と粉末回折パターンの解析は，次の2題で実際に手を動かして確かめます。

<div class="textbook-problems" markdown>
- [構造因子と消滅則](03_030.md)
- [粉末回折パターンの指数付け](03_050.md)
</div>

## 原子形状因子と電子分布の広がり

ここまでの構造因子では，各原子の散乱の強さを1つの定数 $f$ として扱ってきました。しかし X 線を散乱するのは原子核のまわりの電子雲であり，その広がりは X 線の波長と同じ程度です。そのため1個の原子の異なる場所から散乱された波どうしでも干渉が起きます。

原子内の電子の数密度を $n(\boldsymbol{r})$ とすると，点 $\boldsymbol{r}$ の体積要素 $d^3r$ からの散乱振幅は位相因子 $e^{-i\boldsymbol{G}\cdot\boldsymbol{r}}$ をかけて積分されます。この量を**原子形状因子**といい，電子分布が球対称 $n(\boldsymbol{r}) = n(r)$ のときは角度積分を先に計算して動径積分だけにまとめることができます。

$$
f(\boldsymbol{G}) = \int n(\boldsymbol{r})\,e^{-i\boldsymbol{G}\cdot\boldsymbol{r}}\,d^3r = 4\pi\int_0^{\infty} n(r)\,r^2\,\frac{\sin(Gr)}{Gr}\,dr
$$

下の図のように散乱角が $0$ に近い前方散乱 $G \to 0$ では，電子雲のどこで散乱されても経路差が生じないため $f(0) = Z$ となって原子番号に一致します。一方，散乱角が大きくなって $G$ が増えると原子内で位相がずれ始めるため，$f(G)$ は $G$ とともに小さくなります。

<figure class="problem-figure" markdown>
![原子内の電子雲による散乱角ごとの干渉と原子形状因子](../../assets/figures/solid-state/03_000-t3-light.svg#only-light)
![原子内の電子雲による散乱角ごとの干渉と原子形状因子](../../assets/figures/solid-state/03_000-t3-dark.svg#only-dark)
</figure>

$G$ が小さい領域で $\dfrac{\sin(Gr)}{Gr} \simeq 1 - \dfrac{G^2 r^2}{6}$ と展開すると，減衰の速さは電子雲の平均二乗半径 $\langle r^2\rangle$ に比例することがわかります。球対称な原子の形状因子と水素原子 1s 状態の具体例は，次の問題で計算して確かめます。

<div class="textbook-problems" markdown>
- [原子形状因子](03_040.md)
</div>

## 熱振動とデバイ・ワラー因子

最後に，結晶中の原子が格子点 $\boldsymbol{R}$ に完全に静止しているという仮定を外します。第2章で見たポテンシャルの谷の底で原子は熱エネルギーや量子力学的な零点振動によって絶えず揺らいでおり，時刻ごとの原子位置は平衡位置から $\boldsymbol{u}_{\boldsymbol{R}}$ だけずれています。

このときブラッグ反射の強度 $I(\boldsymbol{G})$ には統計平均 $\left\langle e^{-i\boldsymbol{G}\cdot\boldsymbol{u}_{\boldsymbol{R}}}\right\rangle$ が掛かります。変位の $\boldsymbol{G}$ 方向成分が等方的な正規分布に従うとすると，平均二乗変位 $\langle u^2\rangle = \langle|\boldsymbol{u}_{\boldsymbol{R}}|^2\rangle$ を用いて強度は次の割合に減衰します。

$$
\frac{I}{I_0} = \exp\!\left(-\frac{G^2\langle u^2\rangle}{3}\right)
$$

この指数因子を**デバイ・ワラー因子**といいます。原子が揺らいでも平均の位置が格子点 $\boldsymbol{R}$ に保たれるためブラッグピークの位置や鋭さは変わりませんが，温度が上がるにつれて，また高角で $G$ が大きいピークほど強度は弱くなり，減少した分のエネルギーは背景の熱散漫散乱へ移ります。さらに量子力学的な調和振動子として扱うと，$T \to 0$ でも零点振動のために $I/I_0$ は $1$ より小さい値にとどまります。

<aside class="rigor-note" data-summary="X線回折の強度を決める3つの因子の役割" markdown>
実空間の配置から観測されるブラッグ反射の強度 $I(\boldsymbol{G})$ は，単位胞内の原子の干渉を表す構造因子 $S_{hkl}$，個々の原子の電子雲の広がりを表す原子形状因子 $f(G)$，および格子振動による減衰を表すデバイ・ワラー因子 $\exp\!\left(-\dfrac{1}{3}G^2\langle u^2\rangle\right)$ を組み合わせて決まります。実験の回折図形を解析するときは，ピークの角度から逆格子と格子定数を読み取り，ピークの欠如と強さから基底原子の配置や熱振動の大きさを調べます。
</aside>

ガウス積分と古典・量子調和振動子を用いたデバイ・ワラー因子の導出は，次の問題で確かめます。

<div class="textbook-problems" markdown>
- [回折強度と温度：デバイ・ワラー因子](03_060.md)
</div>

これで結晶の静止した構造とそれを観測する回折の枠組みがそろいました。続いて第4章と第5章では，ここでピーク強度を弱める要因として現れた原子の格子振動そのものを取り上げ，フォノンの分散関係と比熱・熱伝導を調べていきます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第2章 結合と凝集エネルギーの基本事項【物性物理学】](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第4章 一次元単原子鎖の分散関係【物性物理学】](../04/04_010.md){ .related__link }</li>
<li markdown>[中性子非弾性散乱とフォノン【物性物理学】](../04/04_050.md){ .related__link }</li>
<li markdown>[ほとんど自由な電子とバンドギャップ【物性物理学】](../07/07_020.md){ .related__link }</li>
</ul>
</section>
