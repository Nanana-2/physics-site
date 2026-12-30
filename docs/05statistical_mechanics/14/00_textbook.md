---
type: textbook
---

# 調和振動子の演算子法と量子状態の基本事項

1次元調和振動子は，量子力学だけでなく光子やフォノンといった量子統計力学の主役を支える基本模型です。第13章では位相空間の上で状態を描く方法を学びましたが，そこでは**コヒーレント状態**が自然に現れました。

この章では，**生成・消滅演算子**を使ってエネルギー固有状態である**数状態**を組み立てたうえで，最も古典的な振動に近い**コヒーレント状態**，そして片方の揺らぎを真空よりさらに押し潰す**スクイーズド状態**までを位相空間の絵と結び付けて整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第13章 位相空間表示](../13/00_textbook.md){ .related__link }</li>
<li markdown>[量子力学 調和振動子](../../04quantum_mechanics/06/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 生成・消滅演算子と数状態

正準交換関係 $[\hat{x}, \hat{p}] = i\hbar$ を満たす1次元調和振動子 $\hat{H} = \dfrac{\hat{p}^2}{2m} + \dfrac{1}{2}m\omega^2\hat{x}^2$ に対して，次の無次元演算子を導入します。

$$
\begin{aligned}
\hat{a} &= \sqrt{\frac{m\omega}{2\hbar}}\left(\hat{x} + \frac{i}{m\omega}\hat{p}\right) \\
\hat{a}^\dagger &= \sqrt{\frac{m\omega}{2\hbar}}\left(\hat{x} - \frac{i}{m\omega}\hat{p}\right)
\end{aligned}
$$

交換関係は $[\hat{a}, \hat{a}^\dagger] = 1$ となり，個数演算子を $\hat{N} = \hat{a}^\dagger\hat{a}$ と定義するとハミルトニアンは $\hat{H} = \hbar\omega\left(\hat{N} + \dfrac{1}{2}\right)$ と書かれます。

エネルギー固有値 $E_n = \hbar\omega\left(n + \dfrac{1}{2}\right)$ をもつ**数状態** $|n\rangle$ は，$n = 0, 1, 2, \dots$ に対して次の昇降関係を満たします。

$$
\begin{aligned}
\hat{a}|n\rangle &= \sqrt{n}\,|n - 1\rangle \\
\hat{a}^\dagger|n\rangle &= \sqrt{n + 1}\,|n + 1\rangle
\end{aligned}
$$

最低エネルギーの基底状態 $|0\rangle$ は $\hat{a}|0\rangle = 0$ を満たす**真空状態**です。$\hat{x}$ と $\hat{p}$ のスケールを $x_0 = \sqrt{\dfrac{\hbar}{m\omega}}$，$p_0 = \sqrt{m\hbar\omega}$ とおくと，真空状態では $\langle\hat{x}\rangle = \langle\hat{p}\rangle = 0$ であり，不確定性の積は $\Delta x\,\Delta p = \dfrac{\hbar}{2}$ の最小値をとります。

<figure class="problem-figure" markdown>
![調和振動子の等間隔エネルギー準位と生成・消滅演算子による昇降](../../assets/figures/statistical-mechanics/14_000-t1-light.svg#only-light)
![調和振動子の等間隔エネルギー準位と生成・消滅演算子による昇降](../../assets/figures/statistical-mechanics/14_000-t1-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="調和振動子の演算子表示" markdown>
$$
\begin{aligned}
[\hat{a}, \hat{a}^\dagger] &= 1 \\
\hat{H} &= \hbar\omega\left(\hat{a}^\dagger\hat{a} + \frac{1}{2}\right)
\end{aligned}
$$

任意の数状態は $|n\rangle = \dfrac{(\hat{a}^\dagger)^n}{\sqrt{n!}}|0\rangle$ で構成されます。
</div>

<div class="textbook-problems" markdown>
- [生成消滅演算子と数状態](14_010.md)
</div>

## コヒーレント状態とその時間発展

数状態 $|n\rangle$ はエネルギーがぴったり決まっていますが，位置と運動量の平均値 $\langle\hat{x}\rangle, \langle\hat{p}\rangle$ はつねにゼロで，古典的な振り子のように行ったり来たりする様子が見えません。

そこで消滅演算子の固有状態として**コヒーレント状態** $|\alpha\rangle$ を定義します。

$$
\hat{a}|\alpha\rangle = \alpha|\alpha\rangle
$$

ここで $\alpha$ は任意の複素数です。$|\alpha\rangle = \displaystyle\sum_{n=0}^\infty c_n |n\rangle$ と展開して左から $\langle n-1|$ を掛けると，$c_n = \dfrac{\alpha}{\sqrt{n}}c_{n-1}$ の漸化式が得られ，規格化条件から

$$
|\alpha\rangle = e^{-|\alpha|^2/2}\sum_{n=0}^\infty \frac{\alpha^n}{\sqrt{n!}}|n\rangle
$$

の形に決まります。ある数状態 $|n\rangle$ が観測される確率は $P_n = |\langle n|\alpha\rangle|^2 = e^{-|\alpha|^2}\dfrac{|\alpha|^{2n}}{n!}$ という**ポアソン分布**になり，平均粒子数は $\langle\hat{N}\rangle = |\alpha|^2$，標準偏差は $\Delta N = |\alpha|$ になります。

<figure class="problem-figure" markdown>
![コヒーレント状態における粒子数分布がポアソン分布になる様子](../../assets/figures/statistical-mechanics/14_000-t2-light.svg#only-light)
![コヒーレント状態における粒子数分布がポアソン分布になる様子](../../assets/figures/statistical-mechanics/14_000-t2-dark.svg#only-dark)
</figure>

さらに時刻 $t = 0$ の状態 $|\alpha_0\rangle$ に時間発展演算子 $e^{-i\hat{H}t/\hbar}$ を作用させると，各数状態の係数が $\alpha_0^n e^{-in\omega t} = (\alpha_0 e^{-i\omega t})^n$ に変わるため，コヒーレント状態は時間がたっても形を崩さず**コヒーレント状態のまま**留まります。

$$
|\psi(t)\rangle = e^{-i\omega t/2}\bigl|\alpha_0 e^{-i\omega t}\bigr\rangle
$$

位置と運動量の期待値は古典的な単振動と同じ時間変化を示し，最小不確定性 $\Delta x\,\Delta p = \dfrac{\hbar}{2}$ もつねに保たれます。無次元化した位相空間で見れば，真空状態と同じ丸い不確定性の円が原点まわりを角振動数 $\omega$ で等速回転するだけです。

<figure class="problem-figure" markdown>
![位相空間におけるコヒーレント状態の最小不確定性円が形を保って回転する様子](../../assets/figures/statistical-mechanics/14_000-t3-light.svg#only-light)
![位相空間におけるコヒーレント状態の最小不確定性円が形を保って回転する様子](../../assets/figures/statistical-mechanics/14_000-t3-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="コヒーレント状態の性質" markdown>
$$
\begin{aligned}
\hat{a}|\alpha\rangle &= \alpha|\alpha\rangle \\
|\alpha(t)\rangle &= |\alpha_0 e^{-i\omega t}\rangle
\end{aligned}
$$

位相空間上の期待値は古典調和振動子の軌道を描き，最小不確定性 $\Delta x\,\Delta p = \dfrac{\hbar}{2}$ を時間によらず保ちます。
</div>

<div class="textbook-problems" markdown>
- [コヒーレント状態](14_020.md)
- [コヒーレント状態の時間発展](14_030.md)
</div>

## スクイーズド状態

真空状態やコヒーレント状態では，位置と運動量の無次元化した揺らぎがどちらも等しく $\Delta X = \Delta P = \dfrac{1}{\sqrt{2}}$ で丸い円を作っています。しかしハイゼンベルクの不確定性関係 $\Delta X\,\Delta P \ge \dfrac{1}{2}$ が制限しているのは2つの**積**だけです。

つまり，もう片方の揺らぎを大きくする代わりに，片方の揺らぎを真空の限界 $\dfrac{1}{\sqrt{2}}$ よりさらに**小さく抑え込む**ことができます。このように不確定性の円を縦横に押し潰した状態が**スクイーズド状態**です。

実数パラメータ $r$ を使って次のユニタリーな**スクイージング演算子**を真空状態 $|0\rangle$ に作用させます。

$$
\begin{aligned}
\hat{S}(r) &= \exp\!\left\{\frac{r}{2}\left(\hat{a}^2 - (\hat{a}^\dagger)^2\right)\right\} \\
|\xi\rangle &= \hat{S}(r)|0\rangle
\end{aligned}
$$

この変換のもとで無次元座標 $\hat{X} = \dfrac{\hat{x}}{x_0}$ と無次元運動量 $\hat{P} = \dfrac{\hat{p}}{p_0}$ は $\hat{S}^\dagger \hat{X}\hat{S} = e^{-r}\hat{X}$，$\hat{S}^\dagger \hat{P}\hat{S} = e^{r}\hat{P}$ と伸縮します。そのため揺らぎは次のように変化し，最小不確定性の積 $\Delta X\,\Delta P = \dfrac{1}{2}$ を保ったまま楕円に変形します。

$$
\begin{aligned}
\Delta X &= \frac{e^{-r}}{\sqrt{2}} \\
\Delta P &= \frac{e^{r}}{\sqrt{2}}
\end{aligned}
$$

スクイーズド真空状態のウィグナー分布を無次元位相空間 $(X, P)$ で計算すると，次のガウス型楕円が得られます。

$$
W(X, P) = \frac{1}{\pi}\exp\!\left(-e^{2r}X^2 - e^{-2r}P^2\right)
$$

位置方向の雑音を真空限界より下げた光は，重力波検出器のような超高精度の干渉計で測定限界を押し広げるために実際に使われています。

<figure class="problem-figure" markdown>
![位相空間における真空状態の円とスクイーズド真空状態の楕円の比較](../../assets/figures/statistical-mechanics/14_000-t4-light.svg#only-light)
![位相空間における真空状態の円とスクイーズド真空状態の楕円の比較](../../assets/figures/statistical-mechanics/14_000-t4-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="スクイーズド真空状態の揺らぎ" markdown>
$$
\begin{aligned}
\Delta X &= \frac{e^{-r}}{\sqrt{2}} \\
\Delta P &= \frac{e^{r}}{\sqrt{2}}
\end{aligned}
$$

積はつねに最小不確定性 $\Delta X\,\Delta P = \dfrac{1}{2}$ を保ちます。
</div>

<div class="textbook-problems" markdown>
- [スクイーズド状態](14_040.md)
- [スクイーズド状態のウィグナー分布](14_050.md)
</div>

ここまでで，調和振動子の代表的な量子状態とその位相空間での姿が見えました。続く第15章では，第1章から繰り返し現れてきた**エントロピー**を情報がどれだけ欠けているかという視点から捉え直し，**熱力学第二法則**や**マクスウェルの悪魔**を情報の言葉で読み解きます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第15章 情報と熱力学](../15/00_textbook.md){ .related__link }</li>
<li markdown>[第16章 量子もつれと開放量子系](../16/00_textbook.md){ .related__link }</li>
</ul>
</section>
