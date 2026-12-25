---
type: textbook
---

# 超伝導の入口の基本事項

普通の金属では，温度を下げて格子振動が弱まっても結晶の欠陥や不純物による散乱が残るため，電気抵抗は有限の値にとどまります。ところが水銀やアルミニウムなどの金属や多くの化合物を転移温度 $T_{\mathrm{c}}$ 以下に冷やすと，電気抵抗が突然ゼロになります。

超伝導状態の特徴は電気抵抗がゼロになることだけではありません。外から磁場をかけても内部から磁束を押し出す現象が現れます。さらにリングを貫く磁束の量子化や絶縁層を通じた位相差による電流など，量子力学の性質が巨視的な大きさで直接観測されます。このページでは超伝導を理解する入口として必要な5つの柱を順に整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[ドルーデ模型と電気伝導度【物性物理学】](../06/06_040.md){ .related__link }</li>
<li markdown>[ギブズ自由エネルギー【熱力学】](../../03thermodynamics/05/05_030.md){ .related__link }</li>
<li markdown>[ファラデーの電磁誘導の法則【電磁気学】](../../02electromagnetism/06/06_010.md){ .related__link }</li>
<li markdown>[ストークスの定理【ベクトル解析】](../../09vector_analysis/05/05_020.md){ .related__link }</li>
<li markdown>[ランダウ準位とド・ハース・ファン・アルフェン効果【物性物理学】](../10/10_070.md){ .related__link }</li>
</ul>
</section>

## ゼロ抵抗とマイスナー効果

電気抵抗が完全にゼロである仮想的な金属を**完全導体**といいます。散乱がないため電子の運動方程式は $m\dfrac{d\boldsymbol{v}}{dt} = -e\boldsymbol{\mathcal{E}}$ となり，電流密度 $\boldsymbol{j} = -ne\boldsymbol{v}$ を時間で微分すると次の関係が得られます。

$$
\frac{\partial\boldsymbol{j}}{\partial t} = \frac{ne^2}{m}\boldsymbol{\mathcal{E}}
$$

これにマクスウェル方程式を組み合わせると，$\dfrac{\partial\boldsymbol{B}}{\partial t}$ が表面からしか侵入できない式になります。そのため完全導体の深い内部では磁束密度の時間変化がゼロに保たれます。つまり完全導体は冷却時の磁場をそのまま内部に閉じ込めるため，磁場をかけてから冷やすか冷やしてから磁場をかけるかで最終状態が変わります。

これに対して実際の超伝導体では，磁場をかけたまま $T_{\mathrm{c}}$ 以下へ冷やしても内部の磁束が外へ押し出されます。この性質を**マイスナー効果**といいます。内部の磁束密度が $B = \mu_0(H + M) = 0$ となり磁化率が $\chi = -1$ になる状態を**完全反磁性**とよび，これは過去の履歴によらず温度と磁場だけで決まる熱平衡状態です。

マイスナー効果を現象論として表すのが**ロンドン方程式**です。超伝導電流を運ぶ電子の密度を $n_{\mathrm{s}}$ とすると，電流密度 $\boldsymbol{j}$ の回転が磁束密度 $\boldsymbol{B}$ に比例します。

$$
\nabla\times\boldsymbol{j} = -\frac{n_{\mathrm{s}}e^2}{m}\boldsymbol{B}
$$

アンペールの法則 $\nabla\times\boldsymbol{B} = \mu_0\boldsymbol{j}$ の回転をとって代入すると，$\nabla^2\boldsymbol{B} = \dfrac{\boldsymbol{B}}{\lambda_{\mathrm{L}}^{\,2}}$ が得られます。たとえば半無限の超伝導体 $x > 0$ に外部磁場 $B_{\mathrm{a}}$ をかけると，内部の磁場は表面から**磁場侵入長** $\lambda_{\mathrm{L}}$ の深さで指数関数的に減衰します。

<figure class="problem-figure" markdown>
![超伝導体内部での磁束密度の減衰](../../assets/figures/solid-state/11_000-t1-light.svg#only-light)
![超伝導体内部での磁束密度の減衰](../../assets/figures/solid-state/11_000-t1-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="ロンドン方程式と磁場侵入長" markdown>
$$
\begin{aligned}
\nabla\times\boldsymbol{j} &= -\frac{n_{\mathrm{s}}e^2}{m}\boldsymbol{B} \\
\lambda_{\mathrm{L}} &= \sqrt{\frac{m}{\mu_0 n_{\mathrm{s}}e^2}}
\end{aligned}
$$

半無限超伝導体では内部の磁束密度が $B_z(x) = B_{\mathrm{a}}e^{-x/\lambda_{\mathrm{L}}}$ のように減衰します。
</div>

<div class="textbook-problems" markdown>
- [完全導電と完全反磁性](11_010.md)
- [ロンドン方程式と磁場侵入長](11_020.md)
</div>

## 転移の熱力学と臨界磁場

マイスナー状態が熱力学的な平衡状態であることから，第1種超伝導体の相転移には熱力学をそのまま使うことができます。磁場 $H$ のもとでの単位体積あたりのギブズ自由エネルギーは $dG = -S\,dT - \mu_0 M\,dH$ を満たします。

超伝導状態では完全反磁性 $M = -H$ が成り立つため，零磁場から $H$ まで積分すると自由エネルギーは常伝導状態より $\dfrac{\mu_0 H^2}{2}$ だけ上昇します。この上昇分が零磁場でのエネルギー利得である凝縮エネルギー密度に追いつく磁場が**臨界磁場** $H_{\mathrm{c}}(T)$ であり，$H > H_{\mathrm{c}}(T)$ で超伝導状態は壊れます。

$$
G_{\mathrm{n}}(T) - G_{\mathrm{s}}(T,0) = \frac{\mu_0 H_{\mathrm{c}}(T)^2}{2}
$$

この式を温度 $T$ で1回微分すると，両相のエントロピー差 $S_{\mathrm{n}} - S_{\mathrm{s}} = -\mu_0 H_{\mathrm{c}}\dfrac{dH_{\mathrm{c}}}{dT}$ が得られます。磁場中では転移に潜熱 $L = T(S_{\mathrm{n}} - S_{\mathrm{s}}) > 0$ が伴う1次相転移になりますが，磁場がない $T = T_{\mathrm{c}}$ では $H_{\mathrm{c}}(T_{\mathrm{c}}) = 0$ のため潜熱がゼロの2次相転移になります。さらに $T$ でもう1度微分すると，$T = T_{\mathrm{c}}$ における熱容量の跳びを表す**ラトガースの関係式**が導かれます。

$$
\Delta C = C_{\mathrm{s}} - C_{\mathrm{n}} = \mu_0 T_{\mathrm{c}}\left(\frac{dH_{\mathrm{c}}}{dT}\right)_{T=T_{\mathrm{c}}}^2
$$

<div class="textbook-problems" markdown>
- [臨界磁場と熱力学](11_030.md)
</div>

## 巨視的波動関数と磁束の量子化

超伝導状態では多数の電子対である**クーパー対**が同じ1つの量子状態に凝縮しており，物質全体を1つの**巨視的波動関数** $\psi(\boldsymbol{r}) = \sqrt{n_{\mathrm{s}}}\,e^{i\theta(\boldsymbol{r})}$ で表すことができます。ここで粒子1個の電荷は $q = -2e$，質量は $m^* = 2m$ です。

<aside class="rigor-note" data-summary="電子どうしが対をつくる理由とBCS理論の描像" markdown>
電子どうしには通常クーロン斥力がはたらきます。しかし結晶中を動く電子が周囲の陽イオン格子を引き寄せて歪ませると，遅れて通る別の電子との間に格子振動を媒介とした実効的な引力がはたらきます。この引力によってフェルミ面付近の2つの電子が束縛状態であるクーパー対をつくり，ボース粒子のように同じ量子状態へ凝縮します。この微視的理論を **BCS 理論** といい，基底状態と励起状態の間にはエネルギーギャップ $\Delta$ が開きます。
</aside>

波動関数 $\psi(\boldsymbol{r})$ に対する量子力学的な電流密度の式に $\psi = \sqrt{n_{\mathrm{s}}}\,e^{i\theta}$ を代入すると，位相の勾配 $\nabla\theta$ とベクトルポテンシャル $\boldsymbol{A}$ で表される超伝導電流の式が得られます。

$$
\boldsymbol{j} = \frac{qn_{\mathrm{s}}}{m^*}\left(\hbar\nabla\theta - q\boldsymbol{A}\right)
$$

リング状の超伝導体の内部の深い場所を通る閉曲線 $C$ の上では $\boldsymbol{j} = \boldsymbol{0}$ となるため，$\boldsymbol{A} = \dfrac{\hbar}{q}\nabla\theta$ が成り立ちます。波動関数が1周して元に戻ったとき同じ値になる一価性から，整数 $N$ を用いて位相の一周積分は $2\pi N$ に制限され，磁束の条件が得られます。

$$
\begin{aligned}
\oint_C \nabla\theta\cdot d\boldsymbol{l} &= 2\pi N \\
\Phi = \oint_C \boldsymbol{A}\cdot d\boldsymbol{l} &= N\Phi_0
\end{aligned}
$$

その結果，リングの穴を貫く磁束 $\Phi$ は**磁束量子** $\Phi_0 = \dfrac{h}{2e}$ の整数倍に量子化されます。

<div class="textbook-problems" markdown>
- [磁束の量子化](11_040.md)
</div>

## ギンツブルグ・ランダウ理論と第1種・第2種超伝導体

転移温度 $T_{\mathrm{c}}$ の近くでは巨視的波動関数 $\psi(\boldsymbol{r})$ が小さくなるため，これを秩序変数とみなして自由エネルギー密度を $|\psi|^2$ と空間微分のべき級数で展開できます。この現象論を**ギンツブルグ・ランダウ理論**，略して **GL 理論** といいます。

$$
f_{\mathrm{s}} = f_{\mathrm{n}} + \alpha|\psi|^2 + \frac{\beta}{2}|\psi|^4 + \frac{1}{2m^*}\left|(-i\hbar\nabla - q\boldsymbol{A})\psi\right|^2
$$

係数 $\alpha = a(T - T_{\mathrm{c}})$ は $T_{\mathrm{c}}$ を境に正から負へ符号を変えます。そのため $T < T_{\mathrm{c}}$ では一様な平衡値 $|\psi_0|^2 = -\dfrac{\alpha}{\beta} > 0$ が成長し，秩序変数が空間的に変化できる特徴的な長さとして**コヒーレンス長** $\xi = \dfrac{\hbar}{\sqrt{2m^*|\alpha|}}$ が定まります。

磁場が侵入する長さ $\lambda$ と秩序変数が変化する長さ $\xi$ はどちらも $(T_{\mathrm{c}} - T)^{-1/2}$ に比例して発散するため，両者の比 $\kappa = \dfrac{\lambda}{\xi}$ は温度によらない物質固有の無次元定数である **GL パラメータ** になります。線形化した GL 方程式を磁場中で解くと，超伝導が壊れる最大の磁場である**上部臨界磁場**が $H_{\mathrm{c}2} = \sqrt{2}\kappa H_{\mathrm{c}}$ と求まります。

<figure class="problem-figure" markdown>
![第2種超伝導体のH-T相図](../../assets/figures/solid-state/11_000-t2-light.svg#only-light)
![第2種超伝導体のH-T相図](../../assets/figures/solid-state/11_000-t2-dark.svg#only-dark)
</figure>

これにより超伝導体は $\kappa$ の大きさによって第1種超伝導体と第2種超伝導体の2種類に分かれます。

<div class="tb-box" data-title="2つの長さの比と超伝導体の分類" markdown>
$$
\begin{aligned}
\kappa &= \frac{\lambda}{\xi} \\
H_{\mathrm{c}2} &= \sqrt{2}\kappa H_{\mathrm{c}}
\end{aligned}
$$

- $\kappa < \dfrac{1}{\sqrt{2}}$ の**第1種超伝導体**では，$H_{\mathrm{c}}$ で完全反磁性から常伝導へ直接転移します。
- $\kappa > \dfrac{1}{\sqrt{2}}$ の**第2種超伝導体**では，$H_{\mathrm{c}1} < H < H_{\mathrm{c}2}$ で磁束が $\Phi_0$ ずつ渦糸となって侵入する混合状態になります。
</div>

<div class="textbook-problems" markdown>
- [ギンツブルグ・ランダウ理論の入口](11_050.md)
- [ギンツブルグ・ランダウ方程式とコヒーレンス長](11_055.md)
- [第2種超伝導体と上部臨界磁場](11_058.md)
</div>

## ジョセフソン効果と量子干渉

2つの超伝導体を薄い絶縁層で隔てて弱く結合させると，電子対がトンネル効果によって絶縁層を行き来します。このとき両側の巨視的波動関数の位相差 $\delta = \theta_2 - \theta_1$ に応じた干渉が起こります。

接合の両端の電位差を $V$ として2準位のシュレーディンガー方程式を解くと，電圧 $0$ でも位相差に応じた定常電流が流れる**直流ジョセフソン効果**が得られます。さらに一定の電圧 $V_0$ のもとでは電流が高周波で振動する**交流ジョセフソン効果**が現れます。

<div class="tb-box" data-title="ジョセフソン効果の基本式" markdown>
$$
\begin{aligned}
I &= I_{\mathrm{c}}\sin\delta \\
\frac{d\delta}{dt} &= \frac{2eV}{\hbar} \\
f &= \frac{2e|V_0|}{h}
\end{aligned}
$$
</div>

さらに2つのジョセフソン接合を並列につないで超伝導リングを作ると，リングの穴を貫く磁束 $\Phi$ によって2つの接合の位相差の差が固定されます。その結果，下の図のように素子全体に流すことのできる最大超伝導電流が $I_{\max} = 2I_{\mathrm{c}}\left|\cos\dfrac{\pi\Phi}{\Phi_0}\right|$ の形で磁束量子 $\Phi_0$ を周期として振動し，微小な磁場を測る**直流 SQUID** の原理になります。

<figure class="problem-figure" markdown>
![直流SQUIDの構成と臨界電流の磁束依存性](../../assets/figures/solid-state/11_000-t3-light.svg#only-light)
![直流SQUIDの構成と臨界電流の磁束依存性](../../assets/figures/solid-state/11_000-t3-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [ジョセフソン効果の入口](11_060.md)
- [直流 SQUID](11_065.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[1次転移と2次転移をつなぐ自由エネルギー【熱力学・総合問題】](../../03thermodynamics/07/07_940.md){ .related__link }</li>
<li markdown>[量子ホール効果とバルク・エッジ対応【物性物理学】](../12/12_060.md){ .related__link }</li>
</ul>
</section>
