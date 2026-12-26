---
type: textbook
---

# 誘電体と分極の基本事項

ここまでは真空中の導体だけを扱ってきましたが，コンデンサーの極板間にはプラスチックやセラミックなどの絶縁体を入れることがよくあります。電場をかけると内部で微小な電荷の偏りが生じる絶縁体を**誘電体**といいます。

この章では，誘電体内部の電荷の偏りを表す**分極ベクトル**を導入します。さらに束縛電荷を内側へ繰り込んで見通しをよくする**電束密度**と，誘電体を含む系のエネルギーや力を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 導体・静電遮蔽・コンデンサー](../02/00_textbook.md){ .related__link }</li>
<li markdown>[ガウスの発散定理【ベクトル解析】](../../09vector_analysis/05/05_010.md){ .related__link }</li>
</ul>
</section>

## 分極ベクトルと束縛電荷

誘電体の中には自由に動ける電子はありませんが，外部の電場を受けると原子や分子の中で正電荷と負電荷が逆向きにわずかにずれます。その結果，誘電体の中に微小な電気双極子が並びます。

単位体積あたりの電気双極子モーメントの和を**分極ベクトル** $\boldsymbol{P}$ と定義します。一様に分極しているとき，内部では隣り合う双極子の正電荷と負電荷が打ち消し合います。

しかし表面では打ち消す相手がいないため，外向き単位法線 $\boldsymbol{n}$ を用いて $\sigma_b = \boldsymbol{P}\cdot\boldsymbol{n}$ の**表面束縛電荷**が現れます。

<figure class="problem-figure" markdown>
![誘電体の分極と表面に現れる束縛電荷](../../assets/figures/electromagnetism/03_000-t1-light.svg#only-light)
![誘電体の分極と表面に現れる束縛電荷](../../assets/figures/electromagnetism/03_000-t1-dark.svg#only-dark)
</figure>

分極 $\boldsymbol{P}$ が場所によって変化するときは，内部でも打ち消しが不完全になり**体積束縛電荷** $\rho_b = -\nabla\cdot\boldsymbol{P}$ が残ります。

たとえば一様に分極した球は，電荷密度 $+\rho_0$ と $-\rho_0$ の2つの一様帯電球をわずかな変位 $\boldsymbol{d}$ だけずらした重ね合わせとみなすことができます。各球の内部電場は $\dfrac{\rho_0\boldsymbol{r}_\pm}{3\varepsilon_0}$ なので，差をとると内部に一様な電場 $\boldsymbol{E}_{\mathrm{in}} = -\dfrac{\rho_0\boldsymbol{d}}{3\varepsilon_0} = -\dfrac{\boldsymbol{P}}{3\varepsilon_0}$ が生じます。

<aside class="rigor-note" data-summary="表面束縛電荷から体積束縛電荷の式を導く" markdown>
体積 $V$ を囲む誘電体内部の任意の閉曲面 $S$ を考えます。外から $S$ をまたいで内部へ移動した束縛電荷の総量 $Q_b$ は，表面束縛電荷の積分と符号が逆になり $Q_b = -\displaystyle\oint_S \boldsymbol{P}\cdot d\boldsymbol{S}$ です。

右辺にガウスの発散定理を用いると $Q_b = -\displaystyle\int_V \nabla\cdot\boldsymbol{P}\,dV$ になります。

これが体積束縛電荷密度の積分 $\displaystyle\int_V \rho_b\,dV$ に一致するため，$\rho_b = -\nabla\cdot\boldsymbol{P}$ が導かれます。
</aside>

<div class="tb-box" data-title="分極と束縛電荷" markdown>
$$
\begin{aligned}
\rho_b &= -\nabla\cdot\boldsymbol{P} \\
\sigma_b &= \boldsymbol{P}\cdot\boldsymbol{n}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [分極ベクトルと束縛電荷](03_020.md)
- [一様分極した球が作る電場](03_060.md)
</div>

## 電束密度と誘電体中のガウスの法則

誘電体があるときの全電荷密度は，電池などから与える**自由電荷** $\rho_f$ と束縛電荷 $\rho_b$ の和 $\rho = \rho_f + \rho_b$ です。これをガウスの法則 $\nabla\cdot\boldsymbol{E} = \dfrac{\rho}{\varepsilon_0}$ に代入し，$\rho_b = -\nabla\cdot\boldsymbol{P}$ を左辺へ移します。

$$
\nabla\cdot(\varepsilon_0\boldsymbol{E} + \boldsymbol{P}) = \rho_f
$$

そこでかっこ内のベクトルを**電束密度** $\boldsymbol{D} \equiv \varepsilon_0\boldsymbol{E} + \boldsymbol{P}$ と定義します。すると $\nabla\cdot\boldsymbol{D} = \rho_f$ になり，右辺に自由電荷だけが残ります。

両辺を領域 $V$ で積分して発散定理を使うと，誘電体中のガウスの法則 $\displaystyle\oint_S \boldsymbol{D}\cdot d\boldsymbol{S} = Q_f$ が得られます。対称性の高い系では，未知の束縛電荷を求めずに自由電荷 $Q_f$ だけから $\boldsymbol{D}$ を求めることができます。

多くの絶縁体は電場に比例して分極する線形誘電体であり，$\boldsymbol{P} = \varepsilon_0\chi_e\boldsymbol{E}$ と書くことができます。誘電率 $\varepsilon = \varepsilon_0(1 + \chi_e) = \varepsilon_r\varepsilon_0$ を用いると $\boldsymbol{D} = \varepsilon\boldsymbol{E}$ になります。

$\varepsilon_r = \dfrac{\varepsilon}{\varepsilon_0}$ を**比誘電率**といい，ふつうの物質では $1$ より大きくなります。そのため一様な誘電体で満たした空間では，同じ自由電荷がつくる電場やクーロン力は真空中の $\dfrac{1}{\varepsilon_r}$ 倍に弱まります。

<div class="tb-box" data-title="電束密度と誘電体中のガウスの法則" markdown>
$$
\begin{aligned}
\boldsymbol{D} &= \varepsilon_0\boldsymbol{E} + \boldsymbol{P} \\
\nabla\cdot\boldsymbol{D} &= \rho_f \\
\oint_S \boldsymbol{D}\cdot d\boldsymbol{S} &= Q_f \\
\boldsymbol{D} &= \varepsilon\boldsymbol{E} = \varepsilon_r\varepsilon_0\boldsymbol{E}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [誘電体中のクーロン力と電場](03_010.md)
- [電束密度と誘電体中のガウスの法則](03_030.md)
</div>

## 誘電体を含むコンデンサーと誘電体に働く力

真空の静電容量が $C_0$ のコンデンサーを比誘電率 $\varepsilon_r$ の誘電体で満たすと，同じ電荷 $Q$ に対する電位差が $\dfrac{1}{\varepsilon_r}$ 倍になります。そのため静電容量は $C = \varepsilon_r C_0$ へ増えます。

極板間に誘電体板を距離 $x$ だけ差し込むと，誘電体の部分と真空の部分が同じ電位差 $V$ を共有するため，全体の静電容量 $C(x)$ は並列接続の和で求めることができます。

<figure class="problem-figure" markdown>
![コンデンサー極板間に差し込まれた誘電体板](../../assets/figures/electromagnetism/03_000-t2-light.svg#only-light)
![コンデンサー極板間に差し込まれた誘電体板](../../assets/figures/electromagnetism/03_000-t2-dark.svg#only-dark)
</figure>

誘電体に働く力 $F$ は，電池の条件ごとにエネルギーの釣り合いから求めます。電池を切り離して $Q$ を一定に保つなら外からの仕事がないため，静電エネルギーの減少が誘電体の仕事 $F_Q\,dx = -dU$ に等しくなります。

一方，電圧 $V$ の電池につないだまま微小に $dx$ だけ動かすと，電池が $dQ = V\,dC$ を送り出して $dW_B = V^2\,dC$ の仕事をします。これが静電エネルギーの増加 $dU = \dfrac{1}{2}V^2\,dC$ と誘電体の仕事 $F_V\,dx$ の和に等しいため，差をとると $F_V\,dx = +\dfrac{1}{2}V^2\,dC$ になります。

どちらの条件でも $C(x)$ が増える向きに正の力が働くため，$\varepsilon_r > 1$ の誘電体はコンデンサーの奥へ引き込まれます。

<div class="tb-box" data-title="誘電体に働く力" markdown>
$$
\begin{aligned}
F_Q &= -\frac{d}{dx}\left(\frac{Q^2}{2C(x)}\right) \\
F_V &= +\frac{d}{dx}\left(\frac{1}{2}C(x)V^2\right)
\end{aligned}
$$

電荷一定でも電位差一定でも，誘電体は静電容量が大きくなる向きに引き込まれます。
</div>

<div class="textbook-problems" markdown>
- [誘電体を挿入したコンデンサー](03_040.md)
- [誘電体に働く力](03_070.md)
</div>

これで誘電体を含む静電場の見方がそろいました。続く第4章では，電荷が動き出したときに現れる定常電流と静磁場を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第4章 定常電流と静磁場](../04/00_textbook.md){ .related__link }</li>
<li markdown>[媒質中の電磁波【電磁気学】](../07/07_060.md){ .related__link }</li>
<li markdown>[東大理物 令和6年度 第3問：誘電体を含む同軸円筒コンデンサーと力【院試過去問】](../../pastexam/todai-ributsu/R6_3.md){ .related__link }</li>
</ul>
</section>
