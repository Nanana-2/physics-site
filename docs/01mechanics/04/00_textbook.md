---
type: textbook
---

# 運動量・力積・衝突の基本事項

衝突や分裂のようにごく短い時間だけ大きな力が働く場面では，力 $\boldsymbol{F}(t)$ の詳しい時間変化を測ることは簡単ではありません。また2つの物体がぶつかって音や熱が出ると，力学的エネルギーも保存しません。

それでも作用・反作用の法則によって内力は打ち消し合うため，外力が働かなければ系全体の**運動量**は一定に保たれます。この章では，力積と運動量保存則から出発し，質量変化系や重心系での衝突の見方を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 運動方程式と力学の基本](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第3章 仕事とエネルギー保存則](../03/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 力積と運動量の変化

質量 $m$ の質点の運動量を $\boldsymbol{p} = m\boldsymbol{v}$ とすると，運動方程式は $\dfrac{d\boldsymbol{p}}{dt} = \boldsymbol{F}$ と書くことができます。両辺を時刻 $t_1$ から $t_2$ まで積分すると，運動量の変化が**力積** $\boldsymbol{I}$ に等しくなります。

$$
\boldsymbol{p}(t_2) - \boldsymbol{p}(t_1) = \int_{t_1}^{t_2} \boldsymbol{F}(t)\,dt = \boldsymbol{I}
$$

<figure class="problem-figure" markdown>
![力の時間積分としての力積](../../assets/figures/mechanics/04_000-t1-light.svg#only-light)
![力の時間積分としての力積](../../assets/figures/mechanics/04_000-t1-dark.svg#only-dark)
</figure>

上のグラフでは，力 $F(t)$ の曲線と時間軸で囲まれた面積が運動量の変化に対応します。同じ運動量の変化でも，働く時間が長くなれば力の最大値は小さくなり，一瞬でぶつかれば力は大きくなります。

三角形など単純な形で力を近似した場合の力積と速度変化は，下の問題で確かめることができます。

<div class="textbook-problems" markdown>
- [力積と運動量変化](04_020.md)
</div>

## 運動量保存則と質量変化系

2つの質点からなる系を考えます。質点1に働く力を外力 $\boldsymbol{F}_1^{\mathrm{ext}}$ と質点2からの内力 $\boldsymbol{F}_{12}$ に分け，質点2も同じように書きます。

$$
\begin{aligned}
\frac{d\boldsymbol{p}_1}{dt} &= \boldsymbol{F}_1^{\mathrm{ext}} + \boldsymbol{F}_{12} \\
\frac{d\boldsymbol{p}_2}{dt} &= \boldsymbol{F}_2^{\mathrm{ext}} + \boldsymbol{F}_{21}
\end{aligned}
$$

両辺を足し合わせると，作用・反作用の法則 $\boldsymbol{F}_{12} + \boldsymbol{F}_{21} = \boldsymbol{0}$ から内力が消えます。外力の和が $\boldsymbol{0}$ なら全運動量 $\boldsymbol{P} = \boldsymbol{p}_1 + \boldsymbol{p}_2$ は一定になり，これを**運動量保存則**といいます。

燃料を噴射して本体が軽くなるロケットでも，時刻 $t$ にロケットの中にあった物質全体を1つの系として囲めば同じ保存則が使えます。時刻 $t$ から $t + dt$ の間に質量が $m$ から $m + dm$ へ変わり，相対速度 $-u$ で質量 $-dm$ のガスを後方へ出したとします。

<figure class="problem-figure" markdown>
![時刻tとt+dtにおけるロケット本体と噴射ガス](../../assets/figures/mechanics/04_000-t2-light.svg#only-light)
![時刻tとt+dtにおけるロケット本体と噴射ガス](../../assets/figures/mechanics/04_000-t2-dark.svg#only-dark)
</figure>

ただし $dm < 0$，$u > 0$ です。静止系でのガスの速度は $v - u$ なので，時刻 $t$ と $t + dt$ の全運動量を等しいとおいて2次の微小項 $dm\,dv$ を無視します。

$$
\begin{aligned}
mv &= (m + dm)(v + dv) + (-dm)(v - u) \\
0 &= m\,dv + u\,dm
\end{aligned}
$$

両辺を $dt$ で割ると，ロケットの運動を表す微分方程式が得られます。

$$
m\frac{dv}{dt} = -u\frac{dm}{dt}
$$

外力がなくても，後方へガスを押し出した反作用で本体が加速されます。

<div class="tb-box" data-title="運動量保存則とロケット方程式" markdown>
$$
\begin{aligned}
\frac{d}{dt}(\boldsymbol{p}_1 + \boldsymbol{p}_2) &= \boldsymbol{F}_1^{\mathrm{ext}} + \boldsymbol{F}_2^{\mathrm{ext}} \\
m\frac{dv}{dt} &= -u\frac{dm}{dt}
\end{aligned}
$$

外力の和が $\boldsymbol{0}$ のとき，系の全運動量は時間によらず一定です。
</div>

運動量保存則の基礎と質量変化系の詳しい計算は，下の問題で確かめることができます。

<div class="textbook-problems" markdown>
- [運動量保存則](04_010.md)
- [質量変化系とロケット方程式](04_070.md)
</div>

## 弾性衝突と非弾性衝突

外力が働かない2体衝突では，運動量保存則がつねに成り立ちます。一方，運動エネルギーが保存するかどうかは衝突の種類によって分かれます。

運動エネルギーが保存する衝突を**弾性衝突**，熱や音で減ってしまう衝突を**非弾性衝突**といいます。1次元衝突で衝突前の速度を $v_1, v_2$，衝突後の速度を $v'_1, v'_2$ とすると，**反発係数** $e$ は次の比で定義されます。

$$
e = -\frac{v'_2 - v'_1}{v_2 - v_1}
$$

$0 \le e \le 1$ であり，$e = 1$ が弾性衝突，$e = 0$ が2つの物体が一体になる完全非弾性衝突です。弾性衝突のときに $e = 1$ となる関係は，運動量保存則とエネルギー保存則を組み合わせて確かめることができます。

2次元平面での衝突でも，運動量保存則を $x$ 成分と $y$ 成分に分ければ同様に扱うことができます。たとえば同じ質量の2球が弾性衝突して片方が最初は静止していた場合，衝突後の2つの速度ベクトルは互いに垂直になります。

1次元および2次元の衝突における速度や失われるエネルギーの計算は，下の問題で扱っています。

<div class="textbook-problems" markdown>
- [一次元弾性衝突](04_030.md)
- [非弾性衝突と反発係数](04_040.md)
- [二次元衝突](04_060.md)
</div>

## 重心系で見る2体衝突

一般的な質量比や2次元の散乱を地面に静止した実験室系で解くと，連立方程式が複雑になりがちです。そこで座標系を2物体の**重心**とともに動く**重心系**へ移します。

<figure class="problem-figure" markdown>
![実験室系と重心系での2体衝突の比較](../../assets/figures/mechanics/04_000-t3-light.svg#only-light)
![実験室系と重心系での2体衝突の比較](../../assets/figures/mechanics/04_000-t3-dark.svg#only-dark)
</figure>

重心の速度は $\boldsymbol{v}_{\mathrm{G}} = \dfrac{m_1\boldsymbol{v}_1 + m_2\boldsymbol{v}_2}{m_1 + m_2}$ です。外力が働かなければ全運動量が一定なので，重心速度 $\boldsymbol{v}_{\mathrm{G}}$ は衝突の前後で変わりません。

重心系での速度を $\tilde{\boldsymbol{v}}_i = \boldsymbol{v}_i - \boldsymbol{v}_{\mathrm{G}}$ と書くと，全運動量はつねに $\boldsymbol{0}$ になります。

$$
m_1\tilde{\boldsymbol{v}}_1 + m_2\tilde{\boldsymbol{v}}_2 = \boldsymbol{0}
$$

つまり重心系では，2つの物体の運動量はいつも大きさが等しく逆向きです。この共通の大きさを $\tilde{p}$ とすると，運動エネルギーの和は $\dfrac{\tilde{p}^2}{2m_1} + \dfrac{\tilde{p}^2}{2m_2}$ になります。

弾性衝突ではこの和が変わらないため，衝突後も $\tilde{p}$ の大きさは変わりません。したがって重心系では，2つの物体の速さは変わらず向きだけが回転します。

1次元弾性衝突なら，重心系では衝突後の速度が単に $-1$ 倍になります。これに $\boldsymbol{v}_{\mathrm{G}}$ を足して実験室系へ戻すと，同じ質量なら速度が入れ替わり，静止した非常に重い壁なら速さを保って跳ね返ることがすぐに見えてきます。

<div class="tb-box" data-title="重心速度と重心系の運動量" markdown>
$$
\begin{aligned}
\boldsymbol{v}_{\mathrm{G}} &= \frac{m_1\boldsymbol{v}_1 + m_2\boldsymbol{v}_2}{m_1 + m_2} \\
m_1\tilde{\boldsymbol{v}}_1 + m_2\tilde{\boldsymbol{v}}_2 &= \boldsymbol{0}
\end{aligned}
$$

弾性衝突では，重心系での各質点の速さは衝突の前後で変わりません。
</div>

重心系を使った衝突の見通しと速さの不変性は，下の問題で確かめることができます。

<div class="textbook-problems" markdown>
- [重心系で見る衝突](04_050.md)
</div>

これで直線運動の保存則と衝突の扱いが一通りそろいました。続く第5章では，ばねや振り子のように平衡点のまわりで繰り返される振動運動を，抵抗や周期的な外力がある場合まで広げて整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第5章 単振動・減衰振動・強制振動](../05/00_textbook.md){ .related__link }</li>
<li markdown>[穴を通した糸で結ばれた2質点の運動【力学・総合問題】](../11/11_910.md){ .related__link }</li>
<li markdown>[東大理物 令和8年度 第3問：磁場中の回転する管・傾く管の2質点の運動【院試過去問】](../../pastexam/todai-ributsu/R8_3.md){ .related__link }</li>
</ul>
</section>
