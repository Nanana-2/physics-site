---
type: textbook
---

# 場の量子論入口の基本事項

これまでの量子力学では，粒子そのものを主にして座標や運動量を演算子に置き換え，波動関数 $\psi(\boldsymbol{r}, t)$ を解いてきました。しかしこのやり方では，同種粒子の数が増えるにつれて波動関数の対称化・反対称化が急激に扱いづらくなるうえ，第15章で見たような粒子の個数 $N$ 自体が変わる生成・消滅の現象をそのまま表すことができません。

そこで発想を切り替え，空間に広がる**場**そのものを量子力学の変数として量子化するのが**場の量子論**です。この見方では，私たちが粒子として観測するものは場の振動が1段階励起された状態として現れます。第13章で電磁波の振動モードの励起を光子とみなした考え方を，物質粒子にもそのまま広げる立場です。

以下ではまず粒子数が変われる状態空間である**フォック空間**と**第二量子化**を用意し，最後に**実スカラー場**を量子化して正エネルギーの粒子像が現れるところまでを見ていきます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第5章 調和振動子](../05/00_textbook.md){ .related__link }</li>
<li markdown>[第13章 電磁場の量子化](../13/00_textbook.md){ .related__link }</li>
<li markdown>[第15章 相対論的量子力学](../15/00_textbook.md){ .related__link }</li>
</ul>
</section>

## フォック空間と生成消滅演算子

場と粒子の対応を見る前に，粒子数 $N$ が $0, 1, 2, \dots$ と変わり得る多粒子系をどう書き表すかを準備します。同種粒子は番号を振って区別できないため，1粒子状態の基底 $|1\rangle, |2\rangle, \dots, |k\rangle, \dots$ のそれぞれに粒子が何個入っているかという占有数だけを並べて $|n_1, n_2, \dots\rangle$ と指定します。これを**占有数表示**といいます。

どの状態にも粒子がない**真空状態** $|0\rangle$ から始め，粒子数 $0, 1, 2, \dots$ の空間を直和 $\mathcal{F} = \mathcal{H}_0 \oplus \mathcal{H}_1 \oplus \mathcal{H}_2 \oplus \dots$ で合わせた状態空間を**フォック空間**とよびます。あとで量子化する場の励起状態の集まりも，まさにこの空間になります。

異なる粒子数の状態どうしを結ぶのが，状態 $k$ の粒子を1個増やす生成演算子と1個減らす消滅演算子です。粒子の統計性は，波動関数を対称化・反対称化する代わりに演算子の交換関係だけで表します。

- **ボソン**：交換関係 $[\hat{a}_i, \hat{a}_j^\dagger] = \delta_{ij}$ を課します。同じ状態に何回でも生成演算子を掛けられるため，1つの状態に何個でも粒子を入れられ，占有数は $n_k = 0, 1, 2, \dots$ のすべての非負の整数をとります。
- **フェルミオン**：反交換関係 $\{\hat{c}_i, \hat{c}_j^\dagger\} = \delta_{ij}$ と $\{\hat{c}_i^\dagger, \hat{c}_j^\dagger\} = 0$ を課します。同じ生成演算子を2回掛けると $(\hat{c}_k^\dagger)^2 = 0$ でゼロになるため，占有数は $n_k = 0, 1$ に限られ，**パウリの排他原理**と入れ替えの反対称性が交換関係の規則だけから成り立ちます。

<figure class="problem-figure" markdown>
![ボソンとフェルミオンにおける一粒子状態への占有数とパウリの排他原理の比較](../../assets/figures/quantum-mechanics/16_000-t1-light.svg#only-light)
![ボソンとフェルミオンにおける一粒子状態への占有数とパウリの排他原理の比較](../../assets/figures/quantum-mechanics/16_000-t1-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="ボソン・フェルミオンの代数" markdown>
$$
\begin{aligned}
[\hat{a}_i, \hat{a}_j^\dagger] &= \delta_{ij} \\
\{\hat{c}_i, \hat{c}_j^\dagger\} &= \delta_{ij}
\end{aligned}
$$

ボソンは交換関係から $n_k = 0, 1, 2, \dots$，フェルミオンは反交換関係から $n_k = 0, 1$ だけをとります。
</div>

<div class="textbook-problems" markdown>
- [フォック空間と粒子数表示](16_010.md)
- [生成消滅演算子](16_020.md)
</div>

## 一体演算子と二体相互作用の第二量子化

フォック空間の上で，粒子1個に働く**一体演算子**や2個の組に働く**二体相互作用**を生成消滅演算子だけで書き直す操作を**第二量子化**といいます。このように書き換えると，粒子数 $N$ がいくつであっても同じ1本の式でまとめて扱えるようになります。

1粒子演算子 $\hat{f}$ の行列要素を $f_{ij} = \langle i|\hat{f}|j\rangle$ とすれば，一体演算子は状態 $j$ から消して状態 $i$ へ移す操作の和になります。たとえば一粒子ハミルトニアンの固有基底を選べば，相互作用のない系のハミルトニアンは $\hat{H}_0 = \displaystyle\sum_i \varepsilon_i\hat{a}_i^\dagger\hat{a}_i$ という数演算子の和にまとまります。

$$
\begin{aligned}
\hat{F} &= \sum_{i, j}\langle i|\hat{f}|j\rangle\hat{a}_i^\dagger\hat{a}_j \\
\hat{V} &= \frac{1}{2}\sum_{i, j, k, l}\langle i, j|\hat{v}|k, l\rangle\hat{a}_i^\dagger\hat{a}_j^\dagger\hat{a}_l\hat{a}_k
\end{aligned}
$$

二体相互作用 $\hat{V}$ の消滅演算子が $\hat{a}_l\hat{a}_k$ の逆順になっているのは，フェルミオンの2粒子状態 $|k, l\rangle = \hat{a}_k^\dagger\hat{a}_l^\dagger|0\rangle$ に作用させたとき，余計なマイナス符号が出ないようにそろえるためです。

さらに基底を位置固有状態 $|\boldsymbol{r}\rangle$ へ移し，位置 $\boldsymbol{r}$ に粒子を消したり作ったりする**場演算子** $\hat{\psi}(\boldsymbol{r}) = \displaystyle\sum_i \phi_i(\boldsymbol{r})\hat{a}_i$ を導入すると，二体ポテンシャル $v(\boldsymbol{r} - \boldsymbol{r}')$ は位置 $\boldsymbol{r}$ と $\boldsymbol{r}'$ の対が局所的に相互作用するわかりやすい形になります。

$$
\hat{V} = \frac{1}{2}\int d\boldsymbol{r}\,d\boldsymbol{r}'\,v(\boldsymbol{r} - \boldsymbol{r}')\hat{\psi}^\dagger(\boldsymbol{r})\hat{\psi}^\dagger(\boldsymbol{r}')\hat{\psi}(\boldsymbol{r}')\hat{\psi}(\boldsymbol{r})
$$

<figure class="problem-figure" markdown>
![一体演算子による状態遷移と二体相互作用の場演算子による表示の比較](../../assets/figures/quantum-mechanics/16_000-t2-light.svg#only-light)
![一体演算子による状態遷移と二体相互作用の場演算子による表示の比較](../../assets/figures/quantum-mechanics/16_000-t2-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [一体演算子の第二量子化](16_030.md)
- [二体相互作用の第二量子化](16_040.md)
</div>

## 実スカラー場の量子化と粒子像

前節の場演算子 $\hat{\psi}(\boldsymbol{r})$ は非相対論の多粒子系を書き直したものでした。次は逆に，第15章のクライン・ゴルドン方程式に従う**古典場そのもの**を最初から量子化します。

自由な実スカラー場 $\hat{\phi}(\boldsymbol{r})$ と共役運動量場 $\hat{\pi}(\boldsymbol{r})$ に対して，空間の各点 $\boldsymbol{r}$ を1つの座標とみなして同時刻の正準交換関係を課します。

$$
[\hat{\phi}(\boldsymbol{r}), \hat{\pi}(\boldsymbol{r}')] = i\hbar\delta(\boldsymbol{r} - \boldsymbol{r}')
$$

ハミルトニアン密度は $\hat{\mathcal{H}} = \dfrac{1}{2}\hat{\pi}^2 + \dfrac{1}{2}c^2(\boldsymbol{\nabla}\hat{\phi})^2 + \dfrac{1}{2}\left(\dfrac{mc^2}{\hbar}\right)^2\hat{\phi}^2$ です。第13章の電磁場と同じように，箱の中で分散関係 $\omega_{\boldsymbol{k}} = \sqrt{c^2\boldsymbol{k}^2 + (mc^2/\hbar)^2}$ をもつ平面波モードへ展開すると，場の正準交換関係がそのまま各モードのボソン交換関係 $[\hat{a}_{\boldsymbol{k}}, \hat{a}_{\boldsymbol{k}'}^\dagger] = \delta_{\boldsymbol{k}\boldsymbol{k}'}$ になります。

空間全体で積分すると異なる波数や非対角項が互いに打ち消し合い，全ハミルトニアンはやはり独立な調和振動子の和にまとまります。

<figure class="problem-figure" markdown>
![空間上の実スカラー場をフーリエ展開して相対論的粒子モードへ対応付ける図](../../assets/figures/quantum-mechanics/16_000-t3-light.svg#only-light)
![空間上の実スカラー場をフーリエ展開して相対論的粒子モードへ対応付ける図](../../assets/figures/quantum-mechanics/16_000-t3-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="実スカラー場の量子化" markdown>
$$
\begin{aligned}
\hat{H} &= \sum_{\boldsymbol{k}}\hbar\omega_{\boldsymbol{k}}\left(\hat{n}_{\boldsymbol{k}} + \frac{1}{2}\right) \\
:\!\hat{H}\!: &= \sum_{\boldsymbol{k}}\hbar\omega_{\boldsymbol{k}}\hat{n}_{\boldsymbol{k}}
\end{aligned}
$$

各モードの励起エネルギーは $\hbar\omega_{\boldsymbol{k}} = \sqrt{(\hbar c\boldsymbol{k})^2 + (mc^2)^2} > 0$ でつねに正になります。
</div>

ここで第15章で残った疑問が解消されます。1粒子のクライン・ゴルドン方程式で問題になった負エネルギー解は現れず，場 $\hat{\phi}(\boldsymbol{r})$ のモード励起1個が運動量 $\hbar\boldsymbol{k}$，質量 $m$ の**正エネルギーの粒子**に対応します。

無限個の零点エネルギーの和 $\sum_{\boldsymbol{k}}\dfrac{1}{2}\hbar\omega_{\boldsymbol{k}}$ は真空をエネルギーの基準にとる**正規順序**で除かれ，真空に生成演算子 $\hat{a}_{\boldsymbol{k}}^\dagger$ を掛けたフォック空間の状態が粒子の多体状態そのものになります。

<div class="textbook-problems" markdown>
- [場の量子化と粒子数表示](16_050.md)
- [実スカラー場の量子化](16_060.md)
</div>

ここまでで，1粒子の波動関数から始まった量子力学が，相対論と場の量子論の入口までつながりました。各章の演習問題や総合問題を通じて，実際の計算で理解を定着させてみてください。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第13章 電磁場の量子化](../13/00_textbook.md){ .related__link }</li>
<li markdown>[第15章 相対論的量子力学](../15/00_textbook.md){ .related__link }</li>
<li markdown>[弱く相互作用するボース気体【量子力学・総合問題】](../17/17_940.md){ .related__link }</li>
</ul>
</section>
