---
type: textbook
---

# ファラデーの法則と電磁誘導の基本事項

第4章までは時間変化しない静電場と静磁場を別々に扱ってきました。しかし磁場が時間変化したり回路が磁場中を動いたりすると，電場と磁場は互いに影響し合いながら新たに**誘導起電力**を生み出します。

この章では，**ファラデーの電磁誘導の法則**を運動による起電力と**誘導電場**の2つの仕組みから理解します。さらに自己誘導と相互誘導，複素数を用いた交流回路の解法までまとめます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第4章 定常電流と静磁場](../04/00_textbook.md){ .related__link }</li>
<li markdown>[1階線形微分方程式【微分方程式】](../../08differential_equations/01/01_030.md){ .related__link }</li>
<li markdown>[複素数を用いた解法【微分方程式】](../../08differential_equations/02/02_010.md){ .related__link }</li>
</ul>
</section>

## ファラデーの法則と誘導起電力

面 $S$ を貫く磁束を面積分 $\Phi_B = \int_S \boldsymbol{B}\cdot\mathrm{d}\boldsymbol{S}$ と定義します。閉じた回路 $C$ を貫く磁束 $\Phi_B$ が時間とともに変化すると，その変化を妨げる向きに誘導起電力 $\mathcal{E} = -\dfrac{\mathrm{d}\Phi_B}{\mathrm{d}t}$ が生じます。

この関係が**ファラデーの電磁誘導の法則**であり，変化を妨げる向きの法則を**レンツの法則**といいます。起電力 $\mathcal{E}$ が生じる仕組みは大きく2つに分けて理解すると見通しがよくなります。

1つ目は，一定の磁場 $\boldsymbol{B}$ の中を導線や導体棒が速度 $\boldsymbol{v}$ で動く場合です。導体内の自由電子がローレンツ力 $q\boldsymbol{v}\times\boldsymbol{B}$ を受けて押し動かされることが起電力の正体です。

たとえば一様な磁場 $B$ に垂直な平面上で，間隔 $\ell$ の平行レール上の導体棒を速さ $v$ で動かすと，棒の両端に $\mathcal{E} = B\ell v$ の起電力が生じます。抵抗 $R$ をつないで電流 $I = B\ell v/R$ が流れると，棒には運動を止める向きのローレンツ力 $F = I\ell B$ が働き，失われた運動エネルギーは抵抗のジュール熱 $RI^2$ に変わります。

<figure class="problem-figure" markdown>
![磁場中を運動する導体棒と誘導起電力](../../assets/figures/electromagnetism/06_000-t1-light.svg#only-light)
![磁場中を運動する導体棒と誘導起電力](../../assets/figures/electromagnetism/06_000-t1-dark.svg#only-dark)
</figure>

2つ目は，回路が静止したまま磁場 $\boldsymbol{B}(t)$ 自体が時間変化する場合です。このとき空間には渦を巻く**誘導電場** $\boldsymbol{E}$ が生まれ，閉曲線 $C$ に沿った周回積分が $\oint_C \boldsymbol{E}\cdot\mathrm{d}\boldsymbol{r} = -\dfrac{\mathrm{d}\Phi_B}{\mathrm{d}t}$ を満たします。

ストークスの定理を適用すると微分形 $\nabla\times\boldsymbol{E} = -\dfrac{\partial\boldsymbol{B}}{\partial t}$ が得られます。たとえば円柱領域内の磁場が一様に変化するとき，対称性から同心円に沿った渦巻き状の電場が現れます。

<figure class="problem-figure" markdown>
![時間変化する円柱状磁場がつくる渦巻き状の誘導電場](../../assets/figures/electromagnetism/06_000-t2-light.svg#only-light)
![時間変化する円柱状磁場がつくる渦巻き状の誘導電場](../../assets/figures/electromagnetism/06_000-t2-dark.svg#only-dark)
</figure>

また広い導体板を磁場中で動かしたり変化する磁場にさらしたりすると，導体内部に渦状の**渦電流**が流れます。この電流によるジュール熱の散逸が運動にブレーキをかける現象は電磁ブレーキとして利用されます。

<aside class="rigor-note" data-summary="誘導起電力の2つの要因を統一して見る" markdown>
磁場 $\boldsymbol{B}(\boldsymbol{r}, t)$ が時間変化しながら，閉曲線 $C$ も速度 $\boldsymbol{v}$ で動いている一般的な状況を考えます。

単位電荷に働く力 $\boldsymbol{E} + \boldsymbol{v}\times\boldsymbol{B}$ を $C$ に沿って1周積分した $\mathcal{E} = \oint_C (\boldsymbol{E} + \boldsymbol{v}\times\boldsymbol{B})\cdot\mathrm{d}\boldsymbol{r}$ を計算すると，$\nabla\times\boldsymbol{E} = -\dfrac{\partial\boldsymbol{B}}{\partial t}$ により常に $-\dfrac{\mathrm{d}\Phi_B}{\mathrm{d}t}$ と一致します。
</aside>

<div class="tb-box" data-title="ファラデーの電磁誘導の法則" markdown>
$$
\begin{aligned}
\Phi_B &= \int_S \boldsymbol{B}\cdot\mathrm{d}\boldsymbol{S} \\
\mathcal{E} &= -\frac{\mathrm{d}\Phi_B}{\mathrm{d}t} \\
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

## 自己誘導・相互誘導・交流回路

回路自身に流れる電流 $I$ が変化すると，自分が作る磁束 $\Phi_B = LI$ も変化して自分自身に起電力 $-L\dfrac{\mathrm{d}I}{\mathrm{d}t}$ が生じます。これを**自己誘導**といい，比例定数 $L$ を**自己インダクタンス**といいます。

抵抗 $R$ とコイル $L$ を直列につないだRL回路では，電源を入れると電流は時定数 $\tau = L/R$ で $I_{\mathrm{on}}(t) = \dfrac{V_0}{R}(1 - e^{-t/\tau})$ と立ち上がります。電源を外すとコイルに蓄えられた磁気エネルギーが抵抗で熱になり，電流は $I_{\mathrm{off}}(t) = I_\infty e^{-t/\tau}$ として減衰します。

2つのコイルが近くにあるときは，一方の電流 $I_1$ が他方に磁束 $\Phi_{21} = M I_1$ を通すため，互いの電流変化が起電力を引き起こします。この現象を**相互誘導**といい，比例定数 $M$ を**相互インダクタンス**といいます。

鉄心などで磁束を共有させた変圧器では，巻数比 $N_2/N_1$ に応じて交流の電圧や電流の大きさを変換できます。

角振動数 $\omega$ の交流電源につないだRLC回路では，電圧や電流を複素数 $\tilde{V}e^{i\omega t}$，$\tilde{I}e^{i\omega t}$ の実部で表すと微分が $i\omega$ の掛け算に変わります。すると回路全体の電圧と電流の比を**複素インピーダンス** $Z(\omega) = R + i\left(\omega L - \dfrac{1}{\omega C}\right)$ とおけて，直流と同じように $\tilde{I} = \tilde{V}/Z$ で扱えます。

<div class="tb-box" data-title="自己誘導・相互誘導と複素インピーダンス" markdown>
$$
\begin{aligned}
\mathcal{E} &= -L\frac{\mathrm{d}I}{\mathrm{d}t} \\
\mathcal{E}_2 &= -M\frac{\mathrm{d}I_1}{\mathrm{d}t} \\
Z(\omega) &= R + i\left(\omega L - \frac{1}{\omega C}\right)
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [自己誘導とRL回路](06_040.md)
- [相互誘導と変圧器](06_050.md)
- [交流回路と複素インピーダンス](06_070.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第7章 マクスウェル方程式と電磁波](../07/00_textbook.md){ .related__link }</li>
<li markdown>[東大理物 平成27年度 第3問：電磁誘導とローレンツ力による導体棒の運動【院試過去問】](../../pastexam/todai-ributsu/H27_butsuri_3.md){ .related__link }</li>
</ul>
</section>
