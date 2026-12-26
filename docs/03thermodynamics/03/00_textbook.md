---
type: textbook
---

# 熱機関と熱力学サイクルの基本事項

第2章で見たように，気体を膨張させれば外部へ仕事を取り出すことができます。しかしピストンを一度押し出しただけでは装置はそこで止まってしまいます。続けて仕事を取り出し続けるには，作業物質を元の状態へ戻す**熱力学サイクル**を組む必要があります。

この章では，熱を受け取って仕事に変える**熱機関**の効率がなぜ 1 になることができないのかを確認し，理論上最大の効率を与えるカルノーサイクルと代表的な実用サイクルを整理します。さらにサイクルを逆向きに動かして冷やす・温める**冷凍機とヒートポンプ**の働きを見ます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[状態量・状態方程式・準静的過程の基本事項【熱力学】](../01/00_textbook.md){ .related__link }</li>
<li markdown>[熱力学第一法則と内部エネルギーの基本事項【熱力学】](../02/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 熱機関と熱効率

熱力学サイクルを1周すると，作業物質は最初と同じ状態に返るため，状態量である内部エネルギーの変化は $\Delta U = 0$ になります。したがって熱力学第一法則から，1サイクルで外部にする正味の仕事 $W$ は，サイクル全体で吸収した正味の熱量 $Q_{\mathrm{net}}$ に等しくなります。

下の図の (a) のように，温度 $T_{\mathrm{H}}$ の高温熱源から熱量 $Q_{\mathrm{H}} > 0$ を受け取り，外部へ正の仕事 $W > 0$ を行い，残りの熱量 $Q_{\mathrm{C}} > 0$ を温度 $T_{\mathrm{C}}$ の低温熱源へ放出する装置を**熱機関**といいます。エネルギー保存から $W = Q_{\mathrm{H}} - Q_{\mathrm{C}}$ が成り立ちます。

<figure class="problem-figure" markdown>
![熱機関と逆サイクルにおける熱と仕事のやり取り](../../assets/figures/thermodynamics/03_000-t1-light.svg#only-light)
![熱機関と逆サイクルにおける熱と仕事のやり取り](../../assets/figures/thermodynamics/03_000-t1-dark.svg#only-dark)
</figure>

熱機関の性能は，高温熱源から受け取った熱 $Q_{\mathrm{H}}$ のうちどれだけの割合を仕事 $W$ に変えられたかを表す**熱効率** $\eta$ で測ります。

$$
\eta = \frac{W}{Q_{\mathrm{H}}} = 1 - \frac{Q_{\mathrm{C}}}{Q_{\mathrm{H}}}
$$

作業物質を元の状態へ戻して次の膨張に備えるには，膨張時より低い圧力で圧縮して元の体積へ戻す必要があり，サイクルのどこかでどうしても低温熱源へ熱 $Q_{\mathrm{C}} > 0$ を捨てなければなりません。そのため，どれほど摩擦をなくしても $\eta = 1$ の機関を作ることはできません。

<div class="textbook-problems" markdown>
- [熱機関の効率](03_010.md)
</div>

## カルノーサイクルと実用サイクル

熱機関の効率をできる限り高くするには，サイクルの途中で熱の無駄遣いである不可逆な変化を起こさないようにする必要があります。すなわち，熱の出入りは熱源と同じ温度を保つ等温過程だけに限って行い，温度を変える部分は熱の出入りがない断熱過程でつなぐのが理想です。

温度 $T_{\mathrm{H}}$ の高温熱源と温度 $T_{\mathrm{C}}$ の低温熱源の間で，2つの可逆等温過程と2つの可逆断熱過程を組み合わせて動くサイクルを**カルノーサイクル**といいます。

<figure class="problem-figure" markdown>
![カルノーサイクルのP-V図と仕事](../../assets/figures/thermodynamics/03_000-t2-light.svg#only-light)
![カルノーサイクルのP-V図と仕事](../../assets/figures/thermodynamics/03_000-t2-dark.svg#only-dark)
</figure>

上の図で，等温膨張 $1 \to 2$ で高温熱源から $Q_{\mathrm{H}} = nRT_{\mathrm{H}}\ln(V_2/V_1)$ を吸収し，断熱膨張 $2 \to 3$ で温度を $T_{\mathrm{C}}$ まで下げます。続いて等温圧縮 $3 \to 4$ で低温熱源へ $Q_{\mathrm{C}} = nRT_{\mathrm{C}}\ln(V_3/V_4)$ を放出し，断熱圧縮 $4 \to 1$ で元の状態へ返ります。2つの断熱過程にポアソンの式を使うと $TV^{\gamma - 1}$ が一定であることから体積比が等しく $V_2/V_1 = V_3/V_4$ になるため，$\dfrac{Q_{\mathrm{C}}}{Q_{\mathrm{H}}} = \dfrac{T_{\mathrm{C}}}{T_{\mathrm{H}}}$ が成り立ち，**カルノー効率** $\eta_{\mathrm{C}}$ が熱源の温度だけで決まります。

$$
\eta_{\mathrm{C}} = 1 - \frac{T_{\mathrm{C}}}{T_{\mathrm{H}}}
$$

同じ2つの熱源の間で動く熱機関では，どの作業物質を用いても可逆であれば効率は $\eta_{\mathrm{C}}$ に等しく，不可逆な過程を含めば必ず $\eta \le \eta_{\mathrm{C}}$ になります。

一方，実際のエンジンや外燃機関では等温過程を実現しにくいため，定積過程や定圧過程を組み合わせたサイクルが使われます。下の図に代表的な3つの実用サイクルの $P$-$V$ 図を並べます。

<figure class="problem-figure" markdown>
![オットーサイクルとディーゼルサイクルとスターリングサイクルの比較](../../assets/figures/thermodynamics/03_000-t3-light.svg#only-light)
![オットーサイクルとディーゼルサイクルとスターリングサイクルの比較](../../assets/figures/thermodynamics/03_000-t3-dark.svg#only-dark)
</figure>

- 図の (a) の**オットーサイクル**はガソリンエンジンの模型で，2つの断熱過程と2つの定積過程からなります。最大体積と最小体積の比である圧縮比を $r$ とおくと，効率は $\eta = 1 - r^{1-\gamma}$ で与えられます。
- 図の (b) の**ディーゼルサイクル**は加熱過程を定圧過程に置き換えた模型です。実際のディーゼル機関では，空気だけを高い圧縮比で圧縮して高温にし，そこへ噴射した燃料を自然発火させます。
- 図の (c) の**スターリングサイクル**は2つの等温過程と2つの定積過程からなります。定積冷却で捨てる熱を**再生器**に蓄えて定積加熱で再利用できる理想極限では，カルノーサイクルと同じ効率 $\eta_{\mathrm{C}}$ に達します。

<div class="tb-box" data-title="熱機関の熱効率とカルノー効率" markdown>
$$
\begin{aligned}
\eta &= \frac{W}{Q_{\mathrm{H}}} = 1 - \frac{Q_{\mathrm{C}}}{Q_{\mathrm{H}}} \\
\eta_{\mathrm{C}} &= 1 - \frac{T_{\mathrm{C}}}{T_{\mathrm{H}}}
\end{aligned}
$$

カルノーサイクルでは熱のやり取りが $\dfrac{Q_{\mathrm{C}}}{Q_{\mathrm{H}}} = \dfrac{T_{\mathrm{C}}}{T_{\mathrm{H}}}$ を満たし，2つの熱源間で達成できる最大の効率を与えます。
</div>

<div class="textbook-problems" markdown>
- [カルノーサイクル](03_020.md)
- [オットーサイクル](03_030.md)
- [ディーゼルサイクル](03_040.md)
- [スターリングサイクル](03_050.md)
</div>

## 冷凍機・ヒートポンプと不可逆性

可逆な熱機関をまったく逆向きに動かすと，冒頭の図の (b) のように外部から仕事 $W > 0$ を加えることで低温熱源 $T_{\mathrm{C}}$ から熱 $Q_{\mathrm{C}}$ を汲み上げ，高温熱源 $T_{\mathrm{H}}$ へ熱 $Q_{\mathrm{H}} = Q_{\mathrm{C}} + W$ を送り出す**逆サイクル**になります。

この仕組みで低温側を冷やす目的で使う装置を**冷凍機**といい，高温側を暖める目的で使う装置を**ヒートポンプ**といいます。それぞれの性能は，投入した仕事 $W$ に対して目的の熱量をどれだけ運べたかを表す**成績係数** $\mathrm{COP}$ で評価します。

$$
\begin{aligned}
\mathrm{COP}_{\mathrm{ref}} &= \frac{Q_{\mathrm{C}}}{W} = \frac{Q_{\mathrm{C}}}{Q_{\mathrm{H}} - Q_{\mathrm{C}}} \\
\mathrm{COP}_{\mathrm{HP}} &= \frac{Q_{\mathrm{H}}}{W} = \mathrm{COP}_{\mathrm{ref}} + 1
\end{aligned}
$$

可逆なカルノーサイクルを逆向きに動かしたときが理想的な上限になり，$\mathrm{COP}_{\mathrm{ref}}^{\mathrm{C}} = \dfrac{T_{\mathrm{C}}}{T_{\mathrm{H}} - T_{\mathrm{C}}}$，$\mathrm{COP}_{\mathrm{HP}}^{\mathrm{C}} = \dfrac{T_{\mathrm{H}}}{T_{\mathrm{H}} - T_{\mathrm{C}}}$ となります。温度差 $T_{\mathrm{H}} - T_{\mathrm{C}}$ が小さいほど成績係数は $1$ よりずっと大きくなり，与えた仕事以上の熱を運ぶことができます。

現実の熱機関や冷凍機では，有限の温度差を介した熱伝導や内部摩擦を避けることができません。たとえば作業物質と熱源の間に有限の温度差があると，余分な不可逆性が生じて低温熱源へ捨てる熱 $Q_{\mathrm{C}}$ が増えるため，実際の効率 $\eta_{\mathrm{irrev}}$ は常にカルノー効率 $\eta_{\mathrm{C}}$ を下回ります。この不可逆性によって失われる仕事の大きさを定量的に捉えるのが，次章で導入するエントロピーです。

<div class="tb-box" data-title="冷凍機とヒートポンプの成績係数" markdown>
$$
\begin{aligned}
\mathrm{COP}_{\mathrm{ref}} &= \frac{Q_{\mathrm{C}}}{W} \le \frac{T_{\mathrm{C}}}{T_{\mathrm{H}} - T_{\mathrm{C}}} \\
\mathrm{COP}_{\mathrm{HP}} &= \frac{Q_{\mathrm{H}}}{W} \le \frac{T_{\mathrm{H}}}{T_{\mathrm{H}} - T_{\mathrm{C}}}
\end{aligned}
$$

同じ逆サイクルでは常に $\mathrm{COP}_{\mathrm{HP}} = \mathrm{COP}_{\mathrm{ref}} + 1$ の関係が成り立ちます。
</div>

<div class="textbook-problems" markdown>
- [冷凍機とヒートポンプ](03_060.md)
- [不可逆熱機関の効率](03_070.md)
</div>

ここまで熱機関の効率には自然法則による越えられない上限があることを見てきました。続く第4章では，この制限を一般の法則として定式化する**熱力学第二法則**と，不可逆性の向きを測る状態量である**エントロピー**を学びます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第4章 熱力学第二法則とエントロピーの基本事項【熱力学】](../04/00_textbook.md){ .related__link }</li>
<li markdown>[異なる比熱をもつ物体間の可逆熱機関と相転移【熱力学・総合問題】](../07/07_930.md){ .related__link }</li>
</ul>
</section>
