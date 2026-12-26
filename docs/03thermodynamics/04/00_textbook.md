---
type: textbook
---

# 熱力学第二法則とエントロピーの基本事項

熱力学第一法則は，熱と仕事を含めたエネルギーが保存することだけを述べます。しかし現実の自然界では，熱い紅茶が部屋の空気から熱を奪って勝手に沸騰したり，箱の片側に一度広がった気体が自発的に元の半分へ戻ったりすることは起きません。

このような現象の一方通行性を定める法則が**熱力学第二法則**です。この章では，第3章で見た熱機関の効率の上限を手がかりに**クラウジウスの不等式**を導き，不可逆性の向きを測る新しい状態量である**エントロピー** $S$ の定義と計算方法，さらに統計力学とのつながりを整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[状態量・状態方程式・準静的過程の基本事項【熱力学】](../01/00_textbook.md){ .related__link }</li>
<li markdown>[熱力学第一法則と内部エネルギーの基本事項【熱力学】](../02/00_textbook.md){ .related__link }</li>
<li markdown>[熱機関と熱力学サイクルの基本事項【熱力学】](../03/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 熱力学第二法則とクラウジウスの不等式

自然現象の向きを決める熱力学第二法則には，表現の異なる2つの代表的な経験則があります。1つは，1つの熱源から熱を受け取り，それをすべて仕事に変えて他に変化を残さないサイクルはつくれないという**ケルビン・プランクの原理**であり，もう1つは，何の補償も残さず低温の物体から高温の物体へ熱を移す変化は起きないという**クラウジウスの原理**です。

一方に反する装置が存在すると仮定すると，その装置と通常のカルノー機関や逆サイクルを組み合わせてもう一方にも反する現象をつくれるため，2つの原理は論理的に同じ内容を述べています。この法則から，同じ2つの熱源の間で働く任意の熱機関の効率 $\eta = 1 - \dfrac{Q_{\mathrm{C}}}{Q_{\mathrm{H}}}$ はカルノー効率 $\eta_{\mathrm{C}} = 1 - \dfrac{T_{\mathrm{C}}}{T_{\mathrm{H}}}$ を超えることができないと導かれます。熱源から吸収する熱量を正，放出する熱量を負として符号付きで表すため $Q_{\mathrm{C}}' = -Q_{\mathrm{C}}$ とおくと，$\dfrac{Q_{\mathrm{H}}}{T_{\mathrm{H}}} + \dfrac{Q_{\mathrm{C}}'}{T_{\mathrm{C}}} \le 0$ になります。

温度が連続的に変わる多数の熱源から微小熱量 $d'Q$ を受け取りながら1周する一般のサイクルへこの関係を広げると，**クラウジウスの不等式**が得られます。

$$
\oint \frac{d'Q}{T} \le 0
$$

ここで $T$ は熱を受け取る相手である熱源の絶対温度です。とくにサイクルのすべての過程が可逆であるときに限り等号が成り立ち，$\displaystyle\oint_{\mathrm{rev}} \dfrac{d'Q_{\mathrm{rev}}}{T} = 0$ となります。

<div class="tb-box" data-title="クラウジウスの不等式とエントロピーの定義" markdown>
$$
\begin{aligned}
\oint \frac{d'Q}{T} &\le 0 \\
dS &= \frac{d'Q_{\mathrm{rev}}}{T}
\end{aligned}
$$

不等式の等号はサイクルが可逆であるときに限り成り立ちます。
</div>

<div class="textbook-problems" markdown>
- [熱力学第二法則の表現](04_010.md)
- [クラウジウスの不等式](04_020.md)
</div>

## 状態量としてのエントロピーと計算の方法

可逆サイクルについて $\displaystyle\oint_{\mathrm{rev}} \dfrac{d'Q_{\mathrm{rev}}}{T} = 0$ が成り立つことは，積分の値が途中の経路によらないことを表します。実際，下の図のように状態 A から状態 B へ向かう2本の可逆経路 $C_1, C_2$ を考えると，$C_1$ で進んで $C_2$ を逆戻りする可逆サイクルから $\displaystyle\int_{C_1} \dfrac{d'Q_{\mathrm{rev}}}{T} = \displaystyle\int_{C_2} \dfrac{d'Q_{\mathrm{rev}}}{T}$ が従います。

<figure class="problem-figure" markdown>
![状態空間における可逆経路の独立性と不可逆経路の置換](../../assets/figures/thermodynamics/04_000-t1-light.svg#only-light)
![状態空間における可逆経路の独立性と不可逆経路の置換](../../assets/figures/thermodynamics/04_000-t1-dark.svg#only-dark)
</figure>

したがって，基準となる状態 $\mathrm{O}$ を決めておけば，任意の平衡状態 $\mathrm{A}$ に対してただ1つの値をもつ状態量**エントロピー** $S$ を定義することができます。

$$
S(\mathrm{B}) - S(\mathrm{A}) = \int_{\mathrm{A}}^{\mathrm{B}} \frac{d'Q_{\mathrm{rev}}}{T}
$$

ここで実務上たいへん大切なのは，自由膨張や急激な加熱のような**不可逆過程におけるエントロピー変化の計算方法**です。上の図の破線 $\mathrm{irr}$ のような不可逆過程そのものに沿って $d'Q/T$ を積分しても $\Delta S$ にはなりません。しかし $S$ は状態量なので，始状態 A と終状態 B さえ同じであれば，実際の不可逆過程をそのまま追う代わりに，A と B を結ぶ可逆等温膨張などの**仮想的な可逆過程**を自分で1つ選んで $\dfrac{d'Q_{\mathrm{rev}}}{T}$ を積分すれば正しい $\Delta S$ を求めることができます。

たとえば定積熱容量 $C_V$ が一定の理想気体が $(T_1, V_1)$ から $(T_2, V_2)$ へ変化するとき，第一法則 $d'Q_{\mathrm{rev}} = C_V\,dT + P\,dV$ を $T$ で割って積分すると，エントロピー変化は次の式で表されます。

$$
\Delta S = C_V\ln\frac{T_2}{T_1} + nR\ln\frac{V_2}{V_1}
$$

この結果から，断熱条件下で真空へ自由膨張して $T_2 = T_1$，体積が $V_1$ から $V_2$ へ増えただけでも，気体のエントロピーは $\Delta S = nR\ln(V_2/V_1) > 0$ だけ増えることがわかります。また，同じ温度・圧力の2種類の理想気体 A，B をそれぞれ $n$ モルずつ混ぜると，それぞれが体積 $V$ から $2V$ へ広がったのと同じ計算になり，**混合エントロピー** $\Delta S_{\mathrm{mix}} = 2nR\ln 2 > 0$ が生じます。一方，もともと仕切りの両側に同じ種類の気体が入っていたときは仕切りを外しても状態は変わらず $\Delta S = 0$ となる点に注意が必要であり，この違いは統計力学における同種粒子の区別不可能性とギブズのパラドックスにつながります。

<div class="tb-box" data-title="理想気体のエントロピー変化" markdown>
$$
\begin{aligned}
\Delta S &= C_V\ln\frac{T_2}{T_1} + nR\ln\frac{V_2}{V_1} \\
\Delta S &= C_P\ln\frac{T_2}{T_1} - nR\ln\frac{P_2}{P_1}
\end{aligned}
$$

不可逆過程の $\Delta S$ は，同じ始状態と終状態を結ぶ可逆経路に沿った積分 $\displaystyle\int \dfrac{d'Q_{\mathrm{rev}}}{T}$ で求めます。
</div>

<div class="textbook-problems" markdown>
- [理想気体のエントロピー変化](04_030.md)
- [自由膨張とエントロピー](04_050.md)
- [混合エントロピー](04_060.md)
</div>

## エントロピー増大の原理と統計的意味

状態 A から不可逆過程 $\mathrm{irr}$ で状態 B へ移り，可逆経路 $C$ で A へ戻るサイクルにクラウジウスの不等式を用いると，$\displaystyle\int_{\mathrm{A}\to\mathrm{B},\,\mathrm{irr}} \dfrac{d'Q}{T} + \displaystyle\int_{\mathrm{B}\to\mathrm{A},\,\mathrm{rev}} \dfrac{d'Q_{\mathrm{rev}}}{T} \le 0$ となります。第2項が $S(\mathrm{A}) - S(\mathrm{B})$ に等しいことから，任意の変化に対して次の不等式が成り立ちます。

$$
\Delta S \ge \int \frac{d'Q}{T}
$$

とくに外部と熱をやり取りしない**断熱系**や，熱も仕事もやり取りしない**孤立系**では $d'Q = 0$ となるため，自発的な変化が進むときエントロピーは決して減りません。

$$
\Delta S \ge 0
$$

これが**エントロピー増大の原理**です。たとえば温度 $T_{\mathrm{H}}$ の高温物体と温度 $T_{\mathrm{C}}$ の低温物体を接触させて微小熱量 $d'Q > 0$ が移ると，全体のエントロピー変化は $dS_{\mathrm{total}} = \left(\dfrac{1}{T_{\mathrm{C}}} - \dfrac{1}{T_{\mathrm{H}}}\right)d'Q > 0$ となります。

<figure class="problem-figure" markdown>
![2物体の熱接触における全エントロピー極大と平衡条件](../../assets/figures/thermodynamics/04_000-t2-light.svg#only-light)
![2物体の熱接触における全エントロピー極大と平衡条件](../../assets/figures/thermodynamics/04_000-t2-dark.svg#only-dark)
</figure>

上の図のように，エネルギーのやり取りを通じて全エントロピーが増え続け，両者の温度が等しくなった $T_1 = T_2$ の点で $S_{\mathrm{total}}$ は最大に達して熱平衡になります。したがって孤立系では**エントロピー最大原理**が平衡状態を決める指導原理になります。

最後に，熱力学で定義したエントロピー $dS = d'Q_{\mathrm{rev}}/T$ は，統計力学における微視的な状態数 $W$ を用いた**ボルツマンの関係式**と厳密につながっています。

$$
S = k_{\mathrm{B}}\ln W
$$

たとえば $N$ 個の理想気体分子が等温のまま体積 $V_1$ から $V_2$ へ広がると，1分子の取りうる空間位置の体積が $V_2/V_1$ 倍になるため全体の微視的状態数は $W_2/W_1 = (V_2/V_1)^N$ 倍になります。これをボルツマンの式に入れると $\Delta S_{\mathrm{stat}} = Nk_{\mathrm{B}}\ln(V_2/V_1) = nR\ln(V_2/V_1)$ となり，熱力学的定義から導いた表式と完全に一致します。

<div class="textbook-problems" markdown>
- [熱伝導によるエントロピー生成](04_040.md)
- [エントロピーの多角的定義と整合性](04_070.md)
</div>

これで熱力学第一法則と第二法則が1つの枠組みにまとまり，可逆な平衡状態どうしの変化を $dU = T\,dS - P\,dV$ という基本関係式で書くことができるようになりました。続く第5章では，この式を変形して実験条件に合わせやすい**熱力学ポテンシャル**と，偏微分の関係式である**マクスウェルの関係式**を整理します。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第5章 熱力学ポテンシャルとマクスウェルの関係式の基本事項【熱力学】](../05/00_textbook.md){ .related__link }</li>
<li markdown>[ボルツマンエントロピー【統計力学】](../../05statistical_mechanics/01/01_040.md){ .related__link }</li>
<li markdown>[エントロピー最大原理【統計力学】](../../05statistical_mechanics/01/01_060.md){ .related__link }</li>
</ul>
</section>
