---
type: textbook
---

# 2階線形常微分方程式の基本事項

力学の単振動や減衰振動，電磁気の電気回路など，物理の方程式には2階微分を含む形が繰り返し現れます。中でも次の形の**2階線形常微分方程式**は，計算の手順がほぼ決まっており，解の構造もきれいに整理できます。

$$
y'' + p(x)y' + q(x)y = r(x)
$$

右辺の $r(x)$ が $0$ のときを**同次方程式**，$0$ でないときを**非同次方程式**といいます。線形性があるため，同次方程式の基本解を2つ見つけ，非同次方程式の特解を1つ足すだけで一般解がすべて表せます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[1階線形微分方程式【微分方程式】](../01/01_030.md){ .related__link }</li>
<li markdown>[一次独立と基底【線形代数】](../../07linear_algebra/01/01_010.md){ .related__link }</li>
</ul>
</section>

## 定数係数の同次方程式

物理で最もよく出てくるのは，係数 $a$，$b$ が定数の同次方程式です。

$$
y'' + ay' + by = 0
$$

微分しても形が変わらない関数 $y = e^{\lambda x}$ を試してみます。代入して $e^{\lambda x} \neq 0$ で割ると，$\lambda$ についての2次方程式である**特性方程式**が得られます。

$$
\lambda^2 + a\lambda + b = 0
$$

この2次方程式の解 $\lambda_1$，$\lambda_2$ の様子によって，解の形は3通りに決まります。

- $\lambda_1 \neq \lambda_2$（異なる2実解）：$y = C_1 e^{\lambda_1 x} + C_2 e^{\lambda_2 x}$
- $\lambda_1 = \lambda_2 = \lambda_0$（重解）：$y = (C_1 + C_2 x)e^{\lambda_0 x}$
- $\lambda = \alpha \pm i\beta$（複素解）：$y = e^{\alpha x}(C_1\cos\beta x + C_2\sin\beta x)$

2つの解 $y_1, y_2$ が定数倍の関係になく本当に独立であるかどうかは，**ロンスキアン** $W(x) = y_1 y_2' - y_1' y_2$ が $0$ でないことで確かめられます。重解のときに $x e^{\lambda_0 x}$ が現れるのも，これによって1次独立な2本目の解を補うためです。

また，$x^2 y'' + axy' + by = 0$ の形の**オイラー型方程式**は，$x > 0$ で変数変換 $x = e^t$ を行うと定数係数の形に直せます。

<div class="tb-box" data-title="定数係数同次方程式の一般解" markdown>
特性方程式 $\lambda^2 + a\lambda + b = 0$ の解に応じて次の形になります。

$$
\begin{aligned}
\lambda_1 \neq \lambda_2 &: \quad y = C_1 e^{\lambda_1 x} + C_2 e^{\lambda_2 x} \\
\lambda_1 = \lambda_2 = \lambda_0 &: \quad y = (C_1 + C_2 x)e^{\lambda_0 x} \\
\lambda = \alpha \pm i\beta &: \quad y = e^{\alpha x}(C_1\cos\beta x + C_2\sin\beta x)
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [定数係数の同次方程式](02_010.md)
- [ロンスキアンと解の一次独立性](02_040.md)
- [オイラー型方程式](02_050.md)
</div>

## 非同次方程式と共振

外力や電源が加わると，右辺に $r(x) \neq 0$ がついた非同次方程式になります。

$$
y'' + p(x)y' + q(x)y = r(x)
$$

線形方程式では，対応する同次方程式の一般解 $y_{\mathrm{h}}$ に，この方程式を満たす何でもよい1つの解である**特解** $y_{\mathrm{p}}$ を足した $y = y_{\mathrm{h}} + y_{\mathrm{p}}$ が一般解になります。特解を見つける方法は主に2つあります。

1. **未定係数法**: $r(x)$ が多項式・指数関数・三角関数のときは，特解も同じ形の関数に未定の係数を付けて代入し，係数を比較して求めます。
2. **定数変化法**: $y_{\mathrm{h}} = C_1 y_1 + C_2 y_2$ の定数 $C_1, C_2$ を関数 $u_1(x), u_2(x)$ に置き換えて代入する方法です。$r(x)$ がどんな形の関数でも適用できます。

ここで注意が必要なのが，外力 $r(x)$ の振動数が同次方程式の固有振動数と一致するときです。未定係数法で同じ形の関数を仮定すると左辺が $0$ になってしまい，特解が見つかりません。このときは $x$ を1つ掛けた形を試す必要があり，物理ではこれが時間とともに振幅が増大する**共振**に対応します。

<aside class="rigor-note" data-summary="定数変化法の連立方程式の立て方を確認する" markdown>
特解を $y_{\mathrm{p}} = u_1(x)y_1(x) + u_2(x)y_2(x)$ とおき，未知関数が2つある自由度を使って $u_1' y_1 + u_2' y_2 = 0$ という条件を課します。すると1階微分に $u_1', u_2'$ が残らず，2階微分を代入したときに次の連立1次方程式が得られます。

$$
\begin{aligned}
u_1' y_1 + u_2' y_2 &= 0 \\
u_1' y_1' + u_2' y_2' &= r(x)
\end{aligned}
$$

ロンスキアン $W = y_1 y_2' - y_1' y_2 \neq 0$ を使って解けば，$u_1'$ と $u_2'$ が求まり，あとは積分するだけで特解が得られます。
</aside>

<div class="tb-box" data-title="非同次方程式の一般解" markdown>
一般解は同次一般解 $y_{\mathrm{h}}$ と特解 $y_{\mathrm{p}}$ の和で表せます。

$$
y(x) = y_{\mathrm{h}}(x) + y_{\mathrm{p}}(x)
$$
</div>

<div class="textbook-problems" markdown>
- [未定係数法](02_020.md)
- [定数変化法](02_030.md)
- [共振](02_060.md)
</div>

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[単振動の基本【力学】](../../01mechanics/05/05_010.md){ .related__link }</li>
<li markdown>[減衰振動の分類【力学】](../../01mechanics/05/05_040.md){ .related__link }</li>
<li markdown>[強制振動と共鳴【力学】](../../01mechanics/05/05_060.md){ .related__link }</li>
</ul>
</section>
