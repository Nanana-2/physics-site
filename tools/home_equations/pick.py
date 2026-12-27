"""トップページの背景に流す式を，問題や基本事項のページから書いてあるとおりに抜き出す。

使い方：
  python3 tools/home_equations/pick.py            （eqs.json を作る）
  cd tools/home_equations && npm i --no-save mathjax-full@3.2.2 && node render.js
render.js が docs/assets/images/eq/ に SVG を作り，式の幅と高さの一覧を表示する。
表示された一覧を docs/javascripts/home-motion.js の EQ に写す。
P の各行は（ファイル，その式に含まれる目印）。流す式は，サイトに載っているものだけにする。
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
D = HERE.parents[1] / 'docs'
S='05statistical_mechanics/';Q='04quantum_mechanics/';C='06solid_state/'
P=[(S+'16/16_070.md',r'\frac{d\rho}{dt} ='),(S+'16/16_070.md',r'\hat{L} \rho \hat{L}^\dagger &='),(S+'16/16_070.md',r'-\frac{1}{2} \hat{L}^\dagger \hat{L} \rho &='),
(S+'16/00_textbook.md',r'\mathrm{Tr}_E'),(S+'16/00_textbook.md','CHSH'),
(S+'10/10_030.md',r'\lambda_{\pm} ='),(S+'14/14_040.md',r'\hat{a}^2|\xi\rangle &= \langle0|'),(S+'14/14_040.md',r'\hat{S}^\dagger(r) \hat{a} \hat{S}(r) &='),
(S+'13/13_030.md',r'-\frac{\hbar^2}{m} \frac{1}{2\pi\hbar}'),(S+'13/00_textbook.md','W(x, p) ='),(S+'12/00_textbook.md',r'\mathrm{Tr}(\rho\hat{A})'),(S+'12/12_040.md',r'\frac{d\rho(t)}{dt} = \sum'),
(S+'09/09_020.md',r'\frac{\partial \langle N \rangle}{\partial \mu} &='),(S+'11/11_050.md',r'\exp\left(\frac{\gamma}{m}t\right) - v(0)'),(S+'03/00_textbook.md',r'-\frac{\partial \langle E \rangle}{\partial \beta} &='),
(Q+'12/12_020.md',r'\simeq\int\cdots\int'),(Q+'12/12_050.md',r'S_{\text{cl}} = \left[ \frac{1}{2}m x'),(Q+'17/17_940.md',r'H=\sum_'),(Q+'17/17_940.md',r'H_{\mathrm{pair}}(\boldsymbol{k}) &='),(Q+'17/17_940.md',r'E_k &= \frac{A_k^2'),
(Q+'02/00_textbook.md',r'\frac{d\hat{A}_{\mathrm{H}}(t)}{dt} &='),(Q+'16/00_textbook.md',r'\hat{F} &= \sum'),(Q+'09/09_020.md',r"i\hbar \frac{\partial \psi'}{\partial t} &="),(Q+'10/10_100.md',r'|\psi(t)\rangle = \sum_n c_n(t)\exp'),(Q+'10/00_textbook.md',r'E_n^{(1)} ='),(Q+'17/17_920.md',r'[\hat{a}_+, \hat{a}_+^\dagger] &='),
(C+'12/00_textbook.md',r'\boldsymbol{A}(\boldsymbol{R}) &='),(C+'12/00_textbook.md',r'\gamma_{\mathrm{Zak}} &= \int'),(C+'12/00_textbook.md',r'C &= \frac{1}{2\pi}'),(C+'12/12_060.md',r'\frac{1}{2m}\left(\hbar k_y'),(C+'04/04_040.md',r'\sum_n(u_{n+1}-u_n)^2&='),(C+'03/03_040.md',r'\int_0^\infty r\,e^'),(C+'11/11_010.md',r'\nabla\times\left(\nabla\times\frac'),(C+'10/10_060.md',r'\frac{i}{\hbar}[H,S_n^a]&='),
('01mechanics/10/10_130.md',r'\sum_{j=1}^3 \dot{x}_j'),('01mechanics/10/00_textbook.md',r'\{f, g\} ='),('02electromagnetism/09/09_910.md',r'\nabla\times(\nabla\times'),('03thermodynamics/05/05_050.md',r'\left[\frac{\partial}{\partial V}'),
('11complex_analysis/04/04_040.md',r'\le 2 \int_0'),('11complex_analysis/06/06_060.md',r'\int_{-\infty}^0 f(x) dx &='),('12special_functions/04/04_010.md',r'\left. \frac{dI}{d\epsilon}'),('12special_functions/05/05_020.md',r'\frac{H_{n+1}(x)}{n!} t^n = 2x'),('10integral_transforms/04/04_030.md',r'G(\boldsymbol{r}) &='),('09vector_analysis/02/02_040.md',r'\nabla\cdot(\nabla\times')]
out=[]
for f,k in P:
    t=(D/f).read_text(encoding='utf-8'); k2=re.sub(r'\s+','',k)
    for m in re.finditer(r'^\s*\$\$\s*\n(.*?)\n\s*\$\$',t,re.S|re.M):
        if k2 in re.sub(r'\s+','',m.group(1)) and 'finalanswer' not in m.group(1): out.append(m.group(1).strip()); break
    else: print('MISSING',f,k)
(HERE/'eqs.json').write_text(json.dumps(out,ensure_ascii=False,indent=1)+'\n',encoding='utf-8')
print(len(out),'個')
