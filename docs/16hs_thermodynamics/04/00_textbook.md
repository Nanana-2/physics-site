---
type: textbook
---

# 熱機関と不可逆変化の基本事項

第3章では，気体に加えた熱と気体がする仕事を結ぶ熱力学第一法則と4つの基本過程を学びました。しかしピストンを1回だけ膨張させても装置はやがて止まってしまうため，外部へ仕事を取り出し続けるには作業物質を元の状態へ戻す**熱力学サイクル**を組む必要があります。

この章では，1サイクルのエネルギー収支から熱を仕事に変える**熱機関**の効率の求め方を整理し，理想的な可逆機関である**カルノーサイクル**や実用的なエンジン模型を調べます。さらに熱が一方向にしか流れない自然界の規則である**熱力学第二法則**を学び，大学の熱力学の中心となる状態量**エントロピー**への橋渡しを行います。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 熱と温度・状態方程式](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第2章 気体分子運動論](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第3章 熱力学第一法則と状態変化](../03/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 熱機関の仕組みと熱効率

理想気体が $P\text{-}V$ グラフ上の閉じた経路を時計回りに1周して元の状態に戻ったとします。始状態と終状態が完全に同じであるため，状態量である内部エネルギーの1サイクルあたりの変化は必ず $\Delta U = 0$ になります。

熱力学第一法則を1サイクル全体に用いると，外部にした正味の仕事 $W$ は，高温側から吸収した総熱量 $Q_{\mathrm{in}}$ と低温側へ放出した総熱量 $Q_{\mathrm{out}}$ の差に等しくなります。

$$
W = Q_{\mathrm{in}} - Q_{\mathrm{out}}
$$

$P\text{-}V$ グラフで見ると，高い圧力で膨張する上側の過程で気体が外部にした正の仕事から，低い圧力で圧縮して元の体積へ戻す下側の過程で外部からされた仕事の大きさを差し引いた，閉曲線で囲まれた面積が正味の仕事 $W$ に一致します。

<figure class="problem-figure" markdown>
![時計回りのP-V閉曲線で囲まれた正味の仕事Wと吸熱Qin・放熱Qout](../../assets/figures/hs-thermodynamics/04_000-t1-light.svg#only-light)
![時計回りのP-V閉曲線で囲まれた正味の仕事Wと吸熱Qin・放熱Qout](../../assets/figures/hs-thermodynamics/04_000-t1-dark.svg#only-dark)
</figure>

熱機関の性能は，こちらが燃料などを燃やして投入した熱量 $Q_{\mathrm{in}}$ のうち，どれだけの割合を正味の仕事 $W$ に変換できたかを表す**熱効率** $e$ あるいは $\eta$ で評価します。ここで分母にとるのは正味の熱量 $Q_{\mathrm{in}} - Q_{\mathrm{out}}$ ではなく，**気体が外部から吸収した熱量 $Q_{\mathrm{in}}$ の合計だけ**である点に注意します。

$$
\begin{aligned}
e &= \frac{W}{Q_{\mathrm{in}}} \\
&= \frac{Q_{\mathrm{in}} - Q_{\mathrm{out}}}{Q_{\mathrm{in}}} \\
&= 1 - \frac{Q_{\mathrm{out}}}{Q_{\mathrm{in}}}
\end{aligned}
$$

作業物質を最初の体積へ戻すには，外部へ熱 $Q_{\mathrm{out}} > 0$ を捨てなければなりません。そのため熱効率 $e$ は必ず $1$ より小さくなります。

<div class="tb-box" data-title="熱サイクルのエネルギー収支と熱効率" markdown>
$$
\Delta U = 0
$$

$$
W = Q_{\mathrm{in}} - Q_{\mathrm{out}}
$$

$$
\begin{aligned}
e &= \frac{W}{Q_{\mathrm{in}}} \\
&= 1 - \frac{Q_{\mathrm{out}}}{Q_{\mathrm{in}}}
\end{aligned}
$$

1サイクルを通じた熱効率では，過程を吸熱区間と放熱区間に正しく切り分け，吸熱区間の熱量の和だけを分母の $Q_{\mathrm{in}}$ に入れます。
</div>

<aside class="rigor-note" data-summary="逆サイクルによる冷凍機・ヒートポンプと成績係数" markdown>
$P\text{-}V$ グラフ上で閉曲線を反時計回りに回すと，外部から仕事 $W > 0$ を投入することで低温側から熱 $Q_{\mathrm{C}}$ をくみ上げ，高温側へ熱 $Q_{\mathrm{H}} = Q_{\mathrm{C}} + W$ を送り出す**逆サイクル**になります。低温側を冷やす目的で使う装置を**冷凍機**，高温側を暖める目的で使う装置を**ヒートポンプ**と呼び，投入した仕事 $W$ に対する目的の熱量の比である成績係数 $\mathrm{COP}$ で性能を測ります。

$$
\begin{aligned}
\mathrm{COP}_{\mathrm{ref}} &= \frac{Q_{\mathrm{C}}}{W} \\
\mathrm{COP}_{\mathrm{HP}} &= \frac{Q_{\mathrm{H}}}{W} \\
&= \mathrm{COP}_{\mathrm{ref}} + 1
\end{aligned}
$$

熱機関と逆サイクルの詳しい解析は [熱機関の効率](../../03thermodynamics/03/03_010.md) および [冷凍機とヒートポンプ](../../03thermodynamics/03/03_060.md) で扱います。
</aside>

<div class="textbook-problems" markdown>
- [熱サイクルの正味の仕事](04_010.md)
- [熱機関の熱効率の定義と計算](04_020.md)
- [三角形サイクルの熱効率](04_030.md)
- [熱ポンプと冷凍機の成績係数](04_070.md)
- [直線変化を含むサイクルの吸熱と放熱の境界](04_080.md)
- [圧力温度グラフのサイクルと熱効率](04_110.md)
</div>

## カルノーサイクルと可逆・不可逆変化

現実のガソリンエンジンを模した**オットーサイクル**や外燃機関の**スターリングサイクル**など，熱サイクルにはさまざまな形があります。その中で，温度 $T_{\mathrm{H}}$ の高温熱源と温度 $T_{\mathrm{C}}$ の低温熱源の間で無駄な温度差による熱移動を起こさずに動かせる理想的な可逆サイクルが**カルノーサイクル**です。

カルノーサイクルは，温度 $T_{\mathrm{H}}$ での等温膨張，断熱膨張，温度 $T_{\mathrm{C}}$ での等温圧縮，断熱圧縮の4過程で構成されます。2つの断熱過程にポアソンの式 $TV^{\gamma - 1} = \text{const.}$ を用いると，高温側と低温側で体積の拡大率と縮小率が等しくなることから，吸収熱量 $Q_{\mathrm{H}}$ と放出熱量 $Q_{\mathrm{C}}$ の比が熱源の絶対温度の比 $\dfrac{Q_{\mathrm{C}}}{Q_{\mathrm{H}}} = \dfrac{T_{\mathrm{C}}}{T_{\mathrm{H}}}$ に一致します。これによりカルノーサイクルの熱効率 $e_{\mathrm{C}}$ は作業物質の種類によらず2つの熱源の温度だけで決まります。

$$
e_{\mathrm{C}} = 1 - \frac{T_{\mathrm{C}}}{T_{\mathrm{H}}}
$$

<figure class="problem-figure" markdown>
![2つの等温過程と2つの断熱過程からなるカルノーサイクルのP-V図](../../assets/figures/hs-thermodynamics/04_000-t2-light.svg#only-light)
![2つの等温過程と2つの断熱過程からなるカルノーサイクルのP-V図](../../assets/figures/hs-thermodynamics/04_000-t2-dark.svg#only-dark)
</figure>

熱が高温の物体から低温の物体へひとりでに流れる現象や真空への自由膨張のように，一度起こると周囲に変化を残さず自然に逆向きへ反転することができない変化を**不可逆変化**といいます。第一法則はエネルギーの総量が保存することしか述べませんが，自然界には変化の進む向きを定める**熱力学第二法則**があります。

同じ2つの熱源 $T_{\mathrm{H}}$，$T_{\mathrm{C}}$ の間で動くすべての熱機関について，熱力学第二法則から次の性質が成り立ちます。

- 不可逆な過程を含むどんな熱機関の効率 $e$ も，同じ2熱源間のカルノー効率 $e_{\mathrm{C}}$ を超えることはできず，$e \le e_{\mathrm{C}}$ が成り立ちます。
- 1つの熱源だけから熱を受け取り，他に何の変化も残さずにすべてを仕事に変え続ける第2種永久機関は作ることができません。

<div class="tb-box" data-title="カルノー効率と熱力学第二法則" markdown>
$$
e \le e_{\mathrm{C}} = 1 - \frac{T_{\mathrm{C}}}{T_{\mathrm{H}}}
$$

同じ2熱源の間で働く熱機関の中で，可逆なカルノーサイクルが理論上最大の熱効率を与えます。
</div>

<aside class="rigor-note" data-summary="クラウジウスの不等式とエントロピー増大則" markdown>
カルノー効率を上限とする不等式 $1 - \dfrac{Q_{\mathrm{C}}}{Q_{\mathrm{H}}} \le 1 - \dfrac{T_{\mathrm{C}}}{T_{\mathrm{H}}}$ を整理し，熱源から吸収する熱を正・放出する熱を負として符号付きで書き直します。

$$
\frac{Q_{\mathrm{H}}}{T_{\mathrm{H}}} + \frac{-Q_{\mathrm{C}}}{T_{\mathrm{C}}} \le 0
$$

温度が連続的に変わる熱源を含む一般のサイクルへ拡張した関係式が**クラウジウスの不等式**です。

$$
\oint \frac{d'Q}{T} \le 0
$$

すべての過程が可逆なときは等号が成り立つため，微小な可逆熱量を温度で割った量 $dS = \dfrac{d'Q_{\mathrm{rev}}}{T}$ を積分することで経路によらない状態量**エントロピー** $S$ を定義できます。熱の出入りがない断熱系や孤立系では自発的な変化に対してエントロピーが必ず増加する $\Delta S \ge 0$ が成り立ちます。詳しくは [熱力学第二法則の表現](../../03thermodynamics/04/04_010.md)，[クラウジウスの不等式](../../03thermodynamics/04/04_020.md)，および [熱伝導によるエントロピー生成](../../03thermodynamics/04/04_040.md) で扱います。
</aside>

<div class="textbook-problems" markdown>
- [オットーサイクルと断熱過程の効率](04_040.md)
- [スターリングサイクルの基本解析](04_050.md)
- [カルノーサイクルと最大熱効率](04_060.md)
- [可逆過程と不可逆過程のエントロピー変化](04_090.md)
- [クラウジウスの関係と熱効率の上限](04_100.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[熱機関と熱力学サイクルの基本事項【熱力学】](../../03thermodynamics/03/00_textbook.md){ .related__link }</li>
<li markdown>[カルノーサイクル【熱力学】](../../03thermodynamics/03/03_020.md){ .related__link }</li>
<li markdown>[オットーサイクル【熱力学】](../../03thermodynamics/03/03_030.md){ .related__link }</li>
<li markdown>[冷凍機とヒートポンプ【熱力学】](../../03thermodynamics/03/03_060.md){ .related__link }</li>
<li markdown>[熱力学第二法則とエントロピーの基本事項【熱力学】](../../03thermodynamics/04/00_textbook.md){ .related__link }</li>
<li markdown>[クラウジウスの不等式【熱力学】](../../03thermodynamics/04/04_020.md){ .related__link }</li>
</ul>
</section>
