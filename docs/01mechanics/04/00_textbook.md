---
type: textbook
---

# 運動量・力積・衝突の基本事項

衝突や分裂のようにごく短い時間だけ大きな力が働く場面では，力 $\boldsymbol{F}(t)$ の詳しい時間変化を測ることは難しいのがふつうです。また2つの物体がぶつかって音や熱が出ると，力学的エネルギーも保存しません。

それでも作用・反作用の法則によって内力は必ず打ち消し合うため，外力が働かなければ系全体の**運動量**はいつも一定に保たれます。この章では，力積と運動量保存則を出発点にして，「どの座標系で見ると衝突が単純になるか」「どこまでを1つの系として囲めば保存則が使えるか」という見方の工夫を見ていきます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 運動方程式と力学の基本](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第3章 仕事とエネルギー保存則](../03/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 力積と運動量保存則

質量 $m$ の質点の運動量 $\boldsymbol{p} = m\boldsymbol{v}$ を用いて運動方程式を書くと，$\dfrac{\mathrm{d}\boldsymbol{p}}{\mathrm{d}t} = \boldsymbol{F}$ となります。両辺を時刻 $t_1$ から $t_2$ まで積分すると，運動量の変化が**力積** $\boldsymbol{I}$ に等しいという関係が得られます。

$$
\begin{aligned}
\boldsymbol{p}(t_2) - \boldsymbol{p}(t_1) &= \int_{t_1}^{t_2} \boldsymbol{F}(t)\,\mathrm{d}t \\
&\equiv \boldsymbol{I}
\end{aligned}
$$

<figure class="problem-figure" markdown>
![力の時間積分としての力積](../../assets/figures/mechanics/04_000-t1-light.svg#only-light)
![力の時間積分としての力積](../../assets/figures/mechanics/04_000-t1-dark.svg#only-dark)
</figure>

グラフでいえば，$F(t)$ の下の面積がそのまま運動量の変化になります。同じ運動量の変化であっても，クッションで時間を長く稼げば力のピークは小さくなり，硬い床に一瞬でぶつかれば力は大きくなる理由もこの式からわかります。

次に2つの質点からなる系を考えます。質点1に働く力を外力 $\boldsymbol{F}_1^{\mathrm{ext}}$ と質点2からの内力 $\boldsymbol{F}_{12}$ に分け，質点2についても同じように書きます。

$$
\begin{aligned}
\frac{\mathrm{d}\boldsymbol{p}_1}{\mathrm{d}t} &= \boldsymbol{F}_1^{\mathrm{ext}} + \boldsymbol{F}_{12} \\
\frac{\mathrm{d}\boldsymbol{p}_2}{\mathrm{d}t} &= \boldsymbol{F}_2^{\mathrm{ext}} + \boldsymbol{F}_{21}
\end{aligned}
$$

両辺を足し合わせると，作用・反作用の法則 $\boldsymbol{F}_{12} + \boldsymbol{F}_{21} = \boldsymbol{0}$ から内力が消えます。そのため外力の和が $\boldsymbol{0}$ ならば，全運動量 $\boldsymbol{P} = \boldsymbol{p}_1 + \boldsymbol{p}_2$ は衝突の途中がどれだけ複雑であっても時間によらず一定になります。これが**運動量保存則**です。

さらにロケットのように燃料を後方へ噴射して本体が軽くなっていく系でも，この保存則の考え方がそのまま使えます。うっかり本体だけを見て $m\dfrac{\mathrm{d}v}{\mathrm{d}t} = F$ と書くと噴射したガスの運動量を取りこぼすため，**時刻 $t$ にロケットの中にあった物質全体**を1つの系として囲みます。

時刻 $t$ から $t + \mathrm{d}t$ の間にロケットの質量が $m$ から $m + \mathrm{d}m$（$\mathrm{d}m < 0$）へ変わり，速さ $u > 0$ で後方へ質量 $-\mathrm{d}m$ のガスを噴射したとします。

<figure class="problem-figure" markdown>
![時刻tとt+dtにおけるロケット本体と噴射ガス](../../assets/figures/mechanics/04_000-t2-light.svg#only-light)
![時刻tとt+dtにおけるロケット本体と噴射ガス](../../assets/figures/mechanics/04_000-t2-dark.svg#only-dark)
</figure>

静止座標系でのガスの速度は $v - u$ なので，時刻 $t$ と $t + \mathrm{d}t$ の全運動量を等しいとおいて2次の微小項 $\mathrm{d}m\,\mathrm{d}v$ を無視すると，ロケット方程式が得られます。

$$
\begin{aligned}
mv &= (m + \mathrm{d}m)(v + \mathrm{d}v) + (-\mathrm{d}m)(v - u) \\
mv &\simeq mv + m\,\mathrm{d}v + v\,\mathrm{d}m - v\,\mathrm{d}m + u\,\mathrm{d}m \\
m\frac{\mathrm{d}v}{\mathrm{d}t} &= -u\frac{\mathrm{d}m}{\mathrm{d}t}
\end{aligned}
$$

外力が働かなくても，後方へガスを押し出した反作用で本体が加速されることがこの1本にまとまっています。

<div class="tb-box" data-title="運動量保存則とロケット方程式" markdown>
$$
\begin{aligned}
\frac{\mathrm{d}}{\mathrm{d}t}(\boldsymbol{p}_1 + \boldsymbol{p}_2) &= \boldsymbol{F}_1^{\mathrm{ext}} + \boldsymbol{F}_2^{\mathrm{ext}} \\
m\frac{\mathrm{d}v}{\mathrm{d}t} &= -u\frac{\mathrm{d}m}{\mathrm{d}t}
\end{aligned}
$$
</div>

<div class="textbook-problems" markdown>
- [運動量保存則](04_010.md)
- [力積と運動量変化](04_020.md)
- [質量変化系とロケット方程式](04_070.md)
</div>

## 衝突と重心系

2物体の衝突では，外力が働かなければ運動量保存則が常に使えます。一方，運動エネルギーが保存するかどうかは衝突の性質によって変わり，運動エネルギーが保存する衝突を**弾性衝突**，熱や音で減ってしまう衝突を**非弾性衝突**といいます。衝突前後の相対速度の比で表す**反発係数** $e$（$0 \le e \le 1$）を使うと，$e = 1$ が弾性衝突，$e = 0$ がくっついて一体になる完全非弾性衝突にあたります。

1次元の衝突なら運動量保存則と反発係数の式の2本を連立させれば解けますが，2次元の散乱や一般的な質量比の式を追うと連立方程式が膨らみやすくなります。そこで座標系を地面から**重心**へ移してみます。

<figure class="problem-figure" markdown>
![実験室系と重心系での2体衝突の比較](../../assets/figures/mechanics/04_000-t3-light.svg#only-light)
![実験室系と重心系での2体衝突の比較](../../assets/figures/mechanics/04_000-t3-dark.svg#only-dark)
</figure>

重心の速度は $\boldsymbol{v}_{\mathrm{G}} = \dfrac{m_1\boldsymbol{v}_1 + m_2\boldsymbol{v}_2}{m_1 + m_2}$ です。外力が働かなければ全運動量が一定なので，重心速度 $\boldsymbol{v}_{\mathrm{G}}$ も衝突の前後でまったく変わりません。そこで重心と一緒に動く**重心系**から各物体の速度 $\tilde{\boldsymbol{v}}_i = \boldsymbol{v}_i - \boldsymbol{v}_{\mathrm{G}}$ を見ると，重心系での全運動量はいつも $\boldsymbol{0}$ になります。

$$
m_1\tilde{\boldsymbol{v}}_1 + m_2\tilde{\boldsymbol{v}}_2 = \boldsymbol{0}
$$

全運動量が $\boldsymbol{0}$ であるため，重心系では2つの物体の運動量は必ず大きさが等しく真逆を向きます。さらに弾性衝突であれば運動エネルギーの和 $\dfrac{\tilde{p}^2}{2m_1} + \dfrac{\tilde{p}^2}{2m_2}$ も衝突の前後で変わらないため，速さ $\tilde{v}_1, \tilde{v}_2$ も変わらず，重心系では向きだけが回転するという非常に単純な描像になります。

たとえば1次元の弾性衝突なら，重心系では衝突後に速度が $-1$ 倍（逆向き）になるだけです。これに重心速度 $\boldsymbol{v}_{\mathrm{G}}$ を足して元の座標系へ戻せば，同じ質量 $m_1 = m_2$ のビリヤード球どうしがぶつかると速度がそのまま入れ替わることや，止まっている重い壁（$m_2 \gg m_1$）に当てると速さが変わらず跳ね返ることまで暗算に近い感覚で見通せるようになります。

<div class="tb-box" data-title="重心速度と重心系の運動量" markdown>
$$
\begin{aligned}
\boldsymbol{v}_{\mathrm{G}} &= \frac{m_1\boldsymbol{v}_1 + m_2\boldsymbol{v}_2}{m_1 + m_2} \\
m_1\tilde{\boldsymbol{v}}_1 + m_2\tilde{\boldsymbol{v}}_2 &= \boldsymbol{0}
\end{aligned}
$$

弾性衝突では重心系における各質点の速さは衝突の前後で変わりません。
</div>

<div class="textbook-problems" markdown>
- [一次元弾性衝突](04_030.md)
- [非弾性衝突と反発係数](04_040.md)
- [重心系で見る衝突](04_050.md)
- [二次元衝突](04_060.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[穴を通した糸で結ばれた2質点の運動【力学・総合問題】](../11/11_910.md){ .related__link }</li>
<li markdown>[東大理物 令和8年度 第3問：磁場中の回転する管・傾く管の2質点の運動【院試過去問】](../../pastexam/todai-ributsu/R8_3.md){ .related__link }</li>
</ul>
</section>
