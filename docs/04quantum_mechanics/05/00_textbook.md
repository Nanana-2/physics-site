---
type: textbook
---

# 調和振動子の基本事項

第3章で扱った井戸型ポテンシャルは，壁が切り立った理想的なモデルでした。しかし自然界にある多くの系は，谷底のまわりになめらかな安定平衡点をもっています。

ポテンシャル $V(x)$ を平衡点 $x_0$ のまわりでテイラー展開すると，つり合いの条件 $V'(x_0) = 0$ から1次の項が消えます。その結果，微小な変位 $\delta x = x - x_0$ に対して最初にあらわれる復元項は放物線 $\dfrac{1}{2}V''(x_0)(\delta x)^2$ になります。

このため分子の伸縮振動や結晶の格子振動，さらに電磁場の量子化に至るまで，平衡点まわりの小さな揺れはすべて**調和振動子**で表されます。この章では，微分方程式と演算子の2通りの解き方を順に見ながら，エネルギー準位や波動関数，さらにはコヒーレント状態までの性質を整理します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 波動関数とシュレーディンガー方程式](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第2章 ブラケット記法と量子力学の描像](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第3章 1次元束縛問題](../03/00_textbook.md){ .related__link }</li>
<li markdown>[力学第5章 単振動・減衰振動・強制振動](../../01mechanics/05/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 放物線ポテンシャルと無次元化

質量 $m$，角振動数 $\omega$ の1次元調和振動子では，ポテンシャルエネルギーが $V(x) = \dfrac{1}{2}m\omega^2 x^2$ と表されます。

このポテンシャルは $x \to \pm\infty$ で限りなく大きくなるため，どんなエネルギーの粒子も外へ逃げられません。井戸型ポテンシャルにあったような散乱状態は現れず，すべての定常状態が離散的な束縛状態になります。

時間に依存しないシュレーディンガー方程式は次の通りです。

$$
-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + \frac{1}{2}m\omega^2 x^2\psi = E\psi
$$

この方程式をそのまま扱うと $m$，$\omega$，$\hbar$ が式のあちこちに残り，見通しが悪くなります。そこで物理定数を組み合わせて長さとエネルギーの自然な単位を作り，変数を無次元化します。

ここからは平衡点を原点にとり，記号 $x_0$ を振動子の長さに使います。$m\omega/\hbar$ の次元を調べると長さの $-2$ 乗になるため，特徴的な長さ $x_0$ とエネルギーの基準を次のように定義できます。

$$
x_0 = \sqrt{\frac{\hbar}{m\omega}}, \qquad \xi = \frac{x}{x_0}, \qquad \lambda = \frac{2E}{\hbar\omega}
$$

微分演算子を無次元変数 $\xi$ で書き換えると，次の変換が得られます。

$$
\frac{d}{dx} = \frac{1}{x_0}\frac{d}{d\xi}, \qquad \frac{d^2}{dx^2} = \frac{1}{x_0^2}\frac{d^2}{d\xi^2}
$$

これを元の方程式に代入し，両辺に $\dfrac{2}{\hbar\omega}$ を掛けると次の方程式が得られます。

$$
\frac{d^2\psi}{d\xi^2} + (\lambda - \xi^2)\psi = 0
$$

もとの質量や振動数が異なるどんな調和振動子も，無次元化すれば同じ1本の方程式にまとまります。この形を一度解いておけば，最後に $x=x_0\xi$，$E=\dfrac{\hbar\omega\lambda}{2}$ と戻すだけで個々の系に合う結果が得られます。

## 遠方のふるまいとエルミート多項式による解法

まず波動関数 $\psi(\xi)$ が $|\xi| \to \infty$ の遠方でどう振る舞うかを見積もります。十分に大きな $|\xi|$ では定数 $\lambda$ は $\xi^2$ に比べて無視できるため，方程式は近似的に次の形になります。

$$
\frac{d^2\psi}{d\xi^2} \approx \xi^2\psi
$$

試しにガウス型関数 $e^{\pm\xi^2/2}$ を2回微分してみます。

$$
\frac{d^2}{d\xi^2}e^{\pm\xi^2/2} = (\xi^2 \pm 1)e^{\pm\xi^2/2}
$$

$\xi^2$ の項が主となる遠方では，どちらの符号も近似式を満たします。

しかし波動関数は規格化可能でなければならず，$|\xi| \to \infty$ で $0$ に収束する必要があります。そのため発散する $e^{+\xi^2/2}$ は除外され，遠方の漸近形は $e^{-\xi^2/2}$ に限られます。

### 基底状態と零点エネルギー

基底状態は節をもたないため，この漸近形そのものの形 $\psi(\xi) = A e^{-\alpha\xi^2}$ を仮定してみます。

1階微分と2階微分を順に計算すると次のようになります。

$$
\frac{d\psi}{d\xi} = -2\alpha\xi\psi(\xi), \qquad \frac{d^2\psi}{d\xi^2} = (4\alpha^2\xi^2 - 2\alpha)\psi(\xi)
$$

これを無次元方程式に代入し，ゼロでない $\psi(\xi)$ で両辺を割ると，次の恒等式が得られます。

$$
(4\alpha^2 - 1)\xi^2 + (\lambda - 2\alpha) = 0
$$

すべての $\xi$ でこの式が成り立つためには，$\xi^2$ の係数と定数項がともに $0$ でなければなりません。ここから $\alpha \gt 0$ の条件より $\alpha = \dfrac{1}{2}$ と $\lambda = 1$ が一意に決まります。

無次元の定義 $\lambda = \dfrac{2E}{\hbar\omega}$ と規格化条件 $\int_{-\infty}^\infty |\psi_0(x)|^2\,dx = 1$ を用いると，基底状態のエネルギーと波動関数は次のようになります。

$$
E_0 = \frac{1}{2}\hbar\omega, \qquad \psi_0(x) = \left(\frac{m\omega}{\pi\hbar}\right)^{1/4} e^{-\frac{m\omega}{2\hbar}x^2}
$$

古典力学なら粒子はポテンシャルの底 $x = 0$ で静止でき，最低エネルギーは $0$ です。しかし量子力学では不確定性原理により位置と運動量を同時に $0$ へ押し込めることができず，最低でも $\dfrac{1}{2}\hbar\omega$ の**零点エネルギー**が残ります。

### 励起状態とエルミート多項式

基底状態以外の励起状態も含めて系統的に解を求めるため，あらかじめ漸近因子を括り出して $\psi(\xi) = H(\xi)e^{-\xi^2/2}$ と置きます。

積の微分を2回実行して無次元方程式へ代入し，共通因子 $e^{-\xi^2/2}$ で割ると，残った関数 $H(\xi)$ に対する微分方程式が得られます。

$$
\frac{d^2 H}{d\xi^2} - 2\xi\frac{dH}{d\xi} + (\lambda - 1)H = 0
$$

この方程式をべき級数 $H(\xi) = \sum_{m=0}^\infty c_m \xi^m$ で展開して代入し，$\xi^m$ の係数を比較します。すると係数同士を結ぶ2段階の漸化式が得られます。

$$
c_{m+2} = \frac{2m + 1 - \lambda}{(m+1)(m+2)} c_m
$$

もしこの級数が途中で止まらず無限に続くと，$m \to \infty$ で係数比は $c_{m+2}/c_m \to 2/m$ に近づきます。これは $e^{\xi^2} = \sum_{k=0}^\infty \dfrac{\xi^{2k}}{k!}$ の展開における係数比と一致します。

その場合 $H(\xi)$ は $e^{\xi^2}$ のように増大し，波動関数 $\psi(\xi) = H(\xi)e^{-\xi^2/2}$ は $e^{+\xi^2/2}$ の速さで発散してしまいます。これを防ぐには，ある整数 $m = n \ge 0$ のところで分子 $2n + 1 - \lambda$ が $0$ になり，級数が有限の多項式で打ち切られなければなりません。

この打ち切り条件 $\lambda = 2n + 1$ から，エネルギー固有値は等間隔にとびとびの値へ制限されます。

$$
E_n = \hbar\omega\left(n + \frac{1}{2}\right) \qquad (n = 0, 1, 2, \dots)
$$

同時に偶奇のどちらのべきも発散させないよう，偶数次の $n$ では奇関数成分の初項 $c_1 = 0$，奇数次の $n$ では偶関数成分の初項 $c_0 = 0$ を選びます。こうして得られる $n$ 次多項式 $H_n(\xi)$ を**エルミート多項式**といい，最初の3つは次の形になります。

$$
H_0(\xi) = 1, \qquad H_1(\xi) = 2\xi, \qquad H_2(\xi) = 4\xi^2 - 2
$$

ポテンシャル $V(-x) = V(x)$ が偶関数であるため，固有状態も $\psi_n(-x) = (-1)^n \psi_n(x)$ のように偶関数と奇関数が交互に現れます。また $n$ が $1$ つ増えるごとに節の数が $1$ つ増え，古典的な折り返し点 $|\xi| = \sqrt{2n+1}$ の外側にもガウス型の裾がしみ出しています。

<figure class="problem-figure" markdown>
![放物線ポテンシャルと等間隔エネルギー準位・波動関数](../../assets/figures/quantum-mechanics/05_000-t1-light.svg#only-light)
![放物線ポテンシャルと等間隔エネルギー準位・波動関数](../../assets/figures/quantum-mechanics/05_000-t1-dark.svg#only-dark)
</figure>

### 基底状態の期待値と最小不確定性

得られた基底状態 $\psi_0(x)$ に対して，位置と運動量の期待値および揺らぎを計算してみます。

$|\psi_0(x)|^2$ は偶関数なので，$\langle x \rangle = \int_{-\infty}^\infty x|\psi_0(x)|^2\,dx = 0$ です。運動量 $\hat{p} = -i\hbar\dfrac{d}{dx}$ も奇関数を生み出すため $\langle p \rangle = 0$ になります。

一方，2乗の期待値はガウス積分の公式から次のように求まります。

$$
\langle x^2 \rangle = \frac{\hbar}{2m\omega}, \qquad \langle p^2 \rangle = \frac{m\hbar\omega}{2}
$$

これらを標準偏差 $\Delta x = \sqrt{\langle x^2 \rangle - \langle x \rangle^2}$ と $\Delta p = \sqrt{\langle p^2 \rangle - \langle p \rangle^2}$ に直して積をとると，不確定性関係の下限とちょうど一致します。

$$
\Delta x\,\Delta p = \sqrt{\frac{\hbar}{2m\omega}}\sqrt{\frac{m\hbar\omega}{2}} = \frac{\hbar}{2}
$$

さらに運動エネルギーの期待値 $\dfrac{\langle p^2 \rangle}{2m} = \dfrac{1}{4}\hbar\omega$ とポテンシャルエネルギーの期待値 $\dfrac{1}{2}m\omega^2\langle x^2 \rangle = \dfrac{1}{4}\hbar\omega$ は，ちょうど等しく半分ずつに分かれています。

<div class="tb-box" data-title="微分方程式とエルミート多項式による解" markdown>
$$
\begin{aligned}
\frac{d^2\psi}{d\xi^2} + (\lambda - \xi^2)\psi &= 0 \qquad \left(\xi = x\sqrt{\frac{m\omega}{\hbar}},\quad \lambda = \frac{2E}{\hbar\omega}\right) \\
E_n &= \hbar\omega\left(n + \frac{1}{2}\right) \qquad (n = 0, 1, 2, \dots) \\
\psi_0(x) &= \left(\frac{m\omega}{\pi\hbar}\right)^{1/4} e^{-\frac{m\omega}{2\hbar}x^2}, \qquad \Delta x\,\Delta p = \frac{\hbar}{2}
\end{aligned}
$$

遠方での規格化条件が級数の打ち切りを強制し，零点エネルギーと等間隔準位を生みます。
</div>

無次元化と基底状態，エルミート多項式と不確定性の具体的な計算は，次の4題で身につけます。

<div class="textbook-problems" markdown>
- [調和振動子の無次元化](05_010.md)
- [調和振動子の基底状態](05_020.md)
- [エルミート多項式と固有関数](05_030.md)
- [期待値と不確定性](05_040.md)
</div>

## 生成消滅演算子による解法と数状態

微分方程式とべき級数の手順は精密ですが，なぜエネルギー準位がきれいな等間隔 $\hbar\omega$ になるのかは計算を終えて初めて見えてきます。さらに $\langle m|\hat{x}|n\rangle$ のような行列要素をエルミート多項式の積分で直接求めるのは非常に骨が折れます。

ここでハミルトニアン $\hat{H} = \dfrac{\hat{p}^2}{2m} + \dfrac{1}{2}m\omega^2\hat{x}^2$ の形に目を向けます。これは2つの2乗の和の形をしているため，複素数を使って $(A - iB)(A + iB)$ のように因数分解できないかと考えます。

### 昇降演算子と交換関係

位置演算子 $\hat{x}$ と運動量演算子 $\hat{p}$ から，互いにエルミート共役な次の2つの演算子を定義します。

$$
\hat{a} = \sqrt{\frac{m\omega}{2\hbar}}\hat{x} + \frac{i}{\sqrt{2m\hbar\omega}}\hat{p}, \qquad \hat{a}^\dagger = \sqrt{\frac{m\omega}{2\hbar}}\hat{x} - \frac{i}{\sqrt{2m\hbar\omega}}\hat{p}
$$

演算子は順番を入れ替えると結果が変わるため，まず交換関係 $[\hat{a}, \hat{a}^\dagger]$ を計算します。正準交換関係 $[\hat{x}, \hat{p}] = i\hbar$ を使うと，交差項がきれいにまとまります。

$$
[\hat{a}, \hat{a}^\dagger] = \frac{-i}{2\hbar}[\hat{x}, \hat{p}] + \frac{i}{2\hbar}[\hat{p}, \hat{x}] = \frac{-i(i\hbar) + i(-i\hbar)}{2\hbar} = 1
$$

続いて積 $\hat{a}^\dagger\hat{a}$ を展開すると，交換関係のぶんだけ余分な定数項が現れます。

$$
\hat{a}^\dagger\hat{a} = \frac{m\omega}{2\hbar}\hat{x}^2 + \frac{1}{2m\hbar\omega}\hat{p}^2 + \frac{i}{2\hbar}[\hat{x}, \hat{p}] = \frac{\hat{H}}{\hbar\omega} - \frac{1}{2}
$$

ここで**数演算子** $\hat{N} = \hat{a}^\dagger\hat{a}$ を導入すれば，ハミルトニアンはとても簡潔な形に書き直せます。

$$
\hat{H} = \hbar\omega\left(\hat{N} + \frac{1}{2}\right)
$$

因数分解のときに現れた交換関係 $[\hat{x}, \hat{p}] = i\hbar$ の名残が，まさに基底状態の零点エネルギー $\dfrac{1}{2}\hbar\omega$ を生み出しています。

### 数状態の梯子と固有値の導出

数演算子 $\hat{N}$ と $\hat{a}, \hat{a}^\dagger$ の交換関係を調べると，$[\hat{a}, \hat{a}^\dagger] = 1$ より次の関係が導かれます。

$$
\hat{N}\hat{a} = \hat{a}(\hat{N} - 1), \qquad \hat{N}\hat{a}^\dagger = \hat{a}^\dagger(\hat{N} + 1)
$$

$\hat{N}$ の固有値 $n$ をもつ固有状態 $|n\rangle$ に $\hat{a}$ と $\hat{a}^\dagger$ を作用させると，固有値が $1$ だけ増減することがわかります。

$$
\hat{N}(\hat{a}|n\rangle) = (n - 1)(\hat{a}|n\rangle), \qquad \hat{N}(\hat{a}^\dagger|n\rangle) = (n + 1)(\hat{a}^\dagger|n\rangle)
$$

つまり $\hat{a}$ はエネルギーを $\hbar\omega$ だけ下げる**消滅演算子**，$\hat{a}^\dagger$ はエネルギーを $\hbar\omega$ だけ上げる**生成演算子**としてはたらきます。

ここでベクトルのノルムの2乗を計算すると，固有値 $n$ の下限が自動的に決まります。

$$
\|\hat{a}|n\rangle\|^2 = \langle n|\hat{a}^\dagger\hat{a}|n\rangle = \langle n|\hat{N}|n\rangle = n\langle n|n\rangle = n \ge 0
$$

もし $n$ が非負の整数でなければ，$\hat{a}$ を何度も作用させていくうちに固有値が負の状態を作ってしまい，ノルムが負になるという矛盾が起きます。したがって梯子の途中には必ず $\hat{a}|0\rangle = 0$ を満たす最低状態 $|0\rangle$ が存在しなければならず，固有値は $n = 0, 1, 2, \dots$ に限られます。

さらに $\|\hat{a}|n\rangle\|^2 = n$ と次式の関係から，規格化された数状態に対する作用の係数も定まります。

$$
\|\hat{a}^\dagger|n\rangle\|^2 = \langle n|\hat{a}\hat{a}^\dagger|n\rangle = \langle n|(\hat{N}+1)|n\rangle = n+1
$$

$$
\hat{a}|n\rangle = \sqrt{n}|n-1\rangle, \qquad \hat{a}^\dagger|n\rangle = \sqrt{n+1}|n+1\rangle, \qquad |n\rangle = \frac{(\hat{a}^\dagger)^n}{\sqrt{n!}}|0\rangle
$$

なお条件 $\hat{a}|0\rangle = 0$ を位置表示で書き下すと次の1階微分方程式になり，先ほど求めたガウス型関数 $\psi_0(x)$ がそのまま再現されます。

$$
\left(\frac{x}{x_0} + x_0\frac{d}{dx}\right)\psi_0(x) = 0
$$

### 選択則と半調和振動子

$\hat{a}$ と $\hat{a}^\dagger$ の定義を逆に解くと，位置演算子と運動量演算子も昇降演算子の線形結合で表せます。

$$
\hat{x} = \sqrt{\frac{\hbar}{2m\omega}}(\hat{a} + \hat{a}^\dagger), \qquad \hat{p} = -i\sqrt{\frac{m\hbar\omega}{2}}(\hat{a} - \hat{a}^\dagger)
$$

この表式を使えば，数状態間の行列要素 $\langle j|\hat{x}|n\rangle$ と $\langle j|\hat{p}|n\rangle$ は積分を1回もせずに直交性 $\langle j|k\rangle = \delta_{j,k}$ だけで求まります。

$$
\langle j|\hat{x}|n\rangle = \sqrt{\frac{\hbar}{2m\omega}}\left(\sqrt{n}\,\delta_{j,n-1} + \sqrt{n+1}\,\delta_{j,n+1}\right)
$$

行列要素が $0$ でないのは $j = n \pm 1$ のときに限られます。この**選択則**は，電磁波による双極子遷移で振動量子が原則として1個ずつしか吸収・放出されない理由を説明します。

また全空間の調和振動子から対称性を少し変えたモデルとして，$x \le 0$ に無限大の壁を置いた**半調和振動子**もよく登場します。このポテンシャルでは境界条件 $\psi(0) = 0$ が課されるため，$x \gt 0$ の形は全空間の固有関数と同じでも偶数次 $n = 0, 2, 4, \dots$ は境界条件を満たせず除かれます。

原点で節をもつ奇数次 $n = 1, 3, 5, \dots$ の解だけが残り，エネルギー準位は $\dfrac{3}{2}\hbar\omega, \dfrac{7}{2}\hbar\omega, \dots$ へと飛び飛びになります。

<figure class="problem-figure" markdown>
![生成消滅演算子の昇降作用と半調和振動子](../../assets/figures/quantum-mechanics/05_000-t2-light.svg#only-light)
![生成消滅演算子の昇降作用と半調和振動子](../../assets/figures/quantum-mechanics/05_000-t2-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="生成消滅演算子と数状態の規則" markdown>
$$
\begin{aligned}
\hat{H} &= \hbar\omega\left(\hat{a}^\dagger\hat{a} + \frac{1}{2}\right), \qquad [\hat{a}, \hat{a}^\dagger] = 1 \\
\hat{a}|n\rangle &= \sqrt{n}|n-1\rangle, \qquad \hat{a}^\dagger|n\rangle = \sqrt{n+1}|n+1\rangle \\
\langle j|\hat{x}|n\rangle &\neq 0 \iff j = n \pm 1
\end{aligned}
$$

演算子の交換関係から，固有値の階段と遷移の選択則を見通しよく導けます。
</div>

昇降演算子の構成，数状態への作用，行列要素，半調和振動子については次の4題で計算します。

<div class="textbook-problems" markdown>
- [生成消滅演算子の導入](05_050.md)
- [数状態と演算子の作用](05_060.md)
- [位置演算子と運動量演算子の行列要素](05_070.md)
- [半調和振動子](05_080.md)
</div>

## 量子光学と最小不確定状態

これまで求めた数状態 $|n\rangle$ はエネルギーが確定した定常状態ですが，任意の $n$ に対して期待値は常に $\langle n|\hat{x}|n\rangle = 0$ かつ $\langle n|\hat{p}|n\rangle = 0$ です。時間発展させても確率密度はまったく揺れず，古典的な単振動のように行ったり来たりする様子が見えません。

それでは，古典的な振り子やレーザー光のように平均値が周期的に振動し，かつ量子ゆらぎを最小に保つ状態はどのように作れるでしょうか。

### コヒーレント状態

その答えを与えるのが，消滅演算子 $\hat{a}$ の固有状態として定義される**コヒーレント状態** $|\alpha\rangle$ です。$\hat{a}$ はエルミート演算子ではないため，固有値 $\alpha$ は一般の複素数になります。

$$
\hat{a}|\alpha\rangle = \alpha|\alpha\rangle \qquad (\alpha \in \mathbb{C})
$$

数状態 $|n\rangle$ で $|\alpha\rangle = \sum_{n=0}^\infty c_n |n\rangle$ と展開して $\hat{a}$ を作用させると，係数に関する漸化式 $\sqrt{n+1}\,c_{n+1} = \alpha c_n$ が得られます。規格化条件 $\sum_{n=0}^\infty |c_n|^2 = 1$ から $c_0 = e^{-|\alpha|^2/2}$ が決まり，展開形は次のようになります。

$$
|\alpha\rangle = e^{-|\alpha|^2/2}\sum_{n=0}^\infty \frac{\alpha^n}{\sqrt{n!}}|n\rangle
$$

この状態で粒子数 $n$ を観測する確率 $P(n) = |c_n|^2$ は平均値 $\langle\hat{N}\rangle = |\alpha|^2$ のポアソン分布に従います。

$$
P(n) = e^{-|\alpha|^2}\frac{|\alpha|^{2n}}{n!}
$$

さらに時間発展演算子 $e^{-i\hat{H}t/\hbar}$ を作用させると，$|\alpha(t)\rangle = e^{-i\omega t/2}|\alpha e^{-i\omega t}\rangle$ となり，複素振幅が角速度 $\omega$ で位相空間を回転します。$\hat{a}|\alpha\rangle = \alpha|\alpha\rangle$ とその共役 $\langle\alpha|\hat{a}^\dagger = \alpha^*\langle\alpha|$ を使うと分散を直接計算でき，すべての時刻で最小不確定性 $\Delta x\,\Delta p = \dfrac{\hbar}{2}$ が保たれます。

### スクイーズド状態

コヒーレント状態の性質をさらに整理するため，位置と運動量を対称な無次元演算子に直します。

$$
\hat{X} = \sqrt{\frac{m\omega}{\hbar}}\hat{x} = \frac{\hat{a} + \hat{a}^\dagger}{\sqrt{2}}, \qquad \hat{P} = \frac{1}{\sqrt{m\hbar\omega}}\hat{p} = \frac{\hat{a} - \hat{a}^\dagger}{i\sqrt{2}}
$$

これらは交換関係 $[\hat{X}, \hat{P}] = i$ を満たすため，不確定性関係は $\Delta X\,\Delta P \ge \dfrac{1}{2}$ となります。コヒーレント状態では2つの揺らぎが等しく配分され，$\Delta X = \Delta P = \dfrac{1}{\sqrt{2}}$ の円形の領域になります。

ここから積 $\Delta X\,\Delta P = \dfrac{1}{2}$ を保ったまま，片方の揺らぎをさらに押しつぶした状態を**スクイーズド状態**と呼びます。実数パラメータ $s$ を用いて一方を $e^{-s}$ 倍へ圧縮すると，もう一方は面積を保つように $e^s$ 倍へ伸びます。

$$
\Delta X_s = \frac{e^{-s}}{\sqrt{2}}, \qquad \Delta P_s = \frac{e^s}{\sqrt{2}}, \qquad \Delta X_s\,\Delta P_s = \frac{1}{2}
$$

このように一方の量子雑音を真空ゆらぎの限界よりさらに抑え込む技術は，重力波望遠鏡のような精密光干渉計で位相感度を上げるために実際に活用されています。

<figure class="problem-figure" markdown>
![コヒーレント状態とスクイーズド状態の位相空間不確定性](../../assets/figures/quantum-mechanics/05_000-t3-light.svg#only-light)
![コヒーレント状態とスクイーズド状態の位相空間不確定性](../../assets/figures/quantum-mechanics/05_000-t3-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="コヒーレント状態とスクイーズド状態" markdown>
$$
\begin{aligned}
\hat{a}|\alpha\rangle &= \alpha|\alpha\rangle, \qquad |\alpha\rangle = e^{-|\alpha|^2/2}\sum_{n=0}^\infty \frac{\alpha^n}{\sqrt{n!}}|n\rangle \\
\Delta X &= \Delta P = \frac{1}{\sqrt{2}} \quad \longrightarrow \quad \Delta X_s = \frac{e^{-s}}{\sqrt{2}},\quad \Delta P_s = \frac{e^s}{\sqrt{2}}
\end{aligned}
$$

$\Delta X\,\Delta P = \dfrac{1}{2}$ を保ったまま，揺らぎの配分を円から楕円へ変形できます。
</div>

これら2つの最小不確定状態の計算は，最後の2題で確かめます。

<div class="textbook-problems" markdown>
- [コヒーレント状態](05_090.md)
- [スクイーズド状態](05_100.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[共振器の中の原子と光子【量子力学・総合問題】](../17/17_910.md){ .related__link }</li>
<li markdown>[磁場中の2次元調和振動子と異方摂動【量子力学・総合問題】](../17/17_920.md){ .related__link }</li>
</ul>
</section>
