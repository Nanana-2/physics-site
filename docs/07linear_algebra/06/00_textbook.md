---
type: textbook
---

# 物理への応用の基本事項

第5章までに学んだ固有値問題・直交対角化・ユニタリー対角化は，物理のさまざまな分野で同じ構造の問題を解くための共通の道具になります。連成した運動や結合したエネルギー準位も，固有ベクトルの基底へ移れば独立な要素の集まりにほぐれます。

この章では，力学の連成振動と剛体の慣性テンソル，量子力学の2準位系，そして厳密解が得られないときに使う変分原理までを順に整理します。さらに確率の遷移を扱うマルコフ行列と，正方でない一般の行列に広げた特異値分解を扱います。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[実対称行列の直交対角化【線形代数】](../04/04_050.md){ .related__link }</li>
<li markdown>[ユニタリー対角化【線形代数】](../05/05_020.md){ .related__link }</li>
</ul>
</section>

## 基準モード・主軸・二準位系

ばねでつながれた複数の質点の運動方程式は，行列を使って

$$
M\frac{d^2\boldsymbol{x}}{dt^2} = -K\boldsymbol{x}
$$

のように連立の形に書くことができます。

各質点の変位が互いに影響し合うためそのままでは解きにくいですが，固有値問題を解いて直交基底を取り直すと，すべての自由度が独立した単振動の組に分かれます。この独立な振動パターンを**基準モード**といいます。

<figure class="problem-figure" markdown>
![2質点連成振動の同位相モードと逆位相モード](../../assets/figures/linear-algebra/06_000-t1-light.svg#only-light)
![2質点連成振動の同位相モードと逆位相モード](../../assets/figures/linear-algebra/06_000-t1-dark.svg#only-dark)
</figure>

上の図のように，同位相で揺れるモードと逆位相で揺れるモードでは，それぞれ全体が1つの角振動数で振動します。一般の複雑な運動も，これら基準モードの重ね合わせとして表すことができます。

同じ実対称行列の対角化は，剛体の回転運動でも現れます。角速度 $\boldsymbol{\omega}$ と角運動量 $\boldsymbol{L}$ を結ぶ慣性テンソル $I$ は対称行列であるため，直交対角化によって非対角成分が消える3本の直交軸を選ぶことができます。これを**慣性主軸**といい，対角成分が**主慣性モーメント**になります。

量子力学で2つの状態が結合した**二準位系**のハミルトニアンでも，非対角成分があると固有エネルギーが押し広げられます。対角化する前のエネルギーが近づくほど非対角項の影響で固有値どうしが反発し，交差が避けられる様子を2次行列の固有値から見ることができます。

<div class="textbook-problems" markdown>
- [連成振動の基準モード](06_010.md)
- [慣性テンソルの主軸](06_020.md)
- [二準位系のハミルトニアン](06_030.md)
</div>

## レイリー商と変分原理・マルコフ行列

行列のサイズが大きくなったり，微分演算子の固有値問題を扱ったりすると，固有方程式を厳密に解くことが難しくなります。そのときに基底状態の固有値の上界を見積もる道具として**レイリー商**が役立ちます。

<div class="tb-box" data-title="レイリー商と変分原理" markdown>
実対称行列 $A$ の最小固有値を $\lambda_1$，最大固有値を $\lambda_n$ とするとき，任意の $\boldsymbol{x} \neq \boldsymbol{0}$ に対して定義されるレイリー商 $R(\boldsymbol{x})$ は

$$
R(\boldsymbol{x}) = \frac{\boldsymbol{x}^{\mathsf{T}} A \boldsymbol{x}}{\boldsymbol{x}^{\mathsf{T}} \boldsymbol{x}}
$$

の範囲に収まります。

$$
\lambda_1 \le R(\boldsymbol{x}) \le \lambda_n
$$
</div>

どのような試行ベクトル $\boldsymbol{x}$ を入れてもレイリー商は真の最小固有値 $\lambda_1$ 以上になるため，パラメータを含む試行ベクトルで $R(\boldsymbol{x})$ を最小にすれば，$\lambda_1$ によい上からのおさえを与えることができます。

確率の遷移を表す**マルコフ行列**では，各列または各行の和が $1$ で成分が非負であることから，固有値 $1$ が現れます。固有値 $1$ に対応する固有ベクトルが，時間が経っても変わらない**定常分布**を与えます。

<div class="textbook-problems" markdown>
- [レイリー商と変分原理](06_040.md)
- [マルコフ行列と定常分布](06_050.md)
</div>

## 特異値分解

これまでの対角化は正方行列だけを対象にしていましたが，実際のデータ解析や量子もつれの解析では長方形の $m \times n$ 行列 $A$ を扱う場面も多くあります。こうした一般の行列を2組の正規直交基底で分解するのが**特異値分解**です。

<figure class="problem-figure" markdown>
![特異値分解によって単位円が楕円に写される図形的な意味](../../assets/figures/linear-algebra/06_000-t2-light.svg#only-light)
![特異値分解によって単位円が楕円に写される図形的な意味](../../assets/figures/linear-algebra/06_000-t2-dark.svg#only-dark)
</figure>

上の図のように，任意の行列 $A$ の作用は，右側の空間の正規直交基底 $\{\boldsymbol{v}_j\}$ を左側の空間の正規直交基底 $\{\boldsymbol{u}_i\}$ へ移し，各軸を**特異値** $\sigma_i \ge 0$ 倍に伸縮させる操作として表せます。

$$
A = U \Sigma V^{\mathsf{T}}
$$

$A^{\mathsf{T}} A$ は対称行列になるため，その非負の固有値の平方根として特異値 $\sigma_i$ を求めることができます。これを使うと，逆行列をもたない長方形行列に対しても擬似逆行列を定義することができます。

<aside class="rigor-note" data-summary="特異値分解と最小二乗法の関係" markdown>
特異値分解で $0$ でない特異値だけを逆数にして並べることでつくる擬似逆行列 $A^+$ は，第4章で学んだ最小二乗解 $\hat{\boldsymbol{x}} = A^+ \boldsymbol{b}$ を与えます。さらに階数が落ちて解が一意でない場合でも，ノルム $\|\hat{\boldsymbol{x}}\|$ が最小になる解を選び出すことができます。
</aside>

<div class="textbook-problems" markdown>
- [特異値分解](06_060.md)
</div>

ここまでで物理のモデルに現れる固有値問題と分解の枠組みを一通り確認しました。最後の第7章では，逆行列や連立方程式を効率よく手計算・数値計算するためのアルゴリズムと射影行列の代数を整理します。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第7章 計算の技法の基本事項【線形代数】](../07/00_textbook.md){ .related__link }</li>
<li markdown>[二つの質点の連成振動【力学】](../../01mechanics/06/06_010.md){ .related__link }</li>
<li markdown>[慣性モーメントと主軸【力学】](../../01mechanics/09/09_010.md){ .related__link }</li>
</ul>
</section>
