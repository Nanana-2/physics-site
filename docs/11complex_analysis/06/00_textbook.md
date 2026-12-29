---
type: textbook
---

# いろいろな計算の基本事項

複素関数論の力は，幾何・微分方程式・実積分・特殊関数・2次元物理のそれぞれで同じ基本原理を自在に組み合わせて使えるときに発揮されます。実軸上の積分を複素平面の回り道で解く場面でも，高位の極・対数や分岐点を含む関数・ガウス積分の複素平行移動など，対象に応じた経路選びと細部の見積もりが鍵になります。

この章では，第1章から第5章までの知識を横断しながら，正則性の見極めから応用的な実積分，2次元ポテンシャル流，ガンマ関数の解析接続，等角写像の境界値問題までを概観します。

<section class="related related--prereq" aria-label="前提となる基礎知識" markdown>
<span class="related__label">前提</span>
<ul class="related__list" markdown>
<li markdown>[第1章 複素数と正則関数の基本事項【複素関数】](../01/00_textbook.md){ .related__link }</li>
<li markdown>[第4章 留数定理と実積分の基本事項【複素関数】](../04/00_textbook.md){ .related__link }</li>
<li markdown>[第5章 複素関数の応用の基本事項【複素関数】](../05/00_textbook.md){ .related__link }</li>
</ul>
</section>

## 複素数・正則性と零点・極の構造

複素数の図形的な解釈では，回転や平行移動を複素数の演算として読むことで直線・円・対称性が見通しよく扱えます。一方，正則性を判定するときにはコーシー・リーマンの関係式が試金石となり，$\bar{z}$ や $|z|$ を含む関数の多くが複素微分可能にならない理由が偏微分から確かめられます。

また有理型関数の振る舞いを調べる際には，分子の零点と分母の零点の位数を比べることが基本です。共通因子による打ち消しや零点の重複度を追えば，極の位数と正則な点の区別を迷わず見極められます。

<div class="textbook-problems" markdown>
- [複素数の図形的な意味](06_010.md)
- [正則でない関数の例](06_020.md)
- [零点と極の位数](06_030.md)
</div>

## 経路を工夫する実積分

実積分の計算では，被積分関数がもつ対称性や特異点の配置に合わせて複素平面上の閉経路を設計します。

- **フーリエ型とガウス型の積分**: 振動因子 $e^{ikx}$ や平方完成によって複素数だけ平行移動したガウス積分では，長方形経路で実軸上の積分と複素シフトした直線上の積分を結び，境界の縦辺が遠方で $0$ に消えることを確かめて

$$
\int_{-\infty}^{\infty} e^{-a(x + ib)^2}\,dx = \sqrt{\frac{\pi}{a}} \quad (a > 0,\; b \in \mathbb{R})
$$

という不変性を導きます。

- **対数や分岐切断を含む鍵穴経路**: $\ln x$ や非整数べき $x^a$ のように原点に多価性がある関数では，正の実軸に分岐切断を入れて図のような**鍵穴経路**をとり，上岸 $z = x$ と下岸 $z = x e^{2\pi i}$ での値の違いから生じる差の項と内部の極の留数から実積分を取り出します。高次のべき $\ln^k x$ を含む積分でも，$(\ln x + 2\pi i)^k - (\ln x)^k$ の展開により低い次数の積分が順に取り出せます。

<figure class="problem-figure" markdown>
![正の実軸の分岐切断を囲む鍵穴型積分経路の図](../../assets/figures/complex-analysis/06_000-t1-light.svg#only-light)
![正の実軸の分岐切断を囲む鍵穴型積分経路の図](../../assets/figures/complex-analysis/06_000-t1-dark.svg#only-dark)
</figure>

<div class="textbook-problems" markdown>
- [フーリエ型の実積分](06_040.md)
- [ガウス積分の複素数への拡張](06_050.md)
- [対数を含む実積分](06_060.md)
- [鍵穴経路と2位の極](06_070.md)
</div>

## ポテンシャル流・解析接続・境界値問題

物理への応用として，2次元非圧縮・渦なし流体の速度場 $\boldsymbol{v} = (u, v)$ は，速度ポテンシャル $\phi$ と流れの関数 $\psi$ をまとめた**複素速度ポテンシャル** $W(z) = \phi + i\psi$ によって表せます。

$$
\frac{dW}{dz} = u - i v
$$

複素ポテンシャルが正則であることから，等ポテンシャル線と流線が自然に直交し，円柱まわりの流れや等角写像による境界値問題も複素関数の言葉で統一的に記述できます。

また，$\operatorname{Re} z > 0$ で積分で定義された**ガンマ関数** $\Gamma(z) = \int_0^\infty t^{z-1}e^{-t}\,dt$ も，部分積分による関数関係式 $\Gamma(z + 1) = z\,\Gamma(z)$ を繰り返し用いることで次のように書き換えられ，$\operatorname{Re} z \le 0$ の半平面へ一意に解析接続されます。

$$
\Gamma(z) = \frac{\Gamma(z + n + 1)}{z(z + 1)\cdots(z + n)}
$$

この表示から，ガンマ関数が非正の整数 $z = -n\;(n = 0, 1, 2, \dots)$ に 1 位の極をもち，その留数が

$$
\operatorname{Res}(\Gamma, -n) = \frac{(-1)^n}{n!}
$$

になることがただちにわかります。

<div class="textbook-problems" markdown>
- [複素ポテンシャルと2次元流れ](06_080.md)
- [ガンマ関数の解析接続](06_090.md)
- [等角写像による境界値問題](06_100.md)
</div>

これで複素関数の全6章が完結しました。演習問題を通して計算手法と複素平面の幾何的な見方の両方を身につけてください。

<section class="related" aria-label="物理での応用" markdown>
<span class="related__label">物理へ</span>
<ul class="related__list" markdown>
<li markdown>[クーロンの法則とガウスの法則の基本事項【電磁気学】](../../02electromagnetism/01/00_textbook.md){ .related__link }</li>
<li markdown>[境界値問題と発展的話題の基本事項【電磁気学】](../../02electromagnetism/08/00_textbook.md){ .related__link }</li>
<li markdown>[線積分【ベクトル解析】](../../09vector_analysis/04/04_010.md){ .related__link }</li>
</ul>
</section>
