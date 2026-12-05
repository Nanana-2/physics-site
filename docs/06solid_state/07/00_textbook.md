---
type: textbook
---

# 周期ポテンシャルとバンドの基本事項

第6章の自由電子模型では，原子核がつくるポテンシャルをならして一様な箱で考えました。この模型でも金属の比熱や伝導度の基本は捉えられますが，物質によって金属になったり絶縁体になったりする違いまでは区別できません。

そこで結晶の中に規則正しく並んだイオンがつくる周期ポテンシャルを取り入れます。すると電子のエネルギーに禁制帯が現れ，金属・半導体・絶縁体の違いを同じ枠組みで説明できるようになります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[逆格子ベクトルの構成【物性物理学】](../01/01_030.md){ .related__link }</li>
<li markdown>[ブリルアンゾーン【物性物理学】](../01/01_050.md){ .related__link }</li>
<li markdown>[状態密度とフェルミエネルギー【物性物理学】](../06/06_020.md){ .related__link }</li>
<li markdown>[クローニッヒ・ペニー模型とエネルギーバンド【量子力学】](../../04quantum_mechanics/04/04_070.md){ .related__link }</li>
</ul>
</section>

## 並進対称性とブロッホの定理

1次元の結晶で格子定数を $a$ とすると，イオンがつくるポテンシャル $V(x)$ は周期 $a$ をもちます。

$$
V(x + a) = V(x)
$$

結晶の中には $10^{23}$ 個もの原子が並んでいるため，そのままシュレーディンガー方程式を解くのは難しそうに見えます。ただ結晶には，$a$ だけ平行移動してもポテンシャルが重なるという並進対称性があります。

波動関数を $a$ だけずらす並進演算子 $\hat{T}_a f(x) = f(x + a)$ を導入すると，ポテンシャルの周期性から $\hat{T}_a$ とハミルトニアン $\hat{H}$ が交換します。交換する2つの演算子は共通の固有状態をとれるため，エネルギー固有関数は $\hat{T}_a \psi(x) = e^{ika}\psi(x)$ を満たすように選べます。このとき波動関数は次の形に書くことができます。

$$
\begin{aligned}
\psi_k(x) &= e^{ikx}u_k(x) \\
u_k(x + a) &= u_k(x)
\end{aligned}
$$

これを**ブロッホの定理**といいます。$u_k(x)$ は周期 $a$ をもつため，1つの単位胞の形さえ決まれば結晶全体の波動関数が決まります。さらに波数 $k$ を逆格子ベクトル $2\pi/a$ だけずらしても同じ状態を表すため，すべての状態は**第1ブリルアンゾーン** $-\pi/a < k \le \pi/a$ の中へ折りたたんで整理できます。

<div class="tb-box" data-title="ブロッホの定理" markdown>
ポテンシャルが $V(x + a) = V(x)$ を満たすとき，固有関数は次の形に書けます。

$$
\begin{aligned}
\psi_k(x) &= e^{ikx}u_k(x) \\
u_k(x + a) &= u_k(x)
\end{aligned}
$$

波数 $k$ は第1ブリルアンゾーン $-\pi/a < k \le \pi/a$ の範囲にとります。
</div>

<div class="textbook-problems" markdown>
- [ブロッホの定理](07_010.md)
</div>

## 周期ポテンシャルとバンドギャップ

次に，自由電子の放物線 $E = \dfrac{\hbar^2 k^2}{2m}$ に弱い周期ポテンシャルを入れたときの変化をみます。

波数 $k = \pi/a$ は，電子のド・ブロイ波の半波長がちょうど原子の間隔 $a$ と一致する波数です。このとき右へ進む波 $e^{i(\pi/a)x}$ と逆向きに跳ね返る波 $e^{-i(\pi/a)x}$ が同じエネルギーで重なり，ブラッグ反射を起こして定在波をつくります。

<figure class="problem-figure" markdown>
![ブリルアンゾーン境界における定在波の確率密度](../../assets/figures/solid-state/07_000-t1-light.svg#only-light)
![ブリルアンゾーン境界における定在波の確率密度](../../assets/figures/solid-state/07_000-t1-dark.svg#only-dark)
</figure>

同じ波長をもつ2つの定在波を比べると，確率密度の集まる場所が異なります。$\psi_+ \propto \cos(\pi x/a)$ はポテンシャルの谷であるイオンの位置 $x = na$ に集まるためエネルギーが下がります。一方，$\psi_- \propto \sin(\pi x/a)$ はイオンの位置が節になりイオンとイオンの間に集まるためエネルギーが上がります。こうしてゾーン境界には電子の入れないエネルギー範囲である**バンドギャップ**が開きます。

下の図でポテンシャルの強さ $|V_1|$ を増やすと，つながっていた放物線がゾーン境界で上下に割れ，バンドギャップが広がると同時にバンドの曲がり方も変わっていく様子を確かめることができます。

<div class="tb-widget" data-tb-widget="nfe-band"></div>

ここでは弱いポテンシャルから出発しましたが，逆に原子に強く束縛された電子が隣へ少しずつ飛び移ると考える**強束縛近似**からも出発できます。1次元鎖で飛び移り積分を $-t$ とおくと $E(k) = \varepsilon_0 - 2t\cos ka$ となり，どちらの極限から近づいても波数に対して周期的になめらかな**エネルギーバンド**が得られます。

<aside class="rigor-note" data-summary="2波近似の永年方程式からエネルギーとバンドギャップを出す" markdown>
$k$ と $k - G_1$ の2つの平面波だけを残すと，係数 $C_k$ と $C_{k-G_1}$ の連立方程式は次の形になります。ここで自由電子のエネルギーを $\lambda_q = \dfrac{\hbar^2 q^2}{2m}$ とおきます。

$$
\begin{aligned}
(\lambda_k - E)C_k + V_{G_1}C_{k-G_1} &= 0 \\
V_{-G_1}C_k + (\lambda_{k-G_1} - E)C_{k-G_1} &= 0
\end{aligned}
$$

非自明な解をもつ条件から行列式を $0$ とおくと，$E$ についての2次方程式になります。

$$
\begin{aligned}
(\lambda_k - E)(\lambda_{k-G_1} - E) - |V_{G_1}|^2 &= 0 \\
E^2 - (\lambda_k + \lambda_{k-G_1})E + \lambda_k\lambda_{k-G_1} - |V_{G_1}|^2 &= 0
\end{aligned}
$$

解の公式を使って整理すると，上下2本のバンドの式が得られます。

$$
E_{\pm}(k) = \frac{\lambda_k + \lambda_{k-G_1}}{2} \pm \sqrt{\left(\frac{\lambda_k - \lambda_{k-G_1}}{2}\right)^2 + |V_{G_1}|^2}
$$

$k = \pi/a$ では $\lambda_k = \lambda_{k-G_1}$ となるため，上下のバンドのエネルギー差は $E_+ - E_- = 2|V_{G_1}|$ になります。
</aside>

<div class="textbook-problems" markdown>
- [ほとんど自由な電子とバンドギャップ](07_020.md)
- [強束縛近似](07_040.md)
- [クローニッヒ・ペニー模型](07_030.md)
</div>

## 有効質量と金属・絶縁体の分類

結晶の中の電子は，波数 $k$ のまわりに波束をつくると次の群速度で移動します。

$$
v(k) = \frac{1}{\hbar}\frac{\mathrm{d}E}{\mathrm{d}k}
$$

外から力 $F$ を加えると，波数は $\hbar\dot{k} = F$ に従って変わります。このとき加速度 $\dot{v}$ を計算してみます。

$$
\begin{aligned}
\dot{v} &= \frac{\mathrm{d}v}{\mathrm{d}k}\dot{k} \\
&= \left(\frac{1}{\hbar}\frac{\mathrm{d}^2 E}{\mathrm{d}k^2}\right)\frac{F}{\hbar} \\
&= \left(\frac{1}{\hbar^2}\frac{\mathrm{d}^2 E}{\mathrm{d}k^2}\right) F
\end{aligned}
$$

この式を自由粒子の運動方程式 $\dot{v} = F/m$ と見比べると，周期ポテンシャルから受ける力をすべて見かけの質量 $m^*$ にまとめた表式が得られます。

$$
\frac{1}{m^*} = \frac{1}{\hbar^2}\frac{\mathrm{d}^2 E}{\mathrm{d}k^2}
$$

この**有効質量** $m^*$ はバンドの曲率で決まります。上のスライダーで波数 $k$ をゾーン境界の近くまで動かすと，バンドの上端ではグラフが上に凸になって $m^* < 0$ になります。ほぼ満ちたバンドの上端から電子が抜けた穴である正孔が正の電荷のように振る舞うのも，この曲率の反転によるものです。

結晶が電気を通すかどうかは，バンドの埋まり方で決まります。単位胞が $N$ 個ある結晶では，1つのバンドにスピンを含めてちょうど $2N$ 個の電子が入ります。完全に満ちたバンドは右へ進む電子と左へ進む電子が同数あるため電流を運べません。そのため，フェルミエネルギーがバンドの途中を切る物質が**金属**になり，あるバンドがちょうど満ちてその上にバンドギャップがある物質が**絶縁体**や**半導体**になります。

<div class="tb-box" data-title="群速度と有効質量" markdown>
$$
\begin{aligned}
v(k) &= \frac{1}{\hbar}\frac{\mathrm{d}E}{\mathrm{d}k} \\
\frac{1}{m^*} &= \frac{1}{\hbar^2}\frac{\mathrm{d}^2 E}{\mathrm{d}k^2}
\end{aligned}
$$

単位胞が $N$ 個の結晶では，1つのバンドに入る電子数はスピンを含めて $2N$ 個です。
</div>

<div class="textbook-problems" markdown>
- [金属・半導体・絶縁体](07_060.md)
- [有効質量](07_050.md)
- [電場中のブロッホ電子](07_070.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[ハニカム格子のバンド構造と低温電子物性【物性物理学・総合問題】](../13/13_910.md){ .related__link }</li>
<li markdown>[東大理物 令和8年度 第1問：1次元周期ポテンシャル【院試過去問】](../../pastexam/todai-ributsu/R8_1.md){ .related__link }</li>
</ul>
</section>
