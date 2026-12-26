---
type: textbook
---

# 位相空間表示の基本事項

古典力学では，粒子の状態は位置 $x$ と運動量 $p$ の2次元平面，すなわち**位相空間**の上の1点や確率分布 $f(x, p) \ge 0$ として直感的に描くことができます。ところが量子力学では，不確定性関係によって位置と運動量を同時に鋭く決めることができず，状態の情報は波動関数 $\psi(x)$ や密度行列 $\rho$ という少し見通しにくい形で書かれています。

もし量子状態を古典的な位相空間の上の分布関数のように描くことができれば，波束の広がりや調和振動子の運動，さらに古典状態と非古典状態の違いを一目で比べることができます。この章では，量子状態を位相空間へ写す代表的な2つの表現――**ウィグナー関数**と**伏見関数**――を定義し，それぞれの長所と違いを整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第12章 密度行列](../12/00_textbook.md){ .related__link }</li>
<li markdown>[量子力学 波束と不確定性関係](../../04quantum_mechanics/02/00_textbook.md){ .related__link }</li>
</ul>
</section>

## ウィグナー関数と周辺分布

純粋状態 $\psi(x)$ に対して，位置 $x$ を中心に $\pm\dfrac{y}{2}$ だけずらした積を $y$ についてフーリエ変換した量を**ウィグナー関数**といいます。

$$
W(x, p) = \frac{1}{2\pi\hbar}\int_{-\infty}^\infty \psi^*\!\left(x - \frac{y}{2}\right)\psi\!\left(x + \frac{y}{2}\right)e^{-ipy/\hbar}\,dy
$$

密度行列 $\rho$ で書けば，被積分関数の積をそのまま行列要素 $\langle x + y/2|\rho|x - y/2\rangle$ に置き換えるだけで混合状態にも拡張できます。ウィグナー関数は実数値であり，位相空間の全体で積分すると $\displaystyle\iint W(x, p)\,dx\,dp = 1$ に規格化されます。

ウィグナー関数が古典的な確率分布によく似ているのは，$p$ または $x$ の片方だけで積分すると本物の確率密度がそのまま戻ってくるからです。たとえば $p$ で積分すると $\displaystyle\int e^{-ipy/\hbar}\,dp = 2\pi\hbar\,\delta(y)$ が出るため，次の**周辺分布**の性質が厳密に成り立ちます。

$$
\begin{aligned}
\int_{-\infty}^\infty W(x, p)\,dp &= |\psi(x)|^2 \\
\int_{-\infty}^\infty W(x, p)\,dx &= |\tilde{\psi}(p)|^2
\end{aligned}
$$

ガウス型波束のような最も基本的な状態では，$W(x, p)$ は位相空間のうえで正の値をとる2次元ガウス分布になり，古典的な確率分布と区別がつかないほど素直な形をしています。

<figure class="problem-figure" markdown>
![ガウス型波束のウィグナー関数とその位置・運動量への周辺分布の射影](../../assets/figures/statistical-mechanics/13_000-t1-light.svg#only-light)
![ガウス型波束のウィグナー関数とその位置・運動量への周辺分布の射影](../../assets/figures/statistical-mechanics/13_000-t1-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="ウィグナー関数の定義と周辺分布" markdown>
$$
W(x, p) = \frac{1}{2\pi\hbar}\int_{-\infty}^\infty \left\langle x + \frac{y}{2}\middle|\rho\middle|x - \frac{y}{2}\right\rangle e^{-ipy/\hbar}\,dy
$$

$p$ または $x$ で積分すると，それぞれ位置と運動量の厳密な確率密度が得られます。
</div>

<div class="textbook-problems" markdown>
- [位相空間表示とウィグナー関数](13_010.md)
</div>

## 非古典性と時間発展

ところが一般の量子状態では，ウィグナー関数は**負の値**をとり得ます。そのため $W(x, p)$ は本物の確率分布ではなく**擬確率分布**と呼ばれます。

実はこの負の領域こそが，古典的な確率論では絶対に再現できない量子干渉の目印です。たとえば離れた2か所 $\pm x_0$ に置いた2つのガウス波束を同位相で重ね合わせた状態では，$\pm x_0$ 付近に2つの正の山が立つだけでなく，中間地点 $x = 0$ のまわりに $\cos\left(\dfrac{2x_0 p}{\hbar}\right)$ の形で正と負に振動する干渉縞が現れます。

単なる古典的な確率混合なら2つの正の山を足すだけで決して負にはならないため，ウィグナー関数の負値は状態の**非古典性**を直接映し出しています。

<figure class="problem-figure" markdown>
![2つのガウス波束の重ね合わせ状態におけるウィグナー関数の正負に振動する干渉縞](../../assets/figures/statistical-mechanics/13_000-t2-light.svg#only-light)
![2つのガウス波束の重ね合わせ状態におけるウィグナー関数の正負に振動する干渉縞](../../assets/figures/statistical-mechanics/13_000-t2-dark.svg#only-dark)
</figure>

さらに第12章のフォン・ノイマン方程式 $i\hbar\dfrac{\partial\rho}{\partial t} = [\hat{H}, \rho]$ をウィグナー関数へ書き換えると，古典力学とのつながりがいっそうはっきりします。ハミルトニアン $\hat{H} = \dfrac{\hat{p}^2}{2m} + V(\hat{x})$ を代入して $V(x \pm y/2)$ をテイラー展開すると，次の時間発展方程式が得られます。

$$
\frac{\partial W}{\partial t} = -\frac{p}{m}\frac{\partial W}{\partial x} + V'(x)\frac{\partial W}{\partial p} + \sum_{k=1}^\infty \frac{(-\hbar^2/4)^k}{(2k+1)!}V^{(2k+1)}(x)\frac{\partial^{2k+1} W}{\partial p^{2k+1}}
$$

最初の2項は古典統計力学の**リウヴィル方程式**と完全に一致します。第3項以降が $\hbar^2$ 以上に比例する量子補正であり，自由粒子や調和振動子のように $V$ が2次以下の系では3階以上の微分 $V^{(2k+1)}$ がすべてゼロになるため，ウィグナー関数は厳密に古典的な軌跡に沿って流れます。

<div class="textbook-problems" markdown>
- [ウィグナー分布の非古典性](13_020.md)
- [ウィグナー分布の時間発展](13_030.md)
</div>

## 伏見関数とウィグナー関数の比較

負値をとらない扱いやすい位相空間分布がほしいときに使うのが**伏見関数**，別名 $Q$ 関数です。第14章で詳しく扱うコヒーレント状態 $|\alpha\rangle$，固有値 $\alpha = \dfrac{x}{\sqrt{2}x_0} + i\dfrac{p}{\sqrt{2}p_0}$，ただし $x_0 p_0 = \hbar$，を使って次のように定義します。

$$
Q(\alpha) = \frac{1}{\pi}\langle\alpha|\rho|\alpha\rangle
$$

密度行列 $\rho$ は半正定値なので，伏見関数はすべての量子状態で必ず **$Q(\alpha) \ge 0$** を満たします。またコヒーレント状態の過剰完全関係 $\dfrac{1}{\pi}\displaystyle\int |\alpha\rangle\langle\alpha|\,d^2\alpha = I$ により，$\displaystyle\int Q(\alpha)\,d^2\alpha = 1$ と規格化されます。

ただし非負性を手に入れた代償として，伏見関数はウィグナー関数を最小不確定性 $\sim \hbar$ のガウス窓でぼかしたものになっています。

<figure class="problem-figure" markdown>
![ウィグナー関数の細かい負値振動が最小不確定性のガウス窓で平滑化されて非負の伏見関数になる模式図](../../assets/figures/statistical-mechanics/13_000-t4-light.svg#only-light)
![ウィグナー関数の細かい負値振動が最小不確定性のガウス窓で平滑化されて非負の伏見関数になる模式図](../../assets/figures/statistical-mechanics/13_000-t4-dark.svg#only-dark)
</figure>

1次元調和振動子の第1励起状態 $|1\rangle$ で比べると違いが鮮やかです。無次元半径の2乗を $R^2 = \dfrac{x^2}{x_0^2} + \dfrac{p^2}{p_0^2}$ とおくと，ウィグナー関数は $W \propto (2R^2 - 1)e^{-R^2}$ に比例して原点付近で**負**になりますが，伏見関数は $Q \propto R^2 e^{-R^2/2}$ に比例して原点で $0$ に触れるだけでつねに**非負**を保ちます。その代わり伏見関数を $p$ や $x$ で積分しても，そのままでは厳密な確率密度 $|\psi(x)|^2$ に戻りません。

<figure class="problem-figure" markdown>
![調和振動子第1励起状態におけるウィグナー関数の動径断面と伏見関数の比較](../../assets/figures/statistical-mechanics/13_000-t3-light.svg#only-light)
![調和振動子第1励起状態におけるウィグナー関数の動径断面と伏見関数の比較](../../assets/figures/statistical-mechanics/13_000-t3-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="ウィグナー関数と伏見関数の使い分け" markdown>
- **ウィグナー関数 $W(x, p)$**：周辺分布が厳密な $|\psi(x)|^2, |\tilde{\psi}(p)|^2$ に一致し，負値から非古典性を判定できます。
- **伏見関数 $Q(\alpha)$**：つねに $Q(\alpha) \ge 0$ の非負分布になりますが，最小不確定性だけ広がってぼやけています。
</div>

<div class="textbook-problems" markdown>
- [伏見関数の定義](13_040.md)
- [ウィグナー分布と伏見関数の比較](13_050.md)
</div>

伏見関数の定義にすでに登場したコヒーレント状態は，量子力学のなかで最も古典的な振動に近い状態です。続く第14章では，**生成・消滅演算子**を軸にして，調和振動子の数状態・コヒーレント状態・**スクイーズド状態**を位相空間の描き方とあわせて整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第14章 調和振動子の演算子法と量子状態](../14/00_textbook.md){ .related__link }</li>
<li markdown>[第15章 情報と熱力学](../15/00_textbook.md){ .related__link }</li>
</ul>
</section>
