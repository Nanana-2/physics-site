---
type: textbook
---

# 相平衡と相転移の基本事項

温度や圧力を変えると，物質は固体・液体・気体といった異なる**相**の間を行き来します。第5章で導いたように，等温・定圧の環境ではギブズ自由エネルギー $G(T, P, n) = \mu n$ が最小になる状態が安定です。

この性質とギブズ・デュエムの関係式を用いると，2つの相が共存して平衡を保つ条件や，相図の上で相境界線がどのような傾きを描くのかを一般的に求めることができます。この章では，潜熱を伴う**一次相転移**の一般則であるクラペイロンの式と，ファンデルワールス気体に見る気液転移と臨界点の振る舞いを整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[状態量・状態方程式・準静的過程の基本事項【熱力学】](../01/00_textbook.md){ .related__link }</li>
<li markdown>[ギブズ自由エネルギー【熱力学】](../05/05_030.md){ .related__link }</li>
<li markdown>[ギブズ・デュエムの関係式【熱力学】](../05/05_070.md){ .related__link }</li>
</ul>
</section>

## 相平衡条件と一次相転移・クラペイロンの式

単一の成分からなる物質で，相 A と相 B が同じ温度 $T$・同じ圧力 $P$ のもとで接して共存している状況を考えます。全体のギブズ自由エネルギーは $G = n_{\mathrm{A}}\mu_{\mathrm{A}}(T, P) + n_{\mathrm{B}}\mu_{\mathrm{B}}(T, P)$ で与えられるため，相 A から相 B へ物質が微小量 $dn$ だけ移ったときの変化は次の式になります。

$$
dG = \left(\mu_{\mathrm{B}} - \mu_{\mathrm{A}}\right)dn
$$

等温・定圧では $G$ が最小のときに平衡が保たれるため，$dG = 0$ より2つの相の**化学ポテンシャル**が等しいことが**相平衡条件**になります。

$$
\mu_{\mathrm{A}}(T, P) = \mu_{\mathrm{B}}(T, P)
$$

もし $\mu_{\mathrm{A}} > \mu_{\mathrm{B}}$ であれば物質は $\mu$ の低い相 B へ移り，$\mu$ の等しい組 $(T, P)$ だけが相図上の**相平衡線**すなわち共存曲線として残ります。

<figure class="problem-figure" markdown>
![純物質のP-T相図と三重点および臨界点](../../assets/figures/thermodynamics/06_000-t1-light.svg#only-light)
![純物質のP-T相図と三重点および臨界点](../../assets/figures/thermodynamics/06_000-t1-dark.svg#only-dark)
</figure>

上の図のように，固相・液相・気相の3相が同時に共存する点が**三重点** $\mathrm{TP}$ であり，液相と気相の境界線が終わる点が**臨界点** $\mathrm{CP}$ です。定圧 $P$ のもとで相境界を横切って相 A から相 B へ移るとき，温度を一定に保ったまま1モルあたり**潜熱** $L$ を吸収する現象を**一次相転移**といいます。

1モルあたりのエントロピーを $s$，エンタルピーを $h$ とおくと，$T$ 一定での可逆な熱吸収からエントロピー変化は $\Delta s = \dfrac{L}{T}$ となり，定圧での吸収熱はエンタルピーの差 $L = \Delta h$ に等しくなります。$\mu_{\mathrm{A}} = \mu_{\mathrm{B}}$ 自体は連続ですが，その1階微分である $s = -\left(\dfrac{\partial \mu}{\partial T}\right)_P$ と1モル体積 $v = \left(\dfrac{\partial \mu}{\partial P}\right)_T$ が不連続に跳ぶ点が一次相転移の特徴です。

相平衡線に沿って $(T, P)$ から $(T + dT, P + dP)$ へわずかに移動しても相平衡は保たれるため，$d\mu_{\mathrm{A}} = d\mu_{\mathrm{B}}$ が成り立ちます。ギブズ・デュエムの関係式 $d\mu = -s\,dT + v\,dP$ を代入して整理すると，共存曲線の傾きを与える**クラペイロンの式**が導かれます。

$$
\frac{dP}{dT} = \frac{\Delta s}{\Delta v} = \frac{L}{T\,\Delta v}
$$

ここで $\Delta s = s_{\mathrm{B}} - s_{\mathrm{A}}$，$\Delta v = v_{\mathrm{B}} - v_{\mathrm{A}}$ です。ほとんどの物質では融解によって体積が増える $\Delta v > 0$ のため融解線の傾きは正になりますが，氷が水へ溶ける場合は $\Delta v < 0$ となるため相図の破線のように傾きが負になり，圧力を上げると融点が下がります。

とくに液体から気体への蒸発のように，$v_{\mathrm{gas}} \gg v_{\mathrm{liq}}$ かつ気相を理想気体 $v_{\mathrm{gas}} \approx \dfrac{RT}{P}$ とみなせる領域では，$\Delta v \approx \dfrac{RT}{P}$ を代入することで**クラウジウス・クラペイロンの式**が得られます。

$$
\frac{d\ln P}{dT} = \frac{L}{RT^2}
$$

潜熱 $L$ を定数とみなして積分すると，蒸気圧が温度とともに指数関数的に急増する形 $P \propto e^{-L/(RT)}$ が求まります。

<div class="tb-box" data-title="相平衡条件とクラペイロンの式" markdown>
$$
\begin{aligned}
\mu_{\mathrm{A}}(T, P) &= \mu_{\mathrm{B}}(T, P) \\
\frac{dP}{dT} &= \frac{\Delta s}{\Delta v} = \frac{L}{T\,\Delta v} \\
\frac{d\ln P}{dT} &= \frac{L}{RT^2}
\end{aligned}
$$

第3式のクラウジウス・クラペイロンの式は，気相を理想気体とし $v_{\mathrm{gas}} \gg v_{\mathrm{liq}}$ のもとで成り立ちます。
</div>

<div class="textbook-problems" markdown>
- [相平衡条件](06_010.md)
- [一次相転移と潜熱](06_020.md)
- [クラペイロンの式](06_030.md)
- [クラウジウス・クラペイロンの式](06_040.md)
</div>

## ファンデルワールス気体の相転移と臨界点

相転移の様子を具体的な状態方程式から見るために，第1章で導入した1モルあたりのファンデルワールスの状態方程式へ戻ります。

$$
P = \frac{RT}{v - b} - \frac{a}{v^2}
$$

下の図のように，臨界温度 $T_{\mathrm{c}}$ より高い温度 $T > T_{\mathrm{c}}$ では圧力 $P$ はモル体積 $v$ とともに単調に減少します。ところが $T < T_{\mathrm{c}}$ に下がると，等温曲線に極小と極大が現れ，途中で $\left(\dfrac{\partial P}{\partial v}\right)_T > 0$ すなわち等温圧縮率 $\kappa_T < 0$ となる力学的に不安定な領域が生じます。

<figure class="problem-figure" markdown>
![ファンデルワールス等温線とマクスウェルの等面積則](../../assets/figures/thermodynamics/06_000-t2-light.svg#only-light)
![ファンデルワールス等温線とマクスウェルの等面積則](../../assets/figures/thermodynamics/06_000-t2-dark.svg#only-dark)
</figure>

実際の自然界では，このような不安定領域を通る代わりに，一定の共存圧力 $P_{\mathrm{coex}}$ のもとで液相 $v_{\mathrm{l}}$ と気相 $v_{\mathrm{g}}$ が共存し，$P$-$v$ 図上では水平な直線で結ばれます。共存圧力 $P_{\mathrm{coex}}$ は両相の化学ポテンシャルが等しい条件 $\mu_{\mathrm{g}} - \mu_{\mathrm{l}} = \displaystyle\int_{P_{\mathrm{coex}}}^{P_{\mathrm{coex}}} v\,dP$ から決まります。ファンデルワールス等温線に沿って部分積分を行うと，上の図の水平線の下側と上側にできる2つの灰色の領域の面積が等しいという**マクスウェルの等面積則**が得られます。

$$
\int_{v_{\mathrm{l}}}^{v_{\mathrm{g}}} \left(P(v, T) - P_{\mathrm{coex}}\right) dv = 0
$$

温度を $T_{\mathrm{c}}$ へ近づけていくと液相の体積 $v_{\mathrm{l}}$ と気相の体積 $v_{\mathrm{g}}$ の差が縮まり，ちょうど**臨界点** $T = T_{\mathrm{c}}$ で等温線の極大と極小が1点に合流して水平な変曲点になります。この条件 $\left(\dfrac{\partial P}{\partial v}\right)_T = 0$ および $\left(\dfrac{\partial^2 P}{\partial v^2}\right)_T = 0$ をファンデルワールスの式に解くと，臨界定数 $(v_{\mathrm{c}}, T_{\mathrm{c}}, P_{\mathrm{c}})$ が定数 $a, b$ だけで求まります。さらに $(T - T_{\mathrm{c}})$ のべき乗で両相のモル体積の差 $v_{\mathrm{g}} - v_{\mathrm{l}} \propto (T_{\mathrm{c}} - T)^{1/2}$ や圧縮率の発散を調べると，平均場型の**臨界指数**が現れます。

<aside class="rigor-note" data-summary="一次相転移と連続相転移の違い" markdown>
臨界点より低い温度での気液転移では体積やエントロピーが不連続に飛び，潜熱を伴う一次相転移になります。これに対してちょうど臨界点 $T = T_{\mathrm{c}}$ や強磁性体のキュリー温度では，ギブズ自由エネルギーの1階微分は連続なまま潜熱が $0$ になり，2階微分にあたる比熱や等温圧縮率が発散または不連続に跳ぶ**連続相転移**または**二次相転移**になります。
</aside>

<div class="tb-box" data-title="マクスウェルの等面積則と臨界点" markdown>
$$
\begin{aligned}
v_{\mathrm{c}} &= 3b \\
T_{\mathrm{c}} &= \frac{8a}{27Rb} \\
P_{\mathrm{c}} &= \frac{a}{27b^2}
\end{aligned}
$$

臨界点では $\left(\dfrac{\partial P}{\partial v}\right)_T = 0$ かつ $\left(\dfrac{\partial^2 P}{\partial v^2}\right)_T = 0$ が成り立ちます。
</div>

<div class="textbook-problems" markdown>
- [ファンデルワールス気体の相転移](06_050.md)
- [臨界点と臨界指数の基礎](06_060.md)
</div>

これで熱力学の基本概念・エネルギー・サイクル・エントロピー・熱力学ポテンシャル・相転移までが一通りそろいました。続く第7章の総合問題では，重力場や核生成・自由エネルギー展開などの応用課題に取り組み，さらに統計力学ではこれらの熱力学法則が多数の粒子の力学からどのように現れるかを学びます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[液滴の核生成と過冷却【熱力学・総合問題】](../07/07_920.md){ .related__link }</li>
<li markdown>[1次転移と2次転移をつなぐ自由エネルギー【熱力学・総合問題】](../07/07_940.md){ .related__link }</li>
<li markdown>[重力場中の理想気体と対流の安定性【熱力学・総合問題】](../07/07_910.md){ .related__link }</li>
<li markdown>[ミクロカノニカル分布のエントロピー【統計力学】](../../05statistical_mechanics/02/02_020.md){ .related__link }</li>
</ul>
</section>
