---
type: textbook
---

# 摂動論・変分法・WKB近似の基本事項

井戸型ポテンシャルや調和振動子，水素原子のように厳密に解ける模型はごく限られています。実際の物質や原子では非調和なポテンシャルや電子どうしの反発，外部からの電磁場が加わるため，シュレーディンガー方程式をそのまま解くことはほぼできません。

そこで量子力学では，目的に応じた近似法を使い分けます。基準となる解からのわずかなズレを追う**摂動論**，基底状態のエネルギー上限を抑える**変分法**，ポテンシャルが緩やかに変わるときに半古典的な位相を足し合わせる **WKB 近似**がその柱です。

この章では定常状態の3つの近似法に加えて，外場によって状態間の遷移が起きる**時間依存摂動論**と**フェルミの黄金律**までを順に扱います。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 ブラケット記法と量子力学の描像](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第4章 ポテンシャル障壁とトンネル効果](../04/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 調和振動子](../05/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 時間に依存しない摂動論と縮退の解消

全ハミルトニアン $\hat{H} = \hat{H}_0 + \lambda\hat{V}$ が，すでに解けている非摂動ハミルトニアン $\hat{H}_0$ と小さな摂動 $\lambda\hat{V}$ に分かれる場合を考えます。$\hat{H}_0|n^{(0)}\rangle = E_n^{(0)}|n^{(0)}\rangle$ を基準にして，真の固有状態とエネルギーを無次元パラメータ $\lambda$ でべき級数展開します。

$$
|n\rangle = |n^{(0)}\rangle + \lambda|n^{(1)}\rangle + \dots, \qquad E_n = E_n^{(0)} + \lambda E_n^{(1)} + \dots
$$

これを固有値方程式 $\hat{H}|n\rangle = E_n|n\rangle$ に代入し，$\lambda$ の1次の項を比較すると次の関係が得られます。

$$
(\hat{H}_0 - E_n^{(0)})|n^{(1)}\rangle = (E_n^{(1)} - \hat{V})|n^{(0)}\rangle
$$

左から非摂動状態 $\langle n^{(0)}|$ を掛けると左辺が消えて1次のエネルギー補正が求まり，$m \neq n$ の $\langle m^{(0)}|$ を掛けると状態の1次補正が定まります。

<div class="tb-box" data-title="非縮退の定常摂動論" markdown>
$$
E_n^{(1)} = \langle n^{(0)}|\hat{V}|n^{(0)}\rangle, \qquad |n^{(1)}\rangle = \sum_{m\neq n}\frac{\langle m^{(0)}|\hat{V}|n^{(0)}\rangle}{E_n^{(0)} - E_m^{(0)}}|m^{(0)}\rangle
$$

エネルギーの1次補正は非摂動状態における摂動の期待値で与えられます。
</div>

<aside class="rigor-note" data-summary="状態の1次補正と2次のエネルギー補正の導出を確認する" markdown>
1次補正状態を $|n^{(1)}\rangle = \sum_{k} c_k|k^{(0)}\rangle$ と展開して $\langle m^{(0)}|(\hat{H}_0 - E_n^{(0)})|n^{(1)}\rangle = -\langle m^{(0)}|\hat{V}|n^{(0)}\rangle$ へ代入すると，$(E_m^{(0)} - E_n^{(0)})c_m = -\langle m^{(0)}|\hat{V}|n^{(0)}\rangle$ より係数 $c_m$ が決まります。

同じ展開を $\lambda^2$ の次数まで進めると，2次のエネルギー補正が求まります。

$$
E_n^{(2)} = \langle n^{(0)}|\hat{V}|n^{(1)}\rangle = \sum_{m\neq n}\frac{|\langle m^{(0)}|\hat{V}|n^{(0)}\rangle|^2}{E_n^{(0)} - E_m^{(0)}}
$$

近い準位どうしでは互いに遠ざかる向きにエネルギーがずれます。
</aside>

具体的な応用として，調和振動子に非調和摂動 $\lambda\hat{V}$ が加わり，$\hat{V} = \hat{x}^4$ である場合を見ます。

$$
\hat{x} = \sqrt{\frac{\hbar}{2m\omega}}(\hat{a} + \hat{a}^\dagger)
$$

この表式を使えば，1次補正 $\langle n|\hat{V}|n\rangle$ の計算では $\hat{a}$ と $\hat{a}^\dagger$ を2個ずつ含む6通りの項だけが残るため，波動関数の積分をせずに準位のずれが求まります。

一方で非摂動準位に縮退があると，エネルギー差 $E_n^{(0)} - E_m^{(0)}$ を含む分母が $0$ になるため上の公式はそのまま使えません。

縮退した状態 $|1^{(0)}\rangle, |2^{(0)}\rangle$ の任意の重ね合わせは $\hat{H}_0$ の固有状態ですが，摂動を加えたときに連続的につながるのは特定の組み合わせだけです。そこで部分空間の中で摂動 $\hat{V}$ の行列を作り，固有値方程式を解いて先に基底を組み替えます。

<div class="tb-box" data-title="縮退摂動論と対角化" markdown>
$$
\begin{pmatrix} V_{11} & V_{12} \\ V_{21} & V_{22} \end{pmatrix}\begin{pmatrix} c_1 \\ c_2 \end{pmatrix} = E^{(1)}\begin{pmatrix} c_1 \\ c_2 \end{pmatrix} \qquad \left(V_{ij} = \langle i^{(0)}|\hat{V}|j^{(0)}\rangle\right)
$$

たとえば $V_{11} = V_{22} = 0,\ V_{12} = v \gt 0$ のとき，対称・反対称な組み合わせへ組まれて準位が $E^{(0)} \pm \lambda v$ へ分裂します。
</div>

下の図のように，非対角要素 $v$ が増えるにつれて縮退していた準位が上下に押し広げられます。

<figure class="problem-figure" markdown>
![縮退摂動論による2準位の対称・反対称分裂](../../assets/figures/quantum-mechanics/10_000-t1-light.svg#only-light)
![縮退摂動論による2準位の対称・反対称分裂](../../assets/figures/quantum-mechanics/10_000-t1-dark.svg#only-dark)
</figure>

定常摂動論の基本導出と非調和摂動・縮退摂動・2電子接触相互作用の計算は，次の4題で演習します。

<div class="textbook-problems" markdown>
- [時間に依存しない摂動論](10_010.md)
- [調和振動子への非調和摂動](10_020.md)
- [縮退摂動論](10_030.md)
- [井戸の中の2電子と接触相互作用](10_110.md)
</div>

## 変分法と WKB 近似の量子化条件

小さな摂動に分けられない強い相互作用がある場合や，多電子原子のように基準の厳密解から大きくずれる系では，別の見方が必要になります。

### 変分法による基底エネルギーの評価

任意の規格化された試行波動関数 $|\psi\rangle$ を真のエネルギー固有状態 $|\phi_n\rangle$ で展開し，対応する固有値を $E_0 \le E_1 \le \dots$ とします。$|\psi\rangle = \sum_n a_n|\phi_n\rangle$ を代入すると，エネルギー期待値は必ず真の基底エネルギー $E_0$ 以上になります。

$$
\langle\psi|\hat{H}|\psi\rangle = \sum_n |a_n|^2 E_n \ge E_0\sum_n |a_n|^2 = E_0
$$

この性質を使うと，変分パラメータ $\alpha$ を含む試行波動関数 $|\psi(\alpha)\rangle$ を選んで期待値を最小にするだけで，$E_0$ に近い上限値 $E_{\text{var}}$ が得られます。

<div class="tb-box" data-title="変分原理と基底エネルギーの上限" markdown>
$$
E[\psi] = \frac{\langle\psi|\hat{H}|\psi\rangle}{\langle\psi|\psi\rangle} \ge E_0, \qquad \left.\frac{\partial\langle\hat{H}\rangle}{\partial\alpha}\right|_{\alpha=\alpha_0} = 0
$$

1次元線形ポテンシャル $V(x) = F|x|$ にガウス型試行関数を当てはめる例など，厳密解の関数形によらず基底エネルギーの上限を見積もれます。
</div>

<figure class="problem-figure" markdown>
![変分パラメータに対するエネルギー期待値と真の基底エネルギー E_0 の関係](../../assets/figures/quantum-mechanics/10_000-t2-light.svg#only-light)
![変分パラメータに対するエネルギー期待値と真の基底エネルギー E_0 の関係](../../assets/figures/quantum-mechanics/10_000-t2-dark.svg#only-dark)
</figure>

変分法の代表的な応用が**ヘリウム原子**です。核電荷 $+2e$ と2つの電子の間には反発項 $\dfrac{1}{|\boldsymbol{r}_1 - \boldsymbol{r}_2|}$ があるため厳密には解けませんが，もう一方の電子が核電荷を弱める**遮蔽**の効果を見込んで有効核電荷 $Z$ の試行関数 $\psi_Z(\boldsymbol{r}_1)\psi_Z(\boldsymbol{r}_2)$ でエネルギーの期待値を $Z$ について最小化すると，実験値に近い基底エネルギーと最適値 $Z_0 = \dfrac{27}{16} \lt 2$ が得られます。

### WKB 近似の量子化条件

第4章で導入した **WKB 近似**は，ポテンシャル $V(x)$ の変化がド・ブロイ波長に比べて緩やかな領域で局所運動量 $p(x) = \sqrt{2m(E - V(x))}$ を用いて波動関数を組み立てる方法です。

束縛状態で $V(x) = E$ となる2つの転回点 $x_1 \lt x_2$ があると，外側の減衰領域と内側の振動領域を転回点近傍で滑らかにつなぐ条件から，それぞれの壁の近くで位相 $\dfrac{\pi}{4}$ のズレが生じます。

$$
\psi_1(x) \propto \frac{1}{\sqrt{p(x)}}\sin\left(\frac{1}{\hbar}\int_{x_1}^x p(x')\,dx' + \frac{\pi}{4}\right), \qquad \psi_2(x) \propto \frac{1}{\sqrt{p(x)}}\sin\left(\frac{1}{\hbar}\int_x^{x_2} p(x')\,dx' + \frac{\pi}{4}\right)
$$

領域の内部で左右からの波 $\psi_1(x)$ と $\psi_2(x)$ が1つの定常状態としてつながるには，2つのサイン関数の引数の和が $\pi$ の整数倍になる必要があります。ここから**ボーア・ゾンマーフェルトの量子化条件**が導かれます。

<div class="tb-box" data-title="WKB 近似のボーア・ゾンマーフェルト条件" markdown>
$$
\int_{x_1}^{x_2}\sqrt{2m(E - V(x))}\,dx = \pi\hbar\left(n + \frac{1}{2}\right) \qquad (n = 0, 1, 2, \dots)
$$

両側の転回点での位相のずれ $\dfrac{\pi}{4}$ が2つ合わさり，量子数に零点振動に対応する $\dfrac{1}{2}$ が現れます。
</div>

この式を1次元調和振動子 $V(x) = \dfrac{1}{2}m\omega^2 x^2$ に当てはめると，転回点 $\pm x_0 = \pm\sqrt{\dfrac{2E}{m\omega^2}}$ の間の積分が半円の面積計算より $\dfrac{\pi E}{\omega}$ となり，近似法でありながら厳密解 $E_n = \hbar\omega(n + \dfrac{1}{2})$ がそのまま得られます。

変分法の計算と WKB 量子化条件の応用は，次の3題で確認します。

<div class="textbook-problems" markdown>
- [変分法](10_040.md)
- [ヘリウム原子の変分近似](10_050.md)
- [WKB近似の量子化条件](10_060.md)
</div>

## 時間依存摂動論とフェルミの黄金律

外から時間変化する摂動 $\hat{V}(t)$ が加わると，系は定常状態のままにとどまらず異なるエネルギー固有状態の間を遷移します。

$\hat{H}(t) = \hat{H}_0 + \hat{V}(t)$ に対し，第2章の相互作用描像と同様に非摂動の位相因子を先に取り出して $|\psi(t)\rangle = \sum_n c_n(t)e^{-iE_n t/\hbar}|n\rangle$ と展開します。これを時間依存シュレーディンガー方程式へ代入すると，展開係数 $c_f(t)$ の時間変化が摂動の行列要素だけで書けます。

$$
i\hbar\frac{dc_f(t)}{dt} = \sum_n \langle f|\hat{V}(t)|n\rangle e^{i(E_f - E_n)t/\hbar}c_n(t)
$$

時刻 $t = 0$ に初期状態 $|i\rangle$ にあったとすると，$c_i(0) = 1$ かつ $n \neq i$ で $c_n(0) = 0$ です。摂動が弱く遷移確率が小さい間は，右辺の $c_n(t)$ を初期値 $c_n(0)$ で置き換える1次の**ボルン近似**が使えます。

<div class="tb-box" data-title="1次時間依存摂動と一定の摂動による遷移確率" markdown>
$$
\begin{aligned}
c_f(t) &\approx \frac{1}{i\hbar}\int_0^t V_{fi}(t')e^{i\omega_{fi}t'}\,dt' \qquad \left(\omega_{fi} = \frac{E_f - E_i}{\hbar}\right) \\
P_{i\to f}(t) &= \frac{|V_{fi}|^2}{\hbar^2}\frac{\sin^2(\omega_{fi}t/2)}{(\omega_{fi}/2)^2}
\end{aligned}
$$

時刻 $t = 0$ から一定の摂動 $\hat{V}$ を加え続けると，上のようにシンク関数型の遷移確率が得られます。
</div>

<aside class="rigor-note" data-summary="一定の摂動からシンク関数型の遷移確率を導く" markdown>
$V_{fi}(t') = V_{fi}$ を定数として積分すると，次のようになります。

$$
c_f(t) = \frac{V_{fi}}{i\hbar}\frac{e^{i\omega_{fi}t} - 1}{i\omega_{fi}} = -i\frac{V_{fi}}{\hbar}e^{i\omega_{fi}t/2}\frac{\sin(\omega_{fi}t/2)}{\omega_{fi}/2}
$$

絶対値の2乗 $|c_f(t)|^2$ をとれば，$\sin^2(\omega_{fi}t/2)/(\omega_{fi}/2)^2$ の因子が現れます。
</aside>

ここで時間 $t$ が十分長くなると，$\dfrac{\sin^2(\omega_{fi}t/2)}{(\omega_{fi}/2)^2}$ のピークは高さが $t^2$ に比例して鋭くなり，幅が $1/t$ で狭まって $\omega_{fi} = 0$ すなわちエネルギー保存則 $E_f = E_i$ の周囲に集中します。

下の図のように，デルタ関数への極限を用いると，この因子は $2\pi t\,\delta(\omega_{fi}) = 2\pi\hbar t\,\delta(E_f - E_i)$ と近似できます。

$$
\lim_{t\to\infty}\frac{\sin^2(xt)}{\pi t x^2} = \delta(x)
$$

<figure class="problem-figure" markdown>
![時間とともにデルタ関数へ鋭くなる遷移確率の共鳴ピーク](../../assets/figures/quantum-mechanics/10_000-t3-light.svg#only-light)
![時間とともにデルタ関数へ鋭くなる遷移確率の共鳴ピーク](../../assets/figures/quantum-mechanics/10_000-t3-dark.svg#only-dark)
</figure>

最終状態が単位エネルギーあたり状態密度 $\rho(E_f)$ で連続的に分布しているとき，エネルギーで積分した全遷移確率は時間 $t$ に比例して増加します。

$$
P_{\text{total}}(t) = \int P_{i\to f}(t)\rho(E_f)\,dE_f
$$

そのため単位時間あたりの遷移レート $\Gamma = \dfrac{P_{\text{total}}(t)}{t}$ は時間に依らない定数になり，**フェルミの黄金律**が得られます。

<div class="tb-box" data-title="フェルミの黄金律" markdown>
$$
\Gamma = \frac{2\pi}{\hbar}|V_{fi}|^2\rho(E_i)
$$

散乱や原子の光放出・吸収のように連続状態へ移る過程の遷移率は，行列要素の2乗と終状態の状態密度の積で決まります。
</div>

時間依存摂動論とフェルミの黄金律の導出に加えて，ポテンシャルが急に変わる場合の突然近似とゆっくり変わる場合の断熱定理は，次の4題で確かめます。

<div class="textbook-problems" markdown>
- [時間依存摂動論](10_070.md)
- [フェルミの黄金律](10_080.md)
- [ポテンシャルの急な変化と遷移確率](10_090.md)
- [ゆっくりした変化と断熱定理](10_100.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第8章 中心力場と水素原子](../08/00_textbook.md){ .related__link }</li>
<li markdown>[磁場中の2次元調和振動子と異方摂動【量子力学・総合問題】](../17/17_920.md){ .related__link }</li>
</ul>
</section>
