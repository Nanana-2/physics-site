---
type: textbook
---

# フーリエ変換の基本事項

第1章で学んだフーリエ級数は，周期的な関数を整数倍の振動数をもつ離散的な波の和に分解する道具でした。しかし物理で出会う多くの現象は，1度きり発せられる光パルスや空間に局在した波束のように周期をもちません。周期 $L$ を無限大へ引き延ばすと，離散的だったスペクトルの間隔 $\Delta k = 2\pi / L$ が無限に細かくなり，級数の和が積分へと姿を変えます。これが**フーリエ変換**です。

この章では，フーリエ変換と逆変換の定義から出発し，ガウス関数や指数減衰の変換，平行移動や微分を掛け算へ変える基本性質，畳み込み定理，パーセバルの等式，そして波の広がりとスペクトル幅を結ぶ不確定性関係を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 フーリエ級数の基本事項【積分変換】](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第2章 デルタ関数の基本事項【積分変換】](../02/00_textbook.md){ .related__link }</li>
</ul>
</section>

## フーリエ変換と逆変換の定義

周期 $L$ の複素フーリエ級数において，基本波数間隔 $\Delta k = 2\pi/L$ と離散波数 $k_n = n\,\Delta k$ を導入し，$\hat{f}(k_n) = L c_n$ とおいて $L \to \infty$ の極限をとると，和 $\sum_n (\Delta k / 2\pi) \hat{f}(k_n) e^{ik_n x}$ が連続な積分へと移り変わります。

<figure class="problem-figure" markdown>
![周期を無限大にしたときの離散スペクトルから連続スペクトルへの移行図](../../assets/figures/integral-transforms/03_000-t1-light.svg#only-light)
![周期を無限大にしたときの離散スペクトルから連続スペクトルへの移行図](../../assets/figures/integral-transforms/03_000-t1-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="フーリエ変換と逆変換" markdown>
関数 $f(x)$ のフーリエ変換 $\hat{f}(k) = \mathcal{F}[f](k)$ とその逆変換は次式で与えられます。

$$
\begin{aligned}
\hat{f}(k) &= \int_{-\infty}^{\infty} f(x)e^{-ikx}\,dx \\
f(x) &= \frac{1}{2\pi}\int_{-\infty}^{\infty} \hat{f}(k)e^{ikx}\,dk
\end{aligned}
$$
</div>

$2\pi$ の因子を変換と逆変換のどちらに入れるか，あるいは両方に $1/\sqrt{2\pi}$ ずつ分けるかは分野による約束ごとの違いにすぎません。ここでは物理学で広く用いられる，変換側に因子 $1$，逆変換側に $1/(2\pi)$ を置く規約を採用しています。

実際，元の式へ逆変換を代入して積分の順序を入れ替えると，第2章のデルタ関数のフーリエ表示によって次のように確かに $f(x)$ へ戻ることが確かめられます。

$$
\frac{1}{2\pi}\int_{-\infty}^{\infty} \left(\int_{-\infty}^{\infty} f(x')e^{-ikx'}\,dx'\right) e^{ikx}\,dk = \int_{-\infty}^{\infty} f(x')\delta(x - x')\,dx' = f(x)
$$

代表的な基本例として，ガウス関数 $e^{-ax^2}$ は平方完成と複素積分経路の移動により，フーリエ変換後も再びガウス関数になるという美しい不変性をもちます。また，実空間で指数関数的に減衰する波形 $e^{-a|x|}$ を変換すると，共鳴曲線の形をしたローレンツ関数が現れます。

$$
\begin{aligned}
\mathcal{F}\bigl[e^{-ax^2}\bigr](k) &= \sqrt{\frac{\pi}{a}}\,e^{-k^2/(4a)} \quad (a > 0) \\
\mathcal{F}\bigl[e^{-a|x|}\bigr](k) &= \frac{2a}{k^2 + a^2} \quad (a > 0)
\end{aligned}
$$

<div class="textbook-problems" markdown>
- [ガウス関数のフーリエ変換](03_010.md)
- [指数減衰とローレンツ関数](03_020.md)
</div>

## フーリエ変換の性質と畳み込み定理

フーリエ変換が物理で重宝される最大の理由は，解析的な微分操作を単純な代数計算へ変換してくれる点にあります。平行移動，スケール変換，および微分に対する変換則を並べておきます。

$$
\begin{aligned}
\mathcal{F}[f(x - x_0)](k) &= e^{-ikx_0}\hat{f}(k) \\
\mathcal{F}[f'(x)](k) &= ik\,\hat{f}(k) \\
\mathcal{F}[f''(x)](k) &= -k^2\hat{f}(k) \\
\mathcal{F}[f(cx)](k) &= \frac{1}{|c|}\hat{f}\left(\frac{k}{c}\right)
\end{aligned}
$$

ただし微分の公式では $|x| \to \infty$ で $f(x) \to 0$ を用いて部分積分を行っています。実空間での微分 $d/dx$ が波数空間では $ik$ の掛け算に置き換わるため，微分方程式の解法が劇的に簡単になります。

さらに，2つの関数 $f(x), g(x)$ の重ね合わせ積分である**畳み込み**を次のように定義します。

$$
(f * g)(x) = \int_{-\infty}^{\infty} f(x - y)g(y)\,dy
$$

この複雑な積分も，フーリエ変換を通すと波数ごとの単純な積へと分解されます。これが**畳み込み定理**です。

<div class="tb-box" data-title="畳み込み定理" markdown>
2つの関数 $f, g$ の畳み込みのフーリエ変換は，それぞれのフーリエ変換の積に等しくなります。

$$
\mathcal{F}[f * g](k) = \hat{f}(k)\hat{g}(k)
$$
</div>

<div class="textbook-problems" markdown>
- [フーリエ変換の性質](03_030.md)
- [畳み込み定理](03_040.md)
</div>

## パーセバルの等式と不確定性関係

フーリエ級数のときと同様に，実空間のエネルギー総量や内積は波数空間でも等しく保たれます。これをフーリエ変換の**パーセバルの等式**あるいはプランシュレルの定理といいます。

$$
\int_{-\infty}^{\infty} f(x)g^*(x)\,dx = \frac{1}{2\pi}\int_{-\infty}^{\infty} \hat{f}(k)\hat{g}^*(k)\,dk
$$

とくに $g = f$ とおけば，2乗ノルムの保存則が得られます。

$$
\int_{-\infty}^{\infty} |f(x)|^2\,dx = \frac{1}{2\pi}\int_{-\infty}^{\infty} |\hat{f}(k)|^2\,dk
$$

一方，スケール変換の式 $\mathcal{F}[f(cx)](k) = \hat{f}(k/c)/|c|$ に着目すると，実空間で幅を $1/c$ 倍に押し縮めると波数空間のスペクトルは逆に $c$ 倍に広がることがわかります。

<figure class="problem-figure" markdown>
![実空間の幅と波数空間の幅が反比例する不確定性関係の図](../../assets/figures/integral-transforms/03_000-t2-light.svg#only-light)
![実空間の幅と波数空間の幅が反比例する不確定性関係の図](../../assets/figures/integral-transforms/03_000-t2-dark.svg#only-dark)
</figure>

図のように，短いパルス信号ほど広い周波数帯域を含み，逆に単一波数に近い長い波列ほど空間的に大きく広がります。平均値が $0$ の規格化された波に対し，位置と波数の分散を

$$
\begin{aligned}
(\Delta x)^2 &= \int_{-\infty}^{\infty} x^2 |f(x)|^2\,dx \\
(\Delta k)^2 &= \frac{1}{2\pi}\int_{-\infty}^{\infty} k^2 |\hat{f}(k)|^2\,dk
\end{aligned}
$$

と定義してコーシー・シュワルツの不等式を用いると，次の定量的な下限が得られます。

$$
\Delta x\,\Delta k \ge \frac{1}{2}
$$

ここで等号が成り立つのは，ガウス型の波束の場合に限られます。量子力学においてド・ブロイの関係 $p = \hbar k$ を掛けたハイゼンベルクの不確定性関係 $\Delta x\,\Delta p \ge \hbar/2$ は，まさに波動関数のフーリエ変換双対性から直接導かれる波の普遍的な性質です。

<div class="textbook-problems" markdown>
- [幅の積と不確定性](03_050.md)
- [フーリエ変換のパーセバルの等式](03_060.md)
</div>

ここまででフーリエ変換の基本道具がそろいました。次の第4章では，この道具を微分方程式や光学・信号解析の具体的な物理問題へ実際に使ってみます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第4章 フーリエ変換の応用の基本事項【積分変換】](../04/00_textbook.md){ .related__link }</li>
<li markdown>[波動関数とシュレーディンガー方程式の基本事項【量子力学】](../../04quantum_mechanics/01/00_textbook.md){ .related__link }</li>
<li markdown>[調和振動子の基本事項【量子力学】](../../04quantum_mechanics/05/00_textbook.md){ .related__link }</li>
</ul>
</section>
