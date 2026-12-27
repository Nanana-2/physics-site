---
type: textbook
---

# デルタ関数とポテンシャル論の基本事項

点電荷や点質量が空間の1点に作るポテンシャル $1/r$ にラプラシアンを作用させると，原点以外では値がすべて $0$ になります。それにもかかわらず，点源を囲む閉曲面から出る流束を測ると $0$ でない有限の値が現れます。通常の微分計算では取り逃がしてしまう1点に凝縮した源を数式の上で破綻なく捉える仕組みが，**ディラックのデルタ関数**です。

この章では，1点に無限大の密度をもつデルタ関数をとおして $1/r$ のラプラシアンとガウスの法則を厳密に結びつけます。さらに，空間の限られた領域に分布する源がつくるポテンシャルを遠方で展開する**多重極展開**の基本を学びます。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第3章 曲線座標の基本事項【ベクトル解析】](../03/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 積分定理の基本事項【ベクトル解析】](../05/00_textbook.md){ .related__link }</li>
</ul>
</section>

## $1/r$ のラプラシアンとディラックのデルタ関数

3次元のディラックのデルタ関数 $\delta(\boldsymbol{r})$ は，原点 $\boldsymbol{r} = \boldsymbol{0}$ 以外のすべての点で $0$ でありながら，原点を含む任意の領域 $V$ で体積積分すると $1$ になる超関数として特徴づけられます。

$$
\delta(\boldsymbol{r}) = 0 \quad (\boldsymbol{r} \neq \boldsymbol{0})
$$

$$
\int_V f(\boldsymbol{r})\delta(\boldsymbol{r})\,dV = f(\boldsymbol{0}) \quad (\boldsymbol{0} \in V)
$$

ここで関数 $f(\boldsymbol{r}) = 1/r$ の振る舞いを調べます。原点以外の領域 $r > 0$ では，球座標のラプラシアンの動径部分から $\nabla^2(1/r) = 0$ となります。一方，原点を中心とする半径 $R$ の球面 $S$ 上で勾配 $\nabla(1/r) = -\boldsymbol{r}/r^3$ の流束を積分すると，球面の向きに依らず常に $-4\pi$ という一定値が得られます。

この2つの事実をガウスの発散定理のもとで矛盾なく統一する式が，ポテンシャル論における基本関係です。

<div class="tb-box" data-title="$1/r$ のラプラシアン" markdown>
3次元空間において，距離 $r = |\boldsymbol{r}|$ の逆数のラプラシアンはディラックのデルタ関数を用いて次のように表されます。

$$
\nabla^2 \left(\frac{1}{r}\right) = -4\pi \delta(\boldsymbol{r})
$$
</div>

より一般に，位置 $\boldsymbol{r}'$ に置かれた単位点源についても同様の関係が成り立ちます。

$$
\nabla^2 \left(\frac{1}{|\boldsymbol{r}-\boldsymbol{r}'|}\right) = -4\pi\delta(\boldsymbol{r}-\boldsymbol{r}')
$$

この式こそが，任意の電荷密度や質量密度 $\rho(\boldsymbol{r})$ に対するポアソン方程式の解を重み付き積分として書き下せる数学的な根拠になっています。

<div class="textbook-problems" markdown>
- [1/r のラプラシアンとデルタ関数](06_010.md)
</div>

## 点源の場とガウスの法則

強さ $Q$ の点源がつくる逆2乗則のベクトル場は次の形をしています。

$$
\boldsymbol{E}(\boldsymbol{r}) = \frac{Q}{4\pi}\frac{\boldsymbol{r}}{r^3}
$$

これはスカラー場 $-Q/(4\pi r)$ の勾配になっており，原点以外の点では $\nabla\cdot\boldsymbol{E} = 0$ です。しかし原点に特異点があるため，原点を囲む任意の閉曲面 $S$ にそのまま発散定理をあてはめることはできません。

<figure class="problem-figure" markdown>
![原点の特異点を小さな球面でくり抜いて発散定理を使う図](../../assets/figures/vector-analysis/06_000-t1-light.svg#only-light)
![原点の特異点を小さな球面でくり抜いて発散定理を使う図](../../assets/figures/vector-analysis/06_000-t1-dark.svg#only-dark)
</figure>

そこで図のように，原点を中心とする十分小さな半径 $\varepsilon$ の球面 $S_\varepsilon$ を $S$ の内部にとり，特異点を除いた領域 $V \setminus B_\varepsilon$ に発散定理をあてはめます。すると内部での発散が $0$ であることから，任意の形の閉曲面 $S$ を貫く全流束は小さな球面 $S_\varepsilon$ を貫く流束に等しくなり，全立体角の寄与によって閉曲面 $S$ の形状に依らない一定の値 $Q$ が保たれます。これが**ガウスの法則**の本質です。

<div class="textbook-problems" markdown>
- [点源の場とガウスの法則](06_020.md)
</div>

## 多重極展開の入口

物理で扱う荷電粒子や質量分布は点ではなく有限の広がりをもっていますが，観測点 $\boldsymbol{r}$ が分布の広がり $r'$ に比べて十分遠方 $r' \ll r$ にあるとき，ポテンシャルの大まかな形は近距離の細部にほとんど左右されません。

<figure class="problem-figure" markdown>
![局在する源の分布と遠方の観測点の幾何関係を示す図](../../assets/figures/vector-analysis/06_000-t2-light.svg#only-light)
![局在する源の分布と遠方の観測点の幾何関係を示す図](../../assets/figures/vector-analysis/06_000-t2-dark.svg#only-dark)
</figure>

この遠方での振る舞いを系統的に取り出す手法が**多重極展開**です。観測点と源の間の距離の逆数 $1/|\boldsymbol{r}-\boldsymbol{r}'|$ を微小比 $r'/r$ のべき級数で展開すると，第0次項から第1次項にかけて次の展開式が得られます。

$$
\frac{1}{|\boldsymbol{r}-\boldsymbol{r}'|} = \frac{1}{r} + \frac{\boldsymbol{r}\cdot\boldsymbol{r}'}{r^3} + O\left(\frac{r'^2}{r^3}\right)
$$

これを多数の点電荷や連続分布の重ね合わせに代入すると，遠方の静電ポテンシャルは**単極子**による項，**双極子モーメント** $\boldsymbol{p}$ による項の順に階層的に整理されます。

<div class="tb-box" data-title="静電ポテンシャルの多重極展開" markdown>
全電荷 $Q = \sum_i q_i$ および電気双極子モーメント $\boldsymbol{p} = \sum_i q_i \boldsymbol{r}_i$ を用いると，遠方の静電ポテンシャルは次のように展開されます。

$$
\phi(\boldsymbol{r}) = \frac{1}{4\pi\varepsilon_0}\left(\frac{Q}{r} + \frac{\boldsymbol{p}\cdot\boldsymbol{r}}{r^3} + \dots\right)
$$
</div>

全体の電荷が $Q = 0$ の電気的に中性な系であっても，正負の電荷の重心にずれがあれば $\boldsymbol{p} \neq \boldsymbol{0}$ となり，$1/r^2$ で減衰する双極子のポテンシャルが主役として残ります。原子や分子間力の理解はまさにこの展開の最初の数項から始まります。

<div class="textbook-problems" markdown>
- [多重極展開の入口](06_030.md)
</div>

これでデルタ関数とポテンシャル論の基礎が整いました。最後の第7章では，ここまでのベクトル解析の道具を総動員して，幾何学・流体力学・電磁気学・連続体力学に現れる代表的な応用を確かめます。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[第7章 ベクトル解析の応用の基本事項【ベクトル解析】](../07/00_textbook.md){ .related__link }</li>
<li markdown>[クーロンの法則とガウスの法則の基本事項【電磁気学】](../../02electromagnetism/01/00_textbook.md){ .related__link }</li>
<li markdown>[境界値問題と発展的話題の基本事項【電磁気学】](../../02electromagnetism/08/00_textbook.md){ .related__link }</li>
</ul>
</section>
