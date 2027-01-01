---
type: textbook
---

# 集合と命題・論理の基本事項

数や方程式を扱うとき，条件を満たす対象を1つのまとまりとして扱うと議論の見誤りを防げます。このまとまりを**集合**といい，正しいか誤りかが定まる文や式を**命題**といいます。

この章では集合の共通部分や和集合をベン図で整理し，続いて必要条件・十分条件・対偶・背理法といった論理のルールを確認します。これらのルールを身につけると，方程式の同値変形や不等式の範囲を過不足なく扱えるようになります。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[式の展開・因数分解と実数の基本事項](../01/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 集合の表し方とド・モルガンの法則

条件を満たすものの集まりを**集合**といい，その集合をつくる1つ1つのものを**要素**といいます。$a$ が集合 $A$ に属することを $a \in A$ と書き，属さないことを $a \notin A$ と書きます。

2つの集合 $A, B$ の両方に属する要素全体の集合を**共通部分**といい，$A \cap B$ と表します。どちらか一方でも属する要素全体の集合を**和集合**といい，$A \cup B$ と表します。

全体集合 $U$ のうち $A$ に属さない要素全体の集合を $A$ の**補集合**といい，$\overline{A}$ と表します。ベン図を描くと，和集合や共通部分の補集合の間に成り立つ**ド・モルガンの法則**を視覚的に確かめられます。

<figure class="problem-figure" markdown>
![共通部分とド・モルガンの法則を表すベン図](../../assets/figures/hs-algebra-integers/02_000-t1-light.svg#only-light)
![共通部分とド・モルガンの法則を表すベン図](../../assets/figures/hs-algebra-integers/02_000-t1-dark.svg#only-dark)
</figure>

<div class="tb-box" data-title="ド・モルガンの法則" markdown>
$$
\overline{A \cup B} = \overline{A} \cap \overline{B}
$$

$$
\overline{A \cap B} = \overline{A} \cup \overline{B}
$$
</div>

要素の個数については，$n(A \cup B) = n(A) + n(B) - n(A \cap B)$ の公式を使うと重なりを引いて正しく数えられます。

<div class="textbook-problems" markdown>
- [集合の包含関係と共通部分・和集合](02_010.md)
- [ド・モルガンの法則と補集合](02_020.md)
- [ベン図による集合の要素数の最大最小](02_080.md)
</div>

## 命題の真偽と必要条件・十分条件

「$p$ ならば $q$」という形の命題を $p \Longrightarrow q$ と書きます。条件 $p$ を満たす集合を $P$，条件 $q$ を満たす集合を $Q$ とおきます。このとき命題 $p \Longrightarrow q$ が真であることは $P \subset Q$ と同じです。

<figure class="problem-figure" markdown>
![真理集合の包含関係 P ⊂ Q](../../assets/figures/hs-algebra-integers/02_000-t2-light.svg#only-light)
![真理集合の包含関係 P ⊂ Q](../../assets/figures/hs-algebra-integers/02_000-t2-dark.svg#only-dark)
</figure>

$p \Longrightarrow q$ が真のとき $p$ は $q$ であるための**十分条件**といい，$q$ は $p$ であるための**必要条件**といいます。$p \Longrightarrow q$ と $q \Longrightarrow p$ がともに真であれば，$P = Q$ が成り立ち $p$ と $q$ は**必要十分条件**になります。

たとえば「$x = 2$」は「$x^2 = 4$」であるための十分条件ですが，$x = -2$ があるため必要条件ではありません。命題が偽であることを示すには，仮定を満たして結論を満たさない**反例**を1つ挙げます。

<div class="textbook-problems" markdown>
- [命題の真偽判定と反例の構成](02_030.md)
- [必要条件・十分条件の判定](02_040.md)
- [全称記号と存在記号を含む命題の否定](02_070.md)
</div>

## 対偶・背理法と同値変形

命題 $p \Longrightarrow q$ に対して，仮定と結論をそれぞれ否定して向きを逆にした命題 $\overline{q} \Longrightarrow \overline{p}$ を**対偶**といいます。もとの命題とその対偶は真偽が一致するため，直接示しにくい命題は対偶を示して証明できます。

また命題が成り立たないと仮定して議論を進め，既知の事実に矛盾する結論を導く証明法を**背理法**といいます。無理数の証明や整数の存在証明でよく使われます。

<aside class="rigor-note" data-summary="真理値と「すべての」「ある」の否定" markdown>
命題「$p$ ならば $q$」は，集合で表すと $P \subset Q$ すなわち $\overline{P} \cup Q = U$ と同じです。ド・モルガンの法則で全体を否定すると $P \cap \overline{Q}$ が空でない形になり，「$p$ かつ $\overline{q}$」となる反例が存在することに対応します。

同じように「すべての $x$ について $p(x)$」の否定は「ある $x$ について $\overline{p(x)}$」になり，「ある $x$ について $p(x)$」の否定は「すべての $x$ について $\overline{p(x)}$」になります。条件を否定するときは，不等号だけでなく「すべて」と「ある」や「かつ」と「または」も入れ替わる点に注意します。
</aside>

<div class="textbook-problems" markdown>
- [逆・裏・対偶と対偶証明法](02_050.md)
- [背理法による無理数の証明](02_060.md)
- [同値変形と方程式・連立式の整理](02_090.md)
</div>

<section class="related" aria-label="発展・関連" markdown>
<span class="related__label">発展</span>
<ul class="related__list" markdown>
<li markdown>[集合・写像とベクトル空間の基本事項【線形代数】](../../07linear_algebra/01/00_textbook.md){ .related__link }</li>
</ul>
</section>
