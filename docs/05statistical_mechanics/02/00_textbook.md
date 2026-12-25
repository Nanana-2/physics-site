---
type: textbook
---

# ミクロカノニカル分布の基本事項

第1章では，微視的状態の集まりに確率を与えれば，状態数 $\Omega$ が最大になる巨視的状態が自然と選ばれることを見ました。では具体的に，ある系が各微視的状態をとる確率をどのように割り当てればよいでしょうか。

統計力学では，同じ巨視的条件のもとで用意した多数のコピーの集まりを考え，そのコピーが各微視的状態にどの確率で分布しているかで系を表します。この確率分布の枠組みを**統計集団**，あるいは**アンサンブル**といいます。

この章では，外部とエネルギーも粒子もやり取りしない完全に孤立した系に対する統計集団である**ミクロカノニカル分布**を定義します。そこから熱平衡条件と理想気体のエントロピーを導き，最後に温度一定の系を扱う**カノニカル分布**へつなげます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 確率・状態数・エントロピー](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 自由エネルギーと熱力学ポテンシャル【熱力学】](../../03thermodynamics/05/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 等重率の原理とミクロカノニカル分布

エネルギー $E$，体積 $V$，粒子数 $N$ が完全に固定された孤立系を考えます。ただし実際の系ではエネルギーを無限の精度で1点に決めることは難しいため，ごく狭い幅 $\delta E$ をもつ $E$ と $E + \delta E$ のあいだにある微視的状態をすべて候補に入れます。

これらの許される微視的状態のうち，どれが特別に現れやすいという理由はありません。そこで平衡状態では，許されるすべての微視的状態が**等しい確率で現れる**という基本仮説をおきます。これを**等重率の原理**といいます。

等重率の原理に基づく孤立系の確率分布を**ミクロカノニカル分布**，または小正準集団といいます。エネルギー幅の中に含まれる微視的状態の総数を $\Omega(E, V, N)$ とすると，各状態 $i$ が実現する確率 $P_i$ は次のようになります。

$$
P_i = \frac{1}{\Omega(E, V, N)}
$$

ある物理量 $A$ の観測値は，この確率で平均をとった $\langle A \rangle = \dfrac{1}{\Omega}\displaystyle\sum_i A_i$ として計算します。そしてエントロピーは第1章と同じく $S(E, V, N) = k_{\mathrm{B}}\ln\Omega(E, V, N)$ です。

この枠組みから熱平衡の条件が出ることを確認します。孤立した容器の中を熱だけを通す壁で仕切り，系1と系2が全エネルギー $E_1 + E_2 = E_{\mathrm{tot}}$ を分け合う状況を考えます。

<figure class="problem-figure" markdown>
![断熱容器内で熱接触する2つの系](../../assets/figures/statistical-mechanics/02_000-t1-light.svg#only-light)
![断熱容器内で熱接触する2つの系](../../assets/figures/statistical-mechanics/02_000-t1-dark.svg#only-dark)
</figure>

系1のエネルギーが $E_1$ のとき，系2のエネルギーは $E_2 = E_{\mathrm{tot}} - E_1$ に決まるため，全体の状態数は積 $\Omega_{\mathrm{tot}}(E_1) = \Omega_1(E_1)\Omega_2(E_{\mathrm{tot}} - E_1)$ です。対数をとった全エントロピー $S_{\mathrm{tot}} = S_1(E_1) + S_2(E_{\mathrm{tot}} - E_1)$ が最大になる条件は，$E_1$ での微分が $0$ になることです。

$$
\frac{\partial S_1}{\partial E_1} - \frac{\partial S_2}{\partial E_2} = 0 \implies \beta_1 = \beta_2
$$

逆温度 $\beta = \dfrac{1}{k_{\mathrm{B}}T}$ から，熱力学の経験則である $T_1 = T_2$ がそのまま導かれました。また最初は $T_1 < T_2$ すなわち $\beta_1 > \beta_2$ であったとすると，$dS_{\mathrm{tot}} = k_{\mathrm{B}}(\beta_1 - \beta_2)\,dE_1 > 0$ を満たすには $dE_1 > 0$ である必要があり，熱が必ず高温側から低温側へ流れることも確かめることができます。

<div class="tb-box" data-title="ミクロカノニカル分布と熱平衡条件" markdown>
$$
\begin{aligned}
P_i &= \frac{1}{\Omega(E, V, N)} \\
S(E, V, N) &= k_{\mathrm{B}}\ln\Omega(E, V, N) \\
\frac{\partial S_1}{\partial E_1} &= \frac{\partial S_2}{\partial E_2}
\end{aligned}
$$

外部とエネルギーや粒子を交換しない孤立系を扱う分布であり，2つの系を熱接触させると $T_1 = T_2$ で平衡になります。
</div>

<div class="textbook-problems" markdown>
- [等重率の原理](02_010.md)
- [ミクロカノニカル分布のエントロピー](02_020.md)
- [二つの系の熱平衡条件](02_030.md)
</div>

## 古典理想気体の状態数と示量性

孤立系の具体例として，箱の中に閉じ込めた単原子分子の古典理想気体を考えます。ここで問題になるのは，古典力学では位置 $q$ と運動量 $p$ が連続な値をとるため，そのままでは状態を1個2個と数えることができない点です。

この困難は量子力学の不確定性関係 $\Delta q\,\Delta p \sim h$ によって解決されます。1つの自由度あたり面積 $h$ を1状態分の単位セルとみなすと，3次元の $N$ 粒子系では位相空間の体積を $h^{3N}$ で割ることで無次元の状態数になります。

さらに同じ種類の粒子は入れ替えても区別できないため，同じ微視的状態を $N!$ 回重複して数えてしまいます。そこで $\dfrac{1}{N!}$ の補正因子を掛けて次のように状態数を評価します。

$$
\Omega(E, V, N) \simeq \frac{1}{N! h^{3N}}\,\Delta\Gamma(E, V, N)
$$

<figure class="problem-figure" markdown>
![位相空間におけるエネルギー殻と単位セルh](../../assets/figures/statistical-mechanics/02_000-t2-light.svg#only-light)
![位相空間におけるエネルギー殻と単位セルh](../../assets/figures/statistical-mechanics/02_000-t2-dark.svg#only-dark)
</figure>

エネルギー $E = \displaystyle\sum_{i=1}^{3N}\dfrac{p_i^2}{2m}$ の状態では，位置空間の積分が体積 $V^N$ を与え，運動量空間は半径 $\sqrt{2mE}$ の $3N$ 次元超球になります。その体積にスターリングの公式を使うと，次の**サッカー・テトロード方程式**が得られます。

$$
S(E, V, N) = Nk_{\mathrm{B}}\left[\ln\left\{\frac{V}{N}\left(\frac{4\pi m E}{3N h^2}\right)^{3/2}\right\} + \frac{5}{2}\right]
$$

ここで大切なのが，対数の中に $\dfrac{V}{N}$ と $\dfrac{E}{N}$ が入っていることです。$E$，$V$，$N$ をまとめて $\lambda$ 倍するとエントロピーも $\lambda$ 倍になり，熱力学が要求する**示量性**が満たされます。

もし $\dfrac{1}{N!}$ を入れないと対数の中に $V$ だけが残り，同じ温度と密度の気体を仕切りで分けてから仕切りを抜くだけでエントロピーが増えてしまう矛盾が起きます。これは**ギブズのパラドックス**として知られています。

<figure class="problem-figure" markdown>
![同じ気体の仕切りを外したときのエントロピーの示量性](../../assets/figures/statistical-mechanics/02_000-t4-light.svg#only-light)
![同じ気体の仕切りを外したときのエントロピーの示量性](../../assets/figures/statistical-mechanics/02_000-t4-dark.svg#only-dark)
</figure>

なおミクロカノニカル分布の考え方は気体以外にも使えます。たとえばゴム紐を引き伸ばすと高分子鎖の取りうる折れ曲がり方の数 $\Omega$ が減り，エントロピーが下がります。そのため外から引かなくても状態数の多い縮んだ状態へ戻ろうとする力が生まれ，これがゴムの弾性の正体になります。

<figure class="problem-figure" markdown>
![折れ曲がった高分子鎖と引き伸ばされた高分子鎖](../../assets/figures/statistical-mechanics/02_000-t5-light.svg#only-light)
![折れ曲がった高分子鎖と引き伸ばされた高分子鎖](../../assets/figures/statistical-mechanics/02_000-t5-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="古典理想気体の状態数とエントロピー" markdown>
$$
\begin{aligned}
\Omega(E, V, N) &\simeq \frac{1}{N! h^{3N}}\,\Delta\Gamma(E, V, N) \\
S(E, V, N) &= Nk_{\mathrm{B}}\left[\ln\left\{\frac{V}{N}\left(\frac{4\pi m E}{3N h^2}\right)^{3/2}\right\} + \frac{5}{2}\right]
\end{aligned}
$$

単位体積 $h^{3N}$ と不可区別性の因子 $\dfrac{1}{N!}$ を入れることで，熱力学と一致する示量性が得られます。
</div>

<div class="textbook-problems" markdown>
- [理想気体の状態数](02_040.md)
- [サッカー・テトロード方程式](02_050.md)
- [古典的理想気体のエントロピーと示量性](02_060.md)
- [ゴム紐の統計力学とフックの法則](02_070.md)
</div>

## 熱浴との接触からカノニカル分布へ

ミクロカノニカル分布は孤立系の基本法則ですが，実際の実験のほとんどは完全に断熱された箱の中ではなく，室温や恒温槽のように温度 $T$ が一定の環境で行われます。また $E$ を厳密に固定したまま状態数を数えるのは計算としても大変です。

そこで全エネルギー $E_{\mathrm{tot}}$ の大きな孤立系を用意し，注目したい小さな系と，それを取り囲む十分に大きな**熱浴** B に分けて考えます。注目する系は熱浴とエネルギーを自由にやり取りできます。

<figure class="problem-figure" markdown>
![巨大な熱浴Bに接する小さな系](../../assets/figures/statistical-mechanics/02_000-t3-light.svg#only-light)
![巨大な熱浴Bに接する小さな系](../../assets/figures/statistical-mechanics/02_000-t3-dark.svg#only-dark)
</figure>

小さな系がエネルギー $E_r$ のある1つの微視的状態 $r$ にあるとき，熱浴に残るエネルギーは $E_{\mathrm{B}} = E_{\mathrm{tot}} - E_r$ です。全体系は孤立しているので等重率の原理を使うことができ，小さな系が状態 $r$ にある確率 $P_r$ は，そのとき熱浴がとりうる状態数 $\Omega_{\mathrm{B}}$ に比例します。

$$
P_r \propto \Omega_{\mathrm{B}}(E_{\mathrm{tot}} - E_r) = \exp\left\{\frac{S_{\mathrm{B}}(E_{\mathrm{tot}} - E_r)}{k_{\mathrm{B}}}\right\}
$$

熱浴は注目する系に比べて十分に大きく $E_r \ll E_{\mathrm{tot}}$ なので，熱浴のエントロピーを $E_r = 0$ のまわりで1次までテイラー展開します。

$$
S_{\mathrm{B}}(E_{\mathrm{tot}} - E_r) \simeq S_{\mathrm{B}}(E_{\mathrm{tot}}) - \frac{\partial S_{\mathrm{B}}}{\partial E_{\mathrm{B}}}E_r = S_{\mathrm{B}}(E_{\mathrm{tot}}) - \frac{E_r}{T}
$$

ここで $T$ は熱浴の温度です。$\exp\left(\dfrac{S_{\mathrm{B}}(E_{\mathrm{tot}})}{k_{\mathrm{B}}}\right)$ は状態 $r$ によらない定数であるため，確率は次の指数関数だけに比例します。

$$
P_r \propto e^{-\beta E_r}
$$

この重み $e^{-\beta E_r}$ を**ボルツマン因子**といいます。エネルギーが高い状態ほど熱浴の状態数を減らしてしまうため，熱エネルギー $k_{\mathrm{B}}T$ に比べて $E_r$ が大きい状態は指数関数的に実現しにくくなります。

<div class="textbook-problems" markdown>
- [ミクロカノニカル分布からカノニカル分布への導出](02_080.md)
</div>

これで孤立系のミクロカノニカル分布から出発して，一定の温度 $T$ の環境にある系の確率分布を導くことができました。続く第3章では，この**カノニカル分布**を道具として使いこなし，分配関数から自由エネルギーや比熱を求める手順を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第3章 カノニカル分布](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第4章 グランドカノニカル分布](../04/00_textbook.md){ .related__link }</li>
</ul>
</section>
