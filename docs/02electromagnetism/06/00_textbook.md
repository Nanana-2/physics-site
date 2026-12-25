---
type: textbook
---

# ファラデーの法則と電磁誘導の基本事項

第4章までは時間変化しない静電場と静磁場を別々に扱ってきました。しかし磁場が時間変化したり回路が磁場中を動いたりすると，電場と磁場が互いに影響し合って**誘導起電力**を生み出します。

この章では，**ファラデーの電磁誘導の法則**を運動による起電力と**誘導電場**の2つの仕組みから整理します。さらに自己誘導と相互誘導，複素数を用いた交流回路の扱いまでつなげます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第4章 定常電流と静磁場](../04/00_textbook.md){ .related__link }</li>
<li markdown>[1階線形微分方程式【微分方程式】](../../08differential_equations/01/01_030.md){ .related__link }</li>
<li markdown>[複素数を用いた解法【微分方程式】](../../08differential_equations/02/02_010.md){ .related__link }</li>
</ul>
</section>

## ファラデーの法則と運動による起電力

面 $S$ を貫く磁束を $\Phi_B = \displaystyle\int_S \boldsymbol{B}\cdot d\boldsymbol{S}$ と定義します。閉じた回路 $C$ を貫く磁束 $\Phi_B$ が時間変化すると，その変化を妨げる向きに起電力 $\mathcal{E} = -\dfrac{d\Phi_B}{dt}$ が生じます。

これが**ファラデーの電磁誘導の法則**であり，変化を妨げる向きの規則を**レンツの法則**といいます。起電力が生じる1つ目の仕組みは，一定の磁場 $\boldsymbol{B}$ の中を導線や導体棒が速度 $\boldsymbol{v}$ で動く場合です。

このとき導体内の自由電子が受けるローレンツ力 $q\boldsymbol{v} \times \boldsymbol{B}$ が起電力の正体です。一様磁場 $B$ に垂直な平面上で間隔 $\ell$ の平行レール上を導体棒が速さ $v$ で動くと，単位電荷あたりの仕事から $\mathcal{E} = B\ell v$ が生じます。

<figure class="problem-figure" markdown>
![磁場中を運動する導体棒と誘導起電力](../../assets/figures/electromagnetism/06_000-t1-light.svg#only-light)
![磁場中を運動する導体棒と誘導起電力](../../assets/figures/electromagnetism/06_000-t1-dark.svg#only-dark)
</figure>

抵抗 $R$ をつないで電流 $I = \dfrac{B\ell v}{R}$ が流れると，棒には運動を妨げる向きの力 $F = I\ell B$ が働きます。外力が棒を押す仕事率 $Fv = \dfrac{B^2\ell^2 v^2}{R}$ は，そのまま抵抗のジュール熱 $RI^2$ に一致します。

## 誘導電場と渦電流

起電力が生じる2つ目の仕組みは，回路が静止したまま磁場 $\boldsymbol{B}(t)$ 自体が時間変化する場合です。このとき空間には渦を巻く**誘導電場** $\boldsymbol{E}$ が現れ，閉曲線 $C$ に沿った周回積分が $\displaystyle\oint_C \boldsymbol{E}\cdot d\boldsymbol{r} = -\dfrac{d\Phi_B}{dt}$ を満たします。

左辺にストークスの定理を用いると，各点ごとの微分形が得られます。

$$
\nabla \times \boldsymbol{E} = -\frac{\partial\boldsymbol{B}}{\partial t}
$$

静電場ではつねに $\nabla \times \boldsymbol{E} = \boldsymbol{0}$ でしたが，磁場が変化する場では電場にも回転が現れます。円柱領域内の磁場が一様に変化するときは，対称性から同心円に沿った渦巻き状の電場ができます。

<figure class="problem-figure" markdown>
![時間変化する円柱状磁場がつくる渦巻き状の誘導電場](../../assets/figures/electromagnetism/06_000-t2-light.svg#only-light)
![時間変化する円柱状磁場がつくる渦巻き状の誘導電場](../../assets/figures/electromagnetism/06_000-t2-dark.svg#only-dark)
</figure>

広い導体板を磁場中で動かしたり変化する磁場にさらしたりすると，導体内部に渦状の**渦電流**が流れます。この電流によるジュール熱の散逸が運動を弱める現象が電磁ブレーキです。

<aside class="rigor-note" data-summary="誘導起電力の2つの要因を統一して見る" markdown>
磁場 $\boldsymbol{B}(\boldsymbol{r}, t)$ が時間変化しながら，閉曲線 $C$ も速度 $\boldsymbol{v}$ で動いている一般的な場合を考えます。

単位電荷に働く力 $\boldsymbol{E} + \boldsymbol{v} \times \boldsymbol{B}$ を $C$ に沿って1周積分した $\mathcal{E} = \displaystyle\oint_C (\boldsymbol{E} + \boldsymbol{v} \times \boldsymbol{B})\cdot d\boldsymbol{r}$ を計算すると，$\nabla \times \boldsymbol{E} = -\dfrac{\partial\boldsymbol{B}}{\partial t}$ によりつねに $-\dfrac{d\Phi_B}{dt}$ と一致します。
</aside>

<div class="tb-box" data-title="ファラデーの電磁誘導の法則" markdown>
$$
\begin{aligned}
\Phi_B &= \int_S \boldsymbol{B}\cdot d\boldsymbol{S} \\
\mathcal{E} &= -\frac{d\Phi_B}{dt} \\
\nabla\times\boldsymbol{E} &= -\frac{\partial\boldsymbol{B}}{\partial t}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [ファラデーの電磁誘導の法則](06_010.md)
- [運動する導体棒の誘導起電力](06_020.md)
- [時間変化する磁場が作る誘導電場](06_030.md)
- [渦電流とエネルギー散逸](06_060.md)
</div>

## 自己誘導・相互誘導と交流回路

回路自身に流れる電流 $I$ が変化すると，自分が作る磁束 $\Phi_B = LI$ も変化して起電力 $-L\dfrac{dI}{dt}$ が生じます。これを**自己誘導**といい，比例定数 $L$ を**自己インダクタンス**といいます。

電圧 $V_0$ の電源，抵抗 $R$，コイル $L$ を直列につないだRL回路では，$L\dfrac{dI}{dt} + RI = V_0$ が成り立ちます。初期条件 $I(0) = 0$ で解くと，時定数 $\tau = \dfrac{L}{R}$ で $I(t) = \dfrac{V_0}{R}(1 - e^{-t/\tau})$ のように立ち上がります。

2つのコイルが近くにあるときは，一方の電流 $I_1$ が他方に磁束 $\Phi_{21} = M I_1$ を通して起電力 $-M\dfrac{dI_1}{dt}$ を生じさせます。これを**相互誘導**といい，比例定数 $M$ を**相互インダクタンス**といいます。

鉄心などで磁束を共有させた変圧器では，巻数比 $\dfrac{N_2}{N_1}$ に応じて交流電圧や電流の大きさを変えることができます。

角振動数 $\omega$ の交流電源につないだRLC直列回路では，電圧や電流を複素数 $\tilde{V}e^{i\omega t}$，$\tilde{I}e^{i\omega t}$ の実部で表します。微分が $i\omega$ の掛け算，積分が $\dfrac{1}{i\omega}$ の掛け算に変わるため，回路方程式は次の形になります。

$$
\left(R + i\omega L + \frac{1}{i\omega C}\right)\tilde{I} = \tilde{V}
$$

ここで $\dfrac{1}{i\omega C} = -\dfrac{i}{\omega C}$ と整理した係数 $Z(\omega) = R + i\left(\omega L - \dfrac{1}{\omega C}\right)$ を**複素インピーダンス**といいます。直流回路のオームの法則と同じように $\tilde{I} = \dfrac{\tilde{V}}{Z(\omega)}$ で扱うことができます。

<div class="tb-box" data-title="自己誘導・相互誘導と複素インピーダンス" markdown>
$$
\begin{aligned}
\mathcal{E} &= -L\frac{dI}{dt} \\
\mathcal{E}_2 &= -M\frac{dI_1}{dt} \\
Z(\omega) &= R + i\left(\omega L - \frac{1}{\omega C}\right)
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [自己誘導とRL回路](06_040.md)
- [相互誘導と変圧器](06_050.md)
- [交流回路と複素インピーダンス](06_070.md)
</div>

これで時間変化する磁場が電場を生む仕組みがそろいました。続く第7章では，逆に時間変化する電場が磁場を生む変位電流を導入してマクスウェル方程式を完成させます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第7章 マクスウェル方程式と電磁波](../07/00_textbook.md){ .related__link }</li>
<li markdown>[東大理物 平成27年度 第3問：電磁誘導とローレンツ力による導体棒の運動【院試過去問】](../../pastexam/todai-ributsu/H27_butsuri_3.md){ .related__link }</li>
</ul>
</section>
