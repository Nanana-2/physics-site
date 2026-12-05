(() => {
  const SVG_NS = "http://www.w3.org/2000/svg";
  const el = (tag, attrs = {}, text = "") => {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
    if (text) node.textContent = text;
    return node;
  };
  // つまみの名前や説明の数式は MathJax で組む（サイトの設定では class="arithmatex" の中だけを処理する）
  const m = (tex) => `<span class="arithmatex">\\(${tex}\\)</span>`;
  const queue = new Set();
  const typeset = (node) => {
    queue.add(node);
    if (queue.size > 1) return;
    requestAnimationFrame(() => {
      const nodes = [...queue];
      queue.clear();
      const mj = window.MathJax;
      if (!mj || !mj.startup || !mj.startup.promise || !mj.typesetPromise) return setTimeout(() => nodes.forEach(typeset), 200);
      mj.startup.promise = mj.startup.promise
        .then(() => { mj.typesetClear(nodes); return mj.typesetPromise(nodes); })
        .catch(() => {});
    });
  };
  // 図の文字は数式と同じセリフ体の斜体にし，色は使わない
  const MATH = { fill: "currentColor", "font-family": "'Times New Roman', 'STIX Two Math', serif", "font-style": "italic" };
  const vecLabel = (base, sub = "", opacity = 1) => {
    const t = el("text", { fill: "currentColor", "fill-opacity": opacity, "font-family": MATH["font-family"], "font-size": "14" });
    t.appendChild(el("tspan", { "font-weight": "700", "font-style": "italic" }, base));
    if (sub) t.appendChild(el("tspan", { "font-style": "italic", "font-size": "10", dy: "3" }, sub));
    return t;
  };

  function mountPolarKinematics(root) {
    root.innerHTML = `
      <p class="tb-widget__title">極座標の基底ベクトルと速度・加速度の向き</p>
      <div class="tb-widget__stage"></div>
      <div class="tb-widget__controls">
        <label class="tb-widget__row"><span>角度 ${m("\\theta")}</span><input type="range" min="0" max="360" step="1" value="35" data-param="theta"><span class="tb-widget__val" data-val="theta"></span></label>
        <label class="tb-widget__row"><span>角速度 ${m("\\dot{\\theta}")}</span><input type="range" min="0" max="1.6" step="0.05" value="1.0" data-param="omega"><span class="tb-widget__val" data-val="omega"></span></label>
        <label class="tb-widget__row"><span>動径速度 ${m("\\dot{r}")}</span><input type="range" min="-0.8" max="0.8" step="0.05" value="0.0" data-param="rdot"><span class="tb-widget__val" data-val="rdot"></span></label>
      </div>
      <p class="tb-widget__caption" data-caption></p>
    `;

    const stage = root.querySelector(".tb-widget__stage");
    const caption = root.querySelector("[data-caption]");
    const svg = el("svg", { viewBox: "-170 -145 340 290", role: "img", "aria-label": "極座標の速度と加速度" });

    const defs = el("defs");
    const marker = (id, color) => {
      const m = el("marker", { id, viewBox: "0 0 10 10", refX: "8.5", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto-start-reverse" });
      m.appendChild(el("path", { d: "M 0 1.5 L 9 5 L 0 8.5 z", fill: color }));
      return m;
    };
    defs.appendChild(marker("tb-arr-fg", "currentColor"));
    svg.appendChild(defs);

    const R = 84;
    // Axes & reference circle
    svg.appendChild(el("line", { x1: -150, y1: 0, x2: 150, y2: 0, stroke: "currentColor", "stroke-opacity": "0.25", "stroke-width": "1" }));
    svg.appendChild(el("line", { x1: 0, y1: 130, x2: 0, y2: -130, stroke: "currentColor", "stroke-opacity": "0.25", "stroke-width": "1" }));
    svg.appendChild(el("text", { x: 148, y: 14, ...MATH, "fill-opacity": "0.55", "font-size": "12" }, "x"));
    svg.appendChild(el("text", { x: 8, y: -122, ...MATH, "fill-opacity": "0.55", "font-size": "12" }, "y"));
    svg.appendChild(el("text", { x: -14, y: 14, ...MATH, "fill-opacity": "0.6", "font-size": "12" }, "O"));
    svg.appendChild(el("circle", { cx: 0, cy: 0, r: R, fill: "none", stroke: "currentColor", "stroke-opacity": "0.25", "stroke-dasharray": "4 4", "stroke-width": "1" }));

    const arc = el("path", { fill: "none", stroke: "currentColor", "stroke-opacity": "0.5", "stroke-width": "1.1" });
    const posLine = el("line", { x1: 0, y1: 0, stroke: "currentColor", "stroke-opacity": "0.45", "stroke-width": "1.2", "stroke-dasharray": "3 3" });
    const erLine = el("line", { stroke: "currentColor", "stroke-opacity": "0.55", "stroke-width": "1.2", "marker-end": "url(#tb-arr-fg)" });
    const etLine = el("line", { stroke: "currentColor", "stroke-opacity": "0.55", "stroke-width": "1.2", "marker-end": "url(#tb-arr-fg)" });
    const vLine = el("line", { stroke: "currentColor", "stroke-width": "1.8", "marker-end": "url(#tb-arr-fg)" });
    const aLine = el("line", { stroke: "currentColor", "stroke-width": "1.8", "stroke-dasharray": "5 3", "marker-end": "url(#tb-arr-fg)" });
    const dot = el("circle", { r: "4.2", fill: "currentColor" });

    const lblTheta = el("text", { ...MATH, "fill-opacity": "0.75", "font-size": "12" }, "θ");
    const lblEr = vecLabel("e", "r", 0.7);
    const lblEt = vecLabel("e", "θ", 0.7);
    const lblV = vecLabel("v");
    const lblA = vecLabel("a");

    svg.append(arc, posLine, erLine, etLine, vLine, aLine, dot, lblTheta, lblEr, lblEt, lblV, lblA);
    stage.appendChild(svg);

    const inputs = {
      theta: root.querySelector('[data-param="theta"]'),
      omega: root.querySelector('[data-param="omega"]'),
      rdot: root.querySelector('[data-param="rdot"]'),
    };
    const vals = {
      theta: root.querySelector('[data-val="theta"]'),
      omega: root.querySelector('[data-val="omega"]'),
      rdot: root.querySelector('[data-val="rdot"]'),
    };

    const update = () => {
      const deg = Number(inputs.theta.value);
      const th = (deg * Math.PI) / 180;
      const om = Number(inputs.omega.value);
      const rd = Number(inputs.rdot.value);

      vals.theta.textContent = `${deg}°`;
      vals.omega.textContent = `${om.toFixed(2)}`;
      vals.rdot.textContent = `${rd.toFixed(2)}`;

      const cx = R * Math.cos(th);
      const cy = -R * Math.sin(th); // SVG y-down
      const erx = Math.cos(th), ery = -Math.sin(th);
      const etx = -Math.sin(th), ety = -Math.cos(th);

      dot.setAttribute("cx", cx);
      dot.setAttribute("cy", cy);
      posLine.setAttribute("x2", cx);
      posLine.setAttribute("y2", cy);

      // Angle arc
      const ar = 18;
      if (deg > 2) {
        const ax = ar * Math.cos(th);
        const ay = -ar * Math.sin(th);
        const large = deg > 180 ? 1 : 0;
        arc.setAttribute("d", `M ${ar} 0 A ${ar} ${ar} 0 ${large} 0 ${ax} ${ay}`);
        lblTheta.setAttribute("x", (ar + 9) * Math.cos(th / 2) - 3);
        lblTheta.setAttribute("y", -(ar + 9) * Math.sin(th / 2) + 4);
        arc.style.display = "";
        lblTheta.style.display = "";
      } else {
        arc.style.display = "none";
        lblTheta.style.display = "none";
      }

      const unitLen = 28;
      erLine.setAttribute("x1", cx); erLine.setAttribute("y1", cy);
      erLine.setAttribute("x2", cx + unitLen * erx); erLine.setAttribute("y2", cy + unitLen * ery);
      lblEr.setAttribute("x", cx + (unitLen + 11) * erx - 5);
      lblEr.setAttribute("y", cy + (unitLen + 11) * ery + 4);

      etLine.setAttribute("x1", cx); etLine.setAttribute("y1", cy);
      etLine.setAttribute("x2", cx + unitLen * etx); etLine.setAttribute("y2", cy + unitLen * ety);
      // e_θ は速度 v と同じ向きになりやすいので，文字を矢印の横（e_r の向き）にずらす
      lblEt.setAttribute("x", cx + (unitLen * 0.6) * etx + 12 * erx - 4);
      lblEt.setAttribute("y", cy + (unitLen * 0.6) * ety + 12 * ery + 4);

      // Velocity: v = rd * er + (1 * om) * et (with normalized r=1)
      const scale = 54;
      const vx = scale * (rd * erx + om * etx);
      const vy = scale * (rd * ery + om * ety);
      const vNorm = Math.hypot(vx, vy);
      if (vNorm > 3) {
        vLine.style.display = "";
        lblV.style.display = "";
        vLine.setAttribute("x1", cx); vLine.setAttribute("y1", cy);
        vLine.setAttribute("x2", cx + vx); vLine.setAttribute("y2", cy + vy);
        lblV.setAttribute("x", cx + vx * (1 + 12 / vNorm) - 4);
        lblV.setAttribute("y", cy + vy * (1 + 12 / vNorm) + 4);
      } else {
        vLine.style.display = "none";
        lblV.style.display = "none";
      }

      // Acceleration (for rdot=const, om=const): a = (-om^2) er + (2*rd*om) et
      const arComp = -(om * om);
      const atComp = 2 * rd * om;
      const aScale = 40;
      const ax = aScale * (arComp * erx + atComp * etx);
      const ay = aScale * (arComp * ery + atComp * ety);
      const aNorm = Math.hypot(ax, ay);
      if (aNorm > 3) {
        aLine.style.display = "";
        lblA.style.display = "";
        aLine.setAttribute("x1", cx); aLine.setAttribute("y1", cy);
        aLine.setAttribute("x2", cx + ax); aLine.setAttribute("y2", cy + ay);
        lblA.setAttribute("x", cx + ax * (1 + 13 / aNorm) - 4);
        lblA.setAttribute("y", cy + ay * (1 + 13 / aNorm) + 4);
      } else {
        aLine.style.display = "none";
        lblA.style.display = "none";
      }

      const vrText = rd === 0 ? "0" : rd.toFixed(2);
      const vtText = om.toFixed(2);
      const arText = (-om * om).toFixed(2);
      const atText = (2 * rd * om).toFixed(2);
      caption.innerHTML = `速度 ${m(`\\boldsymbol{v} = (${vrText})\\,\\boldsymbol{e}_r + (${vtText})\\,\\boldsymbol{e}_\\theta`)}，加速度 ${m(`\\boldsymbol{a} = (${arText})\\,\\boldsymbol{e}_r + (${atText})\\,\\boldsymbol{e}_\\theta`)}（${m("r = 1")}，${m("\\ddot{r} = \\ddot{\\theta} = 0")} として表示）。`;
      typeset(caption);
    };

    Object.values(inputs).forEach((inp) => inp.addEventListener("input", update));
    update();
  }

  function mountNfeBand(root) {
    root.innerHTML = `
      <p class="tb-widget__title">1次元周期ポテンシャルでのバンドギャップと有効質量</p>
      <div class="tb-widget__stage"></div>
      <div class="tb-widget__controls">
        <label class="tb-widget__row"><span>ポテンシャル ${m("|V_1|")}</span><input type="range" min="0" max="0.45" step="0.01" value="0.22" data-param="v1"><span class="tb-widget__val" data-val="v1"></span></label>
        <label class="tb-widget__row"><span>波数 ${m("ka/\\pi")}</span><input type="range" min="-1" max="1" step="0.02" value="0.72" data-param="k"><span class="tb-widget__val" data-val="k"></span></label>
      </div>
      <p class="tb-widget__caption" data-caption></p>
    `;

    const stage = root.querySelector(".tb-widget__stage");
    const caption = root.querySelector("[data-caption]");
    // Map k in [-1.5, 1.5] (units of pi/a) -> X in [20, 340], E in [0, 2.2] (units of E_ZB) -> Y in [200, 20]
    const svg = el("svg", { viewBox: "0 0 360 225", role: "img", "aria-label": "ほとんど自由な電子のバンド図" });
    const X0 = 180, X_SCALE = 100; // k = 1 -> X = 280, k = -1 -> X = 80
    const Y0 = 195, Y_SCALE = 82;  // E = 0 -> 195, E = 2 -> 31
    const toX = (k) => X0 + X_SCALE * k;
    const toY = (E) => Y0 - Y_SCALE * E;

    // 1st BZ shading [-1, 1]
    svg.appendChild(el("rect", { x: toX(-1), y: 18, width: 2 * X_SCALE, height: Y0 - 18, fill: "currentColor", "fill-opacity": "0.05" }));
    // BZ boundary lines
    [-1, 1].forEach((kb) => {
      svg.appendChild(el("line", { x1: toX(kb), y1: 18, x2: toX(kb), y2: Y0, stroke: "currentColor", "stroke-opacity": "0.3", "stroke-dasharray": "4 4", "stroke-width": "1" }));
    });
    // Axes
    svg.appendChild(el("line", { x1: 20, y1: Y0, x2: 345, y2: Y0, stroke: "currentColor", "stroke-opacity": "0.45", "stroke-width": "1" }));
    svg.appendChild(el("line", { x1: X0, y1: Y0 + 4, x2: X0, y2: 14, stroke: "currentColor", "stroke-opacity": "0.45", "stroke-width": "1" }));
    svg.appendChild(el("text", { x: 338, y: Y0 + 15, ...MATH, "fill-opacity": "0.75", "font-size": "11" }, "k"));
    const eLabel = el("text", { x: X0 + 7, y: 20, ...MATH, "fill-opacity": "0.75", "font-size": "11" }, "E / E");
    eLabel.appendChild(el("tspan", { "font-size": "8", dy: "3", "font-style": "normal" }, "ZB"));
    svg.appendChild(eLabel);
    svg.appendChild(el("text", { x: toX(-1) - 12, y: Y0 + 16, fill: "currentColor", "fill-opacity": "0.7", "font-size": "10" }, "-π/a"));
    svg.appendChild(el("text", { x: toX(1) - 9, y: Y0 + 16, fill: "currentColor", "fill-opacity": "0.7", "font-size": "10" }, "π/a"));
    svg.appendChild(el("text", { x: X0 - 5, y: Y0 + 16, fill: "currentColor", "fill-opacity": "0.7", "font-size": "10" }, "0"));

    // Free electron reference parabola (dashed)
    const freePts = [];
    for (let k = -1.45; k <= 1.451; k += 0.05) {
      freePts.push(`${toX(k).toFixed(1)},${toY(k * k).toFixed(1)}`);
    }
    svg.appendChild(el("polyline", { points: freePts.join(" "), fill: "none", stroke: "currentColor", "stroke-opacity": "0.22", "stroke-dasharray": "3 3", "stroke-width": "1.2" }));

    const lowerRight = el("polyline", { fill: "none", stroke: "currentColor", "stroke-width": "2.2" });
    const lowerLeft = el("polyline", { fill: "none", stroke: "currentColor", "stroke-width": "2.2" });
    const upperRight = el("polyline", { fill: "none", stroke: "currentColor", "stroke-width": "2.2" });
    const upperLeft = el("polyline", { fill: "none", stroke: "currentColor", "stroke-width": "2.2" });
    const gapLine = el("line", { x1: toX(1), x2: toX(1), stroke: "currentColor", "stroke-opacity": "0.6", "stroke-width": "1.4" });
    const gapLabel = el("text", { x: toX(1) + 6, ...MATH, "font-size": "12" }, "2|V₁|");
    const tangent = el("line", { stroke: "currentColor", "stroke-opacity": "0.6", "stroke-width": "1.2", "stroke-dasharray": "4 3" });
    const markerDot = el("circle", { r: "4.2", fill: "currentColor" });

    svg.append(lowerLeft, lowerRight, upperLeft, upperRight, gapLine, gapLabel, tangent, markerDot);
    stage.appendChild(svg);

    const vInput = root.querySelector('[data-param="v1"]');
    const kInput = root.querySelector('[data-param="k"]');
    const vVal = root.querySelector('[data-val="v1"]');
    const kVal = root.querySelector('[data-val="k"]');

    // 2-band NFE dispersion for k >= 0 mixing k and k - 2 (in units of pi/a, where G1 = 2)
    // E_pm(k) = 0.5*(k^2 + (k-2)^2) +/- sqrt( (0.5*(k^2 - (k-2)^2))^2 + V1^2 )
    const nfe = (kAbs, v1) => {
      const l1 = kAbs * kAbs;
      const l2 = (kAbs - 2) * (kAbs - 2);
      const avg = 0.5 * (l1 + l2);
      const diff = 0.5 * (l1 - l2);
      const rootTerm = Math.sqrt(diff * diff + v1 * v1);
      return { eMinus: avg - rootTerm, ePlus: avg + rootTerm };
    };

    const update = () => {
      const v1 = Number(vInput.value);
      const k = Number(kInput.value);
      vVal.textContent = `${v1.toFixed(2)}`;
      kVal.textContent = `${k.toFixed(2)}`;

      const ptsLR = [], ptsLL = [], ptsUR = [], ptsUL = [];
      for (let s = 0; s <= 1.0001; s += 0.025) {
        const { eMinus, ePlus } = nfe(s, v1);
        ptsLR.push(`${toX(s).toFixed(1)},${toY(eMinus).toFixed(1)}`);
        ptsLL.unshift(`${toX(-s).toFixed(1)},${toY(eMinus).toFixed(1)}`);
        if (ePlus <= 2.15) {
          ptsUR.push(`${toX(s).toFixed(1)},${toY(ePlus).toFixed(1)}`);
          ptsUL.unshift(`${toX(-s).toFixed(1)},${toY(ePlus).toFixed(1)}`);
        }
      }
      lowerRight.setAttribute("points", ptsLR.join(" "));
      lowerLeft.setAttribute("points", ptsLL.join(" "));
      upperRight.setAttribute("points", ptsUR.join(" "));
      upperLeft.setAttribute("points", ptsUL.join(" "));

      // Gap at k = 1
      const eGapLow = 1 - v1;
      const eGapHigh = 1 + v1;
      if (v1 > 0.01) {
        gapLine.style.display = "";
        gapLabel.style.display = "";
        gapLine.setAttribute("y1", toY(eGapLow));
        gapLine.setAttribute("y2", toY(eGapHigh));
        gapLabel.setAttribute("y", (toY(eGapLow) + toY(eGapHigh)) / 2 + 4);
      } else {
        gapLine.style.display = "none";
        gapLabel.style.display = "none";
      }

      // Marker & numerical derivatives on lower band
      const dk = 0.005;
      const f = (x) => nfe(Math.abs(x), v1).eMinus;
      const e0 = f(k);
      const slope = (f(k + dk) - f(k - dk)) / (2 * dk); // proportional to group velocity v_g
      const curv = (f(k + dk) - 2 * e0 + f(k - dk)) / (dk * dk); // d^2 E / d k^2 (free electron = 2)

      const mx = toX(k), my = toY(e0);
      markerDot.setAttribute("cx", mx);
      markerDot.setAttribute("cy", my);

      const dx = 0.22;
      const tx1 = toX(k - dx), ty1 = toY(e0 - slope * dx);
      const tx2 = toX(k + dx), ty2 = toY(e0 + slope * dx);
      tangent.setAttribute("x1", tx1); tangent.setAttribute("y1", ty1);
      tangent.setAttribute("x2", tx2); tangent.setAttribute("y2", ty2);

      const mRatio = Math.abs(curv) < 0.02 ? "∞" : (2 / curv).toFixed(2);
      const vgText = (slope / 2).toFixed(2);
      caption.innerHTML = `下のバンド：群速度に比例する傾き ${m(`\\propto ${vgText}`)}，有効質量比 ${m(`m^*/m \\approx ${mRatio === "∞" ? "\\infty" : mRatio}`)}（ゾーン境界付近では曲がり方が下向きになり ${m("m^* < 0")}）。`;
      typeset(caption);
    };

    vInput.addEventListener("input", update);
    kInput.addEventListener("input", update);
    update();
  }

  function mountDampedOscillation(root) {
    root.innerHTML = `
      <p class="tb-widget__title">減衰比 ${m("\\gamma_0/\\omega_0")} による運動の変化</p>
      <div class="tb-widget__stage"></div>
      <div class="tb-widget__controls">
        <label class="tb-widget__row"><span>減衰比 ${m("\\gamma_0/\\omega_0")}</span><input type="range" min="0.05" max="2.00" step="0.05" value="0.25" data-param="g"><span class="tb-widget__val" data-val="g"></span></label>
      </div>
      <p class="tb-widget__caption" data-caption></p>
    `;

    const stage = root.querySelector(".tb-widget__stage");
    const caption = root.querySelector("[data-caption]");
    const svg = el("svg", { viewBox: "0 0 360 190", role: "img", "aria-label": "減衰振動の波形" });
    const X0 = 34, X_LEN = 310, T_MAX = 16;
    const Y0 = 105, Y_SCALE = 70;
    const toX = (t) => X0 + (t / T_MAX) * X_LEN;
    const toY = (x) => Y0 - Y_SCALE * x;

    svg.appendChild(el("line", { x1: X0, y1: Y0, x2: X0 + X_LEN + 6, y2: Y0, stroke: "currentColor", "stroke-opacity": "0.4", "stroke-width": "1" }));
    svg.appendChild(el("line", { x1: X0, y1: 18, x2: X0, y2: 176, stroke: "currentColor", "stroke-opacity": "0.4", "stroke-width": "1" }));
    svg.appendChild(el("text", { x: X0 + X_LEN + 2, y: Y0 + 13, ...MATH, "fill-opacity": "0.7", "font-size": "11" }, "ω₀t"));
    svg.appendChild(el("text", { x: X0 + 6, y: 22, ...MATH, "fill-opacity": "0.7", "font-size": "11" }, "x / x₀"));
    svg.appendChild(el("text", { x: X0 - 14, y: toY(1) + 4, fill: "currentColor", "fill-opacity": "0.65", "font-size": "10" }, "1"));
    svg.appendChild(el("text", { x: X0 - 12, y: Y0 + 4, fill: "currentColor", "fill-opacity": "0.65", "font-size": "10" }, "0"));

    // Reference critical damping curve (dashed)
    const critPts = [];
    for (let t = 0; t <= T_MAX + 0.01; t += 0.15) {
      critPts.push(`${toX(t).toFixed(1)},${toY((1 + t) * Math.exp(-t)).toFixed(1)}`);
    }
    svg.appendChild(el("polyline", { points: critPts.join(" "), fill: "none", stroke: "currentColor", "stroke-opacity": "0.25", "stroke-dasharray": "4 4", "stroke-width": "1.2" }));

    const curve = el("polyline", { fill: "none", stroke: "currentColor", "stroke-width": "2" });
    svg.appendChild(curve);
    stage.appendChild(svg);

    const gInput = root.querySelector('[data-param="g"]');
    const gVal = root.querySelector('[data-val="g"]');

    const evalX = (t, g) => {
      if (Math.abs(g - 1) < 1e-4) return (1 + t) * Math.exp(-t);
      if (g < 1) {
        const w = Math.sqrt(1 - g * g);
        return Math.exp(-g * t) * (Math.cos(w * t) + (g / w) * Math.sin(w * t));
      }
      const a = Math.sqrt(g * g - 1);
      return 0.5 * Math.exp(-g * t) * ((1 + g / a) * Math.exp(a * t) + (1 - g / a) * Math.exp(-a * t));
    };

    const update = () => {
      const g = Number(gInput.value);
      gVal.textContent = g.toFixed(2);
      const pts = [];
      for (let t = 0; t <= T_MAX + 0.01; t += 0.1) {
        pts.push(`${toX(t).toFixed(1)},${toY(evalX(t, g)).toFixed(1)}`);
      }
      curve.setAttribute("points", pts.join(" "));

      let kind = `臨界減衰（${m("\\gamma_0 = \\omega_0")}）：振動せず最も速く ${m("0")} へ近づく（破線と一致）。`;
      if (g < 0.999) kind = `不足減衰（${m("\\gamma_0 < \\omega_0")}）：振動しながら振幅が減っていく。`;
      else if (g > 1.001) kind = `過減衰（${m("\\gamma_0 > \\omega_0")}）：振動しないが，臨界減衰（破線）より戻りが遅くなる。`;
      if (caption.dataset.kind !== kind) { caption.dataset.kind = kind; caption.innerHTML = kind; typeset(caption); }
    };

    gInput.addEventListener("input", update);
    update();
  }

  function init() {
    document.querySelectorAll("[data-tb-widget]").forEach((node) => {
      if (node.dataset.tbMounted) return;
      node.dataset.tbMounted = "1";
      const kind = node.dataset.tbWidget;
      if (kind === "polar-kinematics") mountPolarKinematics(node);
      else if (kind === "nfe-band") mountNfeBand(node);
      else if (kind === "damped-oscillation") mountDampedOscillation(node);
      node.querySelectorAll(".tb-widget__title, .tb-widget__row > span:first-child").forEach(typeset);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
