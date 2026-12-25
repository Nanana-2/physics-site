---
type: textbook
---

# 散乱理論の基本事項

第4章では1次元のポテンシャル障壁に対する透過と反射を扱いました。実際の衝突実験では，標的のまわりに広がる3次元空間の中で，飛んできた粒子がどの方向へどれだけ散らばるかを測ります。

井戸型ポテンシャルのように粒子が閉じ込められた状態ではエネルギーが離散的な値に限られましたが，散乱問題では連続エネルギー $E > 0$ のもとで遠方まで広がる波を調べます。標的から十分に離れたところでは，まっすぐ進む入射波に球面状に広がる散乱波が重なり，その振幅の大きさから散乱の起きやすさが決まります。

以下ではまず漸近領域の波動関数から**散乱振幅**と**微分断面積**を定義し，ポテンシャルが弱いときに使う**ボルン近似**，中心力に有効な**部分波展開**，そして確率保存から導かれる**光学定理**を順に見ていきます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第4章 ポテンシャル障壁とトンネル効果](../04/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 軌道角運動量と角運動量代数](../06/00_textbook.md){ .related__link }</li>
<li markdown>[第8章 中心力場と水素原子](../08/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 散乱振幅とボルン近似

標的のポテンシャル $V(\boldsymbol{r})$ は原点のまわりの狭い領域にだけあり，遠くでは $V(\boldsymbol{r}) \to 0$ になるとします。$z$ 軸の正の向きへ波数 $k = \sqrt{2mE}/\hbar$ で粒子を入射させると，標的から十分に離れた領域 $r \to \infty$ の波動関数は，入射平面波と外向き球面波の和で表されます。

$$
\psi(\boldsymbol{r}) \approx e^{ikz} + f(\theta,\phi)\frac{e^{ikr}}{r}
$$

第2項にある複素関数 $f(\theta,\phi)$ は散乱波が方向 $(\theta,\phi)$ にどれくらい強く出るかを表しており，**散乱振幅**とよびます。入射平面波の確率流束は単位面積あたり $\dfrac{\hbar k}{m}$，散乱波が立体角 $d\Omega$ の中へ流れ出す確率流束は $\dfrac{\hbar k}{m}|f(\theta,\phi)|^2\,d\Omega$ になります。したがって単位入射流束あたりに立体角 $d\Omega$ へ散乱される割合，すなわち**微分断面積**は散乱振幅の絶対値の2乗に等しくなります。

$$
\frac{d\sigma}{d\Omega} = |f(\theta,\phi)|^2
$$

これを全立体角で積分した $\sigma = \displaystyle\int |f(\theta,\phi)|^2\,d\Omega$ が**全断面積**で，標的に対して散乱が実質どれだけの面積として効いているかを表します。

では与えられたポテンシャル $V(\boldsymbol{r})$ から散乱振幅 $f(\theta,\phi)$ を求めるにはどうすればよいでしょうか。シュレーディンガー方程式を外向き球面波のグリーン関数 $G(\boldsymbol{r}, \boldsymbol{r}') = -\dfrac{1}{4\pi}\dfrac{e^{ik|\boldsymbol{r}-\boldsymbol{r}'|}}{|\boldsymbol{r}-\boldsymbol{r}'|}$ を用いて積分方程式に直し，観測点 $r \gg r'$ で $|\boldsymbol{r}-\boldsymbol{r}'| \approx r - \hat{\boldsymbol{r}}\cdot\boldsymbol{r}'$ と近似すると，次の厳密な式が得られます。

$$
f(\theta,\phi) = -\frac{m}{2\pi\hbar^2}\int e^{-i\boldsymbol{k}_{\text{sc}}\cdot\boldsymbol{r}'} V(\boldsymbol{r}') \psi(\boldsymbol{r}')\,d^3r'
$$

ここで $\boldsymbol{k}_{\text{sc}} = k\hat{\boldsymbol{r}}$ は散乱波の波数ベクトルです。この式は，標的の各点 $\boldsymbol{r}'$ でポテンシャルによって散乱された波が2次球面波として重なり合い，遠方の観測点へ届くことを表しています。

ただし右辺の積分の中に未知の厳密解 $\psi(\boldsymbol{r}')$ 自身が入っているため，このままでは計算できません。そこでポテンシャルが粒子のエネルギーに比べて十分に弱く，標的の近くでも波があまり乱されないと考え，積分中の $\psi(\boldsymbol{r}')$ を入射平面波 $e^{i\boldsymbol{k}_{\text{in}}\cdot\boldsymbol{r}'}$ で置き換えます。これが**第1次ボルン近似**です。

<figure class="problem-figure" markdown>
![散乱幾何学と運動量移行ベクトル](../../assets/figures/quantum-mechanics/11_000-t1-light.svg#only-light)
![散乱幾何学と運動量移行ベクトル](../../assets/figures/quantum-mechanics/11_000-t1-dark.svg#only-dark)
</figure>

入射波数と散乱波数の差 $\boldsymbol{q} = \boldsymbol{k}_{\text{in}} - \boldsymbol{k}_{\text{sc}}$ を**運動量移行ベクトル**といいます。弾性散乱では散乱の前後で波数の大きさ $k$ が変わらないため，散乱角 $\theta$ に対して大きさは $q = 2k\sin(\theta/2)$ となり，散乱振幅はポテンシャルのフーリエ変換に比例します。

<div class="tb-box" data-title="微分断面積と第1次ボルン近似" markdown>
$$
\begin{aligned}
\frac{d\sigma}{d\Omega} &= |f(\theta,\phi)|^2 \\
f(\theta,\phi) &\approx -\frac{m}{2\pi\hbar^2}\int V(\boldsymbol{r}') e^{i\boldsymbol{q}\cdot\boldsymbol{r}'}\,d^3r'
\end{aligned}
$$

$\boldsymbol{q} = \boldsymbol{k}_{\text{in}} - \boldsymbol{k}_{\text{sc}}$ の大きさは $q = 2k\sin(\theta/2)$ です。エネルギーが高いほど大きな $q$ まで届くため，ポテンシャルの細かい空間構造まで調べることができます。
</div>

<div class="textbook-problems" markdown>
- [散乱振幅と微分断面積](11_010.md)
- [ボルン近似](11_020.md)
</div>

## 部分波展開と低エネルギー s 波散乱

ボルン近似は高エネルギーや弱いポテンシャルではよく合いますが，低エネルギーや剛体球のようにポテンシャルが非常に強い場合には成り立ちません。そこでポテンシャルが中心力 $V(r)$ であるときに回転対称性を生かし，波動関数を軌道角運動量 $l = 0, 1, 2, \dots$ ごとの成分に分解して扱う方法が**部分波展開**です。

各 $l$ の動径波は十分遠方で自由粒子の球ベッセル関数と同じ形に近づき，中心のポテンシャルが遠方に残す影響は外向き球面波の位相のずれ $\delta_l$ だけになります。この $\delta_l$ を**位相シフト**といいます。全波動関数から入射平面波を差し引いてルジャンドル多項式 $P_l(\cos\theta)$ の直交性を使うと，散乱振幅と全断面積は $\delta_l$ の和で表されます。

$$
\begin{aligned}
f(\theta) &= \frac{1}{k}\sum_{l=0}^{\infty} (2l+1) e^{i\delta_l}\sin\delta_l\,P_l(\cos\theta) \\
\sigma &= \frac{4\pi}{k^2}\sum_{l=0}^{\infty} (2l+1)\sin^2\delta_l
\end{aligned}
$$

各項で $\sin^2\delta_l \le 1$ が成り立つため，角運動量 $l$ ごとの断面積は $\delta_l = \dfrac{\pi}{2}$ のときに最大値 $\dfrac{4\pi(2l+1)}{k^2}$ に達し，強い共鳴散乱が起きます。

とくにポテンシャルの届く範囲 $R$ に比べて波長がずっと長い低エネルギー $kR \ll 1$ の状況では，$l \ge 1$ の粒子は遠心力障壁 $\dfrac{\hbar^2 l(l+1)}{2mr^2}$ に阻まれてポテンシャルの内側へ近づけません。そのため障壁のない $l = 0$ の **s 波**だけが散乱され，散乱の角度依存性は消えて等方的になります。

この低エネルギー s 波の性質は，次の極限で定義される**散乱長** $a$ だけで決まります。

$$
\lim_{k\to 0}\frac{\tan\delta_0}{k} = -a
$$

$kR \ll 1$ では $\sin\delta_0 \approx -ka$ となるため，全断面積は $\sigma \to 4\pi a^2$ に近づきます。たとえば半径 $R$ の剛体球ポテンシャルでは，外側の s 波動径関数 $u_0(r) \propto \sin(kr + \delta_0)$ が球面 $r = R$ でゼロになる条件から $\delta_0 = -kR$，つまり $a = R$ となります。

<figure class="problem-figure" markdown>
![剛体球ポテンシャルによる s 波散乱と散乱長](../../assets/figures/quantum-mechanics/11_000-t2-light.svg#only-light)
![剛体球ポテンシャルによる s 波散乱と散乱長](../../assets/figures/quantum-mechanics/11_000-t2-dark.svg#only-dark)
</figure>

図のように，低エネルギーの漸近直線 $u_0(r) \propto r - a$ を伸ばして横軸と交わる位置が散乱長 $a$ です。剛体球の全断面積 $\sigma = 4\pi R^2$ が古典的な断面積 $\pi R^2$ の4倍になるのは，長波長の波が球の後ろ側まで回り込んで回折するからです。

<div class="tb-box" data-title="部分波展開と低エネルギー s 波散乱" markdown>
$$
\begin{aligned}
\sigma &= \frac{4\pi}{k^2}\sum_{l=0}^{\infty} (2l+1)\sin^2\delta_l \\
\lim_{k\to 0}\sigma &= 4\pi a^2
\end{aligned}
$$

低エネルギー極限では $l = 0$ の s 波だけが残り，散乱長 $a$ によって全断面積が決まります。
</div>

<div class="textbook-problems" markdown>
- [中心力ポテンシャルによる部分波展開](11_030.md)
- [低エネルギーs波散乱](11_040.md)
</div>

## 光学定理と確率保存

実数のポテンシャルのもとでは粒子が増えたり消えたりしないため，定常状態の確率流密度は $\boldsymbol{\nabla}\cdot\boldsymbol{J} = 0$ を満たします。標的を囲む大きな球面 $S$ の上で面積分すると，球面を通過する正味の確率流束はゼロになります。

$$
\oint_S \boldsymbol{J}\cdot\hat{\boldsymbol{r}}\,dS = 0
$$

波動関数を $\psi = \psi_{\text{in}} + \psi_{\text{sc}}$ と分けると，確率流は入射波だけの項，散乱波だけの項，そして両者の干渉項の3つからなります。入射波だけの項は球面へ入る量と出る量が等しいため積分するとゼロになり，全方向へ散らばって出ていく散乱流束 $\dfrac{\hbar k}{m}\sigma$ は，前方 $\theta = 0$ 付近の干渉項の積分 $-\dfrac{4\pi\hbar}{m}\mathrm{Im}[f(0)]$ とちょうど釣り合います。

<figure class="problem-figure" markdown>
![光学定理における前方干渉と確率流束の保存](../../assets/figures/quantum-mechanics/11_000-t3-light.svg#only-light)
![光学定理における前方干渉と確率流束の保存](../../assets/figures/quantum-mechanics/11_000-t3-dark.svg#only-dark)
</figure>

これは，横や後ろへ散らばっていった粒子の分だけ前方に進む波が弱まり，標的の背後に影ができるためです。確率保存の式を整理すると，全断面積と前方散乱振幅を結ぶ**光学定理**が得られます。

<div class="tb-box" data-title="光学定理" markdown>
$$
\sigma = \frac{4\pi}{k}\mathrm{Im}[f(0)]
$$

全断面積は前方散乱振幅 $f(0)$ の虚部に比例します。部分波展開の式でも $\mathrm{Im}[e^{i\delta_l}\sin\delta_l] = \sin^2\delta_l$ よりこの関係がつねに成り立っています。
</div>

<div class="textbook-problems" markdown>
- [光学定理](11_050.md)
</div>

これまで扱ってきた散乱理論までが，ハミルトニアン演算子を立ててシュレーディンガー方程式を解く立場でした。次の第12章では見方を大きく変え，古典力学の**作用**を使って遷移振幅を計算する**経路積分**を学びます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第12章 経路積分](../12/00_textbook.md){ .related__link }</li>
<li markdown>[井戸型ポテンシャルの散乱長【量子力学・総合問題】](../17/17_930.md){ .related__link }</li>
</ul>
</section>
