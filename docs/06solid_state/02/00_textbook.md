---
type: textbook
---

# 結合と凝集エネルギーの基本事項

第1章では，原子が一定の周期で格子点に並んでいるものとして結晶の構造と逆格子を整理しました。しかし結晶の格子は最初から空間に固定されているわけではなく，離れていればばらばらに散らばってもよさそうな原子どうしが，なぜ特定の格子間隔に落ち着いて固体をつくるのかは調べていません。

原子が固体としてまとまるには，遠くにある原子を引き寄せる**引力**と，近づきすぎたときに押し返す**斥力**の釣り合いが要ります。しかも固体がつくられたあとでも，外から圧力を加えれば縮み，押し返してきます。

この章では，引力と斥力の釣り合いから結晶の平衡間隔と硬さが決まる共通の仕組みを最初に確かめたうえで，電子の振る舞いの違いによって結晶の結合が4つの型に分かれる様子を順に追っていきます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[充填率と配位数【物性物理学】](../01/01_020.md){ .related__link }</li>
<li markdown>[一様帯電球の電場と電位【電磁気学】](../../02electromagnetism/01/01_040.md){ .related__link }</li>
<li markdown>[変分法【量子力学】](../../04quantum_mechanics/10/10_040.md){ .related__link }</li>
<li markdown>[箱の中の自由電子とフェルミ波数【物性物理学】](../06/06_010.md){ .related__link }</li>
</ul>
</section>

## 引力と斥力の釣り合いと結晶の硬さ

2つの原子やイオンを遠くから近づけていくと，ある距離までは引力によってポテンシャルエネルギーが下がります。ところが電子雲が重なり合うほど近づくと，**パウリの排他原理**によって電子が同じ空間に重なるのを避けるため，急に強い斥力が立ち上がります。

この引力と短距離の斥力を合わせた2原子間のポテンシャルエネルギー $u(r)$ は，下の図のようにある距離 $r_0$ で極小値 $-\varepsilon_0$ をとります。

<figure class="problem-figure" markdown>
![引力と斥力の釣り合いによるポテンシャルの極小](../../assets/figures/solid-state/02_000-t1-light.svg#only-light)
![引力と斥力の釣り合いによるポテンシャルの極小](../../assets/figures/solid-state/02_000-t1-dark.svg#only-dark)
</figure>

同じ仕組みを結晶全体について考え，最近接距離 $R$ の関数として全ポテンシャルエネルギー $U(R)$ を書きます。孤立した原子やイオンが無限に離れた状態 $U(\infty) = 0$ を基準として，結晶を組んだときにどれだけエネルギーが下がるかを表す量が**凝集エネルギー**です。

安定な平衡の最近接距離 $R_0$ は，力の釣り合いを表す条件 $U^{\prime}(R_0) = 0$ と，谷の底であることを確かめる条件 $U^{\prime\prime}(R_0) > 0$ から決まります。さらにこの極小のまわりの曲がり方 $U^{\prime\prime}(R_0)$ は，結晶を押し縮めたときの硬さである**体積弾性率** $B$ を与えます。

実際，絶対零度での圧力は $p = -\dfrac{\mathrm{d}U}{\mathrm{d}V}$ なので，体積弾性率 $B = -V\dfrac{\mathrm{d}p}{\mathrm{d}V}$ は体積 $V$ についての2階微分になります。体積が $V(R)$ と書けるとき，鎖法則を使って $R$ の微分へ書き直してみます。

$$
\begin{aligned}
\frac{\mathrm{d}U}{\mathrm{d}V} &= \frac{1}{V^{\prime}(R)}\frac{\mathrm{d}U}{\mathrm{d}R} \\
\frac{\mathrm{d}^2U}{\mathrm{d}V^2} &= \frac{1}{\left[V^{\prime}(R)\right]^2}\frac{\mathrm{d}^2U}{\mathrm{d}R^2} + \frac{\mathrm{d}U}{\mathrm{d}R}\cdot\frac{1}{V^{\prime}(R)}\frac{\mathrm{d}}{\mathrm{d}R}\left(\frac{1}{V^{\prime}(R)}\right)
\end{aligned}
$$

平衡点 $R = R_0$ では $U^{\prime}(R_0) = 0$ となるため，右辺の第2項は消えてなくなります。その結果，体積弾性率は平衡での曲率 $U^{\prime\prime}(R_0)$ だけに比例する形になります。

$$
B = V_0\left.\frac{\mathrm{d}^2U}{\mathrm{d}V^2}\right|_{V_0} = \frac{V_0}{\left[V^{\prime}(R_0)\right]^2}\left.\frac{\mathrm{d}^2U}{\mathrm{d}R^2}\right|_{R_0}
$$

<div class="tb-box" data-title="平衡距離と体積弾性率" markdown>
$$
\begin{aligned}
\left.\frac{\mathrm{d}U}{\mathrm{d}R}\right|_{R_0} &= 0 \\
\left.\frac{\mathrm{d}^2U}{\mathrm{d}R^2}\right|_{R_0} &> 0 \\
B = -V\frac{\mathrm{d}p}{\mathrm{d}V} &= \frac{V_0}{\left[V^{\prime}(R_0)\right]^2}\left.\frac{\mathrm{d}^2U}{\mathrm{d}R^2}\right|_{R_0}
\end{aligned}
$$
</div>

では，結晶をまとめる引力そのものはどこから来るのでしょうか。どの電子がどのように関わるかによって，結合は下の図の4つに整理できます。以下ではまず電子が各原子やイオンの側に留まる場合を扱い，そのあとで電子が原子どうしの間や結晶全体へ広がる場合を見ていきます。

<figure class="problem-figure" markdown>
![4種類の結晶結合の模式図](../../assets/figures/solid-state/02_000-t2-light.svg#only-light)
![4種類の結晶結合の模式図](../../assets/figures/solid-state/02_000-t2-dark.svg#only-dark)
</figure>

## 閉殻イオン・原子間の静電引力と格子和

電子が隣の原子へ移ったり原子のまわりに留まったりして，個々のイオンや原子が閉殻を保つ場合から始めます。このとき結合の計算の中心になるのは，結晶内のすべての相手の寄与を重複なく足し合わせる**格子和**の扱い方です。

塩化ナトリウムのように電気陰性度の差が大きい原子が集まると，一方から他方へ電子が移り，正イオンと負イオンの組ができます。このとき結合をつくる主役は，すべてのイオン対の間にはたらく長距離のクーロン力です。

$N$ 個のイオン対からなる結晶全体のクーロンエネルギー $U_{\mathrm{C}}$ を求める際，全イオンについて単純に和をとると同じ組を2回ずつ数えてしまいます。重複を防ぐために $1/2$ を掛け，結晶の幾何学だけで決まる無次元の係数 $\alpha$ を導入すると，次の形にまとまります。

$$
U_{\mathrm{C}} = -\frac{N\alpha e^2}{4\pi\varepsilon_0 R}
$$

この $\alpha$ を**マーデルング定数**といいます。たとえば $+e$ と $-e$ のイオンが間隔 $r$ で交互に並ぶ1次元の鎖では，$+e$ のイオンから左右の距離 $mr$ にいるイオンの符号が $(-1)^m$ で入れ替わるため，和を交代級数として計算できます。

$$
\begin{aligned}
U_{\mathrm{C}}/N &= \sum_{m=1}^{\infty} 2\cdot\frac{(-1)^m e^2}{4\pi\varepsilon_0\,mr} \\
&= -\frac{e^2}{4\pi\varepsilon_0 r}\cdot 2\sum_{m=1}^{\infty}\frac{(-1)^{m+1}}{m} = -\frac{2\ln 2\cdot e^2}{4\pi\varepsilon_0 r}
\end{aligned}
$$

ここから1次元イオン鎖では $\alpha = 2\ln 2$ となります。下図の上段のように1次元の距離 $mr$ に応じて引力の組と斥力の組が交互に並び，下段のように多次元では表面電荷を残さない中性の区切りをとって和をまとめます。

<figure class="problem-figure" markdown>
![1次元イオン鎖の距離の並びと2次元エヴジェン法の中性セル](../../assets/figures/solid-state/02_000-t4-light.svg#only-light)
![1次元イオン鎖の距離の並びと2次元エヴジェン法の中性セル](../../assets/figures/solid-state/02_000-t4-dark.svg#only-dark)
</figure>

これに最近接間の短距離斥力 $C/r^n$ や指数関数 $\lambda e^{-R/\rho}$ を加えると，つり合いの条件 $U^{\prime}(R_0) = 0$ から斥力の係数 $\lambda e^{-R_0/\rho}$ を消すことができます。

$$
\begin{aligned}
\left.\frac{\mathrm{d}U}{\mathrm{d}R}\right|_{R_0} &= N\left(-\frac{z\lambda}{\rho}e^{-R_0/\rho} + \frac{\alpha e^2}{4\pi\varepsilon_0 R_0^{\,2}}\right) = 0 \\
z\lambda e^{-R_0/\rho} &= \frac{\rho\,\alpha e^2}{4\pi\varepsilon_0 R_0^{\,2}}
\end{aligned}
$$

この関係を体積弾性率 $B$ の表式へ入れると，未知の定数 $\lambda$ が消えて $B$ が $R_0$ と斥力の到達距離 $\rho$ だけで書けます。そのため実測の $R_0$ と $B$ から，電子雲の反発の届く長さ $\rho$ を逆算できます。

<aside class="rigor-note" data-summary="3次元のイオン結晶でマーデルング定数を求める際の注意" markdown>
1次元の交代級数は収束しますが，3次元のクーロン和は足す順番によって値が変わり得る条件収束の級数です。実際の3次元結晶で $\alpha$ を計算するときは，上の図の下段のように辺上の電荷を $1/2$，角の電荷を $1/4$ として隣接セルと分け合い，電気的に中性を保つ殻ごとに和をまとめるエヴジェンの方法などを用います。
</aside>

次に，アルゴンやキセノンのように原子が電子をやり取りせず中性で閉殻を保つ場合を考えます。平均の電荷は球対称でも，原子のまわりの電子分布は瞬間ごとに揺らぎます。下の図のように，一方の揺らぎがつくる瞬間的な電気双極子が隣の原子を分極させ，互いに引き合う弱い引力が生じます。

<figure class="problem-figure" markdown>
![瞬間双極子と誘起双極子によるファンデルワールス引力](../../assets/figures/solid-state/02_000-t5-light.svg#only-light)
![瞬間双極子と誘起双極子によるファンデルワールス引力](../../assets/figures/solid-state/02_000-t5-dark.svg#only-dark)
</figure>

この誘起双極子どうしの引力 $-1/r^6$ と，電子雲が重なったときの強い斥力 $+1/r^{12}$ を合わせたモデルが**レナード・ジョーンズポテンシャル**です。

$$
\phi(r) = 4\varepsilon\left[\left(\frac{\sigma}{r}\right)^{12} - \left(\frac{\sigma}{r}\right)^{6}\right]
$$

最近接距離 $R$ に対して $j$ 番目の原子までの距離を $p_j R$ と書くと，ここでも全原子の和を無次元の格子和 $A_n$ にまとめることができます。重複を避ける $1/2$ を掛けてつり合い $\mathrm{d}U/\mathrm{d}R = 0$ を解くと，平衡距離と凝集エネルギーが直接求まります。

$$
\begin{aligned}
A_n &= \sum_j p_j^{\,-n} \\
U(R) &= 2N\varepsilon\left[A_{12}\left(\frac{\sigma}{R}\right)^{12} - A_6\left(\frac{\sigma}{R}\right)^{6}\right] \\
\left(\frac{\sigma}{R_0}\right)^6 &= \frac{A_6}{2A_{12}} \implies U_0 = -\frac{A_6^{\,2}}{2A_{12}}N\varepsilon
\end{aligned}
$$

$r^{-12}$ や $r^{-6}$ はクーロン力より距離とともに急に小さくなるため，面心立方格子の第1近接と第2近接の配位数を数えるだけでも，凝集エネルギーのよい見積もりが得られます。

イオン結晶のマーデルング定数と体積弾性率，およびファンデルワールス結晶の格子和は，次の3題で実際に計算して確かめます。

<div class="textbook-problems" markdown>
- [イオン結晶の凝集エネルギーとマーデルング定数](02_010.md)
- [ボルン・マイヤー型反発と体積弾性率](02_020.md)
- [ファンデルワールス結晶とレナード・ジョーンズポテンシャル](02_030.md)
</div>

## 電子の共有と非局在化による共有結合・金属結合

ここまでは電子がそれぞれの原子やイオンにとどまる場合を見ました。では電子の波動関数そのものが隣の原子や結晶全体へ広がれるときは，どのようにしてエネルギーが下がるのでしょうか。

まず2つの原子が電子を分け合う**共有結合**を，2つの陽子 A，B のまわりを1個の電子が動く水素分子イオンで確かめてみます。A，B の規格化された 1s 軌道を $\phi_{\mathrm{A}}, \phi_{\mathrm{B}}$ とし，線形結合 $\psi = c_{\mathrm{A}}\phi_{\mathrm{A}} + c_{\mathrm{B}}\phi_{\mathrm{B}}$ を試行関数にとります。

重なり積分を $S$，もとの準位を $\varepsilon_0$，原子間の共鳴積分を $\gamma < 0$ とおくと，エネルギー期待値 $E$ は次の比になります。

$$
E = \frac{c_{\mathrm{A}}^2\varepsilon_0 + 2c_{\mathrm{A}}c_{\mathrm{B}}\gamma + c_{\mathrm{B}}^2\varepsilon_0}{c_{\mathrm{A}}^2 + 2c_{\mathrm{A}}c_{\mathrm{B}}S + c_{\mathrm{B}}^2}
$$

分母を払って係数 $c_{\mathrm{A}}, c_{\mathrm{B}}$ でそれぞれ偏微分し，極値の条件 $\dfrac{\partial E}{\partial c_{\mathrm{A}}} = \dfrac{\partial E}{\partial c_{\mathrm{B}}} = 0$ を課すと連立1次方程式が得られます。

$$
\begin{aligned}
(\varepsilon_0 - E)c_{\mathrm{A}} + (\gamma - ES)c_{\mathrm{B}} &= 0 \\
(\gamma - ES)c_{\mathrm{A}} + (\varepsilon_0 - E)c_{\mathrm{B}} &= 0
\end{aligned}
$$

自明でない解が存在する条件から係数行列の行列式を $0$ とおくと，$(\varepsilon_0 - E)^2 - (\gamma - ES)^2 = 0$ となり，もとのエネルギー $\varepsilon_0$ が上下2つの準位に分かれます。

<div class="tb-box" data-title="2原子の結合軌道と反結合軌道" markdown>
$0 < S < 1$，$\gamma < 0$，$\varepsilon_0 S - \gamma > 0$ のもとで，エネルギーの低い**結合軌道**と高い**反結合軌道**は次の形になります。

$$
\begin{aligned}
E_{\mathrm{b}} &= \frac{\varepsilon_0 + \gamma}{1 + S} \\
\psi_{\mathrm{b}} &= \frac{\phi_{\mathrm{A}} + \phi_{\mathrm{B}}}{\sqrt{2(1 + S)}} \\
E_{\mathrm{a}} &= \frac{\varepsilon_0 - \gamma}{1 - S} \\
\psi_{\mathrm{a}} &= \frac{\phi_{\mathrm{A}} - \phi_{\mathrm{B}}}{\sqrt{2(1 - S)}}
\end{aligned}
$$
</div>

なぜ $\psi_{\mathrm{b}}$ のエネルギーが下がり，2つの陽子が結びつくのでしょうか。2つの原子のまわりでの波動関数の広がりと，核間軸上での確率密度 $|\psi(x)|^2$ を比べると，その仕組みがわかります。

<figure class="problem-figure" markdown>
![結合軌道と反結合軌道の電子雲と節面](../../assets/figures/solid-state/02_000-t6-light.svg#only-light)
![結合軌道と反結合軌道の電子雲と節面](../../assets/figures/solid-state/02_000-t6-dark.svg#only-dark)
</figure>

<figure class="problem-figure" markdown>
![結合軌道と反結合軌道の確率密度の比較](../../assets/figures/solid-state/02_000-t3-light.svg#only-light)
![結合軌道と反結合軌道の確率密度の比較](../../assets/figures/solid-state/02_000-t3-dark.svg#only-dark)
</figure>

2つの陽子の中点 M では $\phi_{\mathrm{A}}(\mathrm{M}) = \phi_{\mathrm{B}}(\mathrm{M}) = \phi_{\mathrm{M}}$ となるため，結合軌道では2つの原子軌道が同符号で重なって強め合い，確率密度は $|\psi_{\mathrm{b}}(\mathrm{M})|^2 = \dfrac{2}{1 + S}\phi_{\mathrm{M}}^{\,2}$ になります。$0 < S < 1$ からこの比は $1$ より大きくなり，2つの陽子の間に負の電子が濃く集まって両方の陽子を引きつけます。反対に反結合軌道では $\psi_{\mathrm{a}}(\mathrm{M}) = 0$ の節面ができ，エネルギーが上がります。

この電子の広がりが2原子の間にとどまらず，結晶の端から端まで全体へ広がった極限が**金属結合**です。

金属では価電子が特定の原子対に縛られず自由に動き回ります。そこで下の図のように，1個のイオンが占める多面体を同体積の半径 $r_s$ の球で置き換え，中心に点電荷 $+e$ のイオン，球内に一様な電子電荷 $-e$ がある**ウィグナー・ザイツ球**のモデルを考えます。

<figure class="problem-figure" markdown>
![結晶のウィグナー・ザイツセルから等体積の球への近似](../../assets/figures/solid-state/02_000-t7-light.svg#only-light)
![結晶のウィグナー・ザイツセルから等体積の球への近似](../../assets/figures/solid-state/02_000-t7-dark.svg#only-dark)
</figure>

この球を押し縮めて $r_s$ を小さくすると，パウリの排他原理によってフェルミ波数 $k_{\mathrm{F}} \propto 1/r_s$ が大きくなるため，1電子あたりの平均運動エネルギー $E_{\mathrm{K}}$ は $1/r_s^{\,2}$ で急に上がります。

$$
\begin{aligned}
k_{\mathrm{F}} &= \left(\frac{9\pi}{4}\right)^{1/3}\frac{1}{r_s} \\
E_{\mathrm{K}} &= \frac{3}{5}\frac{\hbar^2 k_{\mathrm{F}}^{\,2}}{2m} = \frac{3\hbar^2}{10m}\left(\frac{9\pi}{4}\right)^{2/3}\frac{1}{r_s^{\,2}}
\end{aligned}
$$

一方で，一様な電荷 $-e$ の自己エネルギーと中心の陽イオン $+e$ との相互作用エネルギーはそれぞれ次の形になり，合わせた静電エネルギー $E_{\mathrm{C}}$ は負の $1/r_s$ に比例します。

$$
\begin{aligned}
W_{\mathrm{self}} &= \frac{3}{5}\frac{e^2}{4\pi\varepsilon_0 r_s} \\
e\phi(0) &= -\frac{3}{2}\frac{e^2}{4\pi\varepsilon_0 r_s} \\
E_{\mathrm{C}} &= W_{\mathrm{self}} + e\phi(0) = -\frac{9}{10}\frac{e^2}{4\pi\varepsilon_0 r_s}
\end{aligned}
$$

運動エネルギーによる短距離の反発 $\propto 1/r_s^{\,2}$ と静電引力 $\propto -1/r_s$ が競合するため，$E_{\mathrm{tot}} = E_{\mathrm{K}} + E_{\mathrm{C}}$ は有限の半径 $r_s$ で極小をとります。これが自由電子描像から見た金属結合の安定化の仕組みです。

共有結合の変分法による計算と，ウィグナー・ザイツ球のエネルギー見積もりは，次の2題で手を動かして確かめます。

<div class="textbook-problems" markdown>
- [共有結合と分子軌道](02_040.md)
- [金属結合の自由電子描像](02_050.md)
</div>

こうして4種類の結合によって結晶が一定の格子間隔 $R_0$ で保たれることがわかりました。結晶が実際にどのような周期構造を組んでいるかは次の第3章の回折実験で確かめることができ，さらに平衡点 $R_0$ の谷の底で原子が微小に揺れる運動が第4章の格子振動とフォノンへつながっていきます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第3章 X線回折（ブラッグ条件）【物性物理学】](../03/03_010.md){ .related__link }</li>
<li markdown>[第4章 一次元単原子鎖の分散関係【物性物理学】](../04/04_010.md){ .related__link }</li>
<li markdown>[第7章 強束縛近似【物性物理学】](../07/07_040.md){ .related__link }</li>
</ul>
</section>
