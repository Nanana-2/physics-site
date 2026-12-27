---
type: textbook
---

# 非平衡統計力学の基本事項

ここまでの10章はすべて，巨視的な量や確率分布が時間に依存しない**熱平衡状態**を扱ってきました。しかし現実の自然現象は，コーヒーが冷める，インクが水全体に広がる，微粒子が水中でふらふらと漂うなど，時間とともに平衡状態へ近づく過程であふれています。

平衡統計力学には等重率の原理やボルツマン分布という普遍的な出発点がありましたが，非平衡状態にはすべての系を一つに覆う単純な公式はありません。そこでこの章では，非平衡過程を捉える代表的な4つの道具――**マスター方程式と詳細釣り合い**，**ランダムウォークと拡散方程式**，**ランジュバン方程式**，**ボルツマン方程式**――を順につなげて理解します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第3章 カノニカル分布](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第9章 揺らぎと応答](../09/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 詳細釣り合いとマスター方程式

微視的状態 $i$ にいる確率を $P_i(t)$，単位時間あたりに状態 $i$ から状態 $j$ へ移る遷移率を $W(i \to j)$ とします。確率の増減は外から入ってくる流れから外へ出ていく流れを引いた差になるため，次の**マスター方程式**が成り立ちます。

$$
\frac{dP_i(t)}{dt} = \sum_{j \neq i}\bigl\{W(j \to i)P_j(t) - W(i \to j)P_i(t)\bigr\}
$$

平衡状態 $P_i^{\mathrm{eq}}$ では $\dfrac{dP_i}{dt} = 0$ ですが，熱平衡ではさらに強く，どの2つの状態 $i, j$ のあいだでも正味の流れがゼロになる**詳細釣り合い条件**が満たされます。

$$
W(i \to j)P_i^{\mathrm{eq}} = W(j \to i)P_j^{\mathrm{eq}}
$$

これにカノニカル分布 $P_i^{\mathrm{eq}} \propto e^{-\beta E_i}$ を代入すると，遷移率の比がエネルギー差だけで決まる $\dfrac{W(i \to j)}{W(j \to i)} = e^{-\beta(E_j - E_i)}$ が得られます。高いエネルギー状態へ上がる遷移は起きにくく，下がる遷移ほど起きやすいという自然な関係です。

<figure class="problem-figure" markdown>
![2状態系における遷移速度k1, k2と詳細釣り合い条件の模式図](../../assets/figures/statistical-mechanics/11_000-t1-light.svg#only-light)
![2状態系における遷移速度k1, k2と詳細釣り合い条件の模式図](../../assets/figures/statistical-mechanics/11_000-t1-dark.svg#only-dark)
</figure>

たとえば状態1と状態2のあいだを速度 $k_1, k_2$ で行き来する2状態系では，保存則 $P_1 + P_2 = 1$ を使って解くと，$P_1(t)$ は定常解 $P_1^{\mathrm{eq}} = \dfrac{k_2}{k_1 + k_2}$ へ緩和時間 $\tau = \dfrac{1}{k_1 + k_2}$ で指数関数的に近づきます。

<div class="tb-box" data-title="詳細釣り合い条件" markdown>
$$
\frac{W(i \to j)}{W(j \to i)} = \frac{P_j^{\mathrm{eq}}}{P_i^{\mathrm{eq}}} = e^{-\beta(E_j - E_i)}
$$

状態間のすべての組で確率の流れが釣り合うため，熱平衡では定常的な循環流が存在しません。
</div>

<div class="textbook-problems" markdown>
- [詳細釣り合い](11_010.md)
- [マスター方程式](11_020.md)
</div>

## ランダムウォークと拡散方程式

粒子が周囲の分子に何度もぶつかりながら向きをランダムに変えて動く現象は，最も単純には**ランダムウォーク**で表されます。時間 $\Delta t$ ごとに確率 $\dfrac{1}{2}$ ずつ左右に歩幅 $a$ だけ進むと，$n$ ステップ後の位置 $X_n = \displaystyle\sum_{i=1}^n \Delta x_i$ の平均と分散は次のようになります。

$$
\begin{aligned}
\langle X_n \rangle &= 0 \\
\langle X_n^2 \rangle &= na^2 = \frac{a^2}{\Delta t}t
\end{aligned}
$$

各ステップが独立で平均の変位が0なため，異なるステップの積の平均 $\langle\Delta x_i \Delta x_j\rangle$ がすべて消えて，分散は時間 $t$ に比例して増えます。つまり粒子が広がる距離の目安は $t$ ではなく **$\sqrt{t}$** に比例します。

<figure class="problem-figure" markdown>
![1次元ランダムウォークの複数の軌跡とsqrt(t)に比例して広がる包絡線](../../assets/figures/statistical-mechanics/11_000-t2-light.svg#only-light)
![1次元ランダムウォークの複数の軌跡とsqrt(t)に比例して広がる包絡線](../../assets/figures/statistical-mechanics/11_000-t2-dark.svg#only-dark)
</figure>

同じ現象を巨視的な密度 $n(x, t)$ で書いたものが**拡散方程式**です。粒子数の保存則を表す連続の式 $\dfrac{\partial n}{\partial t} + \dfrac{\partial J}{\partial x} = 0$ に，粒子が濃い方から薄い方へ流れるというフィックの第一法則 $J = -D\dfrac{\partial n}{\partial x}$ を代入すると得られます。

$$
\frac{\partial n}{\partial t} = D\frac{\partial^2 n}{\partial x^2}
$$

ここで $D > 0$ は**拡散係数**であり，ランダムウォークとの比較から $D = \dfrac{a^2}{2\Delta t}$ に対応します。時刻 $t = 0$ に原点へ $N$ 個の粒子を置いたときの解は，時間とともに幅が $\sqrt{2Dt}$ で広がるガウス分布です。

$$
n(x, t) = \frac{N}{\sqrt{4\pi Dt}}\exp\left(-\frac{x^2}{4Dt}\right)
$$

<figure class="problem-figure" markdown>
![拡散方程式のガウス分布解が総面積を保ちながら時間とともに広がる様子](../../assets/figures/statistical-mechanics/11_000-t3-light.svg#only-light)
![拡散方程式のガウス分布解が総面積を保ちながら時間とともに広がる様子](../../assets/figures/statistical-mechanics/11_000-t3-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="拡散と平均二乗変位" markdown>
$$
\begin{aligned}
\frac{\partial n}{\partial t} &= D\frac{\partial^2 n}{\partial x^2} \\
\langle x^2(t) \rangle &= 2Dt
\end{aligned}
$$

通常の弾道運動では変位が $t$ に比例しますが，ランダムな衝突が重なる拡散では $\sqrt{t}$ に比例します。
</div>

<div class="textbook-problems" markdown>
- [ランダムウォークと拡散](11_030.md)
- [拡散方程式](11_040.md)
</div>

## ランジュバン方程式とボルツマン方程式

水中に浮かぶ花粉のような微粒子は，水分子の不規則な衝突を受けながら動きます。この運動をニュートンの運動方程式に抵抗力とランダム力を足して表したものが**ランジュバン方程式**です。

$$
m\frac{dv(t)}{dt} = -\gamma v(t) + R(t)
$$

ここで $\gamma > 0$ は摩擦係数，$R(t)$ は平均が $\langle R(t)\rangle = 0$ の不規則な力です。平均速度 $\langle v(t)\rangle = v(0)e^{-(\gamma/m)t}$ は緩和時間 $\tau = \dfrac{m}{\gamma}$ で $0$ へ減衰しますが，実際の粒子の熱運動は止まりません。

<figure class="problem-figure" markdown>
![ランジュバン方程式における平均速度の指数減衰と熱的なランダム力のイメージ](../../assets/figures/statistical-mechanics/11_000-t4-light.svg#only-light)
![ランジュバン方程式における平均速度の指数減衰と熱的なランダム力のイメージ](../../assets/figures/statistical-mechanics/11_000-t4-dark.svg#only-dark)
</figure>

十分に時間がたったあとで粒子の平均運動エネルギーが等分配則 $\dfrac{1}{2}m\langle v^2\rangle = \dfrac{1}{2}k_{\mathrm{B}}T$ に一致するには，ランダム力の強さが摩擦係数 $\gamma$ と温度 $T$ で厳密に決まる必要があります。

$$
\langle R(t) R(t') \rangle = 2\gamma k_{\mathrm{B}}T\,\delta(t - t')
$$

これが第9章でも触れた**揺動散逸関係**の代表的な形です。さらに長時間 $t \gg m/\gamma$ の平均二乗変位を計算すると $\langle x^2(t)\rangle \simeq \dfrac{2k_{\mathrm{B}}T}{\gamma}t$ となり，拡散係数との比較から**アインシュタインの関係式** $D = \dfrac{k_{\mathrm{B}}T}{\gamma}$ が導かれます。摩擦と拡散がどちらも同じ水分子の衝突から生まれていることが一目でわかります。

一方，気体そのものを1粒子分布関数 $f(\boldsymbol{r}, \boldsymbol{p}, t)$ の変化として扱うのが**ボルツマン方程式**です。外力がないときは次のように書かれます。

$$
\frac{\partial f}{\partial t} + \frac{\boldsymbol{p}}{m}\cdot\nabla_{\boldsymbol{r}} f = \left(\frac{\partial f}{\partial t}\right)_{\mathrm{coll}}
$$

左辺は粒子が速度 $\boldsymbol{p}/m$ で移動することによる変化，右辺は粒子どうしの衝突による変化です。弾性衝突では粒子数・運動量・エネルギーが保存するため，この式に $1$，$\boldsymbol{p}$，$\dfrac{\boldsymbol{p}^2}{2m}$ を掛けて運動量空間で積分すると右辺がすべて $0$ になり，連続の式や運動量・エネルギーの巨視的保存則が自然に導かれます。

<div class="tb-box" data-title="アインシュタインの関係式" markdown>
$$
D = \frac{k_{\mathrm{B}}T}{\gamma}
$$

摩擦によるエネルギーの散逸 $\gamma$ と，ランダムな熱運動による拡散 $D$ が温度 $T$ を通じて結び付きます。
</div>

<div class="textbook-problems" markdown>
- [ブラウン運動とランジュバン方程式](11_050.md)
- [ボルツマン方程式とマクロ保存則](11_060.md)
</div>

ここまでで，古典的な確率分布を中心にした平衡・非平衡の統計力学が一通りそろいました。ここからは視点を量子力学の言葉へ切り替え，重ね合わせや量子もつれを伴う統計状態を統一的に扱う**密度行列**を第12章で導入します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第12章 密度行列](../12/00_textbook.md){ .related__link }</li>
<li markdown>[熱による山越えの速さ【統計力学・総合問題】](../17/17_930.md){ .related__link }</li>
</ul>
</section>
