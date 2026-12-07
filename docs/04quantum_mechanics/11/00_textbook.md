---
type: textbook
---

# 散乱理論の基本事項

<section class="related related--prereq" aria-label="前提" markdown>

* [第4章 ポテンシャル障壁とトンネル効果](../04/00_textbook.md)
* [第6章 軌道角運動量と角運動量代数](../06/00_textbook.md)
* [第8章 中心力場と水素原子](../08/00_textbook.md)

</section>

第4章では1次元のポテンシャル障壁に対する透過と反射を扱いました。

実際の衝突実験では、標的のまわりに広がる3次元空間の中で、粒子がどの方向へどれだけ散らばるかを観測します。

束縛状態のエネルギー固有値を求める問題とは異なり、散乱問題では連続エネルギー状態のもとで漸近領域に現れる波のふるまいを調べるのが中心になります。

ここでは漸近波から散乱振幅と断面積を定義し、弱散乱を扱うボルン近似、球対称ポテンシャルに有効な部分波展開、さらに確率保存から導かれる光学定理を順に整理します。

## 散乱振幅とボルン近似

標的ポテンシャル $V(\boldsymbol{r})$ は原点のまわりの有限領域に限られ、十分に遠い場所では $V(\boldsymbol{r}) \to 0$ とみなせるものとします。

$z$ 軸の正の向きに入射する波数 $k = \sqrt{2mE}/\hbar$ の定常状態では、遠方 $r \to \infty$ における波動関数が平面波と外向き球面波の重ね合わせで表されます。

$$
\psi(\boldsymbol{r}) \approx e^{ikz} + f(\theta,\phi)\dfrac{e^{ikr}}{r}
$$

第1項が入射波、第2項が散乱波であり、角度依存性を担う複素関数 $f(\theta,\phi)$ を散乱振幅とよびます。

確率の流れの密度 $\boldsymbol{J}$ を計算すると、入射波が単位面積・単位時間あたりに運ぶ確率流は $I = \dfrac{\hbar k}{m}$、散乱波が立体角 $d\Omega$ の中へ運び去る確率流は $\dfrac{\hbar k}{m}|f(\theta,\phi)|^2\,d\Omega$ となります。

入射流束に対する単位立体角あたりの散乱確率の比が微分断面積 $\dfrac{d\sigma}{d\Omega}$ であり、散乱振幅の絶対値の2乗で与えられます。

<div class="tb-box" data-title="散乱振幅と微分断面積" markdown>

$$
\psi(\boldsymbol{r}) \approx e^{ikz} + f(\theta,\phi)\dfrac{e^{ikr}}{r} \qquad (r \to \infty)
$$

$$
\dfrac{d\sigma}{d\Omega} = |f(\theta,\phi)|^2, \qquad \sigma = \int \dfrac{d\sigma}{d\Omega}\,d\Omega
$$

</div>

<aside class="rigor-note" data-summary="確率流密度からの微分断面積の導出" markdown>

定常状態の確率流密度は次式で定義されます。

$$
\boldsymbol{J} = \dfrac{\hbar}{2mi}\bigl(\psi^*\boldsymbol{\nabla}\psi - \psi\boldsymbol{\nabla}\psi^*\bigr)
$$

入射平面波 $\psi_{\text{in}} = e^{ikz}$ を代入すると $\boldsymbol{J}_{\text{in}} = \dfrac{\hbar k}{m}\hat{\boldsymbol{z}}$ が得られ、入射流束は $I = \dfrac{\hbar k}{m}$ です。

散乱波 $\psi_{\text{sc}} = f(\theta,\phi)\dfrac{e^{ikr}}{r}$ の動径成分は $r$ の高次項を落とすと次式になります。

$$
J_{\text{sc}, r} = \dfrac{\hbar k}{m}\dfrac{|f(\theta,\phi)|^2}{r^2}
$$

これに球面要素 $dS = r^2\,d\Omega$ を掛けて $I$ で割ると $\dfrac{d\sigma}{d\Omega} = |f(\theta,\phi)|^2$ が求まります。

</aside>

散乱振幅 $f(\theta,\phi)$ をポテンシャル $V(\boldsymbol{r})$ から直接計算するには、定常状態のシュレーディンガー方程式を外向き球面波のグリーン関数で積分方程式に書き換える方法が有効です。

外向き境界条件を満たすヘルムホルツ方程式のグリーン関数 $G(\boldsymbol{r}, \boldsymbol{r}')$ は次式で与えられます。

$$
G(\boldsymbol{r}, \boldsymbol{r}') = -\dfrac{1}{4\pi}\dfrac{e^{ik|\boldsymbol{r}-\boldsymbol{r}'|}}{|\boldsymbol{r}-\boldsymbol{r}'|}, \qquad (\boldsymbol{\nabla}^2 + k^2)G(\boldsymbol{r}, \boldsymbol{r}') = \delta(\boldsymbol{r}-\boldsymbol{r}')
$$

これを用いると、入射波数ベクトル $\boldsymbol{k}_{\text{in}}$ に対するリップマン-シュウィンガー方程式が得られます。

$$
\psi(\boldsymbol{r}) = e^{i\boldsymbol{k}_{\text{in}}\cdot\boldsymbol{r}} + \dfrac{2m}{\hbar^2}\int G(\boldsymbol{r}, \boldsymbol{r}') V(\boldsymbol{r}') \psi(\boldsymbol{r}')\,d^3r'
$$

この式は、入射平面波に加えて、各地点 $\boldsymbol{r}'$ でポテンシャルによって散乱された波が2次球面波として干渉しながら遠方へ届く様子を表しています。

観測点 $r \gg r'$ で遠方展開 $|\boldsymbol{r}-\boldsymbol{r}'| \approx r - \hat{\boldsymbol{r}}\cdot\boldsymbol{r}'$ を行い、散乱波数ベクトルを $\boldsymbol{k}_{\text{sc}} = k\hat{\boldsymbol{r}}$ とおくと、厳密な散乱振幅の積分表示が得られます。

$$
f(\theta,\phi) = -\dfrac{m}{2\pi\hbar^2}\int e^{-i\boldsymbol{k}_{\text{sc}}\cdot\boldsymbol{r}'} V(\boldsymbol{r}') \psi(\boldsymbol{r}')\,d^3r'
$$

ポテンシャルが粒子エネルギーに比べて十分に弱い場合には、積分内の厳密解 $\psi(\boldsymbol{r}')$ を入射波 $e^{i\boldsymbol{k}_{\text{in}}\cdot\boldsymbol{r}'}$ で置き換える第1次ボルン近似が使えます。

このとき運動量移行ベクトル $\boldsymbol{q} = \boldsymbol{k}_{\text{in}} - \boldsymbol{k}_{\text{sc}}$ を導入すると、散乱振幅はポテンシャルのフーリエ変換に比例します。

<figure class="problem-figure" markdown>
  <img src="../../assets/figures/quantum-mechanics/11_000-t1-light.svg#only-light" alt="入射平面波の散乱と運動量移行ベクトル">
  <img src="../../assets/figures/quantum-mechanics/11_000-t1-dark.svg#only-dark" alt="入射平面波の散乱と運動量移行ベクトル">
  <figcaption>図11.1 散乱幾何学と運動量移行 $\boldsymbol{q} = \boldsymbol{k}_{\text{in}} - \boldsymbol{k}_{\text{sc}}$．弾性散乱では $|\boldsymbol{k}_{\text{in}}| = |\boldsymbol{k}_{\text{sc}}| = k$ のため $q = 2k\sin(\theta/2)$ となる．</figcaption>
</figure>

<div class="tb-box" data-title="第1次ボルン近似とフーリエ変換" markdown>

$$
f(\theta,\phi) \approx -\dfrac{m}{2\pi\hbar^2}\int V(\boldsymbol{r}') e^{i\boldsymbol{q}\cdot\boldsymbol{r}'}\,d^3r' = -\dfrac{m}{2\pi\hbar^2}\tilde{V}(\boldsymbol{q})
$$

$$
\boldsymbol{q} = \boldsymbol{k}_{\text{in}} - \boldsymbol{k}_{\text{sc}}, \qquad q = 2k\sin\dfrac{\theta}{2}
$$

</div>

弾性散乱ではエネルギー保存から散乱の前後で波数の大きさが変わらず、散乱角 $\theta$ に対して運動量移行の大きさは $q = 2k\sin(\theta/2)$ となります。

したがってボルン近似が成り立つ範囲では、高エネルギーの粒子ほど大きな運動量移行 $q$ まで到達できるため、ポテンシャルのより細かい空間構造が散乱振幅に反映されます。

逆に $k \to 0$ の極限では波の波長が標的の広がりよりずっと長くなり、$e^{i\boldsymbol{q}\cdot\boldsymbol{r}'} \approx 1$ となって角度依存性が薄れます。

ただしポテンシャルが強い場合や束縛状態に近い低エネルギー領域では入射波からのずれが大きくなるため、ボルン近似から外れる効果が重要になります。

## 部分波展開と低エネルギー s 波散乱

ポテンシャル $V(r)$ が中心力だけによるときは、系の回転対称性から軌道角運動量 $\boldsymbol{L}^2$ と $L_z$ が保存し、散乱振幅も方位角 $\phi$ によらず $f(\theta)$ となります。

第8章で扱った中心力場の変数分離と同様に、入射方向のまわりで軸対称な状態はルジャンドル多項式 $P_l(\cos\theta)$ を用いて角運動量 $l$ ごとの成分に分解できます。

この分解を部分波展開とよび、各部分波の動径方程式は遠方 $r \to \infty$ で自由粒子の球ベッセル関数と同じ形に近づきます。

ポテンシャルの存在が遠方に残す影響は、各角運動量 $l$ の外向き球面波に現れる位相のずれ $\delta_l$、すなわち位相シフトだけです。

<aside class="rigor-note" data-summary="レイリーの公式と部分波による散乱振幅の導出" markdown>

入射平面波 $e^{ikz}$ はレイリーの公式によって部分波に展開でき、漸近領域 $kr \gg l$ では次のように表されます。

$$
e^{ikz} = \sum_{l=0}^{\infty} (2l+1) i^l j_l(kr) P_l(\cos\theta) \approx \sum_{l=0}^{\infty} \dfrac{2l+1}{2ikr}\bigl[e^{ikr} - (-1)^l e^{-ikr}\bigr] P_l(\cos\theta)
$$

中心力のもとで各 $l$ の内向き波の振幅は保たれるため、散乱を含む全波動関数の漸近形は外向き波に位相因子 $e^{2i\delta_l}$ が掛かった形になります。

$$
\psi(r,\theta) \approx \sum_{l=0}^{\infty} \dfrac{2l+1}{2ikr}\bigl[e^{i(kr + 2\delta_l)} - (-1)^l e^{-ikr}\bigr] P_l(\cos\theta)
$$

これから平面波 $e^{ikz}$ を差し引いて $f(\theta)\dfrac{e^{ikr}}{r}$ の係数を取り出し、関係式 $e^{2i\delta_l} - 1 = 2ie^{i\delta_l}\sin\delta_l$ を用いると $f_l = \dfrac{1}{k}e^{i\delta_l}\sin\delta_l$ が得られます。

全断面積にはルジャンドル多項式の直交関係を用います。

$$
\int_0^\pi P_l(\cos\theta) P_{l'}(\cos\theta)\sin\theta\,d\theta = \dfrac{2}{2l+1}\delta_{ll'}
$$

</aside>

こうして散乱振幅と全断面積は、各角運動量チャネルの位相シフト $\delta_l$ の和として表されます。

<div class="tb-box" data-title="部分波展開と全断面積" markdown>

$$
f(\theta) = \sum_{l=0}^{\infty} (2l+1) f_l P_l(\cos\theta), \qquad f_l = \dfrac{1}{k}e^{i\delta_l}\sin\delta_l
$$

$$
\sigma = \dfrac{4\pi}{k^2}\sum_{l=0}^{\infty} (2l+1)\sin^2\delta_l
$$

</div>

各部分波の寄与は $\sin^2\delta_l \le 1$ で上から抑えられており、ひとつの角運動量チャネルが取りうる最大の断面積は $\sigma_l^{\max} = \dfrac{4\pi(2l+1)}{k^2}$ となります。

この上限に達するのは $\delta_l = \dfrac{\pi}{2}$ となるときで、これを共鳴散乱といいます。

次に、入射エネルギーが十分に低い $k \to 0$ の極限を考えます。

動径方程式には遠心力ポテンシャル $\dfrac{\hbar^2 l(l+1)}{2mr^2}$ が含まれるため、$l \ge 1$ の粒子は原点のポテンシャル領域 $r \lesssim R$ へ近づけず、位相シフトは $\delta_l \propto (kR)^{2l+1}$ の速さで小さくなります。

そのため低エネルギー極限 $kR \ll 1$ では遠心力障壁のない $l = 0$ の s 波だけが残り、散乱は等方的になります。

s 波位相シフトの低エネルギーでのふるまいは、散乱長 $a$ を用いて定義されます。

$$
\lim_{k \to 0} \dfrac{\tan\delta_0}{k} = -a
$$

この極限では $\sin\delta_0 \approx -ka$ となるため、微分断面積は方向によらず $a^2$ に近づき、全断面積は $\sigma \to 4\pi a^2$ となります。

散乱長が図の上でどのような位置に対応するかを確かめるため、半径 $R$ の剛体球ポテンシャルを考えます。

$r < R$ で波動関数がゼロになる境界条件から、s 波の動径関数 $u_0(r) = rR_0(r)$ は外部で $u_0(r) = A\sin(kr + \delta_0)$ となり、$u_0(R) = 0$ より $\delta_0 = -kR$ が厳密に決まります。

<figure class="problem-figure" markdown>
  <img src="../../assets/figures/quantum-mechanics/11_000-t2-light.svg#only-light" alt="剛体球ポテンシャルによるs波散乱と散乱長">
  <img src="../../assets/figures/quantum-mechanics/11_000-t2-dark.svg#only-dark" alt="剛体球ポテンシャルによるs波散乱と散乱長">
  <figcaption>図11.2 剛体球ポテンシャルにおける s 波の動径関数 $u_0(r)$．低エネルギー極限 $kR \ll 1$ では直線 $u_0(r) \propto r - a$ に近づき、横軸との切片が散乱長 $a = R$ を与える．</figcaption>
</figure>

低エネルギー極限の直線 $u_0(r) \propto r - a$ が横軸を切る位置が散乱長 $a$ に一致し、剛体球では $a = R$ となります。

このとき量子力学的な全断面積は $\sigma = 4\pi R^2$ となり、古典力学での断面積 $\pi R^2$ のちょうど4倍になります。

長波長極限では粒子が波として球の背後まで回り込んで回折を起こすため、球自体の断面積より広い有効範囲で散乱が生じるためです。

<div class="tb-box" data-title="低エネルギー s 波散乱と散乱長" markdown>

$$
\lim_{k \to 0} \dfrac{\tan\delta_0}{k} = -a, \qquad \lim_{k \to 0} \sigma = 4\pi a^2
$$

$$
\text{半径 } R \text{ の剛体球}: \quad \delta_0 = -kR, \quad a = R, \quad \sigma \to 4\pi R^2
$$

</div>

## 光学定理と確率保存

最後に、散乱された粒子数と入射波の減少をつなぐ一般的な関係式として光学定理を導きます。

実ポテンシャルのもとでは粒子が生成も消滅もしないため、定常状態の確率流密度は $\boldsymbol{\nabla}\cdot\boldsymbol{J} = 0$ を満たします。

原点を中心とする十分に大きな球面 $S$ でガウスの発散定理を用いると、球面を貫く正味の確率流束の積分はゼロになります。

$$
\oint_S \boldsymbol{J}\cdot\hat{\boldsymbol{r}}\,dS = 0
$$

漸近領域での波動関数を $\psi = \psi_{\text{in}} + \psi_{\text{sc}}$ と分けると、全確率流は入射流 $\boldsymbol{J}_{\text{in}}$、散乱流 $\boldsymbol{J}_{\text{sc}}$、および両者の干渉項 $\boldsymbol{J}_{\text{int}}$ の3つの和になります。

<figure class="problem-figure" markdown>
  <img src="../../assets/figures/quantum-mechanics/11_000-t3-light.svg#only-light" alt="光学定理における前方干渉と確率流束の保存">
  <img src="../../assets/figures/quantum-mechanics/11_000-t3-dark.svg#only-dark" alt="光学定理における前方干渉と確率流束の保存">
  <figcaption>図11.3 十分大きな閉球面 $S$ 上の確率流束の釣り合い．四方へ散らばる正味の散乱流束 $\boldsymbol{J}_{\text{sc}}$ が、前方 $\theta \approx 0$ に現れる干渉流束 $\boldsymbol{J}_{\text{int}}$ による影の減少分とちょうど釣り合う．</figcaption>
</figure>

入射波だけでは閉曲面を出入りする流束が打ち消し合ってゼロになるため、四方へ流れ出る散乱流束 $\boldsymbol{J}_{\text{sc}}$ の積分は、干渉流束 $\boldsymbol{J}_{\text{int}}$ の積分と符号を逆にして釣り合います。

干渉項の積分を大きな $kr$ について停留位相の方法で評価すると、$\theta \neq 0$ の振動は急速に打ち消し合い、前方方向 $\theta = 0$ からの寄与だけが残ります。

<aside class="rigor-note" data-summary="閉球面上の干渉流束の積分と光学定理の導出" markdown>

3つの項のうち入射波のみの流束は $\oint_S \boldsymbol{J}_{\text{in}}\cdot\hat{\boldsymbol{r}}\,dS = 0$ であり、散乱波のみの流束は定義より全断面積に比例します。

$$
\oint_S \boldsymbol{J}_{\text{sc}}\cdot\hat{\boldsymbol{r}}\,dS = \dfrac{\hbar k}{m} \int |f(\theta,\phi)|^2\,d\Omega = \dfrac{\hbar k}{m}\sigma
$$

干渉項の動径成分は $r$ の高次項を落とすと次式で与えられます。

$$
\boldsymbol{J}_{\text{int}}\cdot\hat{\boldsymbol{r}} \approx \dfrac{\hbar k}{2mr}\mathrm{Re}\Bigl[f(\theta,\phi)(1 + \cos\theta)e^{ikr(1-\cos\theta)}\Bigr]
$$

$u = 1 - \cos\theta$ と置換して部分積分を行うと、$r \to \infty$ では $u = 0$ すなわち $\theta = 0$ の寄与だけが残り、次の値になります。

$$
\oint_S \boldsymbol{J}_{\text{int}}\cdot\hat{\boldsymbol{r}}\,dS = -\dfrac{4\pi\hbar}{m}\mathrm{Im}[f(0)]
$$

これらを合計してゼロとおくことで光学定理が導かれます。

</aside>

全確率流束の保存より次の関係が成り立ち、光学定理が得られます。

$$
\dfrac{\hbar k}{m}\sigma - \dfrac{4\pi\hbar}{m}\mathrm{Im}[f(0)] = 0
$$

<div class="tb-box" data-title="光学定理" markdown>

$$
\sigma = \dfrac{4\pi}{k}\mathrm{Im}[f(0)]
$$

</div>

部分波展開における前方散乱振幅と見比べると、各角運動量 $l$ ごとに $\mathrm{Im}[e^{i\delta_l}\sin\delta_l] = \sin^2\delta_l$ が成り立つため、光学定理が自動的に満たされていることが確かめられます。

$$
f(0) = \dfrac{1}{k}\sum_{l=0}^{\infty} (2l+1)e^{i\delta_l}\sin\delta_l
$$

物理的には、散乱波があらゆる方向へ確率を運び去るぶんだけ、前方に進む入射波と散乱波が弱め合って後ろ側に影をつくり、前方の散乱振幅の虚部 $\mathrm{Im}[f(0)]$ が全断面積を測る尺度になっていることを表しています。

## まとめと演習問題

3次元の散乱現象では、遠方での散乱振幅 $f(\theta,\phi)$ が微分断面積を定め、弱いポテンシャルにはフーリエ変換を与えるボルン近似が、球対称ポテンシャルや低エネルギー極限には部分波展開と散乱長がそれぞれ力を発揮します。

さらに確率の保存則が散乱波の全流束と前方振幅の虚部を結ぶ光学定理を保証しており、これらを組み合わせて具体的なポテンシャルの散乱問題に立ち向かえます。

<div class="textbook-problems" markdown>

* [散乱振幅と微分断面積](11_010.md)
* [ボルン近似](11_020.md)
* [中心力ポテンシャルによる部分波展開](11_030.md)
* [低エネルギーs波散乱](11_040.md)
* [光学定理](11_050.md)

</div>

<section class="related" aria-label="発展・関連" markdown>

* [第10章 摂動論・変分法・WKB近似](../10/00_textbook.md)
* [井戸型ポテンシャルの散乱長【量子力学・総合問題】](../17/17_930.md)

</section>
