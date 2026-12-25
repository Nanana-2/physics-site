---
type: textbook
---

# 磁性の基本事項

第9章では電場に対する物質の応答として分極を調べました。この章では，磁場に対する物質の応答である**磁化** $\boldsymbol{M}$ と**磁化率** $\chi = \mu_0 M/B$ を調べます。

物質の磁性を決めるのは電子のスピン磁気モーメントと軌道運動の2つです。磁場に対して独立な原子や伝導電子がどう応答するかから出発し，交換相互作用がそろうことで生まれる強磁性・反強磁性やスピン波，さらに強い磁場での軌道量子化までを順に整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[磁化と磁性体の基本事項【電磁気学】](../../02electromagnetism/05/00_textbook.md){ .related__link }</li>
<li markdown>[フェルミエネルギーと状態密度【物性物理学】](../06/06_020.md){ .related__link }</li>
<li markdown>[一様磁場中の荷電粒子【量子力学】](../../04quantum_mechanics/09/09_030.md){ .related__link }</li>
<li markdown>[ランダウ準位【量子力学】](../../04quantum_mechanics/09/09_040.md){ .related__link }</li>
</ul>
</section>

## 局在電子の反磁性と常磁性

すべての原子や物質は，磁場をかけると磁束の変化を妨げる向きに電子の軌道運動が変化する**反磁性**をもっています。閉殻構造で永久磁気モーメントをもたない原子に磁束密度 $\boldsymbol{B}$ を加えると，ベクトルポテンシャル $\boldsymbol{A} = \boldsymbol{B}\times\boldsymbol{r}/2$ を通じて $B^2$ に比例したエネルギー上昇が起こり，温度によらない負の磁化率 $\chi < 0$ のラーモア反磁性が現れます。

一方，不対電子をもつイオンのように永久磁気モーメントがあると，磁場の向きへそろうことでエネルギーが下がるため正の磁化率 $\chi > 0$ の**常磁性**が反磁性より大きく現れます。温度 $T$ での熱揺らぎとゼーマンエネルギーが競合する結果，弱い磁場では磁化率が温度に反比例する**キュリーの法則**に従います。

$$
\begin{aligned}
\chi &= \frac{C}{T} \\
C &= \frac{\mu_0 n g^2 \mu_{\mathrm{B}}^{\,2} J(J + 1)}{3k_{\mathrm{B}}}
\end{aligned}
$$

さらに独立な磁気モーメント系のエントロピー $S$ は比 $B/T$ だけの関数になるため，強い磁場でエントロピーを下げたあと断熱のまま磁場を弱めると温度を下げる**断熱消磁**を行うことができます。

<div class="tb-box" data-title="局在電子の反磁性と常磁性" markdown>
$$
\begin{aligned}
\chi_{\mathrm{dia}} &= -\frac{\mu_0 n e^2}{6m}\sum_{i=1}^{Z}\langle r_i^{\,2}\rangle < 0 \\
\chi_{\mathrm{para}} &= \frac{\mu_0 n g^2 \mu_{\mathrm{B}}^{\,2} J(J + 1)}{3k_{\mathrm{B}}T} > 0
\end{aligned}
$$

閉殻の軌道反磁性は温度によらず，永久モーメントの常磁性は $1/T$ に比例します。
</div>

<div class="textbook-problems" markdown>
- [原子の反磁性](10_010.md)
- [常磁性とキュリーの法則](10_020.md)
- [断熱消磁](10_025.md)
</div>

## 伝導電子の常磁性とストーナー強磁性

金属の伝導電子もそれぞれスピン $1/2$ の磁気モーメント $\pm\mu_{\mathrm{B}}$ をもっています。フェルミ縮退した電子ではパウリの排他原理によって内側で占有された状態の向きを変えることができず，磁場に応じてスピンの向きを反転できるのはフェルミ準位 $E_{\mathrm{F}}$ のまわりの幅 $k_{\mathrm{B}}T$ にある電子に限られます。

そのため金属のスピン常磁性である**パウリ常磁性**の磁化率は，フェルミ準位の状態密度 $D(E_{\mathrm{F}})$ で決まる小さな一定値になり，局在スピンと比べて $T/T_{\mathrm{F}}$ の程度に小さくなります。

$$
\chi_{\mathrm{P}} = \mu_0 \mu_{\mathrm{B}}^{\,2} D(E_{\mathrm{F}})
$$

ここに伝導電子どうしの交換相互作用 $I$ を取り入れると，スピンの偏り自身が実効磁場をつくって分極を強めるため，磁化率は次のように増強されます。

$$
\chi = \frac{\chi_{\mathrm{P}}}{1 - ID(E_{\mathrm{F}})/2}
$$

分母が 0 を越える $\dfrac{ID(E_{\mathrm{F}})}{2} > 1$ では磁場なしでもスピンの向きが自発的に偏ります。これが遍歴電子の強磁性が現れる**ストーナーの条件**であり，フェルミ準位に高い状態密度をもつ鉄・コバルト・ニッケルの磁性を説明します。

<div class="textbook-problems" markdown>
- [パウリ常磁性](10_030.md)
- [ストーナー条件](10_035.md)
</div>

## 交換相互作用による磁気秩序とスピン波

局在したスピンの間にも，隣り合う原子間の波動関数の重なりとクーロン相互作用に由来する**交換相互作用**がはたらきます。最近接対の和で書くとハミルトニアンはハイゼンベルク模型 $-J\sum_{\langle ij\rangle}\boldsymbol{S}_i\cdot\boldsymbol{S}_j$ やイジング模型で表され，相互作用定数の符号によって高温の常磁性から低温で異なる秩序相へ転移します。

- **$J > 0$ の強磁性**：スピンが同じ向きにそろい，キュリー温度 $T_{\mathrm{C}}$ 以下で自発磁化が現れます。
- **$J < 0$ 側の反強磁性**：隣り合うスピンが逆向きに交互に並び，ネール温度 $T_{\mathrm{N}}$ 以下で2つの副格子の磁化が打ち消し合います。

<figure class="problem-figure" markdown>
![常磁性・強磁性・反強磁性のスピン配列の模式図](../../assets/figures/solid-state/10_000-t1-light.svg#only-light)
![常磁性・強磁性・反強磁性のスピン配列の模式図](../../assets/figures/solid-state/10_000-t1-dark.svg#only-dark)
</figure>

<aside class="rigor-note" data-summary="交換相互作用の量子力学的起源" markdown>
スピン間にはたらく交換相互作用 $-J\boldsymbol{S}_1\cdot\boldsymbol{S}_2$ は，磁気双極子どうしの古典的な相互作用ではなく，電子のクーロン斥力とパウリの排他原理から生じる量子力学的効果です。2つの電子の全波動関数は反対称でなければならないため，対称なスピン三重項状態では空間部分が反対称になり電子どうしが離れやすく，反対称なスピン一重項状態では電子が近づきやすくなります。この空間分布の違いによる静電エネルギー差 $\Delta E = E_{\mathrm{S}} - E_{\mathrm{T}}$ が，スピン演算子の内積に比例した有効相互作用として現れます。
</aside>

平均場近似では，着目するスピンに隣り合うスピンをその熱平均値で置き換えて自己無撞着に解きます。高温の常磁性相ではどちらも**キュリー・ワイス則** $\chi = \dfrac{C}{T - \theta}$ の形に従い，$1/\chi$ を温度 $T$ に対して外挿した切片であるワイス温度 $\theta$ の符号から強磁性的か反強磁性的かを見分けることができます。

<figure class="problem-figure" markdown>
![常磁性・強磁性・反強磁性の逆磁化率の温度変化](../../assets/figures/solid-state/10_000-t2-light.svg#only-light)
![常磁性・強磁性・反強磁性の逆磁化率の温度変化](../../assets/figures/solid-state/10_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="キュリー・ワイス則と強磁性・反強磁性" markdown>
$$
\chi = \frac{C}{T - \theta}
$$

- 強磁性では $\theta = T_{\mathrm{C}} > 0$ となり，$T \to T_{\mathrm{C}}$ で $\chi$ が発散します。
- 反強磁性では $\theta = -T_{\mathrm{N}} < 0$ となり，$T = T_{\mathrm{N}}$ に極大をもって低温で減少します。
</div>

一方，平均場近似はすべてのスピンが独立に反転する励起を想定するため低温での磁化減少を過小評価します。実際には隣り合うスピンが位相を少しずつずらしながら歳差運動する集団励起である**スピン波**が存在し，長波長では音響フォノン $\omega \propto k$ と違って2次の分散関係 $\hbar\omega = Dk^2$ をもちます。

<figure class="problem-figure" markdown>
![強磁性マグノンと音響フォノンの分散関係の比較](../../assets/figures/solid-state/10_000-t3-light.svg#only-light)
![強磁性マグノンと音響フォノンの分散関係の比較](../../assets/figures/solid-state/10_000-t3-dark.svg#only-dark)
</figure>

スピン波の量子である**マグノン**は化学ポテンシャル 0 のボース粒子として振る舞うため，$\omega \propto k^2$ の分散と3次元の状態密度を組み合わせると，低温での磁化減少と磁気比熱がいずれも $T^{3/2}$ に比例する**ブロッホの3/2乗則**が導かれます。

<div class="textbook-problems" markdown>
- [平均場近似による強磁性](10_040.md)
- [反強磁性とネール温度](10_050.md)
- [スピン波](10_060.md)
- [マグノンとブロッホの3/2乗則](10_065.md)
</div>

## 磁場中の軌道量子化とランダウ反磁性

古典力学の統計では，磁場は荷電粒子に仕事をしないため熱平衡の軌道磁化は厳密に 0 になります。しかし量子力学では，一様な磁束密度 $B$ のもとで電子のサイクロトロン運動が**ランダウ準位**に量子化されます。

$$
\begin{aligned}
E_n &= \hbar\omega_{\mathrm{c}}\left(n + \frac{1}{2}\right) \\
N_L &= \frac{2eB}{h}
\end{aligned}
$$

$N_L$ はスピンを含めた1つの準位に入る単位面積あたりの状態数です。磁束密度 $B$ を変えると各準位が次々とフェルミエネルギーを横切るため，全エネルギーと磁化が $1/B$ に対して一定の周期 $\Delta(1/B) = \dfrac{2\pi e}{\hbar S_{\mathrm{F}}}$ で振動します。これを**ド・ハース・ファン・アルフェン効果**といい，実験からフェルミ面の断面積 $S_{\mathrm{F}}$ を直接測る手段として使われます。

さらに $\hbar\omega_{\mathrm{c}} \ll k_{\mathrm{B}}T$ の滑らかな領域でも，和を積分に直すオイラー・マクローリン展開の補正項 $F'(0)/24$ を通じて軌道運動による反磁性である**ランダウ反磁性**が生き残り，3次元・2次元の自由電子ではパウリ常磁性のちょうど $1/3$ 倍の大きさをもちます。

$$
\chi_{\mathrm{L}} = -\frac{1}{3}\chi_{\mathrm{P}}
$$

<div class="textbook-problems" markdown>
- [ランダウ準位とド・ハース・ファン・アルフェン効果](10_070.md)
- [ランダウ反磁性](10_075.md)
</div>

これで常磁性・反磁性・磁気秩序・軌道量子化までの磁性の基本事項が一通りそろいました。続く第11章では，完全導電性とともに完全反磁性であるマイスナー効果を示す**超伝導**を学びます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第11章 超伝導の入口の基本事項【物性物理学】](../11/00_textbook.md){ .related__link }</li>
<li markdown>[第12章 量子ホール効果とバルク・エッジ対応【物性物理学】](../12/12_060.md){ .related__link }</li>
<li markdown>[ハニカム格子のバンド構造と低温電子物性【物性物理学・総合問題】](../13/13_910.md){ .related__link }</li>
<li markdown>[2キャリア半金属の磁気抵抗とサイクロトロン共鳴【物性物理学・総合問題】](../13/13_920.md){ .related__link }</li>
</ul>
</section>
