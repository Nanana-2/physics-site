---
type: textbook
---

# 運動量・力積・衝突の基本事項

衝突や分裂のようにごく短い時間だけ大きな力が働く場面では，力 $\boldsymbol{F}(t)$ の詳しい時間変化を測ることは簡単ではありません。また2つの物体がぶつかって音や熱が出ると，力学的エネルギーも保存しません。

それでも作用・反作用の法則によって内力は打ち消し合うため，外力が働かなければ系全体の**運動量**は一定に保たれます。この章では，運動量保存則と**重心系**への座標変換を通じて，2体運動や衝突を見通しよく扱う見方を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 運動方程式と力学の基本](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第3章 仕事とエネルギー保存則](../03/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 運動量保存則と力積

質量 $m$ の質点の運動量を $\boldsymbol{p} = m\boldsymbol{v}$ とすると，運動方程式は $\dfrac{d\boldsymbol{p}}{dt} = \boldsymbol{F}$ と書くことができます。両辺を時刻 $t_1$ から $t_2$ まで積分すると，運動量の変化が**力積** $\boldsymbol{I}$ に等しくなります。

$$
\boldsymbol{p}(t_2) - \boldsymbol{p}(t_1) = \int_{t_1}^{t_2} \boldsymbol{F}(t)\,dt = \boldsymbol{I}
$$

<figure class="problem-figure" markdown>
![力の時間積分としての力積](../../assets/figures/mechanics/04_000-t1-light.svg#only-light)
![力の時間積分としての力積](../../assets/figures/mechanics/04_000-t1-dark.svg#only-dark)
</figure>

上の図で力 $F(t)$ の下の面積が運動量の変化にあたります。同じ運動量の変化でも，ボールを受け止めるときに手を引いて時間を延ばせば平均の力の大きさは小さくなり，硬い壁に一瞬で当たれば力は大きくなります。

次に2つの質点からなる系を考えます。質点1に働く力を外力 $\boldsymbol{F}_1^{\mathrm{ext}}$ と質点2からの内力 $\boldsymbol{F}_{12}$ に分け，質点2も同じように書きます。

$$
\begin{aligned}
\frac{d\boldsymbol{p}_1}{dt} &= \boldsymbol{F}_1^{\mathrm{ext}} + \boldsymbol{F}_{12} \\
\frac{d\boldsymbol{p}_2}{dt} &= \boldsymbol{F}_2^{\mathrm{ext}} + \boldsymbol{F}_{21}
\end{aligned}
$$

両辺を足し合わせると，作用・反作用の法則 $\boldsymbol{F}_{12} + \boldsymbol{F}_{21} = \boldsymbol{0}$ から内力が消えます。したがって系全体の運動量 $\boldsymbol{P} = \boldsymbol{p}_1 + \boldsymbol{p}_2$ の変化は外力の和だけで決まり，外力の和が $\boldsymbol{0}$ なら $\boldsymbol{P}$ は時間によらず一定です。

$$
\frac{d\boldsymbol{P}}{dt} = \boldsymbol{F}_1^{\mathrm{ext}} + \boldsymbol{F}_2^{\mathrm{ext}}
$$

これが**運動量保存則**であり，質点が3個以上ある系でもすべての内力が対になって消えるため同じ形が成り立ちます。

なお，燃料を噴射して本体の質量が変わるロケットのような系でも，時刻 $t$ にロケットの中にあった物質全体を1つの系として囲めば同じ保存則を使うことができます。本体だけを切り取ると噴射ガスの運動量が抜け落ちるので，系の境界をどうとるかに注意します。

<div class="tb-box" data-title="運動量と力積・運動量保存則" markdown>
$$
\begin{aligned}
\boldsymbol{p}(t_2) - \boldsymbol{p}(t_1) &= \int_{t_1}^{t_2} \boldsymbol{F}(t)\,dt \\
\frac{d\boldsymbol{P}}{dt} &= \boldsymbol{F}^{\mathrm{ext}}
\end{aligned}
$$

外力の和 $\boldsymbol{F}^{\mathrm{ext}}$ が $\boldsymbol{0}$ のとき，系の全運動量 $\boldsymbol{P}$ は一定に保たれます。
</div>

<div class="textbook-problems" markdown>
- [運動量保存則](04_010.md)
- [力積と運動量変化](04_020.md)
- [質量変化系とロケット方程式](04_070.md)
</div>

## 衝突と反発係数

衝突はごく短い時間の出来事であり，その間の内力は重力などの外力に比べて十分に大きいため，衝突の直前と直後で運動量保存則が成り立ちます。一方，運動エネルギーが保存するかどうかは衝突の性質によって分かれます。

運動エネルギーが保存する衝突を**弾性衝突**，音や熱などで運動エネルギーが減る衝突を**非弾性衝突**といいます。質量 $m_1, m_2$ の2質点が1次元で正面衝突し，速度が $v_1, v_2$ から $v'_1, v'_2$ へ変わったとします。

弾性衝突では，運動量保存則と運動エネルギー保存則をそれぞれ移項すると，次の2式が得られます。

$$
\begin{aligned}
m_1(v_1 - v'_1) &= m_2(v'_2 - v_2) \\
m_1(v_1^2 - {v'_1}^2) &= m_2({v'_2}^2 - v_2^2)
\end{aligned}
$$

下の式の両辺を因数分解し，$v_1 \neq v'_1$ のもとで上の式で割ると，$v_1 + v'_1 = v'_2 + v_2$ となります。これを整理すると，衝突の前後で相対速度の大きさが変わらず向きだけが逆になる関係が現れます。

$$
v'_2 - v'_1 = -(v_2 - v_1)
$$

一般の非弾性衝突では相対速度の大きさが元の $e$ 倍に縮み，この比を**反発係数**といいます。

$$
e = -\frac{v'_2 - v'_1}{v_2 - v_1}
$$

反発係数は $0 \le e \le 1$ の値をとり，$e = 1$ が弾性衝突，$e = 0$ が2つの物体が一体となって動く完全非弾性衝突にあたります。1次元の衝突は運動量保存則と反発係数の式の2本から解くことができます。

<div class="textbook-problems" markdown>
- [一次元弾性衝突](04_030.md)
- [非弾性衝突と反発係数](04_040.md)
</div>

## 重心系と2体問題の分解

2つの物体の運動や2次元の散乱を地面に静止した実験室系で追うと，2つの物体の位置や速度が絡み合って式が膨らみます。そこで座標を**重心**と**相対座標**の組へ置き換えます。

$$
\begin{aligned}
\boldsymbol{r}_{\mathrm{G}} &= \frac{m_1\boldsymbol{r}_1 + m_2\boldsymbol{r}_2}{m_1 + m_2} \\
\boldsymbol{r} &= \boldsymbol{r}_1 - \boldsymbol{r}_2
\end{aligned}
$$

全質量を $M = m_1 + m_2$ とおいて運動方程式を足すと，$M\ddot{\boldsymbol{r}}_{\mathrm{G}} = \boldsymbol{F}_1^{\mathrm{ext}} + \boldsymbol{F}_2^{\mathrm{ext}}$ となります。外力がなければ重心は一定の速度 $\boldsymbol{v}_{\mathrm{G}} = \dot{\boldsymbol{r}}_{\mathrm{G}}$ で等速直線運動します。

一方，外力がないときの各運動方程式 $\ddot{\boldsymbol{r}}_1 = \dfrac{\boldsymbol{F}_{12}}{m_1}$，$\ddot{\boldsymbol{r}}_2 = -\dfrac{\boldsymbol{F}_{12}}{m_2}$ の差をとると，相対座標の運動方程式が得られます。

$$
\mu\ddot{\boldsymbol{r}} = \boldsymbol{F}_{12}
$$

ここで $\mu = \dfrac{m_1 m_2}{m_1 + m_2}$ を**換算質量**といいます。孤立した2体問題は，重心全体の等速直線運動と，質量 $\mu$ の1つの質点が内力 $\boldsymbol{F}_{12}$ を受ける運動の2つに完全に分かれます。

$\boldsymbol{v}_1 = \boldsymbol{v}_{\mathrm{G}} + \dfrac{m_2}{M}\dot{\boldsymbol{r}}$，$\boldsymbol{v}_2 = \boldsymbol{v}_{\mathrm{G}} - \dfrac{m_1}{M}\dot{\boldsymbol{r}}$ を $\dfrac{1}{2}m_1|\boldsymbol{v}_1|^2 + \dfrac{1}{2}m_2|\boldsymbol{v}_2|^2$ へ代入すると，$\boldsymbol{v}_{\mathrm{G}}\cdot\dot{\boldsymbol{r}}$ の項が打ち消し合って次の和に分解されます。

$$
K = \frac{1}{2}M|\boldsymbol{v}_{\mathrm{G}}|^2 + \frac{1}{2}\mu|\dot{\boldsymbol{r}}|^2
$$

衝突の前後で $\boldsymbol{v}_{\mathrm{G}}$ は変わらないため，重心の運動エネルギー $\dfrac{1}{2}M|\boldsymbol{v}_{\mathrm{G}}|^2$ は決して失われません。衝突で熱や音に変わることができるのは相対運動のエネルギー $\dfrac{1}{2}\mu|\dot{\boldsymbol{r}}|^2$ だけであり，完全非弾性衝突ではその全部が失われます。

<figure class="problem-figure" markdown>
![実験室系と重心系での2体衝突の比較](../../assets/figures/mechanics/04_000-t3-light.svg#only-light)
![実験室系と重心系での2体衝突の比較](../../assets/figures/mechanics/04_000-t3-dark.svg#only-dark)
</figure>

次に，重心と一緒に動く**重心系**から衝突を見ます。重心系での各質点の速度を $\tilde{\boldsymbol{v}}_i = \boldsymbol{v}_i - \boldsymbol{v}_{\mathrm{G}}$ とおくと，全運動量はつねに $\boldsymbol{0}$ になります。

$$
m_1\tilde{\boldsymbol{v}}_1 + m_2\tilde{\boldsymbol{v}}_2 = \boldsymbol{0}
$$

2つの物体の運動量は重心系ではいつも大きさが等しく逆向きです。その共通の大きさを $\tilde{p}$ とすると相対運動のエネルギーは $\dfrac{\tilde{p}^2}{2m_1} + \dfrac{\tilde{p}^2}{2m_2} = \dfrac{\tilde{p}^2}{2\mu}$ となり，弾性衝突では $\tilde{p}$ の大きさも変わりません。

つまり重心系での弾性衝突は，2つの質点の速さを変えずに運動量の向きだけを回転させる現象になります。この描像を使うと，代表的な衝突の結果をすぐに導くことができます。

- **1次元弾性衝突**：重心系では速度が単に逆向きになるだけです。これに $\boldsymbol{v}_{\mathrm{G}}$ を足すと，同じ質量なら速度が入れ替わり，静止した非常に重い壁では $\boldsymbol{v}_{\mathrm{G}} \simeq \boldsymbol{0}$ のため同じ速さで跳ね返ります。
- **2次元の等質量弾性衝突**：質点2が静止していて $m_1 = m_2$ のとき，重心系での衝突前の速度は $\tilde{\boldsymbol{v}}_1 = \boldsymbol{v}_{\mathrm{G}}$，$\tilde{\boldsymbol{v}}_2 = -\boldsymbol{v}_{\mathrm{G}}$ です。衝突で向きだけが変わった後の速度を $\pm\tilde{\boldsymbol{v}}'_1$ とすると $|\tilde{\boldsymbol{v}}'_1| = |\boldsymbol{v}_{\mathrm{G}}|$ なので，実験室系の速度 $\boldsymbol{v}'_1 = \boldsymbol{v}_{\mathrm{G}} + \tilde{\boldsymbol{v}}'_1$ と $\boldsymbol{v}'_2 = \boldsymbol{v}_{\mathrm{G}} - \tilde{\boldsymbol{v}}'_1$ の内積は $|\boldsymbol{v}_{\mathrm{G}}|^2 - |\tilde{\boldsymbol{v}}'_1|^2 = 0$ になり，互いに垂直に飛び出します。

<div class="tb-box" data-title="重心系と2体問題の分解" markdown>
$$
\begin{aligned}
\boldsymbol{r}_{\mathrm{G}} &= \frac{m_1\boldsymbol{r}_1 + m_2\boldsymbol{r}_2}{m_1 + m_2} \\
\mu\ddot{\boldsymbol{r}} &= \boldsymbol{F}_{12} \\
m_1\tilde{\boldsymbol{v}}_1 + m_2\tilde{\boldsymbol{v}}_2 &= \boldsymbol{0}
\end{aligned}
$$

ただし $\mu = \dfrac{m_1 m_2}{m_1 + m_2}$ は換算質量です。弾性衝突を重心系で見ると，各質点の速さは衝突の前後で変わらず向きだけが変わります。
</div>

<div class="textbook-problems" markdown>
- [重心系で見る衝突](04_050.md)
- [二次元衝突](04_060.md)
</div>

これで並進運動の保存則と2体問題の分解が一通りそろいました。続く第5章では，平衡点のまわりで繰り返される振動運動を，抵抗や周期的な外力がある場合まで広げて整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第5章 単振動・減衰振動・強制振動](../05/00_textbook.md){ .related__link }</li>
<li markdown>[穴を通した糸で結ばれた2質点の運動【力学・総合問題】](../11/11_910.md){ .related__link }</li>
<li markdown>[東大理物 令和8年度 第3問：磁場中の回転する管・傾く管の2質点の運動【院試過去問】](../../pastexam/todai-ributsu/R8_3.md){ .related__link }</li>
</ul>
</section>
