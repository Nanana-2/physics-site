---
type: textbook
---

# 複素数と正則関数の基本事項

実数だけでは 2 次方程式の解が閉じず，波動や交流回路の位相も別々の三角関数で追いかけなければなりません。数を実軸から 2 次元の**複素平面**へ広げると，回転や伸縮が一つの掛け算へまとまるだけでなく，微分できる関数という条件そのものが実数関数の世界にはないほど強い秩序を生み出します。

この章では，極形式と複素平面の幾何から始め，複素微分の条件である**コーシー・リーマンの関係式**，そこから自然に現れる**調和関数**，そして対数・べき関数の多価性と**分枝切断**の扱いを整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[多変数関数の微分の基本事項【微積分】](../../14calculus/05/00_textbook.md){ .related__link }</li>
<li markdown>[指数・対数・三角関数の基本事項【微積分】](../../14calculus/01/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 極形式と複素関数による写像

複素数 $z = x + iy$ を平面上の点 $(x, y)$ とみなすとき，原点からの距離 $r = |z| = \sqrt{x^2 + y^2}$ と偏角 $\theta = \arg z$ を用いれば，オイラーの公式 $e^{i\theta} = \cos\theta + i\sin\theta$ を通して次の**極形式**で表せます。

$$
z = r(\cos\theta + i\sin\theta) = r e^{i\theta}
$$

共役複素数 $\bar{z} = x - iy = r e^{-i\theta}$ を用いると，絶対値の2乗は $|z|^2 = z\bar{z}$ となり，複素数どうしの積 $z_1 z_2 = r_1 r_2 e^{i(\theta_1 + \theta_2)}$ は大きさの積と偏角の和，つまり原点まわりの回転と拡大を表すことが一目でわかります。

<figure class="problem-figure" markdown>
![複素平面上の極形式と共役複素数の図](../../assets/figures/complex-analysis/01_000-t1-light.svg#only-light)
![複素平面上の極形式と共役複素数の図](../../assets/figures/complex-analysis/01_000-t1-dark.svg#only-dark)
</figure>

極形式からただちに得られる**ド・モアブルの定理**は，べき乗や $n$ 乗根の計算だけでなく，三角関数の倍角公式の導出にも使えます。

$$
(\cos\theta + i\sin\theta)^n = \cos n\theta + i\sin n\theta
$$

また複素関数 $w = f(z)$ を考えると，これは $z$ 平面上の曲線や領域を $w$ 平面上の図形へ移す変換になります。実部と虚部を $w = u + iv$ と分ければ，直線や円がどのような曲線へ写されるかを具体的に追跡できます。

<div class="textbook-problems" markdown>
- [極形式とド・モアブルの定理](01_010.md)
- [複素関数による写像](01_020.md)
</div>

## コーシー・リーマンの関係式と調和関数

複素関数 $f(z) = u(x, y) + i v(x, y)$ が点 $z$ で微分可能であるとは，極限

$$
f'(z) = \lim_{\Delta z \to 0} \frac{f(z + \Delta z) - f(z)}{\Delta z}
$$

が，$\Delta z \to 0$ の近づけ方に依らずただ1つの複素数に定まることをいいます。実数軸に沿う近づき方 $\Delta z = \Delta x$ と虚数軸に沿う近づき方 $\Delta z = i\,\Delta y$ を比べると，両者が一致する条件として次の連立偏微分方程式が導かれます。

$$
\frac{\partial u}{\partial x} + i\frac{\partial v}{\partial x} = \frac{1}{i}\left(\frac{\partial u}{\partial y} + i\frac{\partial v}{\partial y}\right) = \frac{\partial v}{\partial y} - i\frac{\partial u}{\partial y}
$$

<div class="tb-box" data-title="コーシー・リーマンの関係式" markdown>
複素関数 $f(z) = u(x, y) + i v(x, y)$ が領域内で複素微分可能，すなわち**正則**であるとき，実部と虚部は次の関係式を満たします。

$$
\frac{\partial u}{\partial x} = \frac{\partial v}{\partial y},\qquad \frac{\partial u}{\partial y} = -\frac{\partial v}{\partial x}
$$

このとき導関数は $f'(z) = u_x + i v_x$ で与えられます。
</div>

逆に $u, v$ が連続偏微分可能でコーシー・リーマンの関係式を満たせば，$f(z)$ はその領域で正則になります。さらにこの関係式をもう一度偏微分して交差微分 $\partial_x\partial_y$ を消去すると，$u$ と $v$ がいずれも 2 次元のラプラス方程式を満たす**調和関数**になることがわかります。

$$
\begin{aligned}
\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} &= 0 \\
\frac{\partial^2 v}{\partial x^2} + \frac{\partial^2 v}{\partial y^2} &= 0
\end{aligned}
$$

この一対の関数 $u, v$ は互いに**共役調和関数**と呼ばれ，2次元静電場の等電位線と電気力線，あるいは2次元理想流体のポテンシャル流と流れ関数が互いに直交しながら対をなす数学的な基盤になっています。

<div class="textbook-problems" markdown>
- [コーシー・リーマンの関係](01_030.md)
- [調和関数と共役調和関数](01_040.md)
</div>

## 指数・対数・べき関数と分枝

指数関数は $e^z = e^x(\cos y + i\sin y)$ によって複素平面全体で正則に拡張され，周期 $2\pi i$ をもちます。そのため逆関数である対数関数は，偏角の $2\pi n$ の不定性を反映した**多価関数**になります。

$$
\log z = \ln |z| + i(\operatorname{Arg} z + 2\pi n) \quad (n \in \mathbb{Z})
$$

偏角を $-\pi < \operatorname{Arg} z \le \pi$ の範囲に制限して選んだ1つの枝を主値 $\operatorname{Log} z = \ln |z| + i\operatorname{Arg} z$ といいます。この主値では負の実軸 $(-\infty, 0]$ をまたぐと偏角が $+\pi$ から $-\pi$ へ $2\pi$ だけ不連続に飛びます。

<figure class="problem-figure" markdown>
![対数の主値における負の実軸の分岐切断と偏角の跳びの図](../../assets/figures/complex-analysis/01_000-t2-light.svg#only-light)
![対数の主値における負の実軸の分岐切断と偏角の跳びの図](../../assets/figures/complex-analysis/01_000-t2-dark.svg#only-dark)
</figure>

このように一価な正則関数として扱うために複素平面に入れる切れ目を**分岐切断**といい，切り口の端にある点 $z = 0$ を**分岐点**と呼びます。べき関数 $z^\alpha$ や $a^z$ も対数関数を通して次のように定義されるため，指数 $\alpha$ が整数でないときは同じように分岐点と分岐切断が生じます。

$$
z^\alpha = \exp(\alpha \log z)
$$

<div class="textbook-problems" markdown>
- [指数・対数・べき関数と分枝](01_050.md)
</div>

これで複素数の基礎と正則関数の局所的な性質がそろいました。次の第2章では，複素平面上の曲線に沿った積分と，正則関数が満たす驚くべき大域的定理を学びます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第2章 複素積分の基本事項【複素関数】](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 複素関数の応用の基本事項【複素関数】](../05/00_textbook.md){ .related__link }</li>
<li markdown>[保存場の判定とポテンシャル【ベクトル解析】](../../09vector_analysis/02/02_060.md){ .related__link }</li>
</ul>
</section>
