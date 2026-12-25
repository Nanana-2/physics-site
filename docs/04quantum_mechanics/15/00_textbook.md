---
type: textbook
---

# 相対論的量子力学の基本事項

第1章から第14章までは，光速 $c$ に比べて十分ゆっくり動く粒子を非相対論的なシュレーディンガー方程式で扱ってきました。そこではエネルギーが $E = \dfrac{\boldsymbol{p}^2}{2m}$ の形をしているため，時間について1階・空間について2階という非対称な微分方程式になっています。

しかし粒子の速さが光速に近づくと，時間と空間を対等に扱う特殊相対性理論に合わせて，$E^2 = \boldsymbol{p}^2 c^2 + m^2 c^4$ を満たす波動方程式が必要になります。さらに静止エネルギー $mc^2$ を超えるような高エネルギーでは粒子が新しく生まれたり消えたりするため，1粒子の波動関数だけを考える枠組みそのものが成り立たなくなります。

この章では**クライン・ゴルドン方程式**と**ディラック方程式**を順番に調べ，相対論と量子力学を組み合わせるだけで粒子の**スピン $1/2$** や反粒子，$g$ 因子 $g_s = 2$，そして質量ゼロの極限での**ヘリシティ**が現れることを見ます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 波動関数とシュレーディンガー方程式](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第7章 スピンと2準位系](../07/00_textbook.md){ .related__link }</li>
<li markdown>[第9章 電磁場中の荷電粒子](../09/00_textbook.md){ .related__link }</li>
</ul>
</section>

## クライン・ゴルドン方程式と保存流の符号

相対論のエネルギーと運動量の関係式 $E^2 = \boldsymbol{p}^2 c^2 + m^2 c^4$ に，おなじみの置き換え $E \to i\hbar\dfrac{\partial}{\partial t}$，$\boldsymbol{p} \to -i\hbar\boldsymbol{\nabla}$ を代入すると，ダランベール演算子 $\Box = \dfrac{1}{c^2}\dfrac{\partial^2}{\partial t^2} - \boldsymbol{\nabla}^2$ を用いた**クライン・ゴルドン方程式**が得られます。

$$
\left[\Box + \left(\frac{mc}{\hbar}\right)^2\right]\psi(\boldsymbol{r}, t) = 0
$$

これで時間と空間が同じ2階微分でそろいました。ところが第1章と同じように連続の式 $\dfrac{\partial\rho}{\partial t} + \boldsymbol{\nabla}\cdot\boldsymbol{j} = 0$ をつくってみると，時間について2階微分であることが影響して，保存密度 $\rho$ の中に波動関数の時間微分が残ってしまいます。

$$
\rho = \frac{i\hbar}{2mc^2}\left(\psi^*\frac{\partial\psi}{\partial t} - \psi\frac{\partial\psi^*}{\partial t}\right)
$$

ここに平面波 $\psi \propto e^{i(\boldsymbol{p}\cdot\boldsymbol{r} - Et)/\hbar}$ を代入すると $\rho = \dfrac{E}{mc^2}|\psi|^2$ になります。相対論の分散関係が許す負エネルギー解 $E = -\sqrt{\boldsymbol{p}^2 c^2 + m^2 c^4}$ では **$\rho < 0$** になりますし，2階微分方程式なので初期時刻に $\psi$ と $\partial_t\psi$ を勝手に選べば $\rho$ を自由に負にできます。したがって $\rho$ を1粒子の確率密度としてそのまま使うことができません。

<figure class="problem-figure" markdown>
![相対論的エネルギー分散関係における正エネルギー枝と負エネルギー枝の比較](../../assets/figures/quantum-mechanics/15_000-t1-light.svg#only-light)
![相対論的エネルギー分散関係における正エネルギー枝と負エネルギー枝の比較](../../assets/figures/quantum-mechanics/15_000-t1-dark.svg#only-dark)
</figure>

第16章の場の量子論では，この $\rho$ を粒子と反粒子が運ぶ**電荷密度**として解釈し直し，スピン $0$ の相対論的粒子を表す方程式として使います。

<div class="textbook-problems" markdown>
- [クライン・ゴルドン方程式](15_010.md)
- [クライン・ゴルドン方程式の保存流](15_020.md)
</div>

## ディラック方程式とスピン 1/2

確率密度をつねに非負の $\Psi^\dagger\Psi \ge 0$ に保つには，シュレーディンガー方程式と同じく時間について1階の微分方程式をつくる必要があります。そこでディラックは，時間と空間の対称性から空間微分についても1階の方程式を考えました。

$$
i\hbar\frac{\partial\Psi}{\partial t} = \left(c\sum_{j=x,y,z}\alpha_j\hat{p}_j + \beta mc^2\right)\Psi
$$

この1階の方程式が相対論のエネルギー関係を満たすには，両辺をもう1回時間微分して得られる2階微分の式がクライン・ゴルドン方程式に一致しなければなりません。そのためには係数 $\alpha_x, \alpha_y, \alpha_z, \beta$ の2乗を $1$ に保ちつつ，異なるものどうしの交差項を消す必要があります。普通の数ではそんなことは不可能ですが，**互いに反交換するエルミート行列**にすれば実現できます。

$$
\begin{aligned}
\alpha_i^2 = \beta^2 &= 1 \\
\alpha_i\alpha_j + \alpha_j\alpha_i &= 0 \quad (i \neq j) \\
\alpha_i\beta + \beta\alpha_i &= 0
\end{aligned}
$$

$2\times 2$ 行列では反交換する独立なエルミート行列がパウリ行列 $\sigma_x, \sigma_y, \sigma_z$ の3個しかないため，4個目の $\beta$ を加えるには最小でも **$4\times 4$ 行列** にしなければなりません。つまり波動関数 $\Psi$ は自動的に4つの成分をもつ**4成分スピノル**になります。

<div class="tb-box" data-title="ディラック方程式と静止系の解" markdown>
$$
\begin{aligned}
i\hbar\frac{\partial\Psi}{\partial t} &= \left(c\boldsymbol{\alpha}\cdot\hat{\boldsymbol{p}} + \beta mc^2\right)\Psi \\
\beta\Psi_0 &= \frac{E}{mc^2}\Psi_0
\end{aligned}
$$

静止系 $\hat{\boldsymbol{p}} = \boldsymbol{0}$ では固有値 $E = +mc^2$ と $E = -mc^2$ がそれぞれ2重に縮退します。
</div>

標準表現 $\beta = \mathrm{diag}(+1, +1, -1, -1)$ をとって静止系 $\hat{\boldsymbol{p}} = \boldsymbol{0}$ の解を調べると，正エネルギー $E = +mc^2$ に2つ，負エネルギー $E = -mc^2$ に2つの独立な成分が並びます。

<figure class="problem-figure" markdown>
![静止系におけるディラック方程式の4つの解と2mc^2のエネルギーギャップ](../../assets/figures/quantum-mechanics/15_000-t2-light.svg#only-light)
![静止系におけるディラック方程式の4つの解と2mc^2のエネルギーギャップ](../../assets/figures/quantum-mechanics/15_000-t2-dark.svg#only-dark)
</figure>

相対論と量子力学の要請だけで自然と2重に縮退した正エネルギー解が電子の**スピン $1/2$** にあたり，負エネルギー側の2成分が陽電子のような**反粒子**にあたります。

<div class="textbook-problems" markdown>
- [ディラック方程式の導入](15_030.md)
- [ディラック方程式とスピン](15_040.md)
</div>

## 非相対論極限と質量ゼロのワイル方程式

ディラック方程式が非相対論の量子力学とどうつながるかを見るため，粒子の速さが光速よりずっと小さい極限をとってみます。電磁場 $(\phi, \boldsymbol{A})$ の中で最小結合 $\boldsymbol{\Pi} = \hat{\boldsymbol{p}} - q\boldsymbol{A}$ を入れ，4成分スピノルから静止エネルギーの振動 $e^{-imc^2 t/\hbar}$ をくくり出して上位2成分 $\psi$ と下位2成分 $\chi$ に分けます。

運動エネルギーや $q\phi$ が $2mc^2$ より十分小さい極限では，下位成分が $\chi \simeq \dfrac{1}{2mc}(\boldsymbol{\sigma}\cdot\boldsymbol{\Pi})\psi$ と小さくなり，上位成分は次の式に従います。

$$
i\hbar\frac{\partial\psi}{\partial t} = \left[\frac{1}{2m}(\boldsymbol{\sigma}\cdot\boldsymbol{\Pi})^2 + q\phi\right]\psi
$$

パウリ行列の積公式から $(\boldsymbol{\sigma}\cdot\boldsymbol{\Pi})^2 = \boldsymbol{\Pi}^2 I + i\boldsymbol{\sigma}\cdot(\boldsymbol{\Pi}\times\boldsymbol{\Pi})$ と展開すると，$\hat{\boldsymbol{p}}$ と $\boldsymbol{A}$ が交換しないことから $\hat{\boldsymbol{p}}\times\boldsymbol{A} + \boldsymbol{A}\times\hat{\boldsymbol{p}} = -i\hbar\boldsymbol{B}$ が残ります。

その結果，上位2成分 $\psi$ は磁場とスピンの結合を最初から含んだ**パウリ方程式**を満たします。スピン演算子 $\hat{\boldsymbol{S}} = \dfrac{\hbar}{2}\boldsymbol{\sigma}$ で書き直すと磁場項は $-\dfrac{q}{m}\hat{\boldsymbol{S}}\cdot\boldsymbol{B}$ となり，非相対論では実験に合わせて手で入れるしかなかった電子の $g$ 因子 **$g_s = 2$** が自動的に導かれます。

<div class="tb-box" data-title="非相対論極限と質量ゼロ極限" markdown>
$$
\begin{aligned}
i\hbar\frac{\partial\psi}{\partial t} &= \left[\frac{1}{2m}(\hat{\boldsymbol{p}} - q\boldsymbol{A})^2 - \frac{q\hbar}{2m}\boldsymbol{\sigma}\cdot\boldsymbol{B} + q\phi\right]\psi \\
i\hbar\frac{\partial\psi_{\mathrm{R},\mathrm{L}}}{\partial t} &= \pm c(\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}})\psi_{\mathrm{R},\mathrm{L}}
\end{aligned}
$$

非相対論極限ではパウリ方程式と $g_s = 2$ になり，質量ゼロ極限では互いに独立な2本のワイル方程式に分かれます。
</div>

一方，質量 $m = 0$ の極限では質量項 $\beta mc^2$ が消えるため，4成分スピノルが独立な2つの2成分スピノル $\psi_{\mathrm{R}}, \psi_{\mathrm{L}}$ に分かれ，それぞれが上の**ワイル方程式**に従います。

質量ゼロの粒子はつねに光速 $c$ で飛ぶため静止系をとることができず，外部の $z$ 軸でスピンを測る代わりに，粒子自身の進行方向 $\hat{\boldsymbol{p}}_{\mathrm{unit}} = \dfrac{\boldsymbol{p}}{|\boldsymbol{p}|}$ へのスピン射影である**ヘリシティ** $h = \dfrac{1}{2}\boldsymbol{\sigma}\cdot\hat{\boldsymbol{p}}_{\mathrm{unit}}$ で状態を分けます。平面波を入れると，右巻き成分 $\psi_{\mathrm{R}}$ は $h = +\dfrac{1}{2}$，左巻き成分 $\psi_{\mathrm{L}}$ は $h = -\dfrac{1}{2}$ の固有状態になります。

<figure class="problem-figure" markdown>
![ワイル粒子における右巻き成分と左巻き成分の運動量とスピンの向き](../../assets/figures/quantum-mechanics/15_000-t3-light.svg#only-light)
![ワイル粒子における右巻き成分と左巻き成分の運動量とスピンの向き](../../assets/figures/quantum-mechanics/15_000-t3-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [ディラック方程式の非相対論極限](15_050.md)
- [ワイル方程式](15_060.md)
</div>

これで1粒子の相対論的な波動方程式が一通り見えましたが，負エネルギー解や粒子の生成・消滅を矛盾なく扱うには粒子1個の波動関数という考え方を手放す必要があります。最後の第16章では，空間に広がる**場**そのものを量子化する**場の量子論**の入口へ進みます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第16章 場の量子論入口](../16/00_textbook.md){ .related__link }</li>
<li markdown>[第7章 スピンと2準位系](../07/00_textbook.md){ .related__link }</li>
<li markdown>[第9章 電磁場中の荷電粒子](../09/00_textbook.md){ .related__link }</li>
</ul>
</section>
