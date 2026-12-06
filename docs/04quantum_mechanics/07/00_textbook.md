---
type: textbook
---

# スピンと二準位系の基本事項

第6章で交換関係から角運動量の固有値を導いたとき，量子数 $l$ には整数だけでなく半整数 $\frac{1}{2}, \frac{3}{2}, \dots$ も許されました。

しかし空間の波動関数である球面調和関数は整数 $l$ しか表せません。半整数の角運動量は空間の回転運動ではなく，電子などの粒子が静止していても生まれつき備えている**スピン角運動量**に対応します。

最小のスピンである $s = \frac{1}{2}$ は状態が2つしかない最も単純な量子系であり，同じ数学的枠組みは原子や超伝導回路などの**二準位系**全般にそのまま使えます。この章ではパウリ行列とブロッホ球から出発し，磁場中の振る舞いと外場によるラビ振動までを扱います。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 ブラケット記法と量子力学の描像](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 軌道角運動量と角運動量代数](../06/00_textbook.md){ .related__link }</li>
</ul>
</section>

## スピン1/2とパウリ行列

スピン量子数 $s = \frac{1}{2}$ の系では，ある軸方向の成分の量子数が $m = +\frac{1}{2}$ と $-\frac{1}{2}$ の2通りしかありません。

$z$ 軸方向の固有状態をとってそれぞれ上向き状態 $|+\rangle$ と下向き状態 $|-\rangle$ と書き，標準的な2成分の列ベクトルで表します。

$$
|+\rangle = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \qquad |-\rangle = \begin{pmatrix} 0 \\ 1 \end{pmatrix}
$$

第6章で導いた昇降演算子の係数公式 $\sqrt{s(s+1) - m(m\pm 1)}\hbar$ に $s = \frac{1}{2}$ を代入すると，遷移する成分の係数が $\hbar$ になります。したがってスピンの昇降演算子 $\hat{S}_\pm = \hat{S}_x \pm i\hat{S}_y$ の作用規則と行列表現は次の通りです。

$$
\hat{S}_+|-\rangle = \hbar|+\rangle,\quad \hat{S}_-|+\rangle = \hbar|-\rangle \qquad \Longrightarrow \qquad S_+ = \hbar\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix},\quad S_- = \hbar\begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}
$$

ここから $\hat{S}_x = \frac{1}{2}(\hat{S}_+ + \hat{S}_-)$ と $\hat{S}_y = \frac{1}{2i}(\hat{S}_+ - \hat{S}_-)$ で直交成分を組み立てると，スピン演算子は $\hat{\boldsymbol{S}} = \frac{\hbar}{2}\boldsymbol{\sigma}$ と表せます。ここで現れる2行2列のエルミート行列 $\boldsymbol{\sigma} = (\sigma_x, \sigma_y, \sigma_z)$ が**パウリ行列**です。

<div class="tb-box" data-title="スピン1/2とパウリ行列" markdown>
$$
\sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \qquad \sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \qquad \sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}
$$

$\hat{\boldsymbol{S}} = \frac{\hbar}{2}\boldsymbol{\sigma}$ と置くと，角運動量の交換関係 $[\hat{S}_x, \hat{S}_y] = i\hbar\hat{S}_z$ などが2次正方行列でそのまま成り立ちます。
</div>

実際に積を計算すると $\sigma_x\sigma_y = -\sigma_y\sigma_x = i\sigma_z$ および $\sigma_x^2 = \sigma_y^2 = \sigma_z^2 = I$ が確かめられます。ここから交換関係 $[\sigma_x, \sigma_y] = 2i\sigma_z$ が得られるため，$\hat{\boldsymbol{S}}$ は軌道角運動量と同じ交換関係を満たします。

## 任意方向の測定とブロッホ球

スピンは $z$ 軸だけでなく，3次元空間のどんな向きに沿っても測定できます。極角 $\theta$ と方位角 $\phi$ で指定される単位ベクトル $\boldsymbol{n} = (\sin\theta\cos\phi, \sin\theta\sin\phi, \cos\theta)$ を考えます。

この $\boldsymbol{n}$ 方向のスピン成分を表す演算子は内積 $\hat{S}_n = \hat{\boldsymbol{S}}\cdot\boldsymbol{n} = \frac{\hbar}{2}\boldsymbol{\sigma}\cdot\boldsymbol{n}$ で与えられます。パウリ行列とオイラーの公式 $e^{\pm i\phi} = \cos\phi \pm i\sin\phi$ で整理すると次の行列になります。

$$
\hat{S}_n = \frac{\hbar}{2}\begin{pmatrix} \cos\theta & e^{-i\phi}\sin\theta \\ e^{i\phi}\sin\theta & -\cos\theta \end{pmatrix}
$$

この行列の固有方程式 $\det(\hat{S}_n - \lambda I) = 0$ を解くと，$\lambda^2 = \frac{\hbar^2}{4}(\cos^2\theta + \sin^2\theta) = \frac{\hbar^2}{4}$ となります。どの方向を測っても測定値は必ず $+\frac{\hbar}{2}$ か $-\frac{\hbar}{2}$ のどちらか一方になります。

固有値 $+\frac{\hbar}{2}$ に対応する固有ベクトル $\begin{pmatrix} a \\ b \end{pmatrix}$ を求めるため，固有値方程式の第1行を書き下します。

$$
(\cos\theta - 1)a + e^{-i\phi}\sin\theta\,b = 0
$$

ここに半角の公式 $1 - \cos\theta = 2\sin^2\frac{\theta}{2}$ と $\sin\theta = 2\sin\frac{\theta}{2}\cos\frac{\theta}{2}$ を代入すると，約分されて $\sin\frac{\theta}{2}\,a = e^{-i\phi}\cos\frac{\theta}{2}\,b$ になります。

規格化条件 $|a|^2 + |b|^2 = 1$ を課して全体の位相を選べば，固有状態 $|\boldsymbol{n}, +\rangle$ と，$z$ 軸上向き状態 $|+\rangle$ で $\boldsymbol{n}$ 方向の上向きを得る確率 $P_+$ が求まります。

<div class="tb-box" data-title="任意方向の固有状態と測定確率" markdown>
$$
|\boldsymbol{n}, +\rangle = \begin{pmatrix} \cos\frac{\theta}{2} \\ e^{i\phi}\sin\frac{\theta}{2} \end{pmatrix}, \qquad P_+ = |\langle \boldsymbol{n}, +|+\rangle|^2 = \cos^2\frac{\theta}{2} = \frac{1 + \cos\theta}{2}
$$

たとえば赤道上の $\theta = \frac{\pi}{2}, \phi = 0$ を選ぶと $x$ 軸上向き状態 $\frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ 1 \end{pmatrix}$ が得られ，$\theta = \frac{\pi}{2}, \phi = \frac{\pi}{2}$ では $y$ 軸上向き状態 $\frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ i \end{pmatrix}$ になります。
</div>

上の式では角度 $\theta$ を $2\pi$ 増やして空間を1周しても，半角のため状態ベクトルに負符号 $-1$ が付き，$4\pi$ 回して初めて元の符号と一致します。

全体の位相を除けば状態と方向 $(\theta, \phi)$ は1対1に対応するため，下の図のように単位球面上の点で表せます。この球面を**ブロッホ球**と呼びます。

<figure class="problem-figure" markdown>
![スピン1/2の任意方向状態を表すブロッホ球](../../assets/figures/quantum-mechanics/07_000-t1-light.svg#only-light)
![スピン1/2の任意方向状態を表すブロッホ球](../../assets/figures/quantum-mechanics/07_000-t1-dark.svg#only-dark)
</figure>

パウリ行列の演算と任意方向のスピン測定は，次の2題で確認します。

<div class="textbook-problems" markdown>
- [スピン1/2の行列表現](07_010.md)
- [任意方向のスピン測定](07_020.md)
</div>

## 磁場中のスピンと歳差運動

スピンをもつ荷電粒子は，角運動量に比例した磁気モーメント $\hat{\boldsymbol{\mu}} = \gamma\hat{\boldsymbol{S}}$ をもちます。ここで比例定数 $\gamma$ は磁気回転比です。

磁場 $\boldsymbol{B}$ の中では磁気モーメントがポテンシャルエネルギー $\hat{V} = -\hat{\boldsymbol{\mu}}\cdot\boldsymbol{B}$ を受けるため，磁場を使ってスピンの向きを測ったり操作したりできます。

### シュテルン・ゲルラッハ実験

まず $z$ 方向に勾配 $\frac{\partial B_z}{\partial z}$ をもつ不均一磁場の中へ，粒子ビームを通す**シュテルン・ゲルラッハ実験**を考えます。ポテンシャル $\hat{V} = -\gamma\hat{S}_z B_z(z)$ より，粒子が受ける $z$ 方向の力演算子は次の形になります。

$$
\hat{F}_z = -\frac{\partial\hat{V}}{\partial z} = \gamma\hat{S}_z\frac{\partial B_z}{\partial z}
$$

もし古典的な磁石のように向きが連続的にばらついていれば，検出器には縦長の連続した帯が映るはずです。しかし量子系では $|+\rangle$ と $|-\rangle$ に対して2通りの離散的な力しか生じません。

<div class="tb-box" data-title="不均一磁場がスピンに及ぼす力" markdown>
$$
F_\pm = \pm\frac{\gamma\hbar}{2}\frac{\partial B_z}{\partial z}
$$

$x$ 軸上向きの状態 $\frac{1}{\sqrt{2}}(|+\rangle + |-\rangle)$ を入射させると，スクリーン上には上下2つの点だけがそれぞれ確率 $\frac{1}{2}$ で現れます。
</div>

この実験は，粒子の角運動量が連続量ではなく飛び飛びの固有値しかもたないことを直接示しました。

<figure class="problem-figure" markdown>
![シュテルン・ゲルラッハ実験におけるスピンビームの2分岐](../../assets/figures/quantum-mechanics/07_000-t2-light.svg#only-light)
![シュテルン・ゲルラッハ実験におけるスピンビームの2分岐](../../assets/figures/quantum-mechanics/07_000-t2-dark.svg#only-dark)
</figure>

### ラーモア歳差運動

次に一様な静磁場 $\boldsymbol{B} = (0, 0, B_0)$ の中での時間発展を追います。符号付きのラーモア角振動数 $\omega_0 = -\gamma B_0$ を置くと，ハミルトニアンは次のように書けます。

$$
\hat{H} = -\gamma\hat{S}_z B_0 = \frac{\hbar\omega_0}{2}\sigma_z
$$

エネルギー固有値は $|+\rangle$ で $+\frac{\hbar\omega_0}{2}$，$|-\rangle$ で $-\frac{\hbar\omega_0}{2}$ です。時刻 $t = 0$ に状態が $x$ 軸上向き $|\psi(0)\rangle = \frac{1}{\sqrt{2}}(|+\rangle + |-\rangle)$ だったとすると，各固有状態の位相が時間とともに逆向きに回ります。

$$
|\psi(t)\rangle = \frac{1}{\sqrt{2}}\begin{pmatrix} e^{-i\omega_0 t/2} \\ e^{+i\omega_0 t/2} \end{pmatrix}
$$

この状態について期待値 $\langle\hat{S}_x\rangle_t = \langle\psi(t)|\frac{\hbar}{2}\sigma_x|\psi(t)\rangle$ を計算すると，2つの成分が入れ替わって位相の和 $\frac{\hbar}{4}(e^{i\omega_0 t} + e^{-i\omega_0 t}) = \frac{\hbar}{2}\cos(\omega_0 t)$ になります。同様に $y$ 成分と $z$ 成分も求めると，$xy$ 平面内を回るベクトルが得られます。

<div class="tb-box" data-title="磁場中のラーモア歳差運動" markdown>
$$
\langle\boldsymbol{S}\rangle_t = \frac{\hbar}{2}\left(\cos(\omega_0 t),\ \sin(\omega_0 t),\ 0\right) \qquad (\omega_0 = -\gamma B_0)
$$

静磁場のもとでは状態間の重みは変わらず，ブロッホ球上で磁場の軸のまわりを角振動数 $\omega_0$ で歳差運動します。
</div>

磁場中の歳差運動とシュテルン・ゲルラッハ実験の計算は，次の2題で確かめます。

<div class="textbook-problems" markdown>
- [磁場中のスピンの時間発展](07_030.md)
- [シュテルン・ゲルラッハ実験](07_040.md)
</div>

## 二準位系とラビ振動

ここまではスピンを題材にしてきましたが，エネルギー $E_1 = 0$ の準位 $|1\rangle$ と $E_2 = \hbar\omega_0$ の準位 $|2\rangle$ だけからなる**二準位系**は，同じ2成分ベクトルで扱えます。

そこに角振動数 $\omega$ で振動する外場を加え，状態間の結合の強さを定数 $G \gt 0$ とします。回転波近似のもとで状態 $|\psi(t)\rangle = c_1(t)|1\rangle + c_2(t)|2\rangle$ に対するシュレーディンガー方程式を書くと，次の連立方程式になります。

$$
i\frac{dc_1(t)}{dt} = G e^{i\omega t}c_2(t), \qquad i\frac{dc_2(t)}{dt} = \omega_0 c_2(t) + G e^{-i\omega t}c_1(t)
$$

ハミルトニアンが時間に依存するため，定常状態の重ね合わせのままでは解きにくくなります。そこで外場と同じ角振動数 $\omega$ で回る座標系へ移るため，$\tilde{c}_2(t) = c_2(t)e^{i\omega t}$ とおいて $c_2(t) = \tilde{c}_2(t)e^{-i\omega t}$ を第2式に代入します。

積の微分より $i\frac{d}{dt}(\tilde{c}_2 e^{-i\omega t}) = \left(i\frac{d\tilde{c}_2}{dt} + \omega\tilde{c}_2\right)e^{-i\omega t}$ となるため，両辺の $e^{-i\omega t}$ を落としてディチューニング $\Delta = \omega_0 - \omega$ を導入すると時間を含まない行列方程式が得られます。

<div class="tb-box" data-title="回転座標系の有効ハミルトニアン" markdown>
$$
i\frac{d}{dt}\begin{pmatrix} c_1(t) \\ \tilde{c}_2(t) \end{pmatrix} = M\begin{pmatrix} c_1(t) \\ \tilde{c}_2(t) \end{pmatrix}, \qquad M = \begin{pmatrix} 0 & G \\ G & \Delta \end{pmatrix}
$$

行列 $M$ の固有値は $\lambda_\pm = \frac{\Delta \pm \Omega}{2}$ となり，その差として有効ラビ角振動数 $\Omega = \sqrt{\Delta^2 + 4G^2}$ が現れます。
</div>

連立方程式を2階微分方程式へまとめて初期条件 $c_1(0) = 1, c_2(0) = 0$ で解くと，時刻 $t$ に状態 $|2\rangle$ へ移っている遷移確率 $P_2(t) = |c_2(t)|^2$ が求まります。

<div class="tb-box" data-title="二準位系のラビ振動" markdown>
$$
P_2(t) = \frac{4G^2}{\Delta^2 + 4G^2}\sin^2\left(\frac{\sqrt{\Delta^2 + 4G^2}}{2}t\right) \qquad (\Delta = \omega_0 - \omega)
$$

共鳴時 $\Delta = 0$ では確率 $0$ と $1$ の間を角振動数 $G$ で完全に往復し，共鳴から外れると最大値が下がって周期は短くなります。
</div>

共鳴条件 $\omega = \omega_0$ では $P_2(t) = \sin^2(Gt)$ となり，$Gt = \frac{\pi}{2}$ のパルスを当てれば $|1\rangle$ から $|2\rangle$ へ状態が完全に反転します。一方で外場の振動数がずれると最大振幅が $\frac{4G^2}{\Delta^2 + 4G^2} \lt 1$ へ落ち，2つの状態の間を速く浅く往復するようになります。

<figure class="problem-figure" markdown>
![二準位系の離調と共鳴時・非共鳴時のラビ振動](../../assets/figures/quantum-mechanics/07_000-t3-light.svg#only-light)
![二準位系の離調と共鳴時・非共鳴時のラビ振動](../../assets/figures/quantum-mechanics/07_000-t3-dark.svg#only-dark)
</figure>

磁気共鳴や量子ビットの制御の基礎になるこの計算は，最後の問題で詳しく解きます。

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
