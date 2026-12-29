---
type: textbook
---

# 関数の極限と連続の基本事項

第1章では整数 $n$ を大きくする数列の極限を扱いました。物理で時刻や位置をある値に近づけるときには，実数を連続的に動かした**関数の極限**が問題になります。

この章では，基本の極限を土台にして不定形を評価するロピタルの定理を整理します。続いて値が途切れない**連続性**と解の存在を示す中間値の定理を確認し，最後に連続性と微分可能性の境界を見分けられるようにします。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[数列の極限【微積分】](../01/01_010.md){ .related__link }</li>
</ul>
</section>

## 基本の極限とロピタルの定理

関数の極限を計算するときは

$$
\begin{aligned}
\lim_{\theta\to 0} \frac{\sin\theta}{\theta} &= 1 \\
\lim_{t\to 0} (1 + t)^{1/t} &= e
\end{aligned}
$$

の2つの基本の極限に形をそろえるのが出発点になります。

三角関数や指数関数を含む極限では，公式で変形したり変数を置き換えたりすることで，これらの基本形に持ち込めるものが多くあります。

一方，分子と分母がともに $0$ や $\infty$ に向かう不定形では，近づく速さを直接比べなければ極限が決まりません。このとき値の比の代わりに導関数の比をとるのが**ロピタルの定理**です。積や累乗の形をした不定形も，商や対数の形に書き直せば同じ枠組みで扱うことができます。

<div class="tb-box" data-title="ロピタルの定理" markdown>
$x \to a$ で $f(x)$ と $g(x)$ がともに $0$ または $\pm\infty$ に近づき，$a$ の近くで $g'(x) \neq 0$ とする。右辺の極限が存在するとき

$$
\lim_{x\to a} \frac{f(x)}{g(x)} = \lim_{x\to a} \frac{f'(x)}{g'(x)}
$$

が成り立ちます。

</div>

<aside class="rigor-note" data-summary="ロピタルの定理を使うときの注意" markdown>
ロピタルの定理が成り立つのは，右辺の極限が有限の値または $\pm\infty$ に定まる場合に限られます。また不定形でない式に使うと誤った値になるため，使う前に分母と分子がともに $0$ または $\pm\infty$ に向かうことを必ず確かめます。
</aside>

<div class="textbook-problems" markdown>
- [基本的な関数の極限](02_010.md)
- [ロピタルの定理](02_020.md)
</div>

## 連続性と中間値の定理

関数 $f(x)$ が $x = a$ で**連続**であるとは，左右からの極限が一致して関数の値 $f(a)$ に等しいことをいいます。

$$
\lim_{x\to a} f(x) = f(a)
$$

点 $x = a$ の近くでグラフが飛び跳ねたり穴が空いたりせず，1本の線としてつながっている状態です。閉区間 $[a, b]$ で連続な関数では，値が途切れずに動くことから**中間値の定理**が成り立ちます。両端で $f(a)$ と $f(b)$ の符号が異なれば，間に必ず $f(c) = 0$ となる点 $c$ が存在します。

<figure class="problem-figure" markdown>
![中間値の定理と二分法による解の探索](../../assets/figures/calculus/02_000-t1-light.svg#only-light)
![中間値の定理と二分法による解の探索](../../assets/figures/calculus/02_000-t1-dark.svg#only-dark)
</figure>

上の図のように，区間の中点 $m$ で符号を調べて解を含む側の半分を選び続ける方法を**二分法**といいます。1回の操作で区間の幅が半分になるため，解の式を陽に書けない方程式でも，必要な精度まで数値的に解を絞り込むことができます。

<div class="textbook-problems" markdown>
- [連続関数と中間値の定理](02_030.md)
</div>

## 連続性と微分可能性の違い

グラフがつながっている連続性に対して，グラフに角がなく接線を1本だけ引ける性質が**微分可能性**です。$x = a$ で微分可能であるとは，差分商の極限が有限の値として存在することをいいます。

$$
f'(a) = \lim_{h\to 0} \frac{f(a + h) - f(a)}{h}
$$

微分可能であれば必ず連続になりますが，連続であっても微分できない関数があります。グラフに尖った角があり左右から近づいた傾きが一致しない場合だけでなく，原点付近で激しく振動して傾きが定まらない場合も微分できません。

<figure class="problem-figure" markdown>
![x sin(1/x) と x^2 sin(1/x) の原点付近の振動の比較](../../assets/figures/calculus/02_000-t2-light.svg#only-light)
![x sin(1/x) と x^2 sin(1/x) の原点付近の振動の比較](../../assets/figures/calculus/02_000-t2-dark.svg#only-dark)
</figure>

上の図のように，振動の振幅を $x$ の1次で挟むと，原点との間の平均変化率が振動したまま定まりません。これに対し $x^2$ で挟むと，原点に近づくにつれて平均変化率まで $0$ に押しつぶされ，微分係数が存在します。

<div class="tb-box" data-title="連続性と微分可能性の判定" markdown>
- **連続性**：右極限と左極限がともに $f(a)$ に一致するとき $x = a$ で連続です。
- **微分可能性**：右微分係数 $f'_+(a)$ と左微分係数 $f'_-(a)$ がともに存在して一致するとき $x = a$ で微分可能です。
</div>

<div class="textbook-problems" markdown>
- [微分可能性と連続性](02_040.md)
</div>

関数の極限と連続性・微分可能性の条件が整理できたので，次の第3章では微分を使って関数の性質を調べ，物理で多用する近似式を組み立てる方法へ進みます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第3章 微分とその応用の基本事項【微積分】](../03/00_textbook.md){ .related__link }</li>
<li markdown>[古典極限と等分配則【統計力学】](../../05statistical_mechanics/03/03_070.md){ .related__link }</li>
<li markdown>[ポテンシャルの展開と安定平衡【力学】](../../01mechanics/03/03_070.md){ .related__link }</li>
</ul>
</section>
