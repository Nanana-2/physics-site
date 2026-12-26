---
type: textbook
---

# 電磁場中の荷電粒子の基本事項

第8章までは，クーロンポテンシャルのように位置 $\boldsymbol{r}$ だけで決まるスカラーポテンシャル $V(\boldsymbol{r})$ の運動を扱ってきました。

古典電磁気学では電場 $\boldsymbol{E}$ と磁場 $\boldsymbol{B}$ が粒子に力を及ぼす主役であり，スカラーポテンシャル $\phi$ やベクトルポテンシャル $\boldsymbol{A}$ は計算のための補助変数でした。しかしローレンツ力 $q\boldsymbol{v}\times\boldsymbol{B}$ は速度に依存して通常の $V(\boldsymbol{r})$ で書けないため，量子力学のハミルトニアンには $\boldsymbol{E}, \boldsymbol{B}$ ではなく $(\phi, \boldsymbol{A})$ が直接現れます。

こうして量子力学では電磁ポテンシャル $(\phi, \boldsymbol{A})$ が主役に代わり，波動関数の位相を通じて磁場のない領域にも影響が及びます。この章では最小結合と保存電流から出発し，ゲージ不変性とアハラノフ・ボーム効果，さらにランダウ準位とゼーマン効果を順に整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 波動関数とシュレーディンガー方程式](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 調和振動子](../05/00_textbook.md){ .related__link }</li>
<li markdown>[第8章 中心力場と水素原子](../08/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 最小結合と保存電流

質量 $m$，電荷 $q$ の粒子が電磁ポテンシャル $\phi(\boldsymbol{r}, t)$ と $\boldsymbol{A}(\boldsymbol{r}, t)$ の中にあるとき，自由粒子の運動量演算子 $\hat{\boldsymbol{p}}$ を $\hat{\boldsymbol{p}} - q\boldsymbol{A}$ で置き換えて静電エネルギー $q\phi$ を加えます。この規則を**最小結合**と呼びます。

空間表示 $\hat{\boldsymbol{p}} = -i\hbar\boldsymbol{\nabla}$ を代入して2乗を展開するときは，$\boldsymbol{\nabla}$ と $\boldsymbol{A}(\boldsymbol{r}, t)$ が可換でない点に注意して積の公式を使います。

$$
\boldsymbol{\nabla}\cdot(\boldsymbol{A}\psi) = (\boldsymbol{\nabla}\cdot\boldsymbol{A})\psi + \boldsymbol{A}\cdot\boldsymbol{\nabla}\psi
$$

<div class="tb-box" data-title="電磁場中のハミルトニアンとシュレーディンガー方程式" markdown>
$$
\hat{H} = \frac{1}{2m}(\hat{\boldsymbol{p}} - q\boldsymbol{A})^2 + q\phi
$$

$$
i\hbar\frac{\partial\psi}{\partial t} = \left[-\frac{\hbar^2}{2m}\nabla^2 + \frac{i\hbar q}{2m}(\boldsymbol{\nabla}\cdot\boldsymbol{A}) + \frac{i\hbar q}{m}\boldsymbol{A}\cdot\boldsymbol{\nabla} + \frac{q^2}{2m}\boldsymbol{A}^2 + q\phi\right]\psi
$$

$\boldsymbol{A}$ に比例する常磁性項と $\boldsymbol{A}^2$ に比例する反磁性項が現れます。
</div>

次に確率密度 $\rho = |\psi|^2 = \psi^*\psi$ が電磁場中でも保存するかを確かめます。時間依存シュレーディンガー方程式とその複素共役を組み合わせて $\dfrac{\partial\rho}{\partial t}$ を計算すると，連続の式 $\dfrac{\partial\rho}{\partial t} + \boldsymbol{\nabla}\cdot\boldsymbol{J} = 0$ が成り立ちます。

<aside class="rigor-note" data-summary="連続の式から確率流密度 \boldsymbol{J} の補正項を確認する" markdown>
シュレーディンガー方程式に左から $\psi^*$ を掛けた式から，複素共役式に $\psi$ を掛けた式を引くと，スカラーポテンシャル $q\phi\rho$ と反磁性項 $\dfrac{q^2}{2m}\boldsymbol{A}^2\rho$ が消えます。

残る $\boldsymbol{A}$ の1次項は次の発散の形にまとめられるため，確率流密度に $-\dfrac{q}{m}\boldsymbol{A}|\psi|^2$ の項が加わります。

$$
\frac{q}{m}\left[(\boldsymbol{\nabla}\cdot\boldsymbol{A})\psi^*\psi + \boldsymbol{A}\cdot\boldsymbol{\nabla}(\psi^*\psi)\right] = \boldsymbol{\nabla}\cdot\left(\frac{q}{m}\boldsymbol{A}|\psi|^2\right)
$$
</aside>

粒子の力学的な速度演算子が $\dfrac{\hat{\boldsymbol{p}} - q\boldsymbol{A}}{m}$ に対応することから，確率流密度にもベクトルポテンシャルに比例する補正項が現れます。

<div class="tb-box" data-title="電磁場中の確率流密度" markdown>
$$
\boldsymbol{J} = \frac{\hbar}{2mi}\left(\psi^*\boldsymbol{\nabla}\psi - \psi\boldsymbol{\nabla}\psi^*\right) - \frac{q}{m}\boldsymbol{A}|\psi|^2
$$

この追加項のおかげで，後述のゲージ変換を行っても確率流密度 $\boldsymbol{J}$ の値が不変に保たれます。
</div>

最小結合の展開と保存電流の導出は，次の2題で手を動かして確認できます。

<div class="textbook-problems" markdown>
- [最小結合とシュレーディンガー方程式](09_010.md)
- [荷電粒子の保存電流](09_070.md)
</div>

## ゲージ変換とアハラノフ・ボーム効果

同じ電場 $\boldsymbol{E}$ と磁場 $\boldsymbol{B}$ を表す電磁ポテンシャルには任意性があり，任意のスカラー関数 $\chi(\boldsymbol{r}, t)$ を使った**ゲージ変換**によって電場と磁場は変わりません。

$$
\boldsymbol{A}' = \boldsymbol{A} + \boldsymbol{\nabla}\chi, \qquad \phi' = \phi - \frac{\partial\chi}{\partial t}
$$

ところがシュレーディンガー方程式には $(\phi, \boldsymbol{A})$ が直接入っています。観測できる確率密度や電流がゲージの選び方によらないためには，ポテンシャルの変換と同時に波動関数の位相も場所と時刻ごとに変える必要があります。

<div class="tb-box" data-title="ゲージ不変性と波動関数の局所位相変換" markdown>
$$
\begin{aligned}
\psi'(\boldsymbol{r}, t) &= e^{i\Lambda(\boldsymbol{r}, t)}\psi(\boldsymbol{r}, t) \qquad \left(\Lambda = \frac{q}{\hbar}\chi\right) \\
(\hat{\boldsymbol{p}} - q\boldsymbol{A}')\psi' &= e^{i\Lambda}(\hat{\boldsymbol{p}} - q\boldsymbol{A})\psi
\end{aligned}
$$

この変換のもとで方程式の形と $|\psi|^2$ や $\boldsymbol{J}$ はすべて保たれます。
</div>

<aside class="rigor-note" data-summary="ゲージ変換に対する共変性の計算を確認する" markdown>
運動量演算子を $\psi' = e^{i\Lambda}\psi$ に作用させると次のようになります。

$$
-i\hbar\boldsymbol{\nabla}(e^{i\Lambda}\psi) = e^{i\Lambda}\bigl[-i\hbar\boldsymbol{\nabla}\psi + \hbar(\boldsymbol{\nabla}\Lambda)\psi\bigr]
$$

ここで $\hbar\boldsymbol{\nabla}\Lambda = q\boldsymbol{\nabla}\chi$ となるため，$-q\boldsymbol{A}' = -q\boldsymbol{A} - q\boldsymbol{\nabla}\chi$ の余分な勾配項が消えて $e^{i\Lambda}(\hat{\boldsymbol{p}} - q\boldsymbol{A})\psi$ だけが残ります。

左辺の $i\hbar\dfrac{\partial}{\partial t}(e^{i\Lambda}\psi)$ から出る $-\hbar\dfrac{\partial\Lambda}{\partial t} = -q\dfrac{\partial\chi}{\partial t}$ も右辺の $q\phi'$ の変化と打ち消し合うため，変換後のシュレーディンガー方程式は元の式に因子 $e^{i\Lambda}$ を掛けたものになります。
</aside>

ゲージ変換で位相が変わるだけなら，ベクトルポテンシャル $\boldsymbol{A}$ 自体は観測にかからない単なる計算上の道具のように見えます。実際，古典力学で力を及ぼすのは電場 $\boldsymbol{E}$ と磁場 $\boldsymbol{B}$ だけなので，$\boldsymbol{E} = \boldsymbol{B} = 0$ の場所を通る粒子は何の力も受けません。

ところが長いソレノイドの内部だけに磁束 $\Phi$ を閉じ込め，外部で磁場 $\boldsymbol{B} = 0$ となる領域に粒子を通すと，量子力学では状況が一変します。

ソレノイドを避ける2つの経路 $C_1$ と $C_2$ で粒子を干渉させると，各経路の波動関数に $\phi_i = \dfrac{q}{\hbar}\int_{C_i}\boldsymbol{A}\cdot d\boldsymbol{r}$ の位相が加わります。

2つの経路の位相差をとると，ソレノイドを1周する閉曲線に沿った線積分になります。外部全体で一価のゲージ関数を選んで $\boldsymbol{A}$ を消すことはできず，ストークスの定理から干渉縞のズレが現れる現象を**アハラノフ・ボーム効果**と呼びます。

<div class="tb-box" data-title="アハラノフ・ボーム効果と磁束量子" markdown>
$$
\Delta\phi_{\text{AB}} = \frac{q}{\hbar}\oint\boldsymbol{A}\cdot d\boldsymbol{r} = \frac{q\Phi}{\hbar}, \qquad \Phi_0 = \frac{2\pi\hbar}{|q|}
$$

$\Delta\phi_{\text{AB}}$ が $2\pi$ の整数倍になる磁束 $\Phi_0$ ごとに，干渉縞は磁場がないときと同じ配置に一致します。
</div>

磁場が $0$ の領域だけを通っても干渉結果が変わるこの効果は，量子力学では場 $(\boldsymbol{E}, \boldsymbol{B})$ ではなく電磁ポテンシャル $(\phi, \boldsymbol{A})$ こそが基本的な量であることを端的に示しています。

<figure class="problem-figure" markdown>
![ソレノイドの磁束を囲む2経路とアハラノフ・ボーム位相差](../../assets/figures/quantum-mechanics/09_000-t1-light.svg#only-light)
![ソレノイドの磁束を囲む2経路とアハラノフ・ボーム位相差](../../assets/figures/quantum-mechanics/09_000-t1-dark.svg#only-dark)
</figure>

ゲージ変換の計算とアハラノフ・ボーム効果は，次の2題で取り組みます。

<div class="textbook-problems" markdown>
- [ゲージ変換と波動関数の位相](09_020.md)
- [アハラノフ・ボーム効果](09_050.md)
</div>

## 一様磁場中の運動：ランダウ準位とゼーマン効果

続いて，$z$ 軸方向の一様磁場 $\boldsymbol{B} = (0, 0, B_0)$ が荷電粒子や原子のエネルギー準位に与える影響を2つの場面で調べます。

### 自由荷電粒子のランダウ準位

$xy$ 平面内を自由に動く電荷 $q \gt 0$ の粒子に一様磁場 $B_0$ をかけるとき，ゲージの自由度を利用してベクトルポテンシャルを**ランダウゲージ** $\boldsymbol{A} = (-B_0 y, 0, 0)$ に選びます。

すると2次元ハミルトニアンには座標 $x$ が含まれなくなるため，交換関係 $[\hat{H}, \hat{p}_x] = 0$ が成り立ちます。

$$
\hat{H} = \frac{\hat{p}_y^2}{2m} + \frac{1}{2m}(\hat{p}_x + qB_0 y)^2
$$

そこで波動関数を $\psi(x, y) = e^{ip_x x/\hbar}\chi(y)$ と置くと，$y$ 方向の式はサイクロトロン角振動数 $\omega_c = \dfrac{qB_0}{m}$ をもち中心が $y_0 = -\dfrac{p_x}{qB_0}$ へずれた1次元調和振動子になります。

$$
\left[\frac{\hat{p}_y^2}{2m} + \frac{1}{2}m\omega_c^2(y - y_0)^2\right]\chi(y) = E\chi(y)
$$

第5章の調和振動子の結果からエネルギー固有値は等間隔にとびとびの値になり，これを**ランダウ準位**と呼びます。

さらに $x$ 方向の長さ $L_x$ に周期境界条件を課して運動量を $p_x = \dfrac{2\pi\hbar k}{L_x}$ と量子化し，中心位置 $y_0$ が幅 $L_y$ の領域 $0 \le y \le L_y$ に収まる整数 $k$ の個数を数えると，1つの準位に多数の状態が縮退していることがわかります。

<div class="tb-box" data-title="ランダウ準位と縮退度" markdown>
$$
E_n = \hbar\omega_c\left(n + \frac{1}{2}\right), \qquad N \approx \frac{qB_0 L_x L_y}{2\pi\hbar} = \frac{\Phi}{\Phi_0}
$$

面積 $S = L_x L_y$ を貫く全磁束 $\Phi = B_0 S$ をアハラノフ・ボーム効果でも現れた磁束量子 $\Phi_0 = \dfrac{2\pi\hbar}{|q|}$ で割った数だけ状態が縮退します。
</div>

下の図のように，異なる波数 $k$ に対応する中心位置 $y_0$ が試料の幅 $L_y$ の中に並んで同じエネルギー準位を作ります。

<figure class="problem-figure" markdown>
![ランダウゲージによる中心のずれた調和振動子とランダウ準位の縮退](../../assets/figures/quantum-mechanics/09_000-t2-light.svg#only-light)
![ランダウゲージによる中心のずれた調和振動子とランダウ準位の縮退](../../assets/figures/quantum-mechanics/09_000-t2-dark.svg#only-dark)
</figure>

### 原子のゼーマン効果

次に原子に束縛された電子へ弱い一様磁場 $\boldsymbol{B} = (0, 0, B_0)$ をかけたときの**ゼーマン効果**を考えます。

第7章で触れたように電子のスピン磁気モーメントには軌道運動の2倍の $g$ 因子が掛かるため，ボーア磁子 $\mu_{\text{B}} = \dfrac{e\hbar}{2m}$ を用いたゼーマンハミルトニアンは次の形になります。

$$
\hat{H}_{\text{Z}} = \frac{\mu_{\text{B}}B_0}{\hbar}(\hat{L}_z + 2\hat{S}_z)
$$

磁場がスピン軌道相互作用より弱いとき，よい量子数は第8章の全角運動量 $\hat{\boldsymbol{J}} = \hat{\boldsymbol{L}} + \hat{\boldsymbol{S}}$ による固有状態 $|n, l, s, j, m_j\rangle$ です。スピンの係数 $2$ により $\hat{\boldsymbol{L}} + 2\hat{\boldsymbol{S}} = \hat{\boldsymbol{J}} + \hat{\boldsymbol{S}}$ は $\hat{\boldsymbol{J}}$ と平行でないため，$\hat{\boldsymbol{J}}$ のまわりに歳差運動する成分のうち $\hat{\boldsymbol{J}}$ 方向の射影をとって期待値を求めます。

$$
\langle\hat{S}_z\rangle \approx \frac{\langle\hat{\boldsymbol{S}}\cdot\hat{\boldsymbol{J}}\rangle}{\langle\hat{\boldsymbol{J}}^2\rangle}\langle\hat{J}_z\rangle
$$

ここで $\hat{\boldsymbol{L}}^2 = (\hat{\boldsymbol{J}} - \hat{\boldsymbol{S}})^2$ から得られる内積関係式を代入すると，エネルギーの1次シフトを表す**ランデの $g$ 因子** $g_j$ が得られます。

$$
\hat{\boldsymbol{S}}\cdot\hat{\boldsymbol{J}} = \frac{1}{2}\left(\hat{\boldsymbol{J}}^2 + \hat{\boldsymbol{S}}^2 - \hat{\boldsymbol{L}}^2\right)
$$

<div class="tb-box" data-title="ゼーマン効果とランデの g 因子" markdown>
$$
\langle\hat{H}_{\text{Z}}\rangle = g_j\mu_{\text{B}}B_0 m_j, \qquad g_j = 1 + \frac{j(j+1) - l(l+1) + 3/4}{2j(j+1)}
$$

たとえば $2p_{1/2}$ 状態では $l = 1, j = \dfrac{1}{2}$ より $g_j = \dfrac{2}{3}$ となり，$m_j = \pm\dfrac{1}{2}$ の2準位へ $\pm\dfrac{1}{3}\mu_{\text{B}}B_0$ だけ分裂します。
</div>

下の図は，$\hat{\boldsymbol{J}}$ まわりの射影と $2p_{1/2}$ 準位のゼーマン分裂を表しています。

<figure class="problem-figure" markdown>
![ゼーマン効果におけるベクトル射影と 2p_{1/2} 準位の分裂](../../assets/figures/quantum-mechanics/09_000-t3-light.svg#only-light)
![ゼーマン効果におけるベクトル射影と 2p_{1/2} 準位の分裂](../../assets/figures/quantum-mechanics/09_000-t3-dark.svg#only-dark)
</figure>

ランダウ準位とゼーマン効果の計算は，次の3題で演習します。

<div class="textbook-problems" markdown>
- [一様磁場中の荷電粒子](09_030.md)
- [ランダウ準位](09_040.md)
- [ゼーマン効果](09_060.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第8章 中心力場と水素原子](../08/00_textbook.md){ .related__link }</li>
<li markdown>[磁場中の2次元調和振動子と異方摂動【量子力学・総合問題】](../17/17_920.md){ .related__link }</li>
</ul>
</section>
