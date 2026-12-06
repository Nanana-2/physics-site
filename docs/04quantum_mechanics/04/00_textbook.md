---
type: textbook
---

# ポテンシャル障壁とトンネル効果の基本事項

第3章では井戸の中に閉じ込められた束縛状態を扱いました。これに対し，遠くでも粒子が自由に飛び回れるエネルギー領域ではエネルギーの値は連続になり，左から入射した波がポテンシャルに当たって跳ね返るか突き抜けるかという**散乱問題**に変わります。

この章では**確率流密度**を使って反射率と透過率を定義し，古典力学では越えられない壁を波がすり抜ける**トンネル効果**を学びます。さらに滑らかな障壁を扱う **WKB 近似**と，結晶中でエネルギーの帯が生まれる**エネルギーバンド**までつなげます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 波動関数とシュレーディンガー方程式](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第3章 1次元束縛問題](../03/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 確率流密度とトンネル効果

散乱状態では波動関数が空間全体に広がるため，全空間での積分は発散し規格化条件が使えません。代わりに左側から平面波 $Ae^{ik_1 x}$ を入射し，反射波 $Be^{-ik_1 x}$ と透過波 $Ce^{ik_2 x}$ の流れの比を比べます。

このとき重要なのが，単なる振幅の2乗 $|C|^2/|A|^2$ ではなく第1章の**確率流密度** $J$ で比をとることです。平面波 $Ae^{ikx}$ の確率流は $J = \dfrac{\hbar k}{m}|A|^2$ となり，粒子の速さ $v = \dfrac{\hbar k}{m}$ に比例します。

障壁の左右で波数 $k_1$ と $k_2$ が異なるときは，**透過率** $T$ に速さの比 $k_2/k_1$ が掛かります。この定義によって**反射率** $R$ との和が必ず $R + T = 1$ を満たします。

$$
\begin{aligned}
R &= \frac{|B|^2}{|A|^2} \\
T &= \frac{k_2}{k_1}\frac{|C|^2}{|A|^2}
\end{aligned}
$$

まずポテンシャルが1段階上がるだけのステップ型ポテンシャルでも，波動関数の性質から $E > V_0$ なのに一部の波が反射されることが起こります。

次に高さ $V_0$，幅 $a$ の長方形の障壁へエネルギー $0 < E < V_0$ で入射する場面を考えます。古典力学では壁の手前で $100\%$ 跳ね返されますが，量子力学では障壁の内部でも波動関数が $\kappa = \dfrac{\sqrt{2m(V_0 - E)}}{\hbar}$ の減衰率で指数関数的に残り，幅が有限なら反対側へ波が漏れ出します。

<figure class="problem-figure" markdown>
![ポテンシャル障壁における波の反射・減衰とトンネル効果](../../assets/figures/quantum-mechanics/04_000-t1-light.svg#only-light)
![ポテンシャル障壁における波の反射・減衰とトンネル効果](../../assets/figures/quantum-mechanics/04_000-t1-dark.svg#only-dark)
</figure>

これが**トンネル効果**です。障壁の左右と内部の境界 $x = 0, a$ で $\psi$ と $\psi'$ を連続につなぐと，障壁が厚く $\kappa a \gg 1$ のとき透過率は指数関数 $e^{-2\kappa a}$ に比例して急激に小さくなります。

<aside class="rigor-note" data-summary="障壁内部では e^(-κx) と e^(κx) の両方を残す理由" markdown>
第3章の無限遠に広がる領域では，発散を防ぐために減衰項 $e^{-\kappa x}$ だけを残しました。

しかし幅 $a$ の有限な障壁 $0 \le x \le a$ の内部では無限遠を含まないため，$e^{-\kappa x}$ と $e^{+\kappa x}$ のどちらも物理的に許され，両方の重ね合わせを使って $x = 0$ と $x = a$ の4つの境界条件を連立させます。
</aside>

逆に井戸型の上を正のエネルギーで通るときは，反射波どうしが打ち消し合う特定の波長で透過率が $1$ になる**共鳴透過**が起こります。

<div class="tb-box" data-title="確率流密度による反射率・透過率とトンネル因子" markdown>
$$
\begin{aligned}
J_{\mathrm{inc}} &= \frac{\hbar k_1}{m}|A|^2 \\
R &= \frac{|B|^2}{|A|^2} \\
T &= \frac{k_2}{k_1}\frac{|C|^2}{|A|^2}
\end{aligned}
$$

厚い長方形障壁 $\kappa a \gg 1$ では $T \propto e^{-2\kappa a}$ となり，ここで $\kappa = \dfrac{\sqrt{2m(V_0 - E)}}{\hbar}$ です。
</div>

ステップ型と長方形障壁の境界接続，共鳴透過，確率流密度による透過係数の扱いは次の4題で確かめます。

<div class="textbook-problems" markdown>
- [ポテンシャルステップでの反射と透過](04_010.md)
- [有限ポテンシャル障壁とトンネル効果](04_020.md)
- [共鳴透過](04_030.md)
- [確率流密度と透過係数](04_040.md)
</div>

## WKB 近似と周期ポテンシャルのエネルギーバンド

実際の物理現象では，原子核から粒子が飛び出す**アルファ崩壊**のクーロン障壁のように，ポテンシャル $V(x)$ が位置によって滑らかに変化するのがふつうです。

このときは古典的に進入できない禁制領域 $x_1 < x < x_2$ を細かい幅 $dx$ の長方形障壁の集まりとみなし，各場所の減衰率 $\kappa(x) = \dfrac{\sqrt{2m[V(x)-E]}}{\hbar}$ を積分してつなぎ合わせます。こうして得られる近似法が **WKB 近似**です。

<figure class="problem-figure" markdown>
![滑らかなポテンシャル障壁と古典的転回点 x1, x2](../../assets/figures/quantum-mechanics/04_000-t2-light.svg#only-light)
![滑らかなポテンシャル障壁と古典的転回点 x1, x2](../../assets/figures/quantum-mechanics/04_000-t2-dark.svg#only-dark)
</figure>

$$
T \approx \exp\left(-\frac{2}{\hbar}\int_{x_1}^{x_2} \sqrt{2m[V(x) - E]}\,dx\right)
$$

さらに障壁を1つではなく結晶のように周期 $L$ で無限に並べた模型を**クローニッヒ・ペニー模型**と呼びます。**ブロッホの定理** $\psi(x + L) = e^{ikL}\psi(x)$ と境界条件を課すと，波動関数が発散せず実数の結晶波数 $k$ をとれるエネルギー範囲と，どの $k$ にも対応しない禁止帯が交互に現れます。

これが固体の電気伝導を決める**エネルギーバンド**の起源です。

<div class="tb-box" data-title="WKB 近似とブロッホの条件" markdown>
$$
\begin{aligned}
T &\approx \exp\left(-\frac{2}{\hbar}\int_{x_1}^{x_2} \sqrt{2m[V(x) - E]}\,dx\right) \\
\psi(x + L) &= e^{ikL}\psi(x)
\end{aligned}
$$
</div>

滑らかな障壁のトンネル確率やアルファ崩壊への応用，周期ポテンシャルからのバンド形成は発展的な演習として次の3題に続きます。

<div class="textbook-problems" markdown>
- [WKB近似によるトンネル確率](04_050.md)
- [アルファ崩壊のトンネル模型](04_060.md)
- [クローニッヒ・ペニー模型とエネルギーバンド](04_070.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[第3章 1次元束縛問題](../03/00_textbook.md){ .related__link }</li>
<li markdown>[井戸型ポテンシャルの散乱長【量子力学・総合問題】](../17/17_930.md){ .related__link }</li>
<li markdown>[東大理物 令和8年度 第1問：1次元周期ポテンシャル【院試過去問】](../../pastexam/todai-ributsu/R8_1.md){ .related__link }</li>
</ul>
</section>
