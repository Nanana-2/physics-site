---
type: textbook
---

# 複素積分の基本事項

実数の積分から複素平面の曲線に沿った**複素線積分**へ移ると，正則関数には実数関数では見られない際立った剛直さが現れます。正則な領域の中では積分値が経路の形に依存せず，さらには閉曲線上の値の情報だけで内部の点の値や高階導関数までがすべて決まってしまうのです。

この章では，パラメータ表示による複素線積分の定義を出発点として，**コーシーの積分定理**と**コーシーの積分公式**，高階導関数の積分表示，そして有界な整関数を特徴づける**リウヴィルの定理**を導きます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 複素数と正則関数の基本事項【複素関数】](../01/00_textbook.md){ .related__link }</li>
<li markdown>[平面のグリーンの定理【ベクトル解析】](../../09vector_analysis/05/05_030.md){ .related__link }</li>
</ul>
</section>

## 複素線積分とコーシーの積分定理

複素平面上の向きづけられた滑らかな曲線 $C$ をパラメータ $z(t)\;(a \le t \le b)$ で表すとき，関数 $f(z)$ の $C$ に沿った**複素線積分**を次のように定めます。

$$
\int_C f(z)\,dz = \int_a^b f(z(t)) \frac{dz}{dt}\,dt
$$

ここで $f = u + iv$，$dz = dx + i\,dy$ と分けると，実部と虚部はそれぞれ $(u\,dx - v\,dy)$ および $(v\,dx + u\,dy)$ という2次元の線積分になります。領域が単連結で $f(z)$ が正則であれば，コーシー・リーマンの関係式 $u_x = v_y,\; u_y = -v_x$ によって平面のグリーンの定理の被積分関数がいずれも $0$ になり，**コーシーの積分定理**が成り立ちます。

<div class="tb-box" data-title="コーシーの積分定理" markdown>
単連結な領域 $D$ で関数 $f(z)$ が正則であるとき，$D$ 内の任意の単純閉曲線 $C$ に沿う複素線積分は $0$ になります。

$$
\oint_C f(z)\,dz = 0
$$
</div>

この定理のもっとも強力な使い方は，**積分経路の連続変形**です。

<figure class="problem-figure" markdown>
![コーシーの積分定理による閉曲線の変形と特異点まわりの図](../../assets/figures/complex-analysis/02_000-t1-light.svg#only-light)
![コーシーの積分定理による閉曲線の変形と特異点まわりの図](../../assets/figures/complex-analysis/02_000-t1-dark.svg#only-dark)
</figure>

上の図のように，閉曲線 $C$ の内部に特異点 $z_0$ が1つある場合でも，両者を結ぶ切れ目を入れて挟まれた穴のない領域にコーシーの積分定理を使うと，切れ目の往復が打ち消し合うため，外側の経路 $C$ に沿う積分は内側の小さな円周 $C_1$ に沿う積分に厳密に一致します。

$$
\oint_C f(z)\,dz = \oint_{C_1} f(z)\,dz
$$

とくに $z_0$ のまわりの反時計回りの円周上で $(z - z_0)^n$ を積分すると，$n = -1$ のときだけ角度の積分が $2\pi i$ を残し，それ以外のすべての整数 $n \neq -1$ では $0$ になります。

$$
\oint_{C_1} (z - z_0)^n\,dz = \begin{cases} 2\pi i & (n = -1) \\ 0 & (n \neq -1) \end{cases}
$$

このただ1つの性質が，後のローラン展開と留数定理のすべての基礎を形づくります。

<div class="textbook-problems" markdown>
- [複素線積分](02_010.md)
- [コーシーの積分定理](02_020.md)
</div>

## コーシーの積分公式と導関数の表示

閉曲線 $C$ の内部と境界上で $f(z)$ が正則であるとき，$C$ の内側の任意の点 $z_0$ に対して商 $f(z)/(z - z_0)$ は $z = z_0$ だけを特異点にもちます。経路を点 $z_0$ を中心とする半径 $\varepsilon$ の小円 $C_\varepsilon$ へ縮めて $\varepsilon \to 0$ の極限をとると，連続性から $f(z) \to f(z_0)$ となるため，次の**コーシーの積分公式**が得られます。

<figure class="problem-figure" markdown>
![コーシーの積分公式で経路をz0まわりの微小円C_epsilonに縮める図](../../assets/figures/complex-analysis/02_000-t2-light.svg#only-light)
![コーシーの積分公式で経路をz0まわりの微小円C_epsilonに縮める図](../../assets/figures/complex-analysis/02_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="コーシーの積分公式と高階導関数" markdown>
正則関数 $f(z)$ の境界 $C$ 上の値から，内部の点 $z$ における関数値とその $n$ 階導関数が定まります。

$$
f(z) = \frac{1}{2\pi i}\oint_C \frac{f(\zeta)}{\zeta - z}\,d\zeta
$$

$$
f^{(n)}(z) = \frac{n!}{2\pi i}\oint_C \frac{f(\zeta)}{(\zeta - z)^{n+1}}\,d\zeta \quad (n = 1, 2, \dots)
$$
</div>

1回微分できることを仮定しただけの正則関数が，自動的に無限回微分可能であり各階の導関数まで積分表示をもつという事実は，実数の微分学との決定的な違いです。

<div class="textbook-problems" markdown>
- [コーシーの積分公式](02_030.md)
- [導関数の積分表示](02_040.md)
</div>

## リウヴィルの定理と代数学の基本定理

導関数の積分公式に，半径 $R$ の円周上での積分の評価を組み合わせると，**コーシーの評価式**が得られます。円板 $|\zeta - z_0| \le R$ 上で $|f(\zeta)| \le M$ ならば，$n$ 階導関数は次の不等式で抑えられます。

$$
|f^{(n)}(z_0)| \le \frac{n!\,M}{R^n}
$$

とくに複素平面全体で正則な関数である整関数が全平面で有界 $|f(z)| \le M$ であれば，$n = 1$ の評価式で $R \to \infty$ とすることにより至るところで $f'(z_0) = 0$ が従います。すなわち，全平面で有界な整関数は定数に限られます。これが**リウヴィルの定理**です。

この定理を用いると，$n$ 次多項式 $P(z)$ に零点が1つもないと仮定した場合に逆数 $1/P(z)$ が全平面で有界な整関数となって矛盾が導かれ，すべての $n$ 次方程式が複素数の中に少なくとも1つの解をもつという**代数学の基本定理**が鮮やかに証明されます。

<div class="textbook-problems" markdown>
- [リウヴィルの定理と代数学の基本定理](02_050.md)
</div>

これで複素平面における積分の基本定理が出そろいました。次の第3章では，これらの積分表示から正則関数のべき級数展開と特異点の分類へ進みます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第3章 級数展開と特異点の基本事項【複素関数】](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第4章 留数定理と実積分の基本事項【複素関数】](../04/00_textbook.md){ .related__link }</li>
<li markdown>[線積分【ベクトル解析】](../../09vector_analysis/04/04_010.md){ .related__link }</li>
</ul>
</section>
