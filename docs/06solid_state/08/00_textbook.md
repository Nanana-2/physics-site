---
type: textbook
---

# 半導体の基本事項

第7章では，価電子帯がちょうど満ちてその上にバンドギャップが開いた物質が絶縁体になることを確かめました。バンドギャップ $E_{\mathrm{g}}$ が $1\ \mathrm{eV}$ 程度以下の**半導体**では，有限温度で電子がギャップを飛び越えて伝導帯へ励起されるため，わずかな温度変化や微量の不純物・光によって電気伝導の性質が大きく変わります。

この章では，まず真性半導体のキャリア密度がバンドギャップと温度で決まる仕組みを確かめ，次に不純物を加えたときの化学ポテンシャルと伝導度の変化を整理します。最後に p 型と n 型をつないだ pn 接合の空乏層と，光による直接・間接遷移を調べます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[周期ポテンシャルとバンドの基本事項【物性物理学】](../07/00_textbook.md){ .related__link }</li>
<li markdown>[有効質量【物性物理学】](../07/07_050.md){ .related__link }</li>
<li markdown>[金属・半導体・絶縁体【物性物理学】](../07/07_060.md){ .related__link }</li>
<li markdown>[変分法【量子力学】](../../04quantum_mechanics/10/10_040.md){ .related__link }</li>
</ul>
</section>

## 真性半導体と質量作用の法則

半導体の電子物性を決めるのは，主に伝導帯の底 $E_{\mathrm{c}}$ の近くと価電子帯の頂上 $E_{\mathrm{v}}$ の近くにあるキャリアです。それぞれの極値まわりでバンドを放物線で近似し，電子の有効質量 $m_{\mathrm{e}} > 0$ と正孔の有効質量 $m_{\mathrm{h}} > 0$ を用いてエネルギーを次のように表します。

$$
E_{\mathrm{c}}(\boldsymbol{k}) = E_{\mathrm{c}} + \frac{\hbar^2 k^2}{2m_{\mathrm{e}}},\qquad
E_{\mathrm{v}}(\boldsymbol{k}) = E_{\mathrm{v}} - \frac{\hbar^2 k^2}{2m_{\mathrm{h}}}
$$

化学ポテンシャル $\mu$ がバンドギャップの内側にあり，$E_{\mathrm{c}} - \mu \gg k_{\mathrm{B}}T$ および $\mu - E_{\mathrm{v}} \gg k_{\mathrm{B}}T$ を満たす非縮退の領域では，フェルミ分布をボルツマン因子で近似することができます。各状態密度に分布関数を掛けて積分すると，伝導電子密度 $n$ と正孔密度 $p$ が得られます。

$$
n = N_{\mathrm{c}}e^{-(E_{\mathrm{c}} - \mu)/(k_{\mathrm{B}}T)},\qquad
p = N_{\mathrm{v}}e^{-(\mu - E_{\mathrm{v}})/(k_{\mathrm{B}}T)}
$$

$N_{\mathrm{c}} = 2\left(\dfrac{m_{\mathrm{e}}k_{\mathrm{B}}T}{2\pi\hbar^2}\right)^{3/2}$ および $N_{\mathrm{v}} = 2\left(\dfrac{m_{\mathrm{h}}k_{\mathrm{B}}T}{2\pi\hbar^2}\right)^{3/2}$ はそれぞれ伝導帯と価電子帯の有効状態密度です。2つの式の積 $np$ をとると化学ポテンシャル $\mu$ が消え，$E_{\mathrm{g}} = E_{\mathrm{c}} - E_{\mathrm{v}}$ だけを用いた関係が得られます。

$$
np = N_{\mathrm{c}}N_{\mathrm{v}}e^{-E_{\mathrm{g}}/(k_{\mathrm{B}}T)} = n_{\mathrm{i}}^{\,2}
$$

これを**質量作用の法則**といいます。不純物を加えて $\mu$ が上下に動いても温度が同じなら積 $np$ は一定に保たれるため，電子を増やすと正孔は逆に減ります。不純物を含まない**真性半導体**では電気的中性から $n = p = n_{\mathrm{i}}$ が成り立ちます。

<div class="tb-box" data-title="真性半導体のキャリア密度と質量作用の法則" markdown>
$$
\begin{aligned}
n &= N_{\mathrm{c}}e^{-(E_{\mathrm{c}} - \mu)/(k_{\mathrm{B}}T)}, \qquad p = N_{\mathrm{v}}e^{-(\mu - E_{\mathrm{v}})/(k_{\mathrm{B}}T)} \\
np &= N_{\mathrm{c}}N_{\mathrm{v}}e^{-E_{\mathrm{g}}/(k_{\mathrm{B}}T)} = n_{\mathrm{i}}^{\,2} \\
n_{\mathrm{i}} &= 2\left(\frac{k_{\mathrm{B}}T}{2\pi\hbar^2}\right)^{3/2}(m_{\mathrm{e}}m_{\mathrm{h}})^{3/4}e^{-E_{\mathrm{g}}/(2k_{\mathrm{B}}T)}
\end{aligned}
$$

非縮退領域では $\mu$ の位置によらず積 $np$ が温度とバンドギャップ $E_{\mathrm{g}}$ だけで決まります。
</div>

状態密度の積分と質量作用の法則の導出は，次の問題で計算して確かめます。

<div class="textbook-problems" markdown>
- [真性半導体のキャリア密度](08_010.md)
</div>

## 不純物半導体とキャリア統計

室温のケイ素では $E_{\mathrm{g}}/(2k_{\mathrm{B}}T) \approx 22$ と大きいため，真性キャリア密度 $n_{\mathrm{i}}$ はごく小さく温度変化に敏感です。そこで微量の不純物を加えて，必要な種類と量のキャリアを制御します。

たとえば4価のケイ素に5価のリンなどを混ぜると，共有結合に使われなかった余分な電子が $+e$ の不純物イオンに緩く束縛されます。この電子は有効質量 $m^*$ と結晶の比誘電率 $\varepsilon_{\mathrm{r}}$ を取り入れた水素原子のモデルで表すことができ，束縛半径はボーア半径よりずっと大きい $a_{\mathrm{d}} = \varepsilon_{\mathrm{r}}\dfrac{m}{m^*}a_{\mathrm{B}}$ になり，束縛エネルギー $E_{\mathrm{d}} = \dfrac{m^*}{m\varepsilon_{\mathrm{r}}^{\,2}}\,\mathrm{Ry}$ はバンドギャップに比べて十分小さくなります。

そのため下の図 (a) のように伝導帯のすぐ下 $E_{\mathrm{D}} = E_{\mathrm{c}} - E_{\mathrm{d}}$ に**ドナー準位**ができ，電子が容易に伝導帯へ飛び出す **n 型半導体** が得られます。同様に3価のホウ素などを加えると価電子帯のすぐ上 $E_{\mathrm{A}} = E_{\mathrm{v}} + E_{\mathrm{a}}$ に**アクセプター準位**ができ，図 (b) のように価電子帯から電子を受け取って正孔をつくる **p 型半導体** になります。

<figure class="problem-figure" markdown>
![ドナー準位とアクセプター準位のエネルギー配置](../../assets/figures/solid-state/08_000-t1-light.svg#only-light)
![ドナー準位とアクセプター準位のエネルギー配置](../../assets/figures/solid-state/08_000-t1-dark.svg#only-dark)
</figure>

n 型半導体の電子密度 $n$ と化学ポテンシャル $\mu$ の温度変化は，スピンの2重縮退と電子間反発を反映した係数 $1/2$ をもつドナー準位の占有確率 $P_{\mathrm{d}}$ と，電気的中性条件 $n = p + N_{\mathrm{D}}(1 - P_{\mathrm{d}})$ から求まります。温度を上げていくと，ドナーが部分的に電離する低温領域から，ほぼすべてのドナーが電離して $n \approx N_{\mathrm{D}}$ が一定に保たれる出払い領域を経て，真性励起 $n_{\mathrm{i}}$ が上回る高温の真性領域へと移っていきます。

ドナー準位の変分法による見積もりと，不純物半導体のフェルミ準位の温度変化は次の3題で確かめます。

<div class="textbook-problems" markdown>
- [ドナー準位と水素原子模型](08_020.md)
- [不純物半導体のフェルミ準位](08_030.md)
- [n 型半導体の化学ポテンシャルの温度変化](08_035.md)
</div>

## 電気伝導度と移動度

一様な電場 $\mathcal{E}$ のもとで，電子と正孔は散乱による緩和時間 $\tau_{\mathrm{e}}, \tau_{\mathrm{h}}$ に応じて一定のドリフト速度に達します。電場あたりの速さを**移動度** $\mu_{\mathrm{e}} = e\tau_{\mathrm{e}}/m_{\mathrm{e}}$，$\mu_{\mathrm{h}} = e\tau_{\mathrm{h}}/m_{\mathrm{h}}$ とおくと，電子は電場と逆向きに動き正孔は電場と同じ向きに動くため，両者の電荷の符号の違いと打ち消し合って電流は足し合わされます。

$$
\sigma = e(n\mu_{\mathrm{e}} + p\mu_{\mathrm{h}})
$$

第6章の金属ではキャリア密度 $n$ がほぼ一定で緩和時間 $\tau$ が温度上昇とともに短くなるため電気伝導度は下がりますが，真性半導体ではキャリア密度 $n_{\mathrm{i}} \propto e^{-E_{\mathrm{g}}/(2k_{\mathrm{B}}T)}$ が指数関数的に増えるため，温度とともに電気伝導度が大きく上昇します。また質量作用の法則 $np = n_{\mathrm{i}}^2$ を使うと，不純物を加えても $\sigma$ が最小になる条件を求めることができます。

移動度と電気伝導度の計算は，次の問題で確かめます。

<div class="textbook-problems" markdown>
- [移動度と伝導度](08_040.md)
</div>

## pn 接合と光吸収

p 型半導体と n 型半導体を1つの結晶中で接合したものが **pn 接合** です。接合直後は濃度の高い側から低い側へ電子と正孔が拡散するため，接合面付近では可動キャリアが消えて電離したアクセプター $-eN_{\mathrm{A}}$ とドナー $+eN_{\mathrm{D}}$ の空間電荷だけが残る**空乏層**ができます。

熱平衡では全体の化学ポテンシャル $\mu$ が一様になり，空乏層の内蔵電場によるドリフト電流と拡散電流が釣り合います。そのためエネルギー準位は下の図のように p 側と n 側の間で内蔵電位差 $V_{\mathrm{bi}}$ に対応する高さ $eV_{\mathrm{bi}}$ だけ曲がります。

<figure class="problem-figure" markdown>
![熱平衡における pn 接合のバンド図と内蔵電位](../../assets/figures/solid-state/08_000-t2-light.svg#only-light)
![熱平衡における pn 接合のバンド図と内蔵電位](../../assets/figures/solid-state/08_000-t2-dark.svg#only-dark)
</figure>

この接合に逆方向電圧 $V > 0$ をかけると空乏層の幅が $W(V) \propto \sqrt{V_{\mathrm{bi}} + V}$ へ広がり，単位面積あたりの接合容量は間隔 $W(V)$ の平行板コンデンサーと同じ $C = \varepsilon / W(V)$ になります。したがって $1/C^2$ を $V$ に対してプロットすると直線になり，傾きと切片から不純物密度と内蔵電位を読み取ることができます。

さらに半導体に光を当てると，価電子帯の電子が光子 $\hbar\omega$ を吸収して伝導帯へ励起されます。可視光付近の光子の波数はブリルアンゾーンの幅 $\pi/a$ に比べてきわめて小さいため，図 (a) のように伝導帯の底と価電子帯の頂上が同じ波数にある**直接遷移**では同じ波数 $\boldsymbol{k}$ のまま垂直に遷移します。一方，図 (b) のように底と頂上の波数が $\boldsymbol{k}_0$ だけずれている**間接遷移**では，波数の差を埋めるためにエネルギー $\hbar\Omega$ のフォノンを1個吸収または放出する必要があり，吸収端の立ち上がり方も $(\hbar\omega - E_{\mathrm{g}})^{1/2}$ から $(\hbar\omega - E_{\mathrm{g}} \pm \hbar\Omega)^2$ へ変わります。

<figure class="problem-figure" markdown>
![直接遷移とフォノンを伴う間接遷移の光吸収](../../assets/figures/solid-state/08_000-t3-light.svg#only-light)
![直接遷移とフォノンを伴う間接遷移の光吸収](../../assets/figures/solid-state/08_000-t3-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="pn 接合と光学遷移のまとめ" markdown>
$$
\begin{aligned}
V_{\mathrm{bi}} &= \frac{k_{\mathrm{B}}T}{e}\ln\frac{N_{\mathrm{A}}N_{\mathrm{D}}}{n_{\mathrm{i}}^{\,2}}, \qquad C = \frac{\varepsilon}{W(V)} \\
W(V) &= \sqrt{\frac{2\varepsilon(V_{\mathrm{bi}} + V)}{e}\cdot\frac{N_{\mathrm{A}} + N_{\mathrm{D}}}{N_{\mathrm{A}}N_{\mathrm{D}}}}
\end{aligned}
$$

- 直接遷移の吸収端では $\alpha \propto (\hbar\omega - E_{\mathrm{g}})^{1/2}$ となります。
- 間接遷移ではフォノンの吸収・放出に伴い $\alpha \propto (\hbar\omega - E_{\mathrm{g}} \pm \hbar\Omega)^2$ となります。
</div>

pn 接合の静電ポテンシャルと接合容量の解析，および直接・間接遷移の吸収端の計算は次の3題で確かめます。

<div class="textbook-problems" markdown>
- [pn 接合の空乏層](08_050.md)
- [pn 接合の逆バイアスと接合容量](08_055.md)
- [光吸収と直接・間接遷移](08_060.md)
</div>

これで半導体のキャリア密度・電気伝導・pn 接合・光学遷移が一通りそろいました。続く第9章では，絶縁体やイオン結晶・金属の電場や光に対する応答を誘電関数としてまとめて扱います。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第7章 周期ポテンシャルとバンドの基本事項【物性物理学】](../07/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 ホール効果【物性物理学】](../06/06_050.md){ .related__link }</li>
<li markdown>[第9章 ローレンツ模型と誘電関数【物性物理学】](../09/09_010.md){ .related__link }</li>
<li markdown>[2キャリア半金属の磁気抵抗とサイクロトロン共鳴【物性物理学・総合問題】](../13/13_920.md){ .related__link }</li>
</ul>
</section>
