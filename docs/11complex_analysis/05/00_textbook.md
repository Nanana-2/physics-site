---
type: textbook
---

# 複素関数の応用の基本事項

複素解析は実積分の計算道具にとどまりません。正則写像が局所的に角度を保つ性質は2次元の静電場や理想流体の境界値問題を鮮やかに解き，対数微分の留数は方程式の根の個数を数え上げ，上半平面での正則性は物理系の因果律を応答関数の実部と虚部の関係式へ翻訳します。

この章では，**等角写像**，**偏角の原理**，光学の**フレネル積分**，物理の因果律と結びつく**クラマース・クローニッヒの関係**，そして留数定理を用いた**無限級数の和**という5つの応用を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 複素数と正則関数の基本事項【複素関数】](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第4章 留数定理と実積分の基本事項【複素関数】](../04/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 等角写像と2次元物理への応用

正則関数 $w = f(z)$ についてある点 $z_0$ で $f'(z_0) \neq 0$ ならば，$z_0$ を通る微小変位は写像によって

$$
dw = f'(z_0)\,dz = |f'(z_0)|e^{i\arg f'(z_0)}\,dz
$$

のように拡大・回転を受けます。

すべての方向の微小変位が同じ倍率で伸び，同じ角度 $\arg f'(z_0)$ だけ回転するため，$z$ 平面で2つの曲線がなす角 $\alpha$ は $w$ 平面の像でも向きを含めて完全に保たれます。このような写像を**等角写像**といいます。

<figure class="problem-figure" markdown>
![等角写像w=f(z)が2曲線の交角alphaを保つ図](../../assets/figures/complex-analysis/05_000-t1-light.svg#only-light)
![等角写像w=f(z)が2曲線の交角alphaを保つ図](../../assets/figures/complex-analysis/05_000-t1-dark.svg#only-dark)
</figure>

しかも正則関数による変数変換のもとでもラプラス方程式 $\nabla^2 \phi = 0$ の形は保たれるため，くさび形の導体や円柱のまわりといった複雑な2次元境界を，半平面や平行平板のような単純な幾何へ等角写像で移してから解を書き戻す手法が，静電場や2次元流体で威力を発揮します。

<div class="textbook-problems" markdown>
- [等角写像と2次元静電場](05_010.md)
</div>

## 偏角の原理と無限級数の和

閉曲線 $C$ の内部で有理型な関数 $f(z)$ に対し，対数微分 $f'(z)/f(z)$ は $f(z)$ の $m$ 位の零点では留数 $+m$ の1位の極を，$p$ 位の極では留数 $-p$ の1位の極をつくります。そのため留数定理により，周回積分が零点と極の個数の差を数え上げます。

<figure class="problem-figure" markdown>
![偏角の原理におけるz平面の閉曲線Cとw平面の回転数の図](../../assets/figures/complex-analysis/05_000-t2-light.svg#only-light)
![偏角の原理におけるz平面の閉曲線Cとw平面の回転数の図](../../assets/figures/complex-analysis/05_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="偏角の原理" markdown>
閉曲線 $C$ 上に零点も極ももたない有理型関数 $f(z)$ が，$C$ の内部に重複度を込めて $N$ 個の零点と $P$ 個の極をもつとき

$$
\frac{1}{2\pi i}\oint_C \frac{f'(z)}{f(z)}\,dz = N - P
$$

が成り立ちます。

</div>

$f'(z)/f(z)\,dz = d\ln |f| + i\,d(\arg f)$ に着目すると，上の積分は閉曲線 $C$ を1周したときに像 $w = f(z)$ が原点 $w = 0$ のまわりを回る回転数にほかなりません。ここから多項式や正則関数の零点の数を領域ごとに判定するルーシェの定理も導かれます。

一方，無限級数 $\sum_{n=-\infty}^{\infty} f(n)$ を求めたいときには，すべての整数 $z = n$ に留数 $1$ の1位の極をもつ関数 $\pi\cot(\pi z)$ を掛けた $g(z) = f(z)\pi\cot(\pi z)$ を考えます。整数点以外の極における留数の和を反対側へ移し，大きな正方形の境界積分が $0$ に消えることを確かめれば，無限級数の和が有限個の極の留数だけで閉じた形に求まります。

<div class="textbook-problems" markdown>
- [偏角の原理](05_020.md)
- [留数による級数の和](05_050.md)
</div>

## フレネル積分とクラマース・クローニッヒの関係

複素平面上で積分経路を回転させる技法は，光の回折に現れる振動積分 $\int_0^\infty \cos(x^2)\,dx$ などの**フレネル積分**を評価するときにも使われます。$e^{iz^2}$ を実軸から偏角 $\pi/4$ の直線へ移した扇形の閉経路をとると，斜めの直線上では $z = r e^{i\pi/4}$ より $e^{iz^2} = e^{-r^2}$ となり，よく知られたガウス積分 $\int_0^\infty e^{-r^2}\,dr = \sqrt{\pi}/2$ へつながって値が定まります。

さらに物理学のあらゆる線形応答理論に共通する重要な関係式が**クラマース・クローニッヒの関係**です。系が因果律を満たす，すなわち時刻 $t < 0$ の入力が未来の応答に影響せず $t < 0$ で応答関数が $0$ であれば，そのフーリエ変換である複素感受率 $\chi(z)$ は複素周波数平面の上半平面 $\operatorname{Im} z > 0$ で正則になります。

関数 $\chi(z)/(z - \omega_0)$ に実軸上の点 $\omega_0$ を上側小半円で避ける閉経路のコーシー積分定理をあてはめ，遠方で $|\chi(z)| \to 0$ を用いると，複素感受率の実部 $\operatorname{Re}\chi$ と虚部 $\operatorname{Im}\chi$ が互いに独立ではなく次の主値積分で結ばれることが導かれます。

<div class="tb-box" data-title="クラマース・クローニッヒの関係" markdown>
上半平面で正則かつ遠方で $0$ に減衰する複素感受率 $\chi(\omega)$ に対し，実部と虚部は互いに他方の主値積分として表されます。

$$
\begin{aligned}
\operatorname{Re}\chi(\omega_0) &= \frac{1}{\pi}\mathcal{P}\int_{-\infty}^{\infty} \frac{\operatorname{Im}\chi(\omega)}{\omega - \omega_0}\,d\omega \\
\operatorname{Im}\chi(\omega_0) &= -\frac{1}{\pi}\mathcal{P}\int_{-\infty}^{\infty} \frac{\operatorname{Re}\chi(\omega)}{\omega - \omega_0}\,d\omega
\end{aligned}
$$
</div>

物質の屈折率と吸収係数，誘電率の分散とエネルギー散逸のように，一見別々に測られる2つの物理量が因果律を通して必然的に結びつくという深いつながりを示しています。

<div class="textbook-problems" markdown>
- [フレネル積分](05_030.md)
- [クラマース・クローニッヒの関係](05_040.md)
</div>

これで複素解析の基本理論と物理への主要な応用がそろいました。最後の第6章では，ここまでの手法を横断してさまざまな関数や積分の計算力を固めます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第6章 いろいろな計算の基本事項【複素関数】](../06/00_textbook.md){ .related__link }</li>
<li markdown>[境界値問題と発展的話題の基本事項【電磁気学】](../../02electromagnetism/08/00_textbook.md){ .related__link }</li>
<li markdown>[誘電体と分極の基本事項【電磁気学】](../../02electromagnetism/03/00_textbook.md){ .related__link }</li>
</ul>
</section>
