---
type: textbook
---

# 場の量子論入口の基本事項

これまでの章では主に1個の粒子に対する波動関数 $\psi(\boldsymbol{r}, t)$ を扱ってきましたが，実際の物質や高エネルギーの衝突では多数の同種粒子が同時に運動し，粒子が生成したり消滅したりします。

粒子に番号を付けて多体の波動関数 $\psi(\boldsymbol{r}_1, \dots, \boldsymbol{r}_N)$ を書く方法では，粒子数 $N$ が増えるほど対称化や反対称化の処理が急激に重くなるうえ，そもそも粒子数 $N$ が途中で変わる現象を表せません。

そこでどの粒子がどこにいるかではなく，各状態に何個の粒子が入っているかへ視点を移し，さらに場そのものを演算子として量子化する枠組みが必要になります。この章では**フォック空間**と**生成消滅演算子**から出発し，演算子の**第二量子化**を経て場そのものを量子化する見方へ進みます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第5章 調和振動子](../05/00_textbook.md){ .related__link }</li>
<li markdown>[第13章 電磁場の量子化](../13/00_textbook.md){ .related__link }</li>
<li markdown>[第15章 相対論的量子力学](../15/00_textbook.md){ .related__link }</li>
</ul>
</section>

## フォック空間と生成消滅演算子

同種粒子は原理的に区別できないため，1粒子状態の正規直交完全系 $|1\rangle, |2\rangle, \dots, |k\rangle, \dots$ を1組選べば，多粒子状態は各状態に入る粒子の個数 $n_1, n_2, \dots, n_k, \dots$ を並べた基底 $|n_1, n_2, \dots, n_k, \dots\rangle$ だけで指定できます。

粒子が1個もない**真空状態** $|0\rangle$ ではすべての $k$ で $n_k = 0$ であり，粒子数の異なる状態もまとめて同じ空間の上で扱えます。このように粒子数 $0, 1, 2, \dots$ のヒルベルト空間をすべて足し合わせた空間を**フォック空間**，各状態の粒子数を並べる記法を**占有数表示**とよびます。

たとえばボソン系で状態 $|1\rangle$ に2個，状態 $|3\rangle$ に1個の粒子がある状態は $|2, 0, 1, 0, \dots\rangle$ と表され，全粒子数演算子 $\hat{N} = \sum_k \hat{n}_k$ を作用させると固有値 $N = 2 + 1 = 3$ が得られます。

フォック空間の上で粒子数を増減させるには，状態 $k$ に粒子を1個加える生成演算子と1個取り去る消滅演算子を導入し，粒子の統計性に応じた交換関係を課します。

ボソン系では交換関係 $[\hat{a}_i, \hat{a}_j^\dagger] = \delta_{ij}$ と $[\hat{a}_i, \hat{a}_j] = [\hat{a}_i^\dagger, \hat{a}_j^\dagger] = 0$ を課します。状態 $k$ の粒子数演算子を $\hat{n}_k = \hat{a}_k^\dagger\hat{a}_k$ とおくと，$\hat{a}_k\hat{a}_k^\dagger = \hat{n}_k + 1$ が成り立つため，生成演算子を掛けた後の粒子数は次のように $1$ だけ増えます。

$$
\hat{n}_k\hat{a}_k^\dagger = \hat{a}_k^\dagger(\hat{a}_k\hat{a}_k^\dagger) = \hat{a}_k^\dagger(\hat{n}_k + 1)
$$

生成演算子を何回掛けてもゼロにならないため，ボソンは1つの状態に何個でも入れます。

これに対してフェルミオン系では，交換子の代わりに反交換関係 $\{\hat{c}_i, \hat{c}_j^\dagger\} = \delta_{ij}$ と $\{\hat{c}_i^\dagger, \hat{c}_j^\dagger\} = \{\hat{c}_i, \hat{c}_j\} = 0$ を課します。すると同じ状態 $k$ の生成演算子を2回掛けたとき，$\{\hat{c}_k^\dagger, \hat{c}_k^\dagger\} = 2(\hat{c}_k^\dagger)^2 = 0$ より次が成り立ちます。

$$
\hat{c}_k^\dagger\hat{c}_k^\dagger|n_k\rangle = (\hat{c}_k^\dagger)^2|n_k\rangle = 0
$$

同じ一粒子状態に2個目のフェルミオンを入れようとすると状態ベクトルがゼロになり，各状態の占有数は $n_k = 0$ または $1$ に限られます。また異なる状態でも $\hat{c}_1^\dagger\hat{c}_2^\dagger|0\rangle = -\hat{c}_2^\dagger\hat{c}_1^\dagger|0\rangle$ と符号が反転するため，**パウリの排他原理**と反対称性が演算子の代数だけで保証されます。

<figure class="problem-figure" markdown>
![ボソンとフェルミオンにおける一粒子状態への占有数とパウリの排他原理の比較](../../assets/figures/quantum-mechanics/16_000-t1-light.svg#only-light)
![ボソンとフェルミオンにおける一粒子状態への占有数とパウリの排他原理の比較](../../assets/figures/quantum-mechanics/16_000-t1-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="ボソン・フェルミオンの交換関係と占有数" markdown>
$$
[\hat{a}_i, \hat{a}_j^\dagger] = \delta_{ij}, \qquad n_k = 0, 1, 2, \dots \quad (\text{ボソン})
$$

$$
\{\hat{c}_i, \hat{c}_j^\dagger\} = \delta_{ij}, \qquad (\hat{c}_k^\dagger)^2 = 0, \qquad n_k = 0, 1 \quad (\text{フェルミオン})
$$

粒子の入れ替えによる対称性や反対称性は波動関数ではなく生成消滅演算子の代数に組み込まれます。
</div>

フォック空間の粒子数表示と生成消滅演算子の代数は，次の2題で確認します。

<div class="textbook-problems" markdown>
- [フォック空間と粒子数表示](16_010.md)
- [生成消滅演算子](16_020.md)
</div>

## 一体演算子と二体相互作用の第二量子化

続いて，運動エネルギーやポテンシャルのように粒子の座標で表されていた演算子を，フォック空間上の生成消滅演算子だけで書き換える**第二量子化**を行います。

1粒子空間の演算子 $\hat{f}$ を多粒子系へ拡張した**一体演算子** $\hat{F}$ は，粒子を状態 $|j\rangle$ から消して $|i\rangle$ へ移す演算子に行列要素 $f_{ij} = \langle i|\hat{f}|j\rangle$ を掛けて足し合わせた形で表されます。

$$
\hat{F} = \sum_{i, j} f_{ij}\hat{a}_i^\dagger\hat{a}_j \qquad \bigl(f_{ij} = \langle i|\hat{f}|j\rangle\bigr)
$$

この式が元の1体演算子と同じ働きをすることを，2つの具体例で確かめます。まず相互作用のない系の一粒子ハミルトニアン $\hat{h}$ の固有状態 $\hat{h}|i\rangle = \varepsilon_i|i\rangle$ を基底にとると，行列要素は $h_{ij} = \varepsilon_j\langle i|j\rangle = \varepsilon_j\delta_{ij}$ となります。

これを上の定義式に代入して $j$ の和をとると，多粒子ハミルトニアンが粒子数 $N$ に依らない1つの式へまとまります。

$$
\hat{H} = \sum_{i, j}\varepsilon_j\delta_{ij}\hat{a}_i^\dagger\hat{a}_j = \sum_{i}\varepsilon_i\hat{a}_i^\dagger\hat{a}_i
$$

もう1つ，特定の一粒子状態 $|k\rangle$ への投影演算子 $\hat{P}_k = |k\rangle\langle k|$ をとると，行列要素は $(P_k)_{ij} = \langle i|k\rangle\langle k|j\rangle = \delta_{ik}\delta_{kj}$ となり，第二量子化した演算子はまさしく状態 $k$ の粒子数演算子 $\hat{N}_k = \hat{a}_k^\dagger\hat{a}_k$ に一致します。

<div class="tb-box" data-title="一体演算子の第二量子化" markdown>
$$
\hat{F} = \sum_{i, j}\langle i|\hat{f}|j\rangle\hat{a}_i^\dagger\hat{a}_j, \qquad \hat{H}_0 = \sum_i \varepsilon_i\hat{a}_i^\dagger\hat{a}_i
$$

一体演算子は粒子1個の状態を $|j\rangle$ から $|i\rangle$ へ移すため，生成演算子と消滅演算子を1個ずつ含みます。
</div>

同様に，クーロン反発のように2個の粒子の組に働く**二体相互作用** $\hat{V} = \dfrac{1}{2}\sum_{m\neq n}\hat{v}(m, n)$ を第二量子化すると，2個の粒子を同時に移すため生成演算子2個と消滅演算子2個が現れます。

$$
\hat{V} = \frac{1}{2}\sum_{i, j, k, l}v_{ijkl}\hat{a}_i^\dagger\hat{a}_j^\dagger\hat{a}_l\hat{a}_k \qquad \bigl(v_{ijkl} = \langle i, j|\hat{v}|k, l\rangle\bigr)
$$

右側の消滅演算子の並びが $\hat{a}_k\hat{a}_l$ ではなく逆順の $\hat{a}_l\hat{a}_k$ になっているのは，フェルミオンの2粒子状態 $|k, l\rangle = \hat{a}_k^\dagger\hat{a}_l^\dagger|0\rangle$ に作用させたときに $\hat{a}_l\hat{a}_k\hat{a}_k^\dagger\hat{a}_l^\dagger|0\rangle = +|0\rangle$ となり，入れ替えによるマイナス符号が出ないように揃えるためです。

ここで基底を離散状態 $|i\rangle$ から連続な位置固有状態 $|\boldsymbol{r}\rangle$ へ取り替え，$\hat{a}_i \to \hat{\psi}(\boldsymbol{r})$ とおいた**場演算子**で二体ポテンシャル $v(\boldsymbol{r}_1 - \boldsymbol{r}_2)$ を書き直してみます。

位置表示の行列要素は $\hat{v}|\boldsymbol{r}_3, \boldsymbol{r}_4\rangle = v(\boldsymbol{r}_3 - \boldsymbol{r}_4)|\boldsymbol{r}_3, \boldsymbol{r}_4\rangle$ より $v_{\boldsymbol{r}_1\boldsymbol{r}_2\boldsymbol{r}_3\boldsymbol{r}_4} = v(\boldsymbol{r}_3 - \boldsymbol{r}_4)\delta(\boldsymbol{r}_1 - \boldsymbol{r}_3)\delta(\boldsymbol{r}_2 - \boldsymbol{r}_4)$ となります。これを連続空間の4重積分に代入して $\boldsymbol{r}_1, \boldsymbol{r}_2$ で積分し，変数を $\boldsymbol{r}_3 \to \boldsymbol{r}$，$\boldsymbol{r}_4 \to \boldsymbol{r}'$ と書き改めると次の表示が得られます。

$$
\hat{V} = \frac{1}{2}\int d\boldsymbol{r}\,d\boldsymbol{r}'\,v(\boldsymbol{r} - \boldsymbol{r}')\hat{\psi}^\dagger(\boldsymbol{r})\hat{\psi}^\dagger(\boldsymbol{r}')\hat{\psi}(\boldsymbol{r}')\hat{\psi}(\boldsymbol{r})
$$

この式は位置 $\boldsymbol{r}$ と $\boldsymbol{r}'$ から粒子を1個ずつ消して相互作用 $v(\boldsymbol{r} - \boldsymbol{r}')$ を掛け，同じ場所へ戻す操作を全空間で足し合わせた形になっています。

<figure class="problem-figure" markdown>
![一体演算子による状態遷移と二体相互作用の場演算子による表示の比較](../../assets/figures/quantum-mechanics/16_000-t2-light.svg#only-light)
![一体演算子による状態遷移と二体相互作用の場演算子による表示の比較](../../assets/figures/quantum-mechanics/16_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="二体相互作用と場演算子による表示" markdown>
$$
\hat{V} = \frac{1}{2}\sum_{i, j, k, l}\langle i, j|\hat{v}|k, l\rangle\hat{a}_i^\dagger\hat{a}_j^\dagger\hat{a}_l\hat{a}_k = \frac{1}{2}\int d\boldsymbol{r}\,d\boldsymbol{r}'\,v(\boldsymbol{r} - \boldsymbol{r}')\hat{\psi}^\dagger(\boldsymbol{r})\hat{\psi}^\dagger(\boldsymbol{r}')\hat{\psi}(\boldsymbol{r}')\hat{\psi}(\boldsymbol{r})
$$

位置表示の場演算子 $\hat{\psi}(\boldsymbol{r})$ を使うと，多体相互作用が空間上の局所的な場の積として表せます。
</div>

一体演算子と二体相互作用の第二量子化は，次の2題で手を動かして確かめます。

<div class="textbook-problems" markdown>
- [一体演算子の第二量子化](16_030.md)
- [二体相互作用の第二量子化](16_040.md)
</div>

## 実スカラー場の量子化と粒子像

ここまでは固定数の粒子を出発点にして演算子を書き換えてきましたが，相対論的な場の量子論では最初から空間の各点に定義された**場そのもの**を正準量子化します。

第15章のクライン・ゴルドン方程式に対応する自由な実スカラー場 $\hat{\phi}(\boldsymbol{r})$ とその共役運動量場 $\hat{\pi}(\boldsymbol{r})$ を考えます。粒子を位置座標と運動量で量子化したのと同じように，空間の各点 $\boldsymbol{r}$ を自由度とみなして同時刻正準交換関係を課します。

$$
[\hat{\phi}(\boldsymbol{r}), \hat{\pi}(\boldsymbol{r}')] = i\hbar\delta(\boldsymbol{r} - \boldsymbol{r}'), \qquad [\hat{\phi}(\boldsymbol{r}), \hat{\phi}(\boldsymbol{r}')] = [\hat{\pi}(\boldsymbol{r}), \hat{\pi}(\boldsymbol{r}')] = 0
$$

系の全ハミルトニアン $\hat{H} = \int_V d^3r\,\hat{\mathcal{H}}$ は次のハミルトニアン密度から与えられます。

$$
\hat{\mathcal{H}} = \frac{1}{2}\hat{\pi}^2 + \frac{1}{2}c^2(\boldsymbol{\nabla}\hat{\phi})^2 + \frac{1}{2}\left(\frac{mc^2}{\hbar}\right)^2\hat{\phi}^2
$$

第13章の電磁場と同様に，体積 $V$ の周期箱の中で $\omega_{\boldsymbol{k}} = \sqrt{c^2\boldsymbol{k}^2 + (mc^2/\hbar)^2}$ として場をフーリエ展開します。

$$
\hat{\phi}(\boldsymbol{r}) = \sum_{\boldsymbol{k}}\sqrt{\frac{\hbar}{2V\omega_{\boldsymbol{k}}}}\left(\hat{a}_{\boldsymbol{k}}e^{i\boldsymbol{k}\cdot\boldsymbol{r}} + \hat{a}_{\boldsymbol{k}}^\dagger e^{-i\boldsymbol{k}\cdot\boldsymbol{r}}\right), \qquad \hat{\pi}(\boldsymbol{r}) = \sum_{\boldsymbol{k}}(-i)\sqrt{\frac{\hbar\omega_{\boldsymbol{k}}}{2V}}\left(\hat{a}_{\boldsymbol{k}}e^{i\boldsymbol{k}\cdot\boldsymbol{r}} - \hat{a}_{\boldsymbol{k}}^\dagger e^{-i\boldsymbol{k}\cdot\boldsymbol{r}}\right)
$$

これを空間積分 $\hat{H} = \int_V d^3r\,\hat{\mathcal{H}}$ に代入すると，$\int_V d^3r\,\hat{\pi}^2/2$ の計算で現れる $-\hat{a}_{\boldsymbol{k}}\hat{a}_{-\boldsymbol{k}} - \hat{a}_{\boldsymbol{k}}^\dagger\hat{a}_{-\boldsymbol{k}}^\dagger$ が，勾配項と質量項の和から出る $+\hat{a}_{\boldsymbol{k}}\hat{a}_{-\boldsymbol{k}} + \hat{a}_{\boldsymbol{k}}^\dagger\hat{a}_{-\boldsymbol{k}}^\dagger$ とちょうど打ち消し合い，各モードの対角成分だけが残ります。

$$
\hat{H} = \sum_{\boldsymbol{k}}\frac{1}{2}\hbar\omega_{\boldsymbol{k}}\left(\hat{a}_{\boldsymbol{k}}\hat{a}_{\boldsymbol{k}}^\dagger + \hat{a}_{\boldsymbol{k}}^\dagger\hat{a}_{\boldsymbol{k}}\right)
$$

さらにフーリエ展開を逆に解いた $\hat{a}_{\boldsymbol{k}}, \hat{a}_{\boldsymbol{k}'}^\dagger$ に正準交換関係 $[\hat{\phi}(\boldsymbol{r}), \hat{\pi}(\boldsymbol{r}')] = i\hbar\delta(\boldsymbol{r}-\boldsymbol{r}')$ を代入すると，モード演算子の交換関係 $[\hat{a}_{\boldsymbol{k}}, \hat{a}_{\boldsymbol{k}'}^\dagger] = \delta_{\boldsymbol{k}\boldsymbol{k}'}$ が導かれます。

<aside class="rigor-note" data-summary="場の正準交換関係から生成消滅演算子の交換関係を導く" markdown>
フーリエ反転公式より消滅演算子と生成演算子は場演算子の積分で表されます。

$$
\hat{a}_{\boldsymbol{k}} = \int_V d^3r\,e^{-i\boldsymbol{k}\cdot\boldsymbol{r}}\left(\sqrt{\frac{\omega_{\boldsymbol{k}}}{2V\hbar}}\hat{\phi}(\boldsymbol{r}) + \frac{i}{\sqrt{2V\hbar\omega_{\boldsymbol{k}}}}\hat{\pi}(\boldsymbol{r})\right)
$$

これと $\hat{a}_{\boldsymbol{k}'}^\dagger$ の交換子を展開し，$[\hat{\phi}(\boldsymbol{r}), \hat{\pi}(\boldsymbol{r}')] = i\hbar\delta(\boldsymbol{r}-\boldsymbol{r}')$ を使って $\boldsymbol{r}'$ 積分を計算すると次のようになります。

$$
[\hat{a}_{\boldsymbol{k}}, \hat{a}_{\boldsymbol{k}'}^\dagger] = \frac{1}{2V}\left(\sqrt{\frac{\omega_{\boldsymbol{k}}}{\omega_{\boldsymbol{k}'}}} + \sqrt{\frac{\omega_{\boldsymbol{k}'}}{\omega_{\boldsymbol{k}}}}\right)\int_V d^3r\,e^{-i(\boldsymbol{k}-\boldsymbol{k}')\cdot\boldsymbol{r}} = \delta_{\boldsymbol{k}\boldsymbol{k}'}
$$
</aside>

<div class="tb-box" data-title="実スカラー場の正準量子化と交換関係" markdown>
$$
[\hat{\phi}(\boldsymbol{r}), \hat{\pi}(\boldsymbol{r}')] = i\hbar\delta(\boldsymbol{r} - \boldsymbol{r}') \qquad \Longleftrightarrow \qquad [\hat{a}_{\boldsymbol{k}}, \hat{a}_{\boldsymbol{k}'}^\dagger] = \delta_{\boldsymbol{k}\boldsymbol{k}'}
$$

場の同時刻正準交換関係が，各波数モードに対するボソンの生成消滅演算子の代数を生み出します。
</div>

ここで交換関係 $\hat{a}_{\boldsymbol{k}}\hat{a}_{\boldsymbol{k}}^\dagger = \hat{a}_{\boldsymbol{k}}^\dagger\hat{a}_{\boldsymbol{k}} + 1$ をハミルトニアンへ代入し，粒子数演算子 $\hat{n}_{\boldsymbol{k}} = \hat{a}_{\boldsymbol{k}}^\dagger\hat{a}_{\boldsymbol{k}}$ を用いると次の形に整理できます。

$$
\hat{H} = \sum_{\boldsymbol{k}}\hbar\omega_{\boldsymbol{k}}\left(\hat{n}_{\boldsymbol{k}} + \frac{1}{2}\right)
$$

各モード $\boldsymbol{k}$ のエネルギーは相対論的分散関係 $\hbar\omega_{\boldsymbol{k}} = \sqrt{(\hbar c\boldsymbol{k})^2 + (mc^2)^2}$ をもつ粒子のエネルギーに一致するため，場 $\hat{\phi}(\boldsymbol{r})$ のモード励起1個が運動量 $\hbar\boldsymbol{k}$，質量 $m$ の**粒子**として観測されます。

なお定数項の和 $\sum_{\boldsymbol{k}}\dfrac{1}{2}\hbar\omega_{\boldsymbol{k}}$ はモードが無限にあるために発散しますが，エネルギーの基準を真空エネルギーにとり，生成演算子を常に左へ並べる**正規順序**で零点エネルギーを取り除けば，すべての励起エネルギーが $\sum_{\boldsymbol{k}}\hbar\omega_{\boldsymbol{k}}\hat{n}_{\boldsymbol{k}}$ として有限に求まります。

<figure class="problem-figure" markdown>
![空間上の実スカラー場をフーリエ展開して相対論的粒子モードへ対応付ける図](../../assets/figures/quantum-mechanics/16_000-t3-light.svg#only-light)
![空間上の実スカラー場をフーリエ展開して相対論的粒子モードへ対応付ける図](../../assets/figures/quantum-mechanics/16_000-t3-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="スカラー場のハミルトニアンと正規順序" markdown>
$$
\hat{H} = \sum_{\boldsymbol{k}}\hbar\omega_{\boldsymbol{k}}\left(\hat{n}_{\boldsymbol{k}} + \frac{1}{2}\right) \qquad \longrightarrow \qquad :\!\hat{H}\!: \,= \sum_{\boldsymbol{k}}\hbar\omega_{\boldsymbol{k}}\hat{n}_{\boldsymbol{k}}
$$

場の量子化によって，相対論的粒子は空間に広がる場の量子化された励起状態として表されます。
</div>

スカラー場のハミルトニアン整理と交換関係の導出は，最後の2題で練習します。

<div class="textbook-problems" markdown>
- [場の量子化と粒子数表示](16_050.md)
- [実スカラー場の量子化](16_060.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第13章 電磁場の量子化](../13/00_textbook.md){ .related__link }</li>
<li markdown>[第15章 相対論的量子力学](../15/00_textbook.md){ .related__link }</li>
<li markdown>[弱く相互作用するボース気体【量子力学・総合問題】](../17/17_940.md){ .related__link }</li>
</ul>
</section>
