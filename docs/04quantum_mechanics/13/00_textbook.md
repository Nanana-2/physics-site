---
type: textbook
---

# 電磁場の量子化の基本事項

第10章では時間に依存する摂動によって原子が準位間を遷移する仕組みを扱いましたが，そこでの電磁場は外から与える古典的な波でした。この見方では光の吸収や誘導放出は説明できても，光がまったくない真空中で励起状態の原子がひとりでに光を放つ**自然放出**を導けません。

原子と光のエネルギーのやり取りを正しく扱うには，電磁場そのものを量子力学の系として量子化する必要があります。空間に広がる電磁場も，箱の中で平面波のモードへ分解してみると，各モードの振幅が第5章で学んだ1次元の**調和振動子**とまったく同じ方程式に従います。

この章では**クーロンゲージ**による電磁場のモード展開を出発点にして，正準量子化で**光子**の概念を導き，光と物質の相互作用から自然放出が現れる仕組みを見ます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第5章 調和振動子](../05/00_textbook.md){ .related__link }</li>
<li markdown>[第9章 電磁場中の荷電粒子](../09/00_textbook.md){ .related__link }</li>
<li markdown>[第10章 摂動論・変分法・WKB近似](../10/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 古典電磁場のモード展開とクーロンゲージ

電荷も電流もない自由空間では，スカラーポテンシャルを $\phi = 0$ にとり，さらに $\nabla\cdot\boldsymbol{A} = 0$ を課せば，ベクトルポテンシャル $\boldsymbol{A}(\boldsymbol{r}, t)$ は波動方程式 $\nabla^2\boldsymbol{A} - \dfrac{1}{c^2}\dfrac{\partial^2\boldsymbol{A}}{\partial t^2} = 0$ を満たします。

一辺の長さが $L$ の箱に周期境界条件を課し，平面波 $\boldsymbol{A}(\boldsymbol{r}, t) = \displaystyle\sum_{\boldsymbol{k}}\boldsymbol{\mathcal{A}}_{\boldsymbol{k}}(t)e^{i\boldsymbol{k}\cdot\boldsymbol{r}}$ で展開すると，異なる波数どうしが混ざらなくなり，各モードの振幅は角振動数 $\omega_{\boldsymbol{k}} = c|\boldsymbol{k}|$ の単振動の方程式に従います。

$$
\frac{d^2\boldsymbol{\mathcal{A}}_{\boldsymbol{k}}}{dt^2} + \omega_{\boldsymbol{k}}^2\boldsymbol{\mathcal{A}}_{\boldsymbol{k}} = 0
$$

さらに第9章で見たゲージの自由度から余分な成分を除くため，**クーロンゲージ** $\boldsymbol{\nabla}\cdot\boldsymbol{A} = 0$ を課します。平面波ではこの条件が $\boldsymbol{k}\cdot\boldsymbol{\mathcal{A}}_{\boldsymbol{k}} = 0$ となるため進行方向の縦波成分が消え，各波数 $\boldsymbol{k}$ について互いに直交する2つの横波の偏極ベクトル $\boldsymbol{\epsilon}_{\boldsymbol{k}, \lambda}$，$\lambda = 1, 2$，だけが残ります。

ベクトルポテンシャルが実数になる条件 $\boldsymbol{A} = \boldsymbol{A}^*$ も満たすようにまとめると，次の展開式になります。

$$
\boldsymbol{A}(\boldsymbol{r}, t) = \sum_{\boldsymbol{k}, \lambda} C_{\boldsymbol{k}}\bigl(a_{\boldsymbol{k},\lambda}\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}e^{i\boldsymbol{k}\cdot\boldsymbol{r}} + a_{\boldsymbol{k},\lambda}^*\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}e^{-i\boldsymbol{k}\cdot\boldsymbol{r}}\bigr)
$$

電場 $\boldsymbol{E} = -\dfrac{\partial\boldsymbol{A}}{\partial t}$ は $\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}$ の向き，磁場 $\boldsymbol{B} = \boldsymbol{\nabla}\times\boldsymbol{A}$ は $\boldsymbol{k}\times\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}$ の向きになるため，電磁波が進行方向に垂直に振動する横波であること $\boldsymbol{k}\cdot\boldsymbol{E} = \boldsymbol{k}\cdot\boldsymbol{B} = 0$ がわかります。

<figure class="problem-figure" markdown>
![クーロンゲージの横波モードにおける波数ベクトル・電場・磁場の直交関係](../../assets/figures/quantum-mechanics/13_000-t1-light.svg#only-light)
![クーロンゲージの横波モードにおける波数ベクトル・電場・磁場の直交関係](../../assets/figures/quantum-mechanics/13_000-t1-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [古典電磁場のモード展開](13_010.md)
- [クーロンゲージと横波条件](13_020.md)
</div>

## 正準量子化と光子数状態

各モードの振幅 $a_{\boldsymbol{k},\lambda}(t)$ は調和振動子と同じように時間変化するため，第5章と同じく消滅演算子 $\hat{a}_{\boldsymbol{k},\lambda}$ と生成演算子 $\hat{a}_{\boldsymbol{k},\lambda}^\dagger$ へ置き換えて**正準量子化**します。

$$
[\hat{a}_{\boldsymbol{k},\lambda}, \hat{a}_{\boldsymbol{k}',\lambda'}^\dagger] = \delta_{\boldsymbol{k},\boldsymbol{k}'}\delta_{\lambda,\lambda'}
$$

係数 $C_{\boldsymbol{k}} = \sqrt{\dfrac{\hbar}{2\epsilon_0\omega_{\boldsymbol{k}}L^3}}$ を選んで電磁場の全エネルギー $\hat{H} = \dfrac{1}{2}\displaystyle\int_V\left(\epsilon_0\hat{\boldsymbol{E}}^2 + \dfrac{1}{\mu_0}\hat{\boldsymbol{B}}^2\right)dV$ に代入すると，平面波の直交性から異なる波数どうしが消え，$\hat{\boldsymbol{E}}^2$ と $\hat{\boldsymbol{B}}^2$ で符号が逆になる交差項も互いに打ち消し合います。

その結果，電磁場全体のハミルトニアンはモードごとの独立な調和振動子の和になります。

<div class="tb-box" data-title="量子化された電磁場のハミルトニアン" markdown>
$$
\begin{aligned}
\hat{H} &= \sum_{\boldsymbol{k},\lambda}\hbar\omega_{\boldsymbol{k}}\left(\hat{N}_{\boldsymbol{k},\lambda} + \frac{1}{2}\right) \\
\hat{N}_{\boldsymbol{k},\lambda} &= \hat{a}_{\boldsymbol{k},\lambda}^\dagger\hat{a}_{\boldsymbol{k},\lambda}
\end{aligned}
$$

各モードのエネルギーは $\hbar\omega_{\boldsymbol{k}}$ 刻みで増減するため，エネルギーが1段上がるごとにエネルギー $\hbar\omega_{\boldsymbol{k}}$ の**光子**が1個増えると解釈できます。
</div>

あるモードで光子の数が定まった固有状態，すなわち**光子数状態** $|n\rangle$ には，$\hat{a}^\dagger|n\rangle = \sqrt{n + 1}\,|n + 1\rangle$，$\hat{a}|n\rangle = \sqrt{n}\,|n - 1\rangle$ が働きます。光子が1個もない**真空状態** $|0\rangle$ にも，各モードあたり $\dfrac{1}{2}\hbar\omega_{\boldsymbol{k}}$ の零点エネルギーが残ります。

ここで電場演算子 $\hat{\boldsymbol{E}}$ は $\hat{a}$ と $\hat{a}^\dagger$ の1次式なので，光子数状態 $|n\rangle$ で期待値をとると $\langle n|\hat{\boldsymbol{E}}|n\rangle = 0$ になります。しかし2乗 $\hat{\boldsymbol{E}}^2$ の期待値には $2\hat{N} + 1$ が残るため，**真空でも電場はゼロに固定されず揺らいでいます**。古典波のように平均の電場が振動する状態の代表例として，異なる光子数 $n$ を重ね合わせた第5章のコヒーレント状態があります。

<figure class="problem-figure" markdown>
![単一モードの光子数梯子と光子数状態における電場の期待値・揺らぎ](../../assets/figures/quantum-mechanics/13_000-t2-light.svg#only-light)
![単一モードの光子数梯子と光子数状態における電場の期待値・揺らぎ](../../assets/figures/quantum-mechanics/13_000-t2-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [電磁場の正準量子化](13_030.md)
- [光子数状態](13_040.md)
</div>

## 光と物質の相互作用と自然放出

量子化された電磁場と電荷 $q$，質量 $m$ の粒子が相互作用する系は，第9章で見た通り運動量 $\hat{\boldsymbol{p}}$ を $\hat{\boldsymbol{p}} - q\hat{\boldsymbol{A}}(\boldsymbol{r})$ で置き換えて表します。クーロンゲージ $\boldsymbol{\nabla}\cdot\hat{\boldsymbol{A}} = 0$ では $\hat{\boldsymbol{p}}\cdot\hat{\boldsymbol{A}} = \hat{\boldsymbol{A}}\cdot\hat{\boldsymbol{p}}$ が成り立つため，弱い場の1次相互作用は次の形になります。

$$
\hat{H}_{\text{int}} = -\frac{q}{m}\hat{\boldsymbol{A}}(\boldsymbol{r})\cdot\hat{\boldsymbol{p}}
$$

$\hat{\boldsymbol{A}}$ は $\hat{a}$ と $\hat{a}^\dagger$ の1次式なので，$\hat{H}_{\text{int}}$ は光子の数をちょうど1個増やすか減らす過程だけを起こします。

可視光のように波長が原子サイズよりはるかに長いときは，原子の広がりの範囲で $e^{i\boldsymbol{k}\cdot\boldsymbol{r}} \approx 1$ とみなせる**長波長近似**が使えます。このとき1光子吸収 $|i, n\rangle \to |f, n-1\rangle$ と1光子放出 $|i, n\rangle \to |f, n+1\rangle$ の遷移行列要素には，それぞれ $\langle n-1|\hat{a}|n\rangle = \sqrt{n}$ と $\langle n+1|\hat{a}^\dagger|n\rangle = \sqrt{n+1}$ が掛かります。

<div class="tb-box" data-title="1光子遷移行列要素の比例則" markdown>
$$
\begin{aligned}
\langle f, n-1 | \hat{H}_{\text{int}} | i, n \rangle &\propto \sqrt{n}\,\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}\cdot\langle f|\hat{\boldsymbol{p}}|i\rangle \\
\langle f, n+1 | \hat{H}_{\text{int}} | i, n \rangle &\propto \sqrt{n + 1}\,\boldsymbol{\epsilon}_{\boldsymbol{k},\lambda}\cdot\langle f|\hat{\boldsymbol{p}}|i\rangle
\end{aligned}
$$

比例係数は $-\dfrac{q}{m}\sqrt{\dfrac{\hbar}{2\epsilon_0\omega_{\boldsymbol{k}}L^3}}$ です。
</div>

フェルミの黄金律によれば遷移確率は行列要素の2乗に比例するため，吸収率は $n$ に，放出率は **$n + 1$** に比例します。$n$ の項が既にある光子に誘われて起きる**誘導放出**にあたり，$n = 0$ の真空でも消えない $1$ の項が真空の電場揺らぎによって起きる**自然放出**にあたります。

<figure class="problem-figure" markdown>
![1光子吸収過程と自然放出を含む1光子放出過程の遷移振幅の比較](../../assets/figures/quantum-mechanics/13_000-t3-light.svg#only-light)
![1光子吸収過程と自然放出を含む1光子放出過程の遷移振幅の比較](../../assets/figures/quantum-mechanics/13_000-t3-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [光と物質の相互作用](13_050.md)
</div>

これで光と物質の遷移を表す準備が整いました。次の第14章では，遷移行列の積分を実際に計算する前からどの遷移が禁止されるかや縮退がどう分裂するかを見抜くため，**対称性と群論**の使い方を学びます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第14章 量子力学と対称性・群論](../14/00_textbook.md){ .related__link }</li>
<li markdown>[共振器の中の原子と光子【量子力学・総合問題】](../17/17_910.md){ .related__link }</li>
</ul>
</section>
