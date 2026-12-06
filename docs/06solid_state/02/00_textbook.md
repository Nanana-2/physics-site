---
type: textbook
---

# 結合と凝集エネルギーの基本事項

第1章では，結晶の中の原子が規則正しく格子点に並んでいるものとして幾何学的な構造を整理しました。次の疑問は，ばらばらに飛び散ってもよさそうな原子どうしが，なぜ一定の距離で結びついて固体をつくるのかという点です。

結晶の成り立ちを決めるのは，原子を近づけようとする**長距離の引力**と，電子雲が重なりすぎるのを防ぐ**短距離の斥力**の釣り合いです。この章では，引力と斥力のつり合いから平衡の原子間距離と硬さが決まる仕組みを押さえたうえで，イオン結合・ファンデルワールス結合・共有結合・金属結合という4つの典型的な結合を扱います。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[充填率と配位数【物性物理学】](../01/01_020.md){ .related__link }</li>
<li markdown>[一様帯電球の電場と電位【電磁気学】](../../02electromagnetism/01/01_040.md){ .related__link }</li>
<li markdown>[変分法【量子力学】](../../04quantum_mechanics/10/10_040.md){ .related__link }</li>
<li markdown>[箱の中の自由電子とフェルミ波数【物性物理学】](../06/06_010.md){ .related__link }</li>
</ul>
</section>

## 引力と斥力の釣り合いと凝集エネルギー

2つの原子やイオンを遠くから近づけていくと，ある距離までは引き合います。それより近づくと強い反発がはたらきます。原子どうしを引きつける引力と，電子どうしのパウリの排他原理などによる短距離の斥力を合わせたポテンシャルエネルギー $u(r)$ は，ある距離 $r_0$ で極小値 $-\varepsilon_0$ をとります。

<figure class="problem-figure" markdown>
![引力と斥力の釣り合いによるポテンシャルの極小](../../assets/figures/solid-state/02_000-t1-light.svg#only-light)
![引力と斥力の釣り合いによるポテンシャルの極小](../../assets/figures/solid-state/02_000-t1-dark.svg#only-dark)
</figure>

孤立した原子やイオンを基準として，結晶を組んだときにどれだけエネルギーが低くなるかを表す量を**凝集エネルギー**といいます。ポテンシャルエネルギー $U(R)$ の極小となる最近接距離 $R_0$ は $U^{\prime}(R_0) = 0$ から決まります。さらに極小のまわりの曲率 $U^{\prime\prime}(R_0) > 0$ は，結晶を押し縮めたときのはね返りの強さである**体積弾性率** $B$ を直接与えます。

<div class="tb-box" data-title="平衡距離と体積弾性率" markdown>
結晶全体のポテンシャルエネルギー $U$ を原子間距離 $R$ あるいは体積 $V$ の関数とみると，平衡の条件と体積弾性率 $B$ は次で与えられます。

$$
\begin{aligned}
\left.\frac{\mathrm{d}U}{\mathrm{d}R}\right|_{R_0} &= 0 \\
\left.\frac{\mathrm{d}^2U}{\mathrm{d}R^2}\right|_{R_0} &> 0 \\
B = -V\frac{\mathrm{d}p}{\mathrm{d}V} &= V\left.\frac{\mathrm{d}^2U}{\mathrm{d}V^2}\right|_{V_0}
\end{aligned}
$$
</div>

<aside class="rigor-note" data-summary="体積の2階微分を原子間距離の2階微分に直す手順" markdown>
結晶の体積が $V(R)$ と書けるとき，鎖法則を使うと $\dfrac{\mathrm{d}U}{\mathrm{d}V} = \dfrac{1}{V^{\prime}(R)}\dfrac{\mathrm{d}U}{\mathrm{d}R}$ になります。これをもう一度 $V$ で微分すると，平衡では $U^{\prime}(R_0) = 0$ となるため $U^{\prime}(R_0)$ を含む項が消えて，次の関係が残ります。

$$
\left.\frac{\mathrm{d}^2U}{\mathrm{d}V^2}\right|_{V_0} = \frac{1}{\left[V^{\prime}(R_0)\right]^2}\left.\frac{\mathrm{d}^2U}{\mathrm{d}R^2}\right|_{R_0}
$$
</aside>

結晶をつくる結合は，主にどの仕組みで引力を生み出すかによって，イオン結合・共有結合・金属結合・ファンデルワールス結合の4つに大別できます。下の図にそれぞれの電子の広がり方の違いをまとめます。

<figure class="problem-figure" markdown>
![4種類の結晶結合の模式図](../../assets/figures/solid-state/02_000-t2-light.svg#only-light)
![4種類の結晶結合の模式図](../../assets/figures/solid-state/02_000-t2-dark.svg#only-dark)
</figure>

## イオン結合とマーデルング定数

塩化ナトリウムのように電気陰性度の差が大きい原子が並ぶと，一方から他方へ電子が移ります。こうして正イオンと負イオンの組ができ，イオン間にはたらく長距離のクーロン引力が結合の主役になります。

同じ組のイオンを2回数えないようにすると，$N$ 個のイオン対のクーロンエネルギー $U_{\mathrm{C}}$ は1イオンあたりのエネルギーに $N$ を掛けて表せます。結晶構造の幾何学だけから決まる無次元の係数 $\alpha$ を導入すると，クーロンエネルギーは次の形にまとまります。

$$
U_{\mathrm{C}} = -\frac{N\alpha e^2}{4\pi\varepsilon_0 R}
$$

この $\alpha$ を**マーデルング定数**といいます。$+e$ と $-e$ のイオンが間隔 $r$ で交互に並ぶ1次元の鎖では，左右の距離 $mr$ にあるイオンからの寄与を足すと交代級数になり，$\alpha$ を厳密に計算できます。

$$
\begin{aligned}
\alpha &= 2\sum_{m=1}^{\infty}\frac{(-1)^{m+1}}{m} \\
&= 2\left(1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \cdots\right) \\
&= 2\ln 2
\end{aligned}
$$

クーロン引力にべき乗則 $C/R^n$ あるいは指数関数 $\lambda e^{-R/\rho}$ の短距離斥力を加えると，平衡距離 $R_0$ だけでなく実測の体積弾性率 $B$ から斥力の到達距離 $\rho$ を逆算することまでできるようになります。

<div class="textbook-problems" markdown>
- [イオン結晶の凝集エネルギーとマーデルング定数](02_010.md)
- [ボルン・マイヤー型反発と体積弾性率](02_020.md)
</div>

## ファンデルワールス結合とレナード・ジョーンズポテンシャル

アルゴンやキセノンなどの希ガス原子は電子殻が閉じており，電子をやり取りしたり軌道を重ねて共有したりしにくいです。それでも低温で固体に凝縮するのは，原子の電子分布が一瞬ごとに揺らぎ，隣り合う原子に逆向きの電気双極子を誘起して引き合うからです。

この誘起双極子どうしの引力と，電子雲が重なったときの強い斥力を簡単なべき乗で表したモデルが**レナード・ジョーンズポテンシャル**です。

$$
\phi(r) = 4\varepsilon\left[\left(\frac{\sigma}{r}\right)^{12} - \left(\frac{\sigma}{r}\right)^{6}\right]
$$

希ガス結晶では，最近接距離 $R$ に対して第 $j$ 番目の原子までの距離を $p_j R$ と書いて次の格子和にまとめることができます。

$$
A_n = \sum_j p_j^{\,-n}
$$

引力項 $r^{-6}$ は距離の増加とともに急に小さくなります。そのため第1近接と第2近接の配位数を数えるだけでも，凝集エネルギーのよい見積もりが得られます。

<div class="textbook-problems" markdown>
- [ファンデルワールス結晶とレナード・ジョーンズポテンシャル](02_030.md)
</div>

## 共有結合と分子軌道

ダイヤモンドやシリコンでは，隣り合う原子の価電子が互いの軌道に入り込んで結びつきます。この仕組みの基本をみる一番簡単な系が，2つの陽子 A，B のまわりを1個の電子が動く水素分子イオンです。

電子の波動関数を2つの原子軌道 $\phi_{\mathrm{A}}, \phi_{\mathrm{B}}$ の線形結合 $\psi = c_{\mathrm{A}}\phi_{\mathrm{A}} + c_{\mathrm{B}}\phi_{\mathrm{B}}$ で近似します。エネルギーの期待値が極値をとる条件を連立させると，もとの原子準位 $\varepsilon_0$ が上下2つの準位に分裂します。

<div class="tb-box" data-title="2原子の結合軌道と反結合軌道" markdown>
重なり積分を $S$，原子間の共鳴積分を $\gamma < 0$ とし，$\varepsilon_0 S - \gamma > 0$ を満たすとき，エネルギーの低い**結合軌道**と高い**反結合軌道**は次の形になります。

$$
\begin{aligned}
E_{\mathrm{b}} &= \frac{\varepsilon_0 + \gamma}{1 + S} \\
\psi_{\mathrm{b}} &= \frac{\phi_{\mathrm{A}} + \phi_{\mathrm{B}}}{\sqrt{2(1 + S)}} \\
E_{\mathrm{a}} &= \frac{\varepsilon_0 - \gamma}{1 - S} \\
\psi_{\mathrm{a}} &= \frac{\phi_{\mathrm{A}} - \phi_{\mathrm{B}}}{\sqrt{2(1 - S)}}
\end{aligned}
$$
</div>

<aside class="rigor-note" data-summary="結合軌道で原子間に電子が集まる理由" markdown>
2つの陽子の中点 $\mathrm{M}$ では $\phi_{\mathrm{A}}(\mathrm{M}) = \phi_{\mathrm{B}}(\mathrm{M}) = \phi_{\mathrm{M}}$ となるため，結合軌道では2つの原子軌道が同符号で強め合い，確率密度は $|\psi_{\mathrm{b}}(\mathrm{M})|^2 = \dfrac{2}{1+S}\phi_{\mathrm{M}}^{\,2}$ になります。$0 < S < 1$ からこの比は $1$ より大きくなり，2つの陽子の間に負電荷が濃く集まって陽子どうしを引きつける役割を果たします。
</aside>

<div class="textbook-problems" markdown>
- [共有結合と分子軌道](02_040.md)
</div>

## 金属結合の自由電子描像

ナトリウムなどの金属では，価電子が特定の原子や結合手のまわりに留まらず，結晶全体へ広がります。このとき電子1個あたりが占める体積と同じ体積をもつ半径 $r_s$ の球を考え，中心に $+e$ の陽イオンを置き，球内に一様な電子電荷 $-e$ を広げたモデルを**ウィグナー・ザイツ球**の近似といいます。

電子の密度を上げて $r_s$ を小さくすると，フェルミ球の半径 $k_{\mathrm{F}} \propto 1/r_s$ が大きくなるため，運動エネルギー $E_{\mathrm{K}} \propto 1/r_s^{\,2}$ が急激に上がります。一方で静電エネルギーは $E_{\mathrm{C}} \propto -1/r_s$ で下がるため，この2つの競合によって有限の平衡半径 $r_s$ にエネルギーの極小が現れます。これが自由電子描像からみた金属結合の安定化の仕組みです。

<div class="textbook-problems" markdown>
- [金属結合の自由電子描像](02_050.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[一次元単原子鎖の分散関係【物性物理学】](../04/04_010.md){ .related__link }</li>
<li markdown>[強束縛近似【物性物理学】](../07/07_040.md){ .related__link }</li>
<li markdown>[ブラッグ条件【物性物理学】](../03/03_010.md){ .related__link }</li>
</ul>
</section>
