---
type: textbook
---

# 格子振動とフォノンの基本事項

これまでの第1〜3章では，原子がポテンシャルの谷の底に静止しているものとして結晶構造と回折を見てきました。しかし第3章のデバイ・ワラー因子で見たように，実際の原子は平衡位置のまわりで絶えず振動しています。

結晶には $10^{23}$ 個規模の原子がばねでつながれたように並んでおり，各原子の運動を別々に追うことはできません。しかし並進対称性を使って振動を波の重ね合わせである基準振動に分解すると，互いに独立な調和振動子の集まりとして扱うことができます。さらにこれを量子化すると**フォノン**という準粒子が現れ，第5章の比熱・熱伝導の計算につながります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[ブリルアンゾーン【物性物理学】](../01/01_050.md){ .related__link }</li>
<li markdown>[結合と凝集エネルギーの基本事項【物性物理学】](../02/00_textbook.md){ .related__link }</li>
<li markdown>[基準座標と基準振動【力学】](../../01mechanics/06/06_020.md){ .related__link }</li>
<li markdown>[調和振動子の無次元化【量子力学】](../../04quantum_mechanics/05/05_010.md){ .related__link }</li>
</ul>
</section>

## 一次元単原子鎖と分散関係

まず最も簡単なモデルとして，質量 $M$ の同種原子が間隔 $a$ で一列に並び，ばね定数 $C$ のばねでつながれた1次元単原子鎖を考えます。$n$ 番目の原子の平衡位置からの変位を $u_n$ とすると，左右のばねから受ける力によって運動方程式は次の形になります。

$$
M\ddot{u}_n = C(u_{n+1} + u_{n-1} - 2u_n)
$$

並進対称性から平面波の解 $u_n = A\,e^{i(kna - \omega t)}$ を代入すると，角振動数 $\omega$ と波数 $k$ を結ぶ**分散関係**が得られます。

$$
\omega(k) = 2\sqrt{\frac{C}{M}}\left|\sin\frac{ka}{2}\right|
$$

波長が格子間隔に比べて十分長い $|k|a \ll 1$ の極限では，$\sin(ka/2) \approx ka/2$ となって $\omega \approx v_{\mathrm{s}}|k|$ の直線に乗ります。ここでは鎖は連続な弾性体と同じように振る舞い，一定の本来の音速 $v_{\mathrm{s}} = a\sqrt{C/M}$ で音波が伝わります。

一方，波数 $k$ を $k + 2\pi/a$ へ移しても各格子点上の変位は $e^{i2\pi n} = 1$ のため変わらないので，独立な運動は第1ブリルアンゾーン $-\pi/a < k \le \pi/a$ の内側だけですべて表すことができます。波束がエネルギーを運ぶ速さである**群速度** $v_{\mathrm{g}} = \dfrac{d\omega}{dk}$ は，ゾーン境界 $k = \pm\pi/a$ に近づくにつれて小さくなり，境界上で $v_{\mathrm{g}} = 0$ になります。

<figure class="problem-figure" markdown>
![長波長極限とゾーン境界における原子変位の比較](../../assets/figures/solid-state/04_000-t1-light.svg#only-light)
![長波長極限とゾーン境界における原子変位の比較](../../assets/figures/solid-state/04_000-t1-dark.svg#only-dark)
</figure>

上の図のようにゾーン境界 $k = \pi/a$ では半波長が格子間隔 $a$ に一致するため，隣り合う原子が逆位相でその場に留まる定在波 $u_n(t) \propto (-1)^n \cos(\omega t - \varphi)$ になります。これは右向きと左向きの格子波がブラッグ反射を起こして同じ振幅で重なり合った状態です。

<div class="tb-box" data-title="一次元単原子鎖の分散関係と群速度" markdown>
$$
\begin{aligned}
\omega(k) &= 2\sqrt{\frac{C}{M}}\left|\sin\frac{ka}{2}\right| \\
v_{\mathrm{s}} &= a\sqrt{\frac{C}{M}} \\
v_{\mathrm{g}} &= \frac{d\omega}{dk}
\end{aligned}
$$

第1ブリルアンゾーンの境界 $k = \pm\pi/a$ では，周期性と反転対称性から $v_{\mathrm{g}} = 0$ の定在波になります。
</div>

分散関係の導出と音速の計算，さらにゾーン境界での定在波と群速度の振る舞いは次の2題で確かめます。

<div class="textbook-problems" markdown>
- [一次元単原子鎖の分散関係](04_010.md)
- [フォノンの群速度とゾーン境界](04_060.md)
</div>

## 二原子鎖：音響モードと光学モード

実際の多くの結晶は単位胞の中に複数個の原子を基底としてもちます。その特徴を見るために，質量 $M_1 > M_2$ の2種類の原子が間隔 $a/2$ で交互に並び，周期 $a$ をもつ1次元二原子鎖を考えます。

$u_s, v_s$ の2つの変位に対して連立運動方程式を解くと，同じ波数 $k$ に対して上下2本の分散の枝が現れます。

$$
\omega_{\pm}^2(k) = C\left(\frac{1}{M_1} + \frac{1}{M_2}\right) \pm C\sqrt{\left(\frac{1}{M_1} + \frac{1}{M_2}\right)^2 - \frac{4}{M_1 M_2}\sin^2\frac{ka}{2}}
$$

下の枝 $\omega_-$ を**音響モード**，上の枝 $\omega_+$ を**光学モード**といいます。$k \to 0$ の長波長極限を比べると，下の図のように2つのモードでは単位胞内の原子の動き方が逆になります。

<figure class="problem-figure" markdown>
![音響モードと光学モードにおける長波長での原子変位の向き](../../assets/figures/solid-state/04_000-t2-light.svg#only-light)
![音響モードと光学モードにおける長波長での原子変位の向き](../../assets/figures/solid-state/04_000-t2-dark.svg#only-dark)
</figure>

音響モードでは2つの原子が同じ向きにそろって動くため通常の音波と同じく $\omega_- \propto k$ になります。これに対して光学モードでは重い原子と軽い原子が逆向きに振動して重心を保ち続けるため，$k \to 0$ でも有限の角振動数 $\sqrt{2C(1/M_1 + 1/M_2)}$ をもちます。イオン結晶では正イオンと負イオンが逆向きに動くことで電気双極子モーメントが生じ，赤外線の電磁波と強く結合するため光学モードとよばれます。

またゾーン境界 $k = \pi/a$ では重い原子だけが振動する $\omega_- = \sqrt{2C/M_1}$ と軽い原子だけが振動する $\omega_+ = \sqrt{2C/M_2}$ に分かれ，両者の間に振動が伝わらない周波数ギャップが開きます。二原子鎖の連立方程式とゾーン境界のギャップは，次の問題で計算して確かめます。

<div class="textbook-problems" markdown>
- [一次元二原子鎖：音響モードと光学モード](04_020.md)
</div>

## 基準モードの量子化とフォノン

原子が $N$ 個並んだ1次元単原子鎖に周期境界条件 $u_{n+N} = u_n$ を課すと，第1ブリルアンゾーン内に等間隔で $N$ 個の波数 $k = \dfrac{2\pi m}{Na}$ が並びます。これらの波数で位置座標 $u_n$ と運動量 $p_n$ をフーリエ変換し，基準座標 $Q_k$ と基準運動量 $P_k$ へ移ると，互いにばねで結ばれていた全系のハミルトニアンは波数ごとの独立な調和振動子の和に分解されます。

さらに各モードに生成・消滅演算子 $a_k^\dagger, a_k$ を導入すると，$k = 0$ の一様な並進を除いたハミルトニアンは次の形になります。

$$
H = \sum_k \hbar\omega_k\left(a_k^\dagger a_k + \frac{1}{2}\right)
$$

このように基準振動の1量子 $\hbar\omega_k$ を粒子のように数える描像を**フォノン**といいます。フォノンは個数に保存則がないボース粒子であり，温度 $T$ における平均占有数はプランク分布 $\langle n_k\rangle = \dfrac{1}{e^{\hbar\omega_k/(k_{\mathrm{B}}T)} - 1}$ に従います。

フォノンの分散関係 $\omega(\boldsymbol{q})$ は，結晶に熱中性子線を当ててフォノンを1個生成または消滅させる**中性子非弾性散乱**で直接測ることができます。結晶は離散的な並進対称性しかもたないため，散乱における運動量保存則では逆格子ベクトル $\boldsymbol{G}$ だけのずれが許されます。

<figure class="problem-figure" markdown>
![中性子非弾性散乱における結晶運動量保存のベクトル関係](../../assets/figures/solid-state/04_000-t3-light.svg#only-light)
![中性子非弾性散乱における結晶運動量保存のベクトル関係](../../assets/figures/solid-state/04_000-t3-dark.svg#only-dark)
</figure>

上の図のようにフォノン1個を生成する過程では，中性子のエネルギー損失 $\hbar\omega(\boldsymbol{q}) = \dfrac{\hbar^2(k^2 - k'^2)}{2m_{\mathrm{n}}}$ と波数関係 $\boldsymbol{k} = \boldsymbol{k}' + \boldsymbol{q} - \boldsymbol{G}$ から，第1ブリルアンゾーン内の $(\boldsymbol{q}, \omega)$ の曲線全体を読み取ることができます。

<div class="tb-box" data-title="フォノンの量子化と非弾性散乱" markdown>
$$
\begin{aligned}
H &= \sum_k \hbar\omega_k\left(a_k^\dagger a_k + \frac{1}{2}\right) \\
\langle n_k\rangle &= \frac{1}{e^{\hbar\omega_k/(k_{\mathrm{B}}T)} - 1}
\end{aligned}
$$

フォノン生成過程では，エネルギー保存 $\dfrac{\hbar^2 k^2}{2m_{\mathrm{n}}} = \dfrac{\hbar^2 k'^2}{2m_{\mathrm{n}}} + \hbar\omega(\boldsymbol{q})$ と結晶運動量保存 $\boldsymbol{k} = \boldsymbol{k}' + \boldsymbol{q} - \boldsymbol{G}$ が成り立ちます。
</div>

基準座標への変換による量子化の手順と中性子非弾性散乱の具体的な見積もりは，次の2題で確かめます。

<div class="textbook-problems" markdown>
- [フォノンの量子化](04_040.md)
- [中性子非弾性散乱とフォノン](04_050.md)
</div>

## 状態密度とデバイ模型への準備

格子振動のエネルギーや比熱を計算するには，すべての基準モード $\boldsymbol{k}$ についての和をとる必要があります。十分大きい結晶では波数の和を角振動数 $\omega$ についての積分へ置き換えられるため，振動数 $\omega$ と $\omega + d\omega$ の間にあるモードの数を表す**状態密度** $D(\omega)$ が中心的な量になります。

1次元の単原子鎖ではゾーン境界 $\omega = \omega_{\mathrm{m}}$ で分散の傾き $d\omega/dk = 0$ となるため，$D(\omega) = \dfrac{2N}{\pi\sqrt{\omega_{\mathrm{m}}^2 - \omega^2}}$ が $\omega \to \omega_{\mathrm{m}}$ で発散します。これに対して3次元結晶の縦波1本と横波2本の計3つの音響モードでは分散が $\omega = vk$ となり，波数空間の球殻の体積が $k^2 dk$ に比例するため $D(\omega) \propto \omega^2$ になります。

<aside class="rigor-note" data-summary="3次元結晶でのモード総数と光学分枝" markdown>
体積 $V$ に $N$ 個の単位胞があり，単位胞の中に $p$ 個の原子が含まれる3次元結晶には，全部で $3pN$ 個の運動自由度があります。そのうち3本が長波長で音速をもつ音響分枝になり，残りの $3p - 3$ 本が $k = 0$ で有限の振動数をもつ光学分枝になります。デバイ模型では音響分枝を線形分散 $\omega = vk$ で近似し，$p=1$ の単原子格子に対して全モード数が $3N$ になるように上限のデバイ振動数 $\omega_{\mathrm{D}}$ を定めます。
</aside>

1次元と3次元の状態密度の導出，および低温での比熱 $T^3$ 則の入口は次の問題で計算して確かめます。

<div class="textbook-problems" markdown>
- [フォノンの状態密度](04_030.md)
</div>

これで結晶の振動を分散関係とフォノンの状態密度として表す準備が整いました。続いて第5章では，このフォノンの熱分布を使って低温から高温までの格子比熱と格子による熱伝導・熱膨張を調べていきます。

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第3章 回折強度と温度：デバイ・ワラー因子【物性物理学】](../03/03_060.md){ .related__link }</li>
<li markdown>[第5章 デバイ模型と T^3 則【物性物理学】](../05/05_030.md){ .related__link }</li>
<li markdown>[第5章 フォノンによる熱伝導【物性物理学】](../05/05_050.md){ .related__link }</li>
<li markdown>[第9章 イオン結晶の光学フォノンと LST 関係【物性物理学】](../09/09_040.md){ .related__link }</li>
</ul>
</section>
