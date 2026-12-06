---
type: textbook
---

# 誘電体と分極の基本事項

ここまでは真空中の導体だけを扱ってきましたが，コンデンサーの極板間にはプラスチックやセラミックなどの絶縁体を入れるのがふつうです。電場をかけると内部で微小な電荷の偏りが生じる絶縁体を**誘電体**といいます。

この章では，誘電体内部の電荷の偏りを表す**分極ベクトル**を導入します。さらに，複雑な束縛電荷を隠して見通しをよくする**電束密度**と，誘電体を含むコンデンサーのエネルギー変化や力を見ていきます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 導体・静電遮蔽・コンデンサー](../02/00_textbook.md){ .related__link }</li>
<li markdown>[ガウスの発散定理【ベクトル解析】](../../09vector_analysis/05/05_010.md){ .related__link }</li>
</ul>
</section>

## 分極ベクトルと束縛電荷

誘電体の中には自由に動ける電子はありませんが，外部の電場を受けると原子や分子の中で正電荷と負電荷がわずかに逆向きへずれます。このずれによって，誘電体のあちこちに微小な電気双極子が並びます。

単位体積あたりの電気双極子モーメントの和を**分極ベクトル** $\boldsymbol{P}$ と定義します。誘電体が一様に分極しているとき，内部では隣り合う双極子の正電荷と負電荷が打ち消し合います。

しかし誘電体の表面では打ち消す相手がいなくなるため，正味の電荷が表面に現れます。これが**表面束縛電荷**であり，外向き単位法線 $\boldsymbol{n}$ を用いて $\sigma_b = \boldsymbol{P}\cdot\boldsymbol{n}$ と表せます。

<figure class="problem-figure" markdown>
![誘電体の分極と表面に現れる束縛電荷](../../assets/figures/electromagnetism/03_000-t1-light.svg#only-light)
![誘電体の分極と表面に現れる束縛電荷](../../assets/figures/electromagnetism/03_000-t1-dark.svg#only-dark)
</figure>

もし分極 $\boldsymbol{P}$ が場所によって変化すると，内部でも隣との打ち消しが完全でなくなり**体積束縛電荷** $\rho_b = -\nabla\cdot\boldsymbol{P}$ が残ります。たとえば一様に分極した球は，わずかにずらした正負の一様帯電球の重ね合わせとみなせます。

その結果，球の表面には $\sigma_b = P\cos\theta$ の束縛電荷が現れ，球の内部には分極と逆向きの一定電場 $\boldsymbol{E}_{\mathrm{in}} = -\dfrac{\boldsymbol{P}}{3\varepsilon_0}$ が生じます。

<aside class="rigor-note" data-summary="表面束縛電荷から体積束縛電荷の式を導く" markdown>
体積 $V$ を囲む誘電体内部の任意の閉曲面 $S$ を考えます。外から $S$ をまたいで内部へ移動した束縛電荷の総量 $Q_b$ は，表面束縛電荷の積分と符号が逆になり $Q_b = -\oint_S \boldsymbol{P}\cdot\mathrm{d}\boldsymbol{S}$ です。

右辺にガウスの発散定理を適用すると $Q_b = -\int_V \nabla\cdot\boldsymbol{P}\,\mathrm{d}V$ となります。

これが体積束縛電荷密度の積分 $\int_V \rho_b\,\mathrm{d}V$ に一致することから，$\rho_b = -\nabla\cdot\boldsymbol{P}$ が導かれます。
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

誘電体があるときの全電荷密度は，電池などから与えた制御しやすい**自由電荷** $\rho_f$ と，分極によって現れた束縛電荷 $\rho_b$ の和 $\rho = \rho_f + \rho_b$ です。これをガウスの法則 $\nabla\cdot\boldsymbol{E} = \rho/\varepsilon_0$ に代入し，$\rho_b = -\nabla\cdot\boldsymbol{P}$ を左辺へ移項します。

$$
\nabla\cdot\left(\varepsilon_0\boldsymbol{E} + \boldsymbol{P}\right) = \rho_f
$$

そこでかっこ内のベクトルを**電束密度** $\boldsymbol{D} \equiv \varepsilon_0\boldsymbol{E} + \boldsymbol{P}$ と定義します。すると $\nabla\cdot\boldsymbol{D} = \rho_f$ となり，右辺に自由電荷だけが残るすっきりした形になります。

両辺を閉曲面 $S$ の内部で積分すれば，誘電体中のガウスの法則 $\oint_S \boldsymbol{D}\cdot\mathrm{d}\boldsymbol{S} = Q_f$ が得られます。未知の束縛電荷を気にせず自由電荷 $Q_f$ だけから $\boldsymbol{D}$ を決められるのが最大の利点です。

多くの絶縁体は電場に比例して分極する線形誘電体であり，$\boldsymbol{P} = \varepsilon_0\chi_e\boldsymbol{E}$ と書けます。このとき誘電率 $\varepsilon = \varepsilon_0(1 + \chi_e) = \varepsilon_r\varepsilon_0$ を用いて $\boldsymbol{D} = \varepsilon\boldsymbol{E}$ となります。

$\varepsilon_r = \varepsilon/\varepsilon_0$ は**比誘電率**と呼ばれ，通常の物質では $1$ より大きくなります。そのため一様な誘電体で空間を満たすと，同じ自由電荷がつくる電場やクーロン力は真空中の $\dfrac{1}{\varepsilon_r}$ 倍に弱まります。

<div class="tb-box" data-title="電束密度と誘電体中のガウスの法則" markdown>
$$
\begin{aligned}
\boldsymbol{D} &= \varepsilon_0\boldsymbol{E} + \boldsymbol{P} \\
\nabla\cdot\boldsymbol{D} &= \rho_f \\
\oint_S \boldsymbol{D}\cdot\mathrm{d}\boldsymbol{S} &= Q_f \\
\boldsymbol{D} &= \varepsilon\boldsymbol{E} = \varepsilon_r\varepsilon_0\boldsymbol{E}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [誘電体中のクーロン力と電場](03_010.md)
- [電束密度と誘電体中のガウスの法則](03_030.md)
</div>

## 誘電体を含むコンデンサーと誘電体に働く力

真空のときの静電容量が $C_0$ のコンデンサーの極板間を比誘電率 $\varepsilon_r$ の誘電体で満たすと，同じ電荷 $Q$ に対して電位差が $1/\varepsilon_r$ 倍になるため，静電容量は $C = \varepsilon_r C_0$ へ増えます。

ここで極板の間の誘電体板を距離 $x$ だけ差し込む場合を考えます。誘電体が入っている部分と真空の部分はどちらも同じ電位差 $V$ を共有するため，2つのコンデンサーの並列接続として全体の容量 $C(x)$ を求められます。

<figure class="problem-figure" markdown>
![コンデンサー極板間に差し込まれた誘電体板](../../assets/figures/electromagnetism/03_000-t2-light.svg#only-light)
![コンデンサー極板間に差し込まれた誘電体板](../../assets/figures/electromagnetism/03_000-t2-dark.svg#only-dark)
</figure>

誘電体が差し込まれるときに働く力 $F$ を求めるときは，第2章と同じく電池の条件に注意します。電池を切り離して電荷 $Q$ を一定に保つなら，外からの仕事がないので力 $F_Q$ は静電エネルギー $U = \dfrac{Q^2}{2C(x)}$ の減少率 $-\dfrac{\mathrm{d}U}{\mathrm{d}x}$ に等しくなります。

一方，電圧 $V$ の電池につないだままにすると，容量の変化 $\mathrm{d}C$ に伴って電池が電荷 $\mathrm{d}Q = V\,\mathrm{d}C$ を送り込み，電池が $\mathrm{d}W_{\text{電池}} = V^2\,\mathrm{d}C$ の仕事をします。その半分が静電エネルギーの増加 $\mathrm{d}U = \dfrac{1}{2}V^2\,\mathrm{d}C$ に使われ，残りの半分が誘電体を動かす仕事 $F_V\,\mathrm{d}x$ になります。

どちらの条件でも，$x$ が増えると静電容量 $C(x)$ が増えるため力は正になります。すなわち $\varepsilon_r > 1$ の誘電体はコンデンサーの奥へ引き込まれます。

<div class="tb-box" data-title="誘電体に働く力" markdown>
$$
\begin{aligned}
F_Q &= -\frac{\mathrm{d}}{\mathrm{d}x}\left(\frac{Q^2}{2C(x)}\right) \\
F_V &= +\frac{\mathrm{d}}{\mathrm{d}x}\left(\frac{1}{2}C(x)V^2\right)
\end{aligned}
$$

電荷一定のときも電位差一定のときも，誘電体は静電容量が大きくなる向きに引き込まれます。
</div>

<div class="textbook-problems" markdown>
- [誘電体を挿入したコンデンサー](03_040.md)
- [誘電体に働く力](03_070.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第4章 定常電流と静磁場](../04/00_textbook.md){ .related__link }</li>
<li markdown>[媒質中の電磁波【電磁気学】](../07/07_060.md){ .related__link }</li>
<li markdown>[東大理物 令和6年度 第3問：誘電体を含む同軸円筒コンデンサーと力【院試過去問】](../../pastexam/todai-ributsu/R6_3.md){ .related__link }</li>
</ul>
</section>
