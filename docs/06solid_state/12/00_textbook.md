---
type: textbook
---

# トポロジカル物性の基本事項

第7章ではバンドギャップの有無によって金属と絶縁体を区別し，第10章や第11章では対称性の自発的破れによって生まれる秩序相を学んできました。ところが同じようにバンドギャップが開いた絶縁体の中にも，局所的な秩序変数では区別できず，波数空間にわたる固有状態全体のねじれで分類される**トポロジカル絶縁体**があります。

この章ではパラメータ空間における**ベリー位相**と**ベリー曲率**の幾何学から出発し，1次元 SSH 模型の端状態，2次元チャーン絶縁体と量子ホール効果に共通する**バルク・エッジ対応**，そして3次元トポロジカル絶縁体の表面ディラック電子までを一貫して整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[周期ポテンシャルとバンドの基本事項【物性物理学】](../07/00_textbook.md){ .related__link }</li>
<li markdown>[ランダウ準位とド・ハース・ファン・アルフェン効果【物性物理学】](../10/10_070.md){ .related__link }</li>
<li markdown>[一様磁場中の荷電粒子【量子力学】](../../04quantum_mechanics/09/09_030.md){ .related__link }</li>
<li markdown>[アハラノフ・ボーム効果【量子力学】](../../04quantum_mechanics/09/09_050.md){ .related__link }</li>
</ul>
</section>

## ベリー位相とベリー曲率

ハミルトニアン $H(\boldsymbol{R})$ がパラメータ $\boldsymbol{R}$ に滑らかに依存するとき，縮退のない固有状態 $|u(\boldsymbol{R})\rangle$ を閉曲線 $C$ に沿ってゆっくり1周させると，エネルギーの時間積分で決まる動的位相とは別に，経路の形だけで決まる**ベリー位相** $\gamma$ が現れます。波数空間やパラメータ空間のベクトルポテンシャルにあたる**ベリー接続** $\boldsymbol{A}(\boldsymbol{R})$ とその回転である**ベリー曲率** $\boldsymbol{\Omega}(\boldsymbol{R})$ を導入すると，ストークスの定理によって線積分と面積分が結びつきます。

$$
\begin{aligned}
\boldsymbol{A}(\boldsymbol{R}) &= i\langle u(\boldsymbol{R})|\nabla_{\boldsymbol{R}}|u(\boldsymbol{R})\rangle \\
\boldsymbol{\Omega}(\boldsymbol{R}) &= \nabla_{\boldsymbol{R}}\times\boldsymbol{A}(\boldsymbol{R}) \\
\gamma &= \oint_C \boldsymbol{A}(\boldsymbol{R})\cdot d\boldsymbol{R} = \iint_S \boldsymbol{\Omega}(\boldsymbol{R})\cdot d\boldsymbol{S}
\end{aligned}
$$

とくに2バンド模型 $H(\boldsymbol{d}) = \boldsymbol{d}\cdot\boldsymbol{\sigma}$ の下側のバンドでは，バンドギャップが閉じる原点 $\boldsymbol{d} = \boldsymbol{0}$ がベリー曲率の湧き出し点となり，強さ $1/2$ の磁気単極子がつくる放射状の場 $\boldsymbol{\Omega}(\boldsymbol{d}) = \dfrac{\boldsymbol{d}}{2d^3}$ が現れます。原点を囲む閉曲面にわたる全流束が $2\pi$ の整数倍に量子化されることが，以下で学ぶトポロジカル不変量の土台になります。

<aside class="rigor-note" data-summary="ゲージ変換とベリー位相・ベリー曲率の不変性" markdown>
固有状態に任意の位相因子 $|u'(\boldsymbol{R})\rangle = e^{-i\chi(\boldsymbol{R})}|u(\boldsymbol{R})\rangle$ を掛けるゲージ変換を行うと，ベリー接続は $\boldsymbol{A}' = \boldsymbol{A} + \nabla_{\boldsymbol{R}}\chi$ と変化します。しかし閉曲線に沿った線積分をとると $\oint_C \nabla_{\boldsymbol{R}}\chi\cdot d\boldsymbol{R} = 2\pi m$ となるため，$\gamma$ は $2\pi$ を法としてゲージ不変になります。さらにベリー曲率 $\boldsymbol{\Omega} = \nabla_{\boldsymbol{R}}\times\boldsymbol{A}$ は勾配の回転が恒等的に 0 であることから完全にゲージ不変な物理量になります。
</aside>

<div class="textbook-problems" markdown>
- [ベリー位相とベリー曲率](12_010.md)
</div>

## 1次元 SSH 模型とバルク・エッジ対応

周期境界条件を課した1次元結晶のブリルアンゾーンは $-\pi/a \le k < \pi/a$ の円周 $S^1$ とみなすことができます。ブリルアンゾーン全体にわたるベリー接続の線積分は**ザック位相** $\gamma_{\mathrm{Zak}}$ とよばれ，単位胞内の結合 $v$ と単位胞間の結合 $w$ が交互に並ぶ **SSH 模型** では，バンドのねじれを表す**巻き付き数** $\nu \in \{0, 1\}$ に直結します。

$$
\begin{aligned}
H(k) &= d_x(k)\sigma_x + d_y(k)\sigma_y \\
\gamma_{\mathrm{Zak}} &= \int_{-\pi/a}^{\pi/a} i\left\langle u_-(k)\left|\frac{d}{dk}\right|u_-(k)\right\rangle dk = -\pi\nu
\end{aligned}
$$

下の図のように，複素数 $z(k) = v + w e^{ika}$ が描く円が原点を囲む $v < w$ の領域では $\nu = 1$ となり，$v > w$ の自明な絶縁体 $\nu = 0$ とはギャップ $E_{\mathrm{g}} = 2|v - w|$ を閉じない限り連続して移り変わることができません。そのため左端に境界を設けて真空側とつなぐと，$v < w$ のときに限りゼロエネルギーに局在した**端状態**が境界に必ず1本現れます。

<figure class="problem-figure" markdown>
![1次元SSH模型の巻き付き数とトポロジカル転移](../../assets/figures/solid-state/12_000-t3-light.svg#only-light)
![1次元SSH模型の巻き付き数とトポロジカル転移](../../assets/figures/solid-state/12_000-t3-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="1次元 SSH 模型のバルク・エッジ対応" markdown>
$$
\begin{aligned}
\nu &= \begin{cases} 0 & (v > w) \\ 1 & (v < w) \end{cases} \\
\gamma_{\mathrm{Zak}} &\equiv -\pi\nu \pmod{2\pi}
\end{aligned}
$$

巻き付き数 $\nu = 1$ のとき，半無限鎖の左端には減衰長 $\xi = \dfrac{a}{\ln(w/v)}$ で局在するゼロエネルギー端状態が現れます。
</div>

<div class="textbook-problems" markdown>
- [SSH模型のバンドとザック位相](12_020.md)
- [SSH模型の端状態](12_030.md)
</div>

## 2次元チャーン絶縁体と量子ホール効果

2次元の結晶ではブリルアンゾーンがトーラス $T^2$ になります。占有バンドのベリー曲率の z 成分 $\Omega_z(\boldsymbol{k})$ をブリルアンゾーン全体で積分すると，単位ベクトル $\hat{\boldsymbol{d}}(\boldsymbol{k})$ が単位球面を包み込む回数に対応する整数である**チャーン数** $C \in \mathbb{Z}$ が定義されます。

$$
C = \frac{1}{2\pi}\int_{\mathrm{BZ}} \Omega_z(\boldsymbol{k})\,dk_x\,dk_y
$$

下図のように，$C = 0$ の自明な絶縁体では電子が内部に局在したまま端にも伝導経路がありませんが，$C \neq 0$ の相では境界に沿って一方向にだけ進む**カイラル端状態**が現れます。異なるトポロジカル相が接する界面ではディラック電子の質量項 $m(x)$ の符号が反転し，**ジャックウィ・レビ機構**によって界面に局在した一方向モード $E_{\mathrm{edge}}(k_y) = \hbar v k_y$ が生まれます。

<figure class="problem-figure" markdown>
![自明な絶縁体とチャーン絶縁体における端電流の比較](../../assets/figures/solid-state/12_000-t1-light.svg#only-light)
![自明な絶縁体とチャーン絶縁体における端電流の比較](../../assets/figures/solid-state/12_000-t1-dark.svg#only-dark)
</figure>

一様な強磁場中の2次元電子で $\nu_0$ 本のランダウ準位が満たされた**整数量子ホール効果**も，チャーン数 $C = \nu_0$ をもつトポロジカル相の代表例です。円筒の内部を通る磁束を1磁束量子 $\Phi_0 = h/e$ だけ断熱的に増やすラフリン議論からホール伝導度が厳密に $\sigma_{xy} = \nu_0\dfrac{e^2}{h}$ に量子化されることが導かれ，左右の端では満たされた準位の数 $\nu_0$ と同数のカイラル端状態がフェルミ準位を横切ります。

<div class="tb-box" data-title="チャーン数と量子ホール伝導度" markdown>
$$
\begin{aligned}
C &= \frac{1}{2\pi}\int_{\mathrm{BZ}} \Omega_z(\boldsymbol{k})\,dk_x\,dk_y \in \mathbb{Z} \\
\sigma_{xy} &= C\frac{e^2}{h}
\end{aligned}
$$

境界に現れる一方向端状態の正味の本数 $N_{\mathrm{edge}}$ は，バルクのチャーン数 $C$ に一致します。
</div>

<div class="textbook-problems" markdown>
- [ディラック質量の反転と境界状態](12_040.md)
- [2次元チャーン絶縁体とチャーン数](12_050.md)
- [量子ホール効果とバルク・エッジ対応](12_060.md)
</div>

## 3次元トポロジカル絶縁体の表面状態

時間反転対称性の破れが必要なチャーン絶縁体と異なり，強いスピン軌道相互作用をもつ3次元トポロジカル絶縁体では時間反転対称性を保ったまま表面にギャップレスのディラック電子状態が現れます。

表面の有効ハミルトニアン $H = v(\sigma_x p_y - \sigma_y p_x)$ を解くと，エネルギー分散は質量のない円錐 $E_\pm(p) = \pm vp$ になり，電子のスピン期待値 $\langle\boldsymbol{\sigma}\rangle$ は運動量 $\boldsymbol{p}$ と常に直交する向きへ固定される**スピン・運動量ロッキング**を示します。下図のように，一方向にだけ進むカイラル状態とは対照的に，時間反転対をなす互いに逆向きでスピンも反平行な状態対である**ヘリカル状態**が交差して現れます。

<figure class="problem-figure" markdown>
![カイラル端状態とヘリカル表面状態のエネルギー分散の比較](../../assets/figures/solid-state/12_000-t2-light.svg#only-light)
![カイラル端状態とヘリカル表面状態のエネルギー分散の比較](../../assets/figures/solid-state/12_000-t2-dark.svg#only-dark)
</figure>

互いに逆向きの運動量 $\boldsymbol{p}$ と $-\boldsymbol{p}$ をもつ状態はスピンの期待値が反平行で，状態ベクトルが直交するため，非磁性不純物による真後ろへの後方散乱振幅が 0 になります。さらにフェルミ円を1周したときのベリー位相がちょうど $\pi$ になることから弱反局在が生じ，不純物があっても表面の伝導が安定に保たれます。

<div class="textbook-problems" markdown>
- [トポロジカル絶縁体の表面状態](12_070.md)
</div>

これでベリー位相の幾何学から1次元・2次元・3次元のトポロジカル相とバルク・エッジ対応までの基本事項が一通りそろいました。続く第13章の総合問題では，これまでに学んだバンド理論・統計力学・磁性の道具を組み合わせて具体的な結晶モデルを解析します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第7章 強束縛近似【物性物理学】](../07/07_040.md){ .related__link }</li>
<li markdown>[ハニカム格子のバンド構造と低温電子物性【物性物理学・総合問題】](../13/13_910.md){ .related__link }</li>
<li markdown>[第11章 超伝導の入口の基本事項【物性物理学】](../11/00_textbook.md){ .related__link }</li>
<li markdown>[アハラノフ・ボーム効果【量子力学】](../../04quantum_mechanics/09/09_050.md){ .related__link }</li>
</ul>
</section>
