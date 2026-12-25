---
type: textbook
---

# 散乱理論の基本事項

第4章では1次元のポテンシャル障壁に対する透過と反射を扱いました。実際の衝突実験では，標的のまわりに広がる3次元空間の中で，粒子がどの方向へどれだけ散らばるかを観測します。

束縛状態の離散エネルギーを求める問題とは異なり，散乱問題では連続エネルギー $E > 0$ のもとで遠方へ広がる波のふるまいを調べます。標的から十分に離れた場所では，まっすぐ進む入射波に球面状に広がる散乱波が重なり，その振幅から反応の起こりやすさが決まります。

この章では漸近波から**散乱振幅**と**微分断面積**を定義し，弱いポテンシャルに使える**ボルン近似**，球対称な系で威力を発揮する**部分波展開**，そして確率保存から直接導かれる**光学定理**の考え方を順に整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第4章 ポテンシャル障壁とトンネル効果](../04/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 軌道角運動量と角運動量代数](../06/00_textbook.md){ .related__link }</li>
<li markdown>[第8章 中心力場と水素原子](../08/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 散乱振幅とボルン近似

標的ポテンシャル $V(\boldsymbol{r})$ は原点のまわりの有限領域に限られ，十分遠方では $V(\boldsymbol{r}) \to 0$ とみなせるものとします。$z$ 軸方向へ波数 $k = \sqrt{2mE}/\hbar$ で入射する粒子は，遠方 $r \to \infty$ で平面波と外向き球面波の重ね合わせになります。

$$
\psi(\boldsymbol{r}) \approx e^{ikz} + f(\theta,\phi)\frac{e^{ikr}}{r}
$$

第2項の角度依存性を担う複素関数 $f(\theta,\phi)$ を**散乱振幅**とよびます。入射波が単位面積あたりに運ぶ確率流束は $\dfrac{\hbar k}{m}$，散乱波が立体角 $d\Omega$ へ運び去る確率流束は $\dfrac{\hbar k}{m}|f(\theta,\phi)|^2\,d\Omega$ になるため，両者の比である**微分断面積**は散乱振幅の絶対値の2乗で与えられます。

$$
\frac{d\sigma}{d\Omega} = |f(\theta,\phi)|^2
$$

全立体角で積分した $\sigma = \displaystyle\int |f(\theta,\phi)|^2\,d\Omega$ を**全断面積**といい，標的に対して散乱が実効的にどのくらいの面積を占めるかを表します。

では散乱振幅をポテンシャル $V(\boldsymbol{r})$ から求めるにはどうすればよいでしょうか。シュレーディンガー方程式を外向き球面波のグリーン関数 $G(\boldsymbol{r}, \boldsymbol{r}') = -\dfrac{1}{4\pi}\dfrac{e^{ik|\boldsymbol{r}-\boldsymbol{r}'|}}{|\boldsymbol{r}-\boldsymbol{r}'|}$ で積分方程式に書き換えると，遠方展開 $|\boldsymbol{r}-\boldsymbol{r}'| \approx r - \hat{\boldsymbol{r}}\cdot\boldsymbol{r}'$ から次の厳密な関係式が得られます。

$$
f(\theta,\phi) = -\frac{m}{2\pi\hbar^2}\int e^{-i\boldsymbol{k}_{\text{sc}}\cdot\boldsymbol{r}'} V(\boldsymbol{r}') \psi(\boldsymbol{r}')\,d^3r'
$$

ここで $\boldsymbol{k}_{\text{sc}} = k\hat{\boldsymbol{r}}$ は散乱波数ベクトルです。この式は，標的の各点 $\boldsymbol{r}'$ でポテンシャルに散乱された波が2次球面波として重なり合い，遠方へ届く様子を表しています。

ただ右辺にまだ未知の厳密解 $\psi(\boldsymbol{r}')$ が含まれているため，このままでは解けません。そこでポテンシャルが粒子エネルギーに比べて十分弱く，入射波がほとんど歪まないと考え，$\psi(\boldsymbol{r}')$ を入射平面波 $e^{i\boldsymbol{k}_{\text{in}}\cdot\boldsymbol{r}'}$ で置き換えるのが**第1次ボルン近似**です。

<figure class="problem-figure" markdown>
![散乱幾何学と運動量移行ベクトル](../../assets/figures/quantum-mechanics/11_000-t1-light.svg#only-light)
![散乱幾何学と運動量移行ベクトル](../../assets/figures/quantum-mechanics/11_000-t1-dark.svg#only-dark)
</figure>

**運動量移行ベクトル** $\boldsymbol{q} = \boldsymbol{k}_{\text{in}} - \boldsymbol{k}_{\text{sc}}$ を導入すると，大きさは弾性散乱のエネルギー保存 $|\boldsymbol{k}_{\text{sc}}| = |\boldsymbol{k}_{\text{in}}| = k$ から $q = 2k\sin(\theta/2)$ となり，散乱振幅はポテンシャルのフーリエ変換そのものに比例します。

<div class="tb-box" data-title="微分断面積と第1次ボルン近似" markdown>
$$
\begin{aligned}
\frac{d\sigma}{d\Omega} &= |f(\theta,\phi)|^2 \\
f(\theta,\phi) &\approx -\frac{m}{2\pi\hbar^2}\int V(\boldsymbol{r}') e^{i\boldsymbol{q}\cdot\boldsymbol{r}'}\,d^3r'
\end{aligned}
$$

$\boldsymbol{q} = \boldsymbol{k}_{\text{in}} - \boldsymbol{k}_{\text{sc}}$ の大きさは $q = 2k\sin(\theta/2)$ です。高いエネルギーほど大きな $q$ に届くため，標的のより細かい空間構造を分解できます。
</div>

<div class="textbook-problems" markdown>
- [散乱振幅と微分断面積](11_010.md)
- [ボルン近似](11_020.md)
</div>

## 部分波展開と低エネルギー s 波散乱

ボルン近似は高エネルギーや弱いポテンシャルで強力ですが，低エネルギーや剛体球のように強いポテンシャルには使えません。そこで中心力 $V(r)$ の回転対称性を利用し，波動関数を軌道角運動量 $l = 0, 1, 2, \dots$ ごとの成分に分解するのが**部分波展開**です。

各 $l$ の動径波は遠方で自由粒子の球ベッセル関数と同じ振動へ近づき，ポテンシャルが遠方に残せる影響は外向き球面波の**位相のずれ** $\delta_l$ だけになります。この $\delta_l$ を**位相シフト**とよびます。入射平面波から引いた差を取り出し，ルジャンドル多項式 $P_l(\cos\theta)$ の直交関係を使うと，散乱振幅と全断面積は $\delta_l$ の和でまとまります。

$$
\begin{aligned}
f(\theta) &= \frac{1}{k}\sum_{l=0}^{\infty} (2l+1) e^{i\delta_l}\sin\delta_l\,P_l(\cos\theta) \\
\sigma &= \frac{4\pi}{k^2}\sum_{l=0}^{\infty} (2l+1)\sin^2\delta_l
\end{aligned}
$$

各チャネルの寄与は $\sin^2\delta_l \le 1$ で上から抑えられ，$\delta_l = \dfrac{\pi}{2}$ のときに共鳴的な最大値 $\dfrac{4\pi(2l+1)}{k^2}$ に達します。

とくに低エネルギー $kR \ll 1$，ここで $R$ はポテンシャルの届く範囲です，では，遠心力障壁 $\dfrac{\hbar^2 l(l+1)}{2mr^2}$ が $l \ge 1$ の粒子を標的から遠ざけてしまいます。そのため障壁のない $l = 0$ の **s 波**だけが散乱を担い，散乱は角度によらず等方的になります。

この s 波のふるまいは，次の極限で定義される**散乱長** $a$ の1つの数に集約されます。

$$
\lim_{k\to 0}\frac{\tan\delta_0}{k} = -a
$$

低エネルギーでは $\sin\delta_0 \approx -ka$ となるため，全断面積は $\sigma \to 4\pi a^2$ へ近づきます。半径 $R$ の剛体球なら外部の s 波動径関数 $u_0(r) \propto \sin(kr + \delta_0)$ が $r = R$ でゼロになることから $\delta_0 = -kR$，すなわち $a = R$ となります。

<figure class="problem-figure" markdown>
![剛体球ポテンシャルによる s 波散乱と散乱長](../../assets/figures/quantum-mechanics/11_000-t2-light.svg#only-light)
![剛体球ポテンシャルによる s 波散乱と散乱長](../../assets/figures/quantum-mechanics/11_000-t2-dark.svg#only-dark)
</figure>

低エネルギー極限で外挿した直線 $u_0(r) \propto r - a$ が横軸を切る点が散乱長 $a$ です。剛体球の全断面積 $\sigma = 4\pi R^2$ が古典値 $\pi R^2$ の4倍になるのは，長波長の波が球の後ろ側まで回り込んで回折するからです。

<div class="tb-box" data-title="部分波展開と低エネルギー s 波散乱" markdown>
$$
\begin{aligned}
\sigma &= \frac{4\pi}{k^2}\sum_{l=0}^{\infty} (2l+1)\sin^2\delta_l \\
\lim_{k\to 0}\sigma &= 4\pi a^2
\end{aligned}
$$

低エネルギー極限では $l = 0$ の s 波が主役となり，散乱長 $a$ だけで全断面積が決まります。
</div>

<div class="textbook-problems" markdown>
- [中心力ポテンシャルによる部分波展開](11_030.md)
- [低エネルギーs波散乱](11_040.md)
</div>

## 光学定理と確率保存

実ポテンシャルのもとでは粒子が生成も消滅もしないため，定常状態の確率流密度は $\boldsymbol{\nabla}\cdot\boldsymbol{J} = 0$ を満たします。標的を囲む大きな球面 $S$ で積分すると，出入りする正味の確率流束はゼロです。

$$
\oint_S \boldsymbol{J}\cdot\hat{\boldsymbol{r}}\,dS = 0
$$

波動関数を $\psi = \psi_{\text{in}} + \psi_{\text{sc}}$ と分けると，確率流は入射波だけの項，散乱波だけの項，両者の干渉項の3つに分かれます。入射波だけの流束は出ていく量と入ってくる量が釣り合ってゼロになるため，四方へ流れ出る散乱流束 $\dfrac{\hbar k}{m}\sigma$ は，前方 $\theta = 0$ 付近で生じる干渉流束 $-\dfrac{4\pi\hbar}{m}\mathrm{Im}[f(0)]$ とちょうど打ち消し合う必要があります。

<figure class="problem-figure" markdown>
![光学定理における前方干渉と確率流束の保存](../../assets/figures/quantum-mechanics/11_000-t3-light.svg#only-light)
![光学定理における前方干渉と確率流束の保存](../../assets/figures/quantum-mechanics/11_000-t3-dark.svg#only-dark)
</figure>

物理的には，あらゆる方向へ散らばっていった粒子の分だけ，前方に進む入射波と散乱波が弱め合って後ろに影をつくることを意味しています。ここから次の**光学定理**が得られます。

<div class="tb-box" data-title="光学定理" markdown>
$$
\sigma = \frac{4\pi}{k}\mathrm{Im}[f(0)]
$$

全断面積は前方散乱振幅 $f(0)$ の虚部に比例します。部分波表示では $\mathrm{Im}[e^{i\delta_l}\sin\delta_l] = \sin^2\delta_l$ を通じて自動的に満たされています。
</div>

<div class="textbook-problems" markdown>
- [光学定理](11_050.md)
</div>

ここまでで，ハミルトニアン演算子を立ててシュレーディンガー方程式を解く立場の応用が一通りそろいました。続く第12章では，演算子の代わりに古典力学の**作用**を主役にして量子力学を組み立てる**経路積分**の考え方を学びます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第12章 経路積分](../12/00_textbook.md){ .related__link }</li>
<li markdown>[井戸型ポテンシャルの散乱長【量子力学・総合問題】](../17/17_930.md){ .related__link }</li>
</ul>
</section>
