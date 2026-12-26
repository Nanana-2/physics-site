---
type: textbook
---

# ブラケット記法と量子力学の描像の基本事項

第1章では，量子力学の状態を位置の関数 $\psi(x)$ で表しました。ただ，電子のスピンのように位置をもたない自由度を扱うには，位置の関数 $\psi(x)$ だけでは窮屈になります。

そこで特定の表し方に寄らず，状態そのものを抽象的なベクトルとして扱う**ブラケット記法**を導入します。

この視点に立つと，第1章の積分はベクトルの内積そのものになり，微分方程式は行列の固有値問題や時間発展を見通す3つの描像へとつながります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[一次独立と基底【線形代数】](../../07linear_algebra/01/01_010.md){ .related__link }</li>
<li markdown>[内積とノルム【線形代数】](../../07linear_algebra/04/04_010.md){ .related__link }</li>
<li markdown>[エルミート行列の固有値【線形代数】](../../07linear_algebra/05/05_010.md){ .related__link }</li>
<li markdown>[フーリエ変換の性質【積分変換】](../../10integral_transforms/03/03_030.md){ .related__link }</li>
</ul>
</section>

## 状態ベクトルとブラケット記法・行列表現

3次元空間のベクトル $\boldsymbol{v}$ は，どの向きに座標軸を引くかとは無関係に存在しています。座標軸を決めて初めて成分 $(v_x, v_y, v_z)$ が定まります。

量子力学の状態も同じで，位置という座標軸に射影した成分が第1章の波動関数 $\psi(x)$ です。そして第1章では，2つの状態の直交性 $\int_{-\infty}^{\infty} \phi^*(x)\psi(x)\,dx = 0$ や期待値 $\int_{-\infty}^{\infty} \psi^*(x)\hat{A}\psi(x)\,dx$ をつねに積分で計算していました。

この積分は，左側の関数に複素共役をとって掛けて足し上げるため，線形代数のベクトルの内積と同じ構造をしています。

そこで位置 $x$ という具体的な変数から離れ，状態そのものを**ケット** $|\psi\rangle$ と書き，左側から複素共役をとって内積を作る相棒を**ブラ** $\langle\phi|$ と書きます。正規直交基底 $\{|n\rangle\}$ で $|\psi\rangle = \sum_n c_n |n\rangle$ と展開されるとき，対応するブラは各係数の複素共役をとって次の形になります。

$$
\langle\psi| = \sum_n c_n^* \langle n|
$$

<figure class="problem-figure" markdown>
![正規直交基底への状態ベクトルの射影](../../assets/figures/quantum-mechanics/02_000-t1-light.svg#only-light)
![正規直交基底への状態ベクトルの射影](../../assets/figures/quantum-mechanics/02_000-t1-dark.svg#only-dark)
</figure>

ブラとケットを並べた $\langle\phi|\psi\rangle$ は複素数の内積を表し，順序を入れ替えると複素共役をとった $(\langle\phi|\psi\rangle)^* = \langle\psi|\phi\rangle$ になります。位置基底で表した第1章の積分は，ブラケット記法ではそのまま次の式に対応します。

$$
\begin{aligned}
\langle\phi|\psi\rangle &= \int_{-\infty}^{\infty} \phi^*(x)\psi(x)\,dx \\
\langle\psi|\hat{A}|\psi\rangle &= \int_{-\infty}^{\infty} \psi^*(x)\hat{A}\psi(x)\,dx
\end{aligned}
$$

第1章で見慣れた位置の積分を $\langle\phi|\psi\rangle$ や $\langle\psi|\hat{A}|\psi\rangle$ と書けば，離散的な基底の和 $\sum_n b_n^* c_n$ とまったく同じ形で扱えます。エルミート演算子の固有関数の直交性と規格化条件も，$\langle m|n\rangle = \delta_{mn}$ の1本にまとまります。

逆にケットの後ろにブラを背中合わせに並べた $|\phi\rangle\langle\psi|$ は数ではありません。右から来た状態 $|\chi\rangle$ を受け取ると，$\bigl(|\phi\rangle\langle\psi|\bigr)|\chi\rangle = \bigl(\langle\psi|\chi\rangle\bigr)|\phi\rangle$ のように内積 $\langle\psi|\chi\rangle$ 倍して $|\phi\rangle$ の向きへ移す演算子です。

特に $|n\rangle\langle n|$ は状態ベクトルから基底 $|n\rangle$ に沿った成分だけを取り出すため，**射影演算子**と呼ばれます。

さらに任意の演算子 $\hat{A}$ に対して，正規直交基底で両側を挟んだ複素数 $A_{mn} = \langle m|\hat{A}|n\rangle$ を**行列要素**と呼びます。なぜこれが線形代数の行列になるのかを，状態 $|\psi'\rangle = \hat{A}|\psi\rangle$ の成分 $c_m' = \langle m|\psi'\rangle$ から確かめます。

$$
\begin{aligned}
|\psi'\rangle &= \hat{A}\sum_n c_n |n\rangle \\
\langle m|\psi'\rangle &= \sum_n \langle m|\hat{A}|n\rangle c_n \\
c_m' &= \sum_n A_{mn} c_n
\end{aligned}
$$

このように基底を1つ決めれば，状態は列ベクトル $(c_1, c_2, \dots)^T$ になり，演算子の作用は行列 $(A_{mn})$ の掛け算になります。

また演算子 $\hat{A}$ の**エルミート共役** $\hat{A}^\dagger$ は，任意の状態に対して $\langle\phi|\hat{A}^\dagger|\psi\rangle = \langle\psi|\hat{A}|\phi\rangle^*$ を満たす演算子として定義されます。物理量に対応するエルミート演算子 $\hat{A}^\dagger = \hat{A}$ では行列要素が $A_{mn} = A_{nm}^*$ となり，線形代数で学ぶエルミート行列そのものに一致します。

<div class="tb-box" data-title="ブラケット記法と行列表現" markdown>
$$
\begin{aligned}
|\psi\rangle &= \sum_n c_n |n\rangle \\
\langle\psi| &= \sum_n c_n^* \langle n| \\
A_{mn} &= \langle m|\hat{A}|n\rangle
\end{aligned}
$$

内積は $\langle\phi|\psi\rangle^* = \langle\psi|\phi\rangle$ を満たし，エルミート演算子 $\hat{A}^\dagger = \hat{A}$ の行列要素は $A_{mn} = A_{nm}^*$ となります。
</div>

ブラとケットの基本や行列要素の計算は，次の2題で身につけます。

<div class="textbook-problems" markdown>
- [ブラケット記法の基本](02_010.md)
- [演算子の行列要素](02_040.md)
</div>

## 完全性関係と表示の変換

ブラケット記法で最も頻繁に登場する道具が，次の**完全性関係**です。

$$
\sum_n |n\rangle\langle n| = \hat{I}
$$

右辺の $\hat{I}$ は状態を変えない単位演算子です。そのため数式の途中にいつでも好きな基底の $\hat{I}$ を差し込んで，抽象的な式を具体的な成分へ展開できます。

たとえば $|\psi\rangle$ の左に $\hat{I}$ を掛けると，展開係数 $c_n$ が内積 $\langle n|\psi\rangle$ であることもそのまま出てきます。

$$
\begin{aligned}
|\psi\rangle &= \hat{I}|\psi\rangle \\
&= \sum_n |n\rangle\langle n|\psi\rangle
\end{aligned}
$$

さらに規格化条件 $\langle\psi|\psi\rangle = 1$ や期待値 $\langle\psi|\hat{A}|\psi\rangle$ の間にも $\hat{I}$ を差し込んでみます。

$$
\begin{aligned}
\langle\psi|\psi\rangle &= \langle\psi|\hat{I}|\psi\rangle = \sum_n |\langle n|\psi\rangle|^2 = \sum_n |c_n|^2 \\
\langle\psi|\hat{A}|\psi\rangle &= \langle\psi|\hat{I}\hat{A}\hat{I}|\psi\rangle = \sum_{m, n} c_m^* A_{mn} c_n
\end{aligned}
$$

規格化条件 $\langle\psi|\psi\rangle = 1$ と比べると，物理量を測ったときに固有状態 $|n\rangle$ が見つかる確率は展開係数の絶対値の2乗 $|c_n|^2 = |\langle n|\psi\rangle|^2$ であることが読み取れます。

位置や運動量のように連続な値をとる基底でも，和を積分に替えるだけでまったく同じ仕組みが使えます。

$$
\begin{aligned}
\int_{-\infty}^{\infty} |x\rangle\langle x|\,dx &= \hat{I} \\
\int_{-\infty}^{\infty} |p\rangle\langle p|\,dp &= \hat{I}
\end{aligned}
$$

第1章の波動関数 $\psi(x)$ は，状態 $|\psi\rangle$ を位置の固有ブラ $\langle x|$ で射影して取り出した成分 $\psi(x) = \langle x|\psi\rangle$ そのものです。同様に運動量の固有ブラ $\langle p|$ で射影した $\phi(p) = \langle p|\psi\rangle$ を**運動量表示の波動関数**と呼びます。

位置表示 $\psi(x)$ から運動量表示 $\phi(p)$ へ移りたいときは，間に位置の完全性関係を差し込んで計算します。$\langle p|x\rangle = \langle x|p\rangle^*$ と $\langle x|p\rangle = \dfrac{1}{\sqrt{2\pi\hbar}}e^{ipx/\hbar}$ を使うと，フーリエ変換の式が自然に導かれます。

$$
\begin{aligned}
\phi(p) &= \langle p|\psi\rangle \\
&= \langle p|\hat{I}|\psi\rangle \\
&= \int_{-\infty}^{\infty} \langle p|x\rangle\langle x|\psi\rangle\,dx \\
&= \frac{1}{\sqrt{2\pi\hbar}}\int_{-\infty}^{\infty} \psi(x)\,e^{-\frac{i}{\hbar}px}\,dx
\end{aligned}
$$

逆に運動量表示の利点は，位置表示では微分 $-i\hbar\dfrac{d}{dx}$ だった運動量演算子 $\hat{p}$ が，運動量基底では固有値 $p$ によって $\langle p|\hat{p}|\psi\rangle = p\phi(p)$ という単なる掛け算へ変わることです。計算しやすい表示を選んで式を解き，最後に $|p\rangle\langle p|$ の完全性関係を挟んだ逆フーリエ変換で位置表示へ戻せます。

<aside class="rigor-note" data-summary="連続基底の規格化と ⟨x|p⟩ の形を確認する" markdown>
連続基底ではクロネッカーのデルタ $\delta_{mn}$ の代わりにディラックのデルタ関数を使い，$\langle x|x'\rangle = \delta(x - x')$，$\langle p|p'\rangle = \delta(p - p')$ と規格化します。

位置表示での運動量固有状態 $|p\rangle$ の固有値方程式 $-i\hbar\dfrac{d}{dx}\langle x|p\rangle = p\langle x|p\rangle$ を解くと，$\langle x|p\rangle = C e^{ipx/\hbar}$ となります。

これを $\int_{-\infty}^{\infty} \langle p'|x\rangle\langle x|p\rangle\,dx = \delta(p' - p)$ に代入してデルタ関数のフーリエ積分表示 $\int_{-\infty}^{\infty} e^{i(p-p')x/\hbar}\,dx = 2\pi\hbar\,\delta(p - p')$ と比べると，係数 $|C| = \dfrac{1}{\sqrt{2\pi\hbar}}$ が定まります。
</aside>

<div class="tb-box" data-title="完全性関係と表示の対応" markdown>
$$
\begin{aligned}
\sum_n |n\rangle\langle n| &= \hat{I} \\
\int_{-\infty}^{\infty} |x\rangle\langle x|\,dx &= \hat{I} \\
\phi(p) &= \frac{1}{\sqrt{2\pi\hbar}}\int_{-\infty}^{\infty} \psi(x)\,e^{-\frac{i}{\hbar}px}\,dx
\end{aligned}
$$

展開係数と位置表示の波動関数はそれぞれ $c_n = \langle n|\psi\rangle$，$\psi(x) = \langle x|\psi\rangle$ で与えられます。
</div>

基底展開や表示の変換は，次の2題で確かめられます。

<div class="textbook-problems" markdown>
- [完全性関係と基底展開](02_020.md)
- [位置表示と運動量表示](02_030.md)
</div>

## 時間発展の3つの描像とハイゼンベルク方程式

時間に依存しないハミルトニアン $\hat{H}$ をもつ系では，シュレーディンガー方程式 $i\hbar\dfrac{d}{dt}|\psi_{\mathrm{S}}(t)\rangle = \hat{H}|\psi_{\mathrm{S}}(t)\rangle$ を形式的に積分することで，時刻 $0$ の状態から時刻 $t$ の状態へ移す**時間発展演算子** $\hat{U}(t) = e^{-i\hat{H}t/\hbar}$ が定義できます。

$$
|\psi_{\mathrm{S}}(t)\rangle = \hat{U}(t)|\psi_{\mathrm{S}}(0)\rangle
$$

$\hat{H}$ がエルミート演算子 $\hat{H}^\dagger = \hat{H}$ であるため，その指数関数 $\hat{U}(t)$ は $\hat{U}^\dagger(t)\hat{U}(t) = e^{i\hat{H}t/\hbar}e^{-i\hat{H}t/\hbar} = \hat{I}$ を満たすユニタリー演算子になります。その結果，時間発展の途中で状態のノルム $\langle\psi_{\mathrm{S}}(t)|\psi_{\mathrm{S}}(t)\rangle = \langle\psi_{\mathrm{S}}(0)|\hat{U}^\dagger\hat{U}|\psi_{\mathrm{S}}(0)\rangle = 1$ はつねに保たれます。

測定をくり返したときの平均は，物理量 $\hat{A}$ の期待値になります。この期待値に $\hat{U}(t)$ を代入して括弧の結び方を変えると，まったく同じ期待値を与える2通りの見方が現れます。

$$
\begin{aligned}
\langle \psi_{\mathrm{S}}(t)|\hat{A}_{\mathrm{S}}|\psi_{\mathrm{S}}(t)\rangle &= \bigl(\langle \psi_{\mathrm{S}}(0)|\hat{U}^\dagger(t)\bigr)\hat{A}_{\mathrm{S}}\bigl(\hat{U}(t)|\psi_{\mathrm{S}}(0)\rangle\bigr) \\
&= \langle \psi_{\mathrm{S}}(0)|\Bigl(\hat{U}^\dagger(t)\hat{A}_{\mathrm{S}}\hat{U}(t)\Bigr)|\psi_{\mathrm{S}}(0)\rangle
\end{aligned}
$$

<figure class="problem-figure" markdown>
![シュレーディンガー描像とハイゼンベルク描像の対比](../../assets/figures/quantum-mechanics/02_000-t2-light.svg#only-light)
![シュレーディンガー描像とハイゼンベルク描像の対比](../../assets/figures/quantum-mechanics/02_000-t2-dark.svg#only-dark)
</figure>

1行目のように演算子 $\hat{A}_{\mathrm{S}}$ を固定して状態ベクトルを動かす立場を**シュレーディンガー描像**といいます。2行目のように状態 $|\psi_{\mathrm{H}}\rangle = |\psi_{\mathrm{S}}(0)\rangle$ を固定し，演算子の方を $\hat{A}_{\mathrm{H}}(t) = \hat{U}^\dagger(t)\hat{A}_{\mathrm{S}}\hat{U}(t)$ と動かす立場を**ハイゼンベルク描像**といいます。

ではハイゼンベルク描像の演算子 $\hat{A}_{\mathrm{H}}(t)$ はどのような時間変化の式に従うでしょうか。$\hat{A}_{\mathrm{S}}$ が時間に陽に依存しない場合，$\dfrac{d\hat{U}}{dt} = -\dfrac{i}{\hbar}\hat{H}\hat{U}$ および $\dfrac{d\hat{U}^\dagger}{dt} = \dfrac{i}{\hbar}\hat{U}^\dagger\hat{H}$ を用いて直接 $t$ で微分してみます。

$$
\begin{aligned}
\frac{d\hat{A}_{\mathrm{H}}(t)}{dt} &= \frac{d\hat{U}^\dagger}{dt}\hat{A}_{\mathrm{S}}\hat{U} + \hat{U}^\dagger\hat{A}_{\mathrm{S}}\frac{d\hat{U}}{dt} \\
&= \frac{i}{\hbar}\hat{U}^\dagger\hat{H}\hat{A}_{\mathrm{S}}\hat{U} - \frac{i}{\hbar}\hat{U}^\dagger\hat{A}_{\mathrm{S}}\hat{H}\hat{U} \\
&= \frac{1}{i\hbar}\bigl[\hat{A}_{\mathrm{H}}(t), \hat{H}\bigr]
\end{aligned}
$$

3行目では $\hat{H}$ と $\hat{U}$ が交換することと $\hat{U}\hat{U}^\dagger = \hat{I}$ を用いました。これが**ハイゼンベルクの運動方程式**です。

この式から，2つの大切な性質がすぐに読み取れます。1つ目は，$[\hat{A}_{\mathrm{S}}, \hat{H}] = 0$ のようにハミルトニアンと交換する物理量は $\dfrac{d\hat{A}_{\mathrm{H}}}{dt} = 0$ となり**保存量**になることです。

2つ目は，ハミルトニアン $\hat{H} = \dfrac{\hat{p}^2}{2m} + V(\hat{x})$ に対して位置 $\hat{x}_{\mathrm{H}}$ と運動量 $\hat{p}_{\mathrm{H}}$ の方程式を計算すると，古典力学の運動方程式と同じ形の演算子の式 $\dfrac{d\hat{x}_{\mathrm{H}}}{dt} = \dfrac{\hat{p}_{\mathrm{H}}}{m}$ および $\dfrac{d\hat{p}_{\mathrm{H}}}{dt} = -V'(\hat{x}_{\mathrm{H}})$ が現れることです。

実際の問題では，井戸型ポテンシャルや孤立原子のようにすでに解ける系 $\hat{H}_0$ へ，外から当てた光や電場などの弱い影響 $\hat{H}_{\mathrm{I}}$ が後から加わり，$\hat{H} = \hat{H}_0 + \hat{H}_{\mathrm{I}}$ と分かれる場面がよくあります。

そのままシュレーディンガー方程式で追うと $\hat{H}_0$ による決まりきった速い時間変化まで毎回抱え込むため，わかっている $\hat{H}_0$ の動きだけを演算子側へ預け，加わった $\hat{H}_{\mathrm{I}}$ による正味の変化だけを状態側で追います。

この第3の立場を**相互作用描像**といい，のちの時間依存摂動論で光の吸収や放出を計算するときに使います。

<aside class="rigor-note" data-summary="相互作用描像の定義と時間発展方程式を導く" markdown>
$\hat{U}_0(t) = e^{-i\hat{H}_0 t/\hbar}$ を用いて，状態と演算子を $|\psi_{\mathrm{I}}(t)\rangle = \hat{U}_0^\dagger(t)|\psi_{\mathrm{S}}(t)\rangle$，$\hat{A}_{\mathrm{I}}(t) = \hat{U}_0^\dagger(t)\hat{A}_{\mathrm{S}}\hat{U}_0(t)$ と定めます。

演算子 $\hat{A}_{\mathrm{I}}(t)$ はハイゼンベルク描像と同じ手順で $\dfrac{d\hat{A}_{\mathrm{I}}}{dt} = \dfrac{1}{i\hbar}[\hat{A}_{\mathrm{I}}, \hat{H}_0]$ に従います。

一方，状態 $|\psi_{\mathrm{I}}(t)\rangle$ を時間微分してシュレーディンガー方程式 $i\hbar\dfrac{d}{dt}|\psi_{\mathrm{S}}(t)\rangle = (\hat{H}_0 + \hat{H}_{\mathrm{I}})|\psi_{\mathrm{S}}(t)\rangle$ を代入すると，$\hat{H}_0$ の項が打ち消し合って次の式だけが残ります。

$$
i\hbar\frac{d}{dt}|\psi_{\mathrm{I}}(t)\rangle = \hat{H}_{\mathrm{I,I}}(t)|\psi_{\mathrm{I}}(t)\rangle
$$

ここで $\hat{H}_{\mathrm{I,I}}(t) = \hat{U}_0^\dagger(t)\hat{H}_{\mathrm{I}}\hat{U}_0(t)$ であり，相互作用が小さいときの時間依存摂動論の出発点になります。
</aside>

<div class="tb-box" data-title="時間発展の表式とハイゼンベルク方程式" markdown>
$\hat{U}(t) = e^{-i\hat{H}t/\hbar}$ とおくと，2つの描像は次のように書けます。

$$
\begin{aligned}
|\psi_{\mathrm{S}}(t)\rangle &= \hat{U}(t)|\psi_{\mathrm{S}}(0)\rangle \\
\hat{A}_{\mathrm{H}}(t) &= \hat{U}^\dagger(t)\hat{A}_{\mathrm{S}}\hat{U}(t) \\
\frac{d\hat{A}_{\mathrm{H}}(t)}{dt} &= \frac{1}{i\hbar}[\hat{A}_{\mathrm{H}}(t), \hat{H}]
\end{aligned}
$$

$[\hat{A}_{\mathrm{S}}, \hat{H}] = 0$ を満たす物理量は時間によらず保存します。
</div>

3つの描像における時間発展の計算と期待値の等価性は，次の4題で実際に手を動かして確かめます。

<div class="textbook-problems" markdown>
- [シュレーディンガー描像](02_050.md)
- [ハイゼンベルク描像](02_060.md)
- [シュレーディンガー描像とハイゼンベルク描像の等価性](02_070.md)
- [相互作用描像](02_080.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[共振器の中の原子と光子【量子力学・総合問題】](../17/17_910.md){ .related__link }</li>
<li markdown>[東大理物 令和8年度 第1問：1次元周期ポテンシャル【院試過去問】](../../pastexam/todai-ributsu/R8_1.md){ .related__link }</li>
</ul>
</section>
