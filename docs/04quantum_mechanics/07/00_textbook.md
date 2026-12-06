---
type: textbook
---

# スピンと二準位系の基本事項

第6章で交換関係から角運動量の固有値を導いたとき，軌道角運動量には現れない半整数 $s = \dfrac{1}{2}$ の解が数学的に許されました。

電子や陽子などの素粒子は，空間を回転する軌道運動とは別に，静止していても消えない固有の角運動量をもっています。これが**スピン**です。

また電荷をもつ粒子の軌道運動が磁気モーメント $\boldsymbol{\mu} = \dfrac{q}{2m}\boldsymbol{L}$ を生むのと同じように，スピンも磁気回転比 $\gamma$ を介して固有の磁気モーメント $\hat{\boldsymbol{\mu}} = \gamma\hat{\boldsymbol{S}}$ をもちます。そのため空間を回っていなくても，外から磁場をかけることでスピンの状態を測ったり向きを変えたりできます。

状態が2通りしかないスピン $1/2$ は最も単純な量子系であり，その表式は2つのエネルギー準位だけからなる一般の**二準位系**にもそのまま当てはまります。この章ではパウリ行列とブロッホ球の基本事項から出発し，磁場中の振る舞いと外場によるラビ振動を扱います。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 ブラケット記法と量子力学の描像](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 軌道角運動量と角運動量代数](../06/00_textbook.md){ .related__link }</li>
</ul>
</section>

## スピン1/2とパウリ行列

スピン量子数 $s = \dfrac{1}{2}$ の系では，ある軸に沿った成分の測定値が $+\dfrac{\hbar}{2}$ と $-\dfrac{\hbar}{2}$ の2通りに限られます。

まず基準となる1つの軸として $z$ 軸を選び，$\hat{S}_z$ の上向き固有状態 $|+\rangle$ と下向き固有状態 $|-\rangle$ を2成分の列ベクトルで表します。

$$
|+\rangle = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \qquad |-\rangle = \begin{pmatrix} 0 \\ 1 \end{pmatrix}
$$

第6章の昇降演算子の係数公式 $\sqrt{s(s+1) - m(m\pm 1)}\,\hbar$ に $s = \dfrac{1}{2}$ と $m = \pm\dfrac{1}{2}$ を代入すると，状態を移す係数はちょうど $\hbar$ になります。つまり $\hat{S}_+|-\rangle = \hbar|+\rangle$ および $\hat{S}_-|+\rangle = \hbar|-\rangle$ となり，次のように行列で表せます。

$$
S_+ = \hbar\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}, \qquad S_- = \hbar\begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}
$$

これを用いて $\hat{S}_x = \dfrac{1}{2}(\hat{S}_+ + \hat{S}_-)$ と $\hat{S}_y = \dfrac{1}{2i}(\hat{S}_+ - \hat{S}_-)$ を計算すると，スピン演算子は $\hat{\boldsymbol{S}} = \dfrac{\hbar}{2}\boldsymbol{\sigma}$ と書けます。ここに現れる3つの2行2列行列 $\boldsymbol{\sigma} = (\sigma_x, \sigma_y, \sigma_z)$ が**パウリ行列**です。

<div class="tb-box" data-title="スピン1/2とパウリ行列" markdown>
$$
\sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \qquad \sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \qquad \sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}
$$

$\hat{\boldsymbol{S}} = \dfrac{\hbar}{2}\boldsymbol{\sigma}$ に対して $\sigma_x\sigma_y = -\sigma_y\sigma_x = i\sigma_z$ が成り立ち，角運動量の交換関係 $[\hat{S}_x, \hat{S}_y] = i\hbar\hat{S}_z$ などを満たします。
</div>

また $\sigma_x^2 = \sigma_y^2 = \sigma_z^2 = I$ となるため，各成分の2乗は常に単位行列に比例し，全スピンの2乗 $\hat{\boldsymbol{S}}^2 = \dfrac{3}{4}\hbar^2 I$ は $s(s+1)\hbar^2$ と一致します。

## 任意方向の測定とブロッホ球

$z$ 軸だけを基準にする代わりに，極角 $\theta$ と方位角 $\phi$ で指定される任意の単位ベクトル $\boldsymbol{n} = (\sin\theta\cos\phi, \sin\theta\sin\phi, \cos\theta)$ に沿ったスピン成分を調べます。

$\boldsymbol{n}$ 方向のスピン演算子 $\hat{S}_n = \hat{\boldsymbol{S}}\cdot\boldsymbol{n} = \dfrac{\hbar}{2}\boldsymbol{\sigma}\cdot\boldsymbol{n}$ をパウリ行列で表し，オイラーの公式 $e^{\pm i\phi} = \cos\phi \pm i\sin\phi$ で整理すると次の形になります。

$$
\hat{S}_n = \frac{\hbar}{2}\begin{pmatrix} \cos\theta & e^{-i\phi}\sin\theta \\ e^{i\phi}\sin\theta & -\cos\theta \end{pmatrix}
$$

この行列の固有方程式を解くと，方向 $(\theta, \phi)$ によらず固有値は常に $\pm\dfrac{\hbar}{2}$ になります。どの軸を選んで測定しても，得られる値は2通りです。

固有値 $+\dfrac{\hbar}{2}$ に属する規格化された固有状態 $|\boldsymbol{n}, +\rangle$ を求め，あらかじめ $z$ 軸上向き状態 $|+\rangle$ にある粒子に対して $\boldsymbol{n}$ 方向を測ったときの上向きの確率 $P_+$ を計算すると，半角 $\dfrac{\theta}{2}$ を含む式が得られます。

<div class="tb-box" data-title="任意方向の固有状態と測定確率" markdown>
$$
|\boldsymbol{n}, +\rangle = \begin{pmatrix} \cos\frac{\theta}{2} \\ e^{i\phi}\sin\frac{\theta}{2} \end{pmatrix}, \qquad P_+ = |\langle\boldsymbol{n}, +|+\rangle|^2 = \cos^2\frac{\theta}{2} = \frac{1 + \cos\theta}{2}
$$

たとえば赤道上の $\theta = \dfrac{\pi}{2}, \phi = 0$ では $x$ 軸上向き状態 $\dfrac{1}{\sqrt{2}}(|+\rangle + |-\rangle)$ になり，$\theta = \dfrac{\pi}{2}, \phi = \dfrac{\pi}{2}$ では $y$ 軸上向き状態 $\dfrac{1}{\sqrt{2}}(|+\rangle + i|-\rangle)$ になります。
</div>

<aside class="rigor-note" data-summary="固有状態 |\boldsymbol{n}, +\rangle の半角の導出を確認する" markdown>
固有値方程式の第1行を書き下します。

$$
\hat{S}_n\begin{pmatrix} a \\ b \end{pmatrix} = +\frac{\hbar}{2}\begin{pmatrix} a \\ b \end{pmatrix} \implies (\cos\theta - 1)a + e^{-i\phi}\sin\theta\,b = 0
$$

半角の公式 $1 - \cos\theta = 2\sin^2\dfrac{\theta}{2}$ と $\sin\theta = 2\sin\dfrac{\theta}{2}\cos\dfrac{\theta}{2}$ を代入すると，次の式になります。

$$
-2\sin\frac{\theta}{2}\left(\sin\frac{\theta}{2}\,a - e^{-i\phi}\cos\frac{\theta}{2}\,b\right) = 0
$$

規格化条件 $|a|^2 + |b|^2 = 1$ から全体の位相を選んで $a = \cos\dfrac{\theta}{2}$，$b = e^{i\phi}\sin\dfrac{\theta}{2}$ が求まります。
</aside>

任意の規格化された2成分ベクトル $c_+|+\rangle + c_-|-\rangle$ は，物理的な違いを生まない全体の位相を除けば2つの実数 $(\theta, \phi)$ で表せます。つまり2つの基底状態の重ね合わせは，空間のある方向 $\boldsymbol{n}(\theta, \phi)$ を向いたスピン状態と対応します。

このように全体の位相を除いたスピン $1/2$ の純粋状態を単位球面上の点に対応づけた図を**ブロッホ球**と呼びます。

<figure class="problem-figure" markdown>
![スピン1/2の任意方向状態を表すブロッホ球](../../assets/figures/quantum-mechanics/07_000-t1-light.svg#only-light)
![スピン1/2の任意方向状態を表すブロッホ球](../../assets/figures/quantum-mechanics/07_000-t1-dark.svg#only-dark)
</figure>

なお状態 $|\boldsymbol{n}, +\rangle$ には半角 $\dfrac{\theta}{2}$ が含まれるため，角度 $\theta$ を $2\pi$ 増やすとベクトルに負符号 $-1$ が付き，$4\pi$ 回転して元のベクトルと一致します。

パウリ行列の計算と任意方向のスピン測定は，次の2題で練習できます。

<div class="textbook-problems" markdown>
- [スピン1/2の行列表現](07_010.md)
- [任意方向のスピン測定](07_020.md)
</div>

## 磁場中のスピン：シュテルン・ゲルラッハ実験とラーモア歳差運動

スピンは磁気モーメント $\hat{\boldsymbol{\mu}} = \gamma\hat{\boldsymbol{S}}$ をもつため，磁場 $\boldsymbol{B}$ の中ではポテンシャルエネルギー $\hat{V} = -\hat{\boldsymbol{\mu}}\cdot\boldsymbol{B}$ をもちます。磁場を空間的に変化させるか一様にするかによって，状態の分離と時間発展という異なる振る舞いが現れます。

### 不均一磁場による状態の分離：シュテルン・ゲルラッハ実験

$z$ 方向に勾配 $\dfrac{\partial B_z}{\partial z}$ をもつ不均一磁場に粒子ビームを通すと，ポテンシャル $\hat{V} = -\gamma\hat{S}_z B_z(z)$ の傾きから粒子に $z$ 方向の力が働きます。

$$
\hat{F}_z = -\frac{\partial\hat{V}}{\partial z} = \gamma\hat{S}_z\frac{\partial B_z}{\partial z}
$$

古典的な磁気モーメントであれば，向きの連続的なばらつきに応じて検出スクリーンにも連続した帯が現れます。ところが量子系では $\hat{S}_z$ の固有値が $\pm\dfrac{\hbar}{2}$ の2つしかないため，ビームは上下の2方向にだけ分かれます。

<div class="tb-box" data-title="不均一磁場がスピンに及ぼす力" markdown>
$$
F_\pm = \pm\frac{\gamma\hbar}{2}\frac{\partial B_z}{\partial z}
$$

たとえば $x$ 軸上向き状態 $\dfrac{1}{\sqrt{2}}(|+\rangle + |-\rangle)$ の粒子を入射させると，上下2つの位置に確率 $\dfrac{1}{2}$ ずつで検出されます。
</div>

この**シュテルン・ゲルラッハ実験**は，角運動量の成分が離散的な値しかとらないことを実験的に示しています。

<figure class="problem-figure" markdown>
![シュテルン・ゲルラッハ実験におけるスピンビームの2分岐](../../assets/figures/quantum-mechanics/07_000-t2-light.svg#only-light)
![シュテルン・ゲルラッハ実験におけるスピンビームの2分岐](../../assets/figures/quantum-mechanics/07_000-t2-dark.svg#only-dark)
</figure>

### 一様磁場中の時間発展：ラーモア歳差運動

次に $z$ 方向の一様な磁場 $\boldsymbol{B} = (0, 0, B_0)$ の中での時間発展を調べます。符号付きのラーモア角振動数 $\omega_0 = -\gamma B_0$ を置くと，ハミルトニアンは次のように表せます。

$$
\hat{H} = -\gamma\hat{S}_z B_0 = \frac{\hbar\omega_0}{2}\sigma_z
$$

$|+\rangle$ と $|-\rangle$ のエネルギー固有値はそれぞれ $+\dfrac{\hbar\omega_0}{2}$ と $-\dfrac{\hbar\omega_0}{2}$ です。時刻 $t = 0$ に状態が $+x$ 方向 $|\psi(0)\rangle = \dfrac{1}{\sqrt{2}}(|+\rangle + |-\rangle)$ にあると，時間経過とともに2つの固有状態の位相が逆向きに進みます。

$$
|\psi(t)\rangle = \frac{1}{\sqrt{2}}\begin{pmatrix} e^{-i\omega_0 t/2} \\ e^{+i\omega_0 t/2} \end{pmatrix} = e^{-i\omega_0 t/2}\frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ e^{+i\omega_0 t} \end{pmatrix}
$$

ブロッホ球の表式と見比べると，$\theta = \dfrac{\pi}{2}$ のまま方位角 $\phi$ が $\omega_0 t$ で増加しています。各成分の期待値 $\langle\hat{S}_k\rangle_t = \langle\psi(t)|\hat{S}_k|\psi(t)\rangle$ を計算しても，期待値ベクトルが $xy$ 平面内を角振動数 $\omega_0$ で回る**ラーモア歳差運動**が得られます。

<div class="tb-box" data-title="一様磁場中のラーモア歳差運動" markdown>
$$
\langle\boldsymbol{S}\rangle_t = \frac{\hbar}{2}\left(\cos(\omega_0 t),\ \sin(\omega_0 t),\ 0\right) \qquad (\omega_0 = -\gamma B_0)
$$

静磁場のもとでは上向きと下向きの確率は変わらず，固有状態間の位相差の進行によってスピンの平均の向きが磁場軸のまわりを回転します。
</div>

磁場中の歳差運動とシュテルン・ゲルラッハ実験の計算は，次の2題で取り組めます。

<div class="textbook-problems" markdown>
- [磁場中のスピンの時間発展](07_030.md)
- [シュテルン・ゲルラッハ実験](07_040.md)
</div>

## 二準位系とラビ振動

ここまでの2成分ベクトルの枠組みは，エネルギー $E_1 = 0$ の準位 $|1\rangle$ と $E_2 = \hbar\omega_0$ の準位 $|2\rangle$ の2つだけが関わる一般の**二準位系**にもそのまま使えます。

この系に角振動数 $\omega$ で振動する外場を加え，状態間の結合の強さを $G \gt 0$ とします。$\omega$ が準位差の振動数 $\omega_0$ に近い領域で回転波近似を行うと，状態 $|\psi(t)\rangle = c_1(t)|1\rangle + c_2(t)|2\rangle$ の係数は次の連立微分方程式に従います。

$$
i\frac{dc_1(t)}{dt} = G e^{i\omega t}c_2(t), \qquad i\frac{dc_2(t)}{dt} = \omega_0 c_2(t) + G e^{-i\omega t}c_1(t)
$$

右辺に時刻 $t$ を含む指数関数が残っているため，そのままでは解きにくくなります。そこで外場と同じ角振動数 $\omega$ で回転する変数 $\tilde{c}_2(t) = c_2(t)e^{i\omega t}$ を導入します。

$c_2(t) = \tilde{c}_2(t)e^{-i\omega t}$ を第2式に代入してディチューニング $\Delta = \omega_0 - \omega$ で整理すると，時間依存性を消去した定数行列の方程式が得られます。

<div class="tb-box" data-title="回転座標系の有効ハミルトニアン" markdown>
$$
i\frac{d}{dt}\begin{pmatrix} c_1(t) \\ \tilde{c}_2(t) \end{pmatrix} = M\begin{pmatrix} c_1(t) \\ \tilde{c}_2(t) \end{pmatrix}, \qquad M = \begin{pmatrix} 0 & G \\ G & \Delta \end{pmatrix}
$$

行列 $M$ の固有値は $\lambda_\pm = \dfrac{\Delta \pm \Omega}{2}$ であり，固有値の差が有効ラビ角振動数 $\Omega = \sqrt{\Delta^2 + 4G^2}$ を与えます。
</div>

回転座標系の行列 $M$ は $\dfrac{\Delta}{2}I + G\sigma_x - \dfrac{\Delta}{2}\sigma_z$ と書けるため，ブロッホ球上では一定の有効磁場まわりの回転として見通せます。

初期条件 $c_1(0) = 1, c_2(0) = 0$ のもとで方程式を解くと，時刻 $t$ に状態 $|2\rangle$ が観測される遷移確率 $P_2(t) = |c_2(t)|^2$ が求まります。

<div class="tb-box" data-title="二準位系のラビ振動" markdown>
$$
P_2(t) = \frac{4G^2}{\Delta^2 + 4G^2}\sin^2\left(\frac{\sqrt{\Delta^2 + 4G^2}}{2}t\right) \qquad (\Delta = \omega_0 - \omega)
$$

共鳴時 $\Delta = 0$ では $P_2(t) = \sin^2(Gt)$ となって確率 $0$ と $1$ の間を往復し，共鳴から外れると最大値が下がって周期は短くなります。
</div>

共鳴条件 $\omega = \omega_0$ では有効磁場が横向きだけになるため，状態は $|1\rangle$ から $|2\rangle$ へ完全に反転したのち元へ戻る**ラビ振動**を起こします。一方 $\Delta \neq 0$ では最大遷移確率が $\dfrac{4G^2}{\Delta^2 + 4G^2} \lt 1$ に抑えられる代わりに，振動周期 $\dfrac{2\pi}{\Omega}$ は共鳴時 $\dfrac{\pi}{G}$ より短くなります。

<figure class="problem-figure" markdown>
![二準位系の離調と共鳴時・非共鳴時のラビ振動](../../assets/figures/quantum-mechanics/07_000-t3-light.svg#only-light)
![二準位系の離調と共鳴時・非共鳴時のラビ振動](../../assets/figures/quantum-mechanics/07_000-t3-dark.svg#only-dark)
</figure>

磁気共鳴や量子状態制御の基礎になるこの計算は，最後の問題で確かめます。

<div class="textbook-problems" markdown>
- [二準位系のラビ振動と非共鳴への拡張](07_050.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第6章 軌道角運動量と角運動量代数](../06/00_textbook.md){ .related__link }</li>
<li markdown>[共振器の中の原子と光子【量子力学・総合問題】](../17/17_910.md){ .related__link }</li>
</ul>
</section>
