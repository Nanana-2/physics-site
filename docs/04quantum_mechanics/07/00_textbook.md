---
type: textbook
---

# スピンと二準位系の基本事項

第6章で交換関係だけを頼りに角運動量の固有値を調べたところ，軌道角運動量には現れない**半整数** $s = \frac{1}{2}$ の解が数学的に許されることがわかりました。

この半整数の自由度は実際に自然界に存在しており，電子や陽子などの素粒子が生まれつき備えている内部自由度，すなわち**スピン**を表しています。

軌道角運動量 $\boldsymbol{L} = \boldsymbol{r} \times \boldsymbol{p}$ とは違い，スピンは粒子が空間をぐるぐる回っている結果ではありません。たとえ粒子が空間内で静止し，点として振る舞っていても消えることのない固有の角運動量です。

では，空間を回っていないスピンをどうやって実験室で観測するのでしょうか。手がかりになるのが磁気との結びつきです。

古典電磁気学では，電荷 $q$ と質量 $m$ をもつ粒子が角運動量 $\boldsymbol{L}$ で円運動すると，回転軸に沿って磁気モーメント $\boldsymbol{\mu} = \frac{q}{2m}\boldsymbol{L}$ が生じます。量子力学のスピン $\hat{\boldsymbol{S}}$ にも同じように比例する固有の磁気モーメントが備わっており，磁気回転比 $\gamma$ を用いて次のように書けます。

$$
\hat{\boldsymbol{\mu}} = \gamma\hat{\boldsymbol{S}}
$$

電子の場合，軌道運動のときの比率 $\frac{q}{2m}$ に約 $2$ 倍の補正係数である $g$ 因子が掛かります。こうして磁気モーメントをもつおかげで，外から磁場をかけるとスピンの向きに応じたエネルギー変化や力が生じ，目に見えない内部の角運動量を観測・操作できるようになります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第2章 ブラケット記法と量子力学の描像](../02/00_textbook.md){ .related__link }</li>
<li markdown>[第6章 軌道角運動量と角運動量代数](../06/00_textbook.md){ .related__link }</li>
</ul>
</section>

## z軸を固定してスピンの骨組みを作る

スピン $s = \frac{1}{2}$ の状態を表すには，まず空間の中に1本だけ基準となる軸を決めるのが近道です。慣例に従ってこれを $z$ 軸と呼び，$z$ 成分 $\hat{S}_z$ の測定値がとれる2つの値 $+\frac{\hbar}{2}$ と $-\frac{\hbar}{2}$ に対応する状態を基底に選びます。

上向きの固有状態を $|+\rangle$，下向きの固有状態を $|-\rangle$ と置けば，この系の任意の状態は2つの複素数の組で表せます。

$$
|+\rangle = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \qquad |-\rangle = \begin{pmatrix} 0 \\ 1 \end{pmatrix}
$$

基準の軸を決めただけでは，$x$ 軸や $y$ 軸の向きのスピンをどう表すかがまだわかりません。そこで第6章の昇降演算子の公式を手がかりにします。

$\sqrt{s(s+1) - m(m\pm 1)}\,\hbar$ に $s = \frac{1}{2}$ と $m = \pm\frac{1}{2}$ を代入すると，状態を移すときの係数はちょうど $\hbar$ になります。したがって $\hat{S}_+|-\rangle = \hbar|+\rangle$ と $\hat{S}_-|+\rangle = \hbar|-\rangle$ が成り立ち，$\hat{S}_x = \frac{1}{2}(\hat{S}_+ + \hat{S}_-)$ および $\hat{S}_y = \frac{1}{2i}(\hat{S}_+ - \hat{S}_-)$ を通じてすべての成分が2行2列の行列で一意に組めます。

<div class="tb-box" data-title="スピン1/2とパウリ行列" markdown>
$$
\hat{\boldsymbol{S}} = \frac{\hbar}{2}\boldsymbol{\sigma}, \qquad \sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \qquad \sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \qquad \sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}
$$

この3つの行列を**パウリ行列**と呼び，$\hat{S}_z$ を対角にする基底のもとでスピン演算子の全成分を表します。
</div>

ここで積 $\sigma_x\sigma_y = i\sigma_z$ と $\sigma_y\sigma_x = -i\sigma_z$ を確かめると，$[\sigma_x, \sigma_y] = 2i\sigma_z$ が得られます。係数の $\frac{\hbar}{2}$ を2回掛けると $[\hat{S}_x, \hat{S}_y] = i\hbar\hat{S}_z$ になり，最初に $z$ 軸だけを特別扱いして作った行列が，ちゃんと3次元空間の角運動量と同じ交換関係を満たしていることがわかります。

また $\sigma_x^2 = \sigma_y^2 = \sigma_z^2 = I$ かつ $\sigma_x\sigma_y + \sigma_y\sigma_x = 0$ という性質から，どの成分も2乗すると単位行列の定数倍になります。

## 軸の固定を外す：任意方向の測定とブロッホ球

ここまでは計算の足場として $z$ 軸を特別扱いしてきました。しかし実際の宇宙空間には特別な基準軸が最初から引かれているわけではありません。

そこで軸の固定を外し，極角 $\theta$ と方位角 $\phi$ で指定される任意の単位ベクトル $\boldsymbol{n} = (\sin\theta\cos\phi, \sin\theta\sin\phi, \cos\theta)$ に沿ってスピンを測ることを考えます。$\boldsymbol{n}$ 方向のスピン成分を表す演算子 $\hat{S}_n = \hat{\boldsymbol{S}}\cdot\boldsymbol{n}$ をパウリ行列で書き下すと次のようになります。

$$
\hat{S}_n = \frac{\hbar}{2}\begin{pmatrix} \cos\theta & e^{-i\phi}\sin\theta \\ e^{i\phi}\sin\theta & -\cos\theta \end{pmatrix}
$$

この行列の固有値を調べると，$\theta$ や $\phi$ の値によらず常に $\lambda = \pm\frac{\hbar}{2}$ が得られます。どの向きに測定器を傾けても，測れる値はやはり2通りだけです。

では固有値 $+\frac{\hbar}{2}$ に対応する状態 $|\boldsymbol{n}, +\rangle$ は，最初に選んだ基底 $|+\rangle, |-\rangle$ でどう表せるでしょうか。固有値方程式の第1行 $(\cos\theta - 1)a + e^{-i\phi}\sin\theta\,b = 0$ を半角公式 $1 - \cos\theta = 2\sin^2\frac{\theta}{2}$ と $\sin\theta = 2\sin\frac{\theta}{2}\cos\frac{\theta}{2}$ で整理すると，2つの係数の比が決まります。

<div class="tb-box" data-title="任意方向の固有状態と測定確率" markdown>
$$
|\boldsymbol{n}, +\rangle = \begin{pmatrix} \cos\frac{\theta}{2} \\ e^{i\phi}\sin\frac{\theta}{2} \end{pmatrix}, \qquad P_+ = |\langle \boldsymbol{n}, +|+\rangle|^2 = \cos^2\frac{\theta}{2} = \frac{1 + \cos\theta}{2}
$$

$z$ 軸上向き状態 $|+\rangle$ にある粒子を $\boldsymbol{n}$ 方向に測ると，角度 $\theta$ だけで決まる確率 $P_+$ で上向きが観測されます。
</div>

ここで見方を逆転させてみます。任意の2成分の規格化状態 $c_+|+\rangle + c_-|-\rangle$ には，全体の位相を除くと実数パラメータが2つしかありません。

そのため $c_+$ と $c_-$ をどう組んだとしても，その重ね合わせ状態はほとんど例外なく，**ある方向 $\boldsymbol{n}(\theta, \phi)$ をちょうど上向きに指すスピンの状態**として読み直せます。

たとえば $\theta = \frac{\pi}{2}, \phi = 0$ を選んで得られる等重みの重ね合わせ $\frac{1}{\sqrt{2}}(|+\rangle + |-\rangle)$ は，抽象的な混ぜ合わせではなく，物理的には $+x$ 方向を向いたスピンそのものです。同じように $\frac{1}{\sqrt{2}}(|+\rangle + i|-\rangle)$ は $+y$ 方向を向いた状態に対応します。

このように，全体の位相を除いたスピン $1/2$ のすべての純粋状態は，下の図のような単位球面上の1点と1対1に対応します。この球面を**ブロッホ球**と呼びます。

<figure class="problem-figure" markdown>
![スピン1/2の任意方向状態を表すブロッホ球](../../assets/figures/quantum-mechanics/07_000-t1-light.svg#only-light)
![スピン1/2の任意方向状態を表すブロッホ球](../../assets/figures/quantum-mechanics/07_000-t1-dark.svg#only-dark)
</figure>

ひとつ不思議な点として，状態 $|\boldsymbol{n}, +\rangle$ の中には半角 $\frac{\theta}{2}$ が入っています。そのため空間の向きを $\theta \to \theta + 2\pi$ と1回転させると状態ベクトルには負符号 $-1$ が掛かり，$4\pi$ 回して初めて元のベクトルと一致します。

反対向き $\theta = \pi$ が元の状態 $\theta = 0$ と直交することから半角が自然に現れ，全体の位相が物理的な向きを変えないために1対1の球面像が保たれています。

<div class="textbook-problems" markdown>
- [スピン1/2の行列表現](07_010.md)
- [任意方向のスピン測定](07_020.md)
</div>

## 磁場を使ってスピンを見分ける・回す

ブロッホ球で状態と空間の向きの対応が見えたところで，冒頭で触れた磁気モーメント $\hat{\boldsymbol{\mu}} = \gamma\hat{\boldsymbol{S}}$ を使って実際にスピンへ働きかけてみます。磁場のかけ方を変えると，状態を測る操作と状態を回す操作の2つが実現できます。

### 不均一磁場でスピンを分ける：シュテルン・ゲルラッハ実験

まず強さが位置 $z$ によって変わる不均一磁場 $B_z(z)$ に粒子ビームを通します。ポテンシャルエネルギー $\hat{V} = -\hat{\boldsymbol{\mu}}\cdot\boldsymbol{B} = -\gamma\hat{S}_z B_z(z)$ が場所ごとに異なるため，粒子は $z$ 方向の力を受けます。

$$
\hat{F}_z = -\frac{\partial\hat{V}}{\partial z} = \gamma\hat{S}_z\frac{\partial B_z}{\partial z}
$$

もし粒子が古典的な棒磁石なら，ビームの向きがばらばらなぶんだけスクリーン上にも連続的な帯ができるはずです。しかし量子系では $\hat{S}_z$ が $\pm\frac{\hbar}{2}$ の2値しかとれないため，働く力も上下の2通りに限られます。

<div class="tb-box" data-title="不均一磁場がスピンに及ぼす力" markdown>
$$
F_\pm = \pm\frac{\gamma\hbar}{2}\frac{\partial B_z}{\partial z}
$$

$+x$ 方向を向いたビーム $\frac{1}{\sqrt{2}}(|+\rangle + |-\rangle)$ を $z$ 方向の勾配磁場に入れると，スクリーン上の上下の2点だけに確率 $\frac{1}{2}$ ずつで到達します。
</div>

この**シュテルン・ゲルラッハ実験**では，途中で粒子が連続的に向きを変えているのではなく，測定器の軸に合わせて2つの状態のどちらか一方へ確率的に振り分けられます。

<figure class="problem-figure" markdown>
![シュテルン・ゲルラッハ実験におけるスピンビームの2分岐](../../assets/figures/quantum-mechanics/07_000-t2-light.svg#only-light)
![シュテルン・ゲルラッハ実験におけるスピンビームの2分岐](../../assets/figures/quantum-mechanics/07_000-t2-dark.svg#only-dark)
</figure>

### 一様磁場でスピンを回す：ラーモア歳差運動

次に磁場勾配をなくし，一様な静磁場 $\boldsymbol{B} = (0, 0, B_0)$ をかけた場合を考えます。このとき軌道は曲がらず，純粋にスピンの時間発展だけが起こります。

符号付きのラーモア角振動数 $\omega_0 = -\gamma B_0$ を用いてハミルトニアンを書くと，$\hat{H} = -\gamma\hat{S}_z B_0 = \frac{\hbar\omega_0}{2}\sigma_z$ となります。$|+\rangle$ と $|-\rangle$ はそれぞれエネルギー $+\frac{\hbar\omega_0}{2}$ と $-\frac{\hbar\omega_0}{2}$ の固有状態です。

ここで時刻 $t = 0$ にスピンが $+x$ 方向 $|\psi(0)\rangle = \frac{1}{\sqrt{2}}(|+\rangle + |-\rangle)$ を向いていたとします。時間が経つと $|+\rangle$ と $|-\rangle$ のエネルギー差によって2つの成分の位相が逆向きにずれ始めます。

$$
|\psi(t)\rangle = \frac{1}{\sqrt{2}}\begin{pmatrix} e^{-i\omega_0 t/2} \\ e^{+i\omega_0 t/2} \end{pmatrix} = e^{-i\omega_0 t/2}\frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ e^{+i\omega_0 t} \end{pmatrix}
$$

右辺の形を先ほどのブロッホ球の式 $|\boldsymbol{n}, +\rangle$ と見比べると，$\theta = \frac{\pi}{2}$ を保ったまま方位角 $\phi$ が $\omega_0 t$ で増えていることがひと目でわかります。実際に期待値 $\langle\boldsymbol{S}\rangle_t$ を計算しても，その通りの回転が現れます。

<div class="tb-box" data-title="一様磁場中のラーモア歳差運動" markdown>
$$
\langle\boldsymbol{S}\rangle_t = \frac{\hbar}{2}\left(\cos(\omega_0 t),\ \sin(\omega_0 t),\ 0\right) \qquad (\omega_0 = -\gamma B_0)
$$

一様磁場のもとでは上向きと下向きの重みは変わらず，相対位相の変化がそのままブロッホ球上の回転運動になります。
</div>

古典力学でも磁場中のコマは $\boldsymbol{\mu}\times\boldsymbol{B}$ のトルクを受けて歳差運動をします。量子系ではエネルギー固有状態間の位相差の進行が，まさにその**ラーモア歳差運動**を生み出します。

<div class="textbook-problems" markdown>
- [磁場中のスピンの時間発展](07_030.md)
- [シュテルン・ゲルラッハ実験](07_040.md)
</div>

## 二準位系と外場による状態の操作

ここまではスピンを題材にしてきましたが，実際の量子力学ではスピンを持たない系でも，注目する現象にエネルギー $E_1 = 0$ の準位 $|1\rangle$ と $E_2 = \hbar\omega_0$ の準位 $|2\rangle$ だけが関わることがよくあります。

たとえば原子の2つの電子軌道や，超伝導量子ビットの基底状態と第1励起状態です。このような**二準位系**の状態 $|\psi(t)\rangle = c_1(t)|1\rangle + c_2(t)|2\rangle$ は，スピンと同じく2成分ベクトルで表せ，ブロッホ球上の点として描けます。

静的なエネルギー差だけなら $|1\rangle$ と $|2\rangle$ の存在確率は変わりません。そこで $|1\rangle$ から $|2\rangle$ へ状態を移すため，角振動数 $\omega$ で振動する電磁波などの外場を加え，結合の強さを $G \gt 0$ とします。

$\omega$ が準位間の遷移角振動数 $\omega_0$ に近いとき，逆向きに速く振動する項を落とす回転波近似を行うと，シュレーディンガー方程式は次の連立方程式にまとまります。

$$
i\frac{dc_1(t)}{dt} = G e^{i\omega t}c_2(t), \qquad i\frac{dc_2(t)}{dt} = \omega_0 c_2(t) + G e^{-i\omega t}c_1(t)
$$

外場が時刻 $t$ とともに振動しているため，静止した座標系では状態ベクトルが激しく振り回されて見通しが悪くなります。そこで前の節で見たラーモア歳差運動とは逆に，外場と同じ角振動数 $\omega$ で回る座標系へ乗り換えてみます。

変数変換 $\tilde{c}_2(t) = c_2(t)e^{i\omega t}$ を導入して積の微分を計算すると，時間因子 $e^{\pm i\omega t}$ がきれいに消え，外場の角振動数とのズレであるディチューニング $\Delta = \omega_0 - \omega$ だけが残ります。

<div class="tb-box" data-title="回転座標系の有効ハミルトニアン" markdown>
$$
i\frac{d}{dt}\begin{pmatrix} c_1(t) \\ \tilde{c}_2(t) \end{pmatrix} = M\begin{pmatrix} c_1(t) \\ \tilde{c}_2(t) \end{pmatrix}, \qquad M = \begin{pmatrix} 0 & G \\ G & \Delta \end{pmatrix}
$$

回転座標系から見ると，振動していた外場は定数の非対角項 $G$ として止まって見えます。
</div>

この行列 $M$ は定数 $\frac{\Delta}{2}I$ を除くと $\frac{\Delta}{2}\sigma_z$ の縦方向と $G\sigma_x$ の横方向を足した形をしており，有効的には傾いた一定磁場の中でスピンが歳差運動しているのと同じ構図です。

共鳴条件 $\omega = \omega_0$ すなわち $\Delta = 0$ なら有効磁場は完全に横向き $G\sigma_x$ になるため，北極の $|1\rangle$ にあった状態はブロッホ球の大円に沿って南極の $|2\rangle$ まで真っすぐ回転し，確率 $1$ で反転したあと再び元へ戻ってきます。

共鳴から外れると縦成分 $\Delta$ が加わって回転軸が傾くため，有効ラビ角振動数 $\Omega = \sqrt{\Delta^2 + 4G^2}$ は速くなる一方，軌道が南極に届かなくなり最大遷移確率は $1$ より小さくなります。

<div class="tb-box" data-title="二準位系のラビ振動" markdown>
$$
P_2(t) = \frac{4G^2}{\Delta^2 + 4G^2}\sin^2\left(\frac{\sqrt{\Delta^2 + 4G^2}}{2}t\right) \qquad (\Delta = \omega_0 - \omega)
$$

共鳴時 $\Delta = 0$ では $P_2(t) = \sin^2(Gt)$ となり，$Gt = \frac{\pi}{2}$ の照射で $|1\rangle \to |2\rangle$ の完全反転が起きます。
</div>

この周期的な遷移を**ラビ振動**と呼びます。レーザー光の照射時間を調整してブロッホ球上の回転角を制御する技術は，原子時計や量子ビットのゲート操作の基本になっています。

<figure class="problem-figure" markdown>
![二準位系の離調と共鳴時・非共鳴時のラビ振動](../../assets/figures/quantum-mechanics/07_000-t3-light.svg#only-light)
![二準位系の離調と共鳴時・非共鳴時のラビ振動](../../assets/figures/quantum-mechanics/07_000-t3-dark.svg#only-dark)
</figure>

共鳴・非共鳴での連立微分方程式の解法と最大遷移確率の計算は，最後の問題で詳しく確かめます。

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
