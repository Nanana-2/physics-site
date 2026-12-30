---
type: textbook
---

# ラプラス変換の基本事項

フーリエ変換は $-\infty < t < \infty$ で積分を行うため，無限遠で減衰しない指数増大関数や定数，さらには時刻 $t = 0$ に初期条件を与えて未来へ解く過渡現象にはそのまま使いにくい場面があります。そこで積分範囲を $t \ge 0$ に限り，収束を助ける指数減衰因子 $e^{-st}$ を掛けて変換するものが**ラプラス変換**です。

この章では，ラプラス変換の定義と基本的な変換則を整理し，微分を初期値つきの代数式へ変える性質を使って常微分方程式や電気回路の過渡応答を解く方法を学びます。さらに，複素平面の留数計算と結びつくブロムウィッチ積分による逆変換の考え方に触れます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第3章 フーリエ変換の基本事項【積分変換】](../03/00_textbook.md){ .related__link }</li>
<li markdown>[留数の計算【複素解析】](../../11complex_analysis/04/04_010.md){ .related__link }</li>
</ul>
</section>

## ラプラス変換の定義と基本性質

時刻 $t \ge 0$ で定義された関数 $f(t)$ に対し，複素変数 $s$ を用いた**ラプラス変換** $F(s) = \mathcal{L}[f(t)]$ を

$$
F(s) = \mathcal{L}[f(t)] = \int_0^\infty f(t)e^{-st}\,dt
$$

と定めます。

関数 $f(t)$ の増大が指数関数 $e^{\sigma_0 t}$ で抑えられるとき，この広義積分は $\operatorname{Re}(s) > \sigma_0$ の半平面で絶対収束します。多項式や指数関数，三角関数などの基本的な変換は直接計算から次の表にまとまります。

<div class="tb-box" data-title="代表的なラプラス変換の公式" markdown>
よく用いられる基本関数のラプラス変換は

$$
\begin{aligned}
\mathcal{L}[1] &= \frac{1}{s} \quad (\operatorname{Re}(s) > 0) \\
\mathcal{L}[e^{at}] &= \frac{1}{s - a} \quad (\operatorname{Re}(s) > \operatorname{Re}(a)) \\
\mathcal{L}[t^n] &= \frac{n!}{s^{n+1}} \quad (\operatorname{Re}(s) > 0) \\
\mathcal{L}[\cos\omega t] &= \frac{s}{s^2 + \omega^2} \\
\mathcal{L}[\sin\omega t] &= \frac{\omega}{s^2 + \omega^2}
\end{aligned}
$$

となります。

</div>

微分の変換則は部分積分を1回行うことで導かれます。下端 $t = 0$ での境界項が消えずに残るため，初期値 $f(0)$ を含んだ式が得られます。

$$
\int_0^\infty f'(t)e^{-st}\,dt = \Bigl[f(t)e^{-st}\Bigr]_0^\infty + s\int_0^\infty f(t)e^{-st}\,dt = sF(s) - f(0)
$$

同様に部分積分やパラメータ微分を使うと，2階以上の微分や，指数関数・時間 $t$ を掛けたときの変換則も順に導けます。

<div class="tb-box" data-title="ラプラス変換の代表的な変換則" markdown>
1階・2階導関数，指数因子による移動，および $t$ の掛け算に対して

$$
\begin{aligned}
\mathcal{L}[f'(t)] &= sF(s) - f(0) \\
\mathcal{L}[f''(t)] &= s^2 F(s) - sf(0) - f'(0) \\
\mathcal{L}[e^{-at}f(t)] &= F(s + a) \\
\mathcal{L}[tf(t)] &= -F'(s)
\end{aligned}
$$

が成り立ちます。

</div>

また $0 \le \tau \le t$ にわたる畳み込み積分 $(f * g)(t) = \int_0^t f(t-\tau)g(\tau)\,d\tau$ についても，2重積分の順序交換によって次の畳み込み定理が成り立つため，積分を含む方程式を代数方程式に直して扱えます。

$$
\mathcal{L}\left[\int_0^t f(t - \tau)g(\tau)\,d\tau\right] = F(s)G(s)
$$

<div class="textbook-problems" markdown>
- [ラプラス変換の定義と基本変換](05_010.md)
- [ラプラス変換の性質](05_020.md)
</div>

## 初期値問題・過渡応答と部分分数分解

ラプラス変換を用いると，定数係数の線形微分方程式は決まった手順で解くことができます。たとえば初期値 $y(0), y'(0)$ が与えられた2階微分方程式 $y'' + ay' + by = g(t)$ の両辺をラプラス変換すると，未知関数の像 $Y(s)$ について

$$
(s^2 + as + b)Y(s) = G(s) + (s + a)y(0) + y'(0)
$$

が得られます。

<figure class="problem-figure" markdown>
![ラプラス変換と部分分数分解による微分方程式の解法手順図](../../assets/figures/integral-transforms/05_000-t2-light.svg#only-light)
![ラプラス変換と部分分数分解による微分方程式の解法手順図](../../assets/figures/integral-transforms/05_000-t2-dark.svg#only-dark)
</figure>

図の流れのように，同次解と特解を別々に求めて初期条件をあとから合わせる代わりに，未知関数の像 $Y(s)$ を $s$ の有理式として直接求めることができます。

次に $Y(s)$ を元の関数 $y(t)$ に戻すために，分母を因数分解して**部分分数分解**を行い，重解には $te^{at}$ に対応する次の公式や，2次式分母には平方完成による減衰振動の公式を組み合わせて和へ書き換えます。

$$
\begin{aligned}
\mathcal{L}^{-1}\!\left[\frac{1}{(s - a)^2}\right] &= t e^{at} \\
\mathcal{L}^{-1}\!\left[\frac{s + a}{(s + a)^2 + \omega^2}\right] &= e^{-at}\cos\omega t \\
\mathcal{L}^{-1}\!\left[\frac{\omega}{(s + a)^2 + \omega^2}\right] &= e^{-at}\sin\omega t
\end{aligned}
$$

回路のスイッチを入れた直後の電流や電圧を追う RLC 回路の過渡応答でも，この手順によって過渡項と定常項の両方があわせて求まります。

<div class="textbook-problems" markdown>
- [部分分数による逆変換](05_030.md)
- [初期値問題の解法](05_040.md)
- [RLC 回路の過渡応答](05_050.md)
- [畳み込みを含む積分方程式](05_060.md)
</div>

## ブロムウィッチ積分による逆変換

部分分数分解に頼らず一般的な関数 $F(s)$ から直接 $f(t)$ を求めるには，複素平面での周回積分を用います。ラプラス逆変換を与える複素反転公式は**ブロムウィッチ積分**と呼ばれ，すべての特異点の右側を通る鉛直線 $\operatorname{Re}(s) = c$ に沿った積分で表されます。

$$
f(t) = \frac{1}{2\pi i}\int_{c - i\infty}^{c + i\infty} F(s)e^{st}\,ds \quad (t > 0)
$$

<figure class="problem-figure" markdown>
![複素s平面におけるブロムウィッチ積分の経路と極の配置図](../../assets/figures/integral-transforms/05_000-t1-light.svg#only-light)
![複素s平面におけるブロムウィッチ積分の経路と極の配置図](../../assets/figures/integral-transforms/05_000-t1-dark.svg#only-dark)
</figure>

$t > 0$ のとき，図のように左側の大半円 $C_R$ で閉じた経路をとると，$\operatorname{Re}(s) < 0$ で $|e^{st}|$ が急激に減衰するためジョルダンの補題により半円弧上の積分が $R \to \infty$ で $0$ になります。その結果，コーシーの留数定理から，すべての極 $s_k$ における留数の和をとるだけで $f(t)$ が得られます。

$$
f(t) = \sum_{k} \operatorname{Res}_{s = s_k}\bigl[F(s)e^{st}\bigr] \quad (t > 0)
$$

逆に $t < 0$ では積分路を右側に閉じることができ，積分の収束直線 $\operatorname{Re}(s) = c$ より右側の半平面には特異点がないため，コーシーの積分定理から $f(t) = 0$ になります。

<div class="textbook-problems" markdown>
- [ブロムウィッチ積分による逆変換](05_070.md)
</div>

ここまででラプラス変換の仕組みと複素逆変換までを整理しました。最後の第6章では，フーリエ級数・フーリエ変換・ラプラス変換を物理や信号解析のより多彩な場面へ組み合わせて使います。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第6章 フーリエ解析のいろいろな応用の基本事項【積分変換】](../06/00_textbook.md){ .related__link }</li>
<li markdown>[ファラデーの法則と電磁誘導の基本事項【電磁気学】](../../02electromagnetism/06/00_textbook.md){ .related__link }</li>
<li markdown>[単振動・減衰振動・強制振動の基本事項【力学】](../../01mechanics/05/00_textbook.md){ .related__link }</li>
</ul>
</section>
