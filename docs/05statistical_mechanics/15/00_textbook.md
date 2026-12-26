---
type: textbook
---

# 情報と熱力学の基本事項

第1章では，エントロピーを微視的状態数の対数 $S = k_{\mathrm{B}}\ln W$ として導入しました。ところがよく見直すと，ある系がどの微視的状態にあるかを知らない度合い，すなわち**情報の欠け具合**もまた同じ形の対数で測られています。

この章では，量子状態の**フォン・ノイマンエントロピー**と古典的な**シャノンエントロピー**から出発し，カノニカル分布がエントロピー最大化の答えであること，さらに**相対エントロピー**を通じて**熱力学第二法則**がそのまま導かれることを見ます。最後に，**相互情報量**と**マクスウェルの悪魔**によって，情報とエネルギーの厳密な結び付きを整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 確率とエントロピー](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第12章 密度行列](../12/00_textbook.md){ .related__link }</li>
</ul>
</section>

## フォン・ノイマンエントロピーとシャノンエントロピー

離散的な事象が確率 $\{p_i\}$ で起きるとき，確率分布がもつ不確かさの大きさを測る量が**シャノンエントロピー**です。

$$
H = -\sum_i p_i \ln p_i
$$

ただし $0\ln 0 = 0$ と定めます。どれか1つの事象だけが確率 $1$ で確実に起きるときは $H = 0$ になり，すべての事象が等確率 $p_i = \dfrac{1}{n}$ のときに最大値 $\ln n$ をとります。2択の確率分布 $p, 1 - p$ では，$p = \dfrac{1}{2}$ を頂点とする上に凸な山形になり，最大値は $\ln 2$ です。

<figure class="problem-figure" markdown>
![2択確率分布に対するシャノンエントロピーH(p)がp=1/2で最大値ln2をとる曲線](../../assets/figures/statistical-mechanics/15_000-t1-light.svg#only-light)
![2択確率分布に対するシャノンエントロピーH(p)がp=1/2で最大値ln2をとる曲線](../../assets/figures/statistical-mechanics/15_000-t1-dark.svg#only-dark)
</figure>

量子力学では，確率分布 $\{p_i\}$ の代わりに密度行列 $\rho$ を使って**フォン・ノイマンエントロピー**を定義します。

$$
S(\rho) = -k_{\mathrm{B}}\mathrm{Tr}(\rho\ln\rho)
$$

$\rho$ を固有値 $p_n$ と固有状態 $|n\rangle$ で対角化すれば $S = -k_{\mathrm{B}}\displaystyle\sum_n p_n \ln p_n$ となり，シャノンエントロピーに $k_{\mathrm{B}}$ を掛けた形そのものです。純粋状態では $S = 0$，すべての固有値が等しい最大混合状態では $S = k_{\mathrm{B}}\ln d$ になります。

第3章のカノニカル分布も，このエントロピーをエネルギー期待値 $\langle E\rangle = U$ と規格化 $\displaystyle\sum_n p_n = 1$ のもとで最大化するだけで自然に現れます。ラグランジュ未定乗数 $\beta$ を導入して変分すると $p_n = \dfrac{e^{-\beta E_n}}{Z}$ が一意に導かれ，ボルツマン因子が与えられた平均エネルギーだけを知っているときの最も偏りのない割り当てであることがわかります。

<div class="tb-box" data-title="シャノンとフォン・ノイマンのエントロピー" markdown>
$$
\begin{aligned}
H &= -\sum_i p_i \ln p_i \\
S(\rho) &= -k_{\mathrm{B}}\mathrm{Tr}(\rho\ln\rho)
\end{aligned}
$$

エネルギー期待値を固定して $S(\rho)$ を最大化すると，カノニカル密度行列 $\rho_{\mathrm{eq}} = \dfrac{e^{-\beta\hat{H}}}{Z}$ が得られます。
</div>

<div class="textbook-problems" markdown>
- [密度行列のエントロピー](15_010.md)
- [熱平衡状態とエントロピー最大化](15_020.md)
- [シャノンエントロピー](15_050.md)
</div>

## 量子相対エントロピーと熱力学第二法則

2つの状態 $\rho$ と $\sigma$ がどれだけ違うかを測る情報量が**量子相対エントロピー**です。

$$
D(\rho \| \sigma) = \mathrm{Tr}(\rho\ln\rho) - \mathrm{Tr}(\rho\ln\sigma)
$$

これはクラインの不等式によってつねに **$D(\rho \| \sigma) \ge 0$** を満たし，$\rho = \sigma$ のときだけ $0$ になります。

ここで基準状態 $\sigma$ に逆温度 $\beta$ の熱平衡状態 $\rho_{\mathrm{eq}} = \dfrac{e^{-\beta\hat{H}}}{Z}$ を代入してみます。$\ln\rho_{\mathrm{eq}} = -\beta\hat{H} - \ln Z$ を展開すると，非平衡自由エネルギー $F[\rho] = \mathrm{Tr}(\rho\hat{H}) - TS(\rho)$ と平衡自由エネルギー $F_{\mathrm{eq}} = -k_{\mathrm{B}}T\ln Z$ の差がそのまま出てきます。

$$
D(\rho \| \rho_{\mathrm{eq}}) = \beta\bigl(F[\rho] - F_{\mathrm{eq}}\bigr) \ge 0
$$

つまり熱平衡状態は，同じ温度で非平衡自由エネルギーを最小にする唯一の状態です。

<figure class="problem-figure" markdown>
![量子相対エントロピーと非平衡自由エネルギーが熱平衡状態ρ_eqで最小になる模式図](../../assets/figures/statistical-mechanics/15_000-t2-light.svg#only-light)
![量子相対エントロピーと非平衡自由エネルギーが熱平衡状態ρ_eqで最小になる模式図](../../assets/figures/statistical-mechanics/15_000-t2-dark.svg#only-dark)
</figure>

さらに，系と熱浴が最初は相関のない直積状態 $\rho(0)\otimes\rho_{\mathrm{eq, B}}$ にあり，全体がユニタリー発展したとします。全体のフォン・ノイマンエントロピーは保存されますが，系と熱浴のあいだに相関が生まれるため，部分系のエントロピーの和は必ず元より大きいか等しくなります。

これを相対エントロピーで整理すると，系が熱浴へ捨てた熱を $Q_{\mathrm{out}}$ として次のクラウジウスの不等式，すなわち**熱力学第二法則**がそのまま導かれます。

$$
\Delta S + \frac{Q_{\mathrm{out}}}{T} \ge 0
$$

<div class="tb-box" data-title="相対エントロピーと第二法則" markdown>
$$
\begin{aligned}
D(\rho \| \rho_{\mathrm{eq}}) &= \beta\bigl(F[\rho] - F_{\mathrm{eq}}\bigr) \ge 0 \\
\Delta S + \frac{Q_{\mathrm{out}}}{T} &\ge 0
\end{aligned}
$$

非平衡状態から熱平衡状態へ進む過程では，相対エントロピーは増加しない範囲で変化します。
</div>

<div class="textbook-problems" markdown>
- [量子相対エントロピー](15_030.md)
- [熱力学第二法則と情報](15_040.md)
</div>

## 相互情報量とマクスウェルの悪魔

2つの確率変数 $X$ と $Y$ のあいだにどれだけの相関があるか，$Y$ を知ることで $X$ の不確かさがどれだけ減るかを測る量が**相互情報量**です。

$$
I(X; Y) = \sum_{x, y} P(x, y)\ln\frac{P(x, y)}{P_X(x)P_Y(y)} = H(X) + H(Y) - H(X, Y)
$$

$X$ と $Y$ が完全に独立なら $I(X; Y) = 0$ であり，強い相関があるほど大きな正の値をとります。

<figure class="problem-figure" markdown>
![2つの情報量H(X)とH(Y)の重なり部分として表される相互情報量I(X;Y)のベン図](../../assets/figures/statistical-mechanics/15_000-t3-light.svg#only-light)
![2つの情報量H(X)とH(Y)の重なり部分として表される相互情報量I(X;Y)のベン図](../../assets/figures/statistical-mechanics/15_000-t3-dark.svg#only-dark)
</figure>

この情報量が熱力学の仕事に直結することを示す思考実験が**マクスウェルの悪魔**，なかでも1分子だけを使う**シラードのエンジン**です。体積 $V$ の箱を隔壁で左右 $V/2$ ずつに仕切り，悪魔が分子のいる側を測定して1ビットの情報を得ます。

その情報を使って分子のいない側からピストンを中央まで押し込み，分子のいる側を等温で体積 $V$ まで膨張させると，温度 $T$ の熱浴から熱を吸い上げて次の正の仕事を取り出すことができます。

$$
W = \int_{V/2}^V \frac{k_{\mathrm{B}}T}{V'}\,dV' = k_{\mathrm{B}}T\ln 2
$$

<figure class="problem-figure" markdown>
![1分子シラードのエンジンにおける隔壁挿入・測定・等温膨張のサイクル](../../assets/figures/statistical-mechanics/15_000-t4-light.svg#only-light)
![1分子シラードのエンジンにおける隔壁挿入・測定・等温膨張のサイクル](../../assets/figures/statistical-mechanics/15_000-t4-dark.svg#only-dark)
</figure>

一見すると単一の熱浴から無限に仕事を取り出せてしまい，第二法則が破れたように見えます。しかし悪魔が次のサイクルを始めるには，メモリに残った右か左かという1ビットの記録を**消去**して初期状態へ戻さなければなりません。

**ランダウアーの原理**によれば，1ビットの情報を不可逆に消去するには，熱浴へ少なくとも **$Q_{\mathrm{erase}} \ge k_{\mathrm{B}}T\ln 2$** の熱を捨てる必要があります。この最小コストがちょうど取り出せる仕事 $k_{\mathrm{B}}T\ln 2$ を打ち消すため，サイクル全体では熱力学第二法則がきちんと守られます。

<div class="tb-box" data-title="相互情報量とランダウアーの原理" markdown>
$$
\begin{aligned}
I(X; Y) &= H(X) + H(Y) - H(X, Y) \ge 0 \\
Q_{\mathrm{erase}} &\ge k_{\mathrm{B}}T\ln 2
\end{aligned}
$$

1ビットの情報獲得から取り出せる最大仕事と，その1ビットを消去する最小の熱散逸がともに $k_{\mathrm{B}}T\ln 2$ で釣り合います。
</div>

<div class="textbook-problems" markdown>
- [相互情報量](15_060.md)
- [マクスウェルの悪魔](15_070.md)
</div>

情報と熱力学のつながりがはっきりしたところで，最終章となる第16章では，量子情報に特有の相関である**量子もつれ**と，環境とのやり取りで生じる**開放量子系**の時間発展を学びます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第16章 量子もつれと開放量子系](../16/00_textbook.md){ .related__link }</li>
<li markdown>[第12章 密度行列](../12/00_textbook.md){ .related__link }</li>
</ul>
</section>
