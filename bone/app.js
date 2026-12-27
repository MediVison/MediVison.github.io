/* MediVision-Bone 主页脚本：语言切换、热点人形、Sage 架构图、RSI 回路图、结构化输出打字、入场动画。全部合成图形，无真实数据。 */
(function () {
  "use strict";
  var root = document.documentElement;
  var STATIC = /[?&]static=1/.test(location.search);
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  /* ---------- 人形：右半身控制点，左半身程序镜像 ---------- */
  var HALF = [
    [[200, 20]],
    [[226, 20], [244, 38], [244, 62]], [[244, 84], [236, 100], [222, 110]], [[219, 118], [219, 126], [220, 132]],
    [[246, 136], [270, 142], [284, 152]], [[300, 160], [306, 176], [306, 194]], [[310, 230], [316, 270], [318, 300]], [[322, 335], [328, 370], [330, 400]],
    [[331, 418], [324, 430], [314, 430]], [[304, 430], [298, 420], [298, 406]], [[294, 370], [290, 338], [286, 310]], [[282, 280], [276, 250], [268, 222]], [[266, 205], [266, 190], [266, 184]],
    [[262, 220], [258, 260], [256, 296]], [[254, 318], [252, 336], [254, 352]], [[258, 380], [268, 400], [270, 424]],
    [[272, 470], [266, 530], [258, 590]], [[254, 620], [252, 650], [252, 676]], [[252, 700], [254, 724], [254, 742]],
    [[256, 760], [266, 768], [276, 770]], [[278, 776], [276, 780], [268, 780]], [[250, 780], [236, 780], [230, 776]], [[226, 760], [226, 744], [226, 724]],
    [[224, 690], [222, 650], [220, 606]], [[214, 560], [206, 500], [202, 456]], [[201, 448], [200, 444], [200, 440]]
  ];
  function bodyPath() {
    var m = HALF[0][0], segs = HALF.slice(1), d = "M" + m[0] + "," + m[1], i, sg, start;
    for (i = 0; i < segs.length; i++) { sg = segs[i]; d += " C" + sg.map(function (q) { return q.join(","); }).join(" "); }
    function mx(q) { return [400 - q[0], q[1]]; }
    for (i = segs.length - 1; i >= 0; i--) { start = i === 0 ? m : segs[i - 1][2]; d += " C" + mx(segs[i][1]).join(",") + " " + mx(segs[i][0]).join(",") + " " + mx(start).join(","); }
    return d + " Z";
  }
  var BODY = bodyPath();
  var SPOTS = [
    { x: 214, y: 58, r: 6, side: "R", zh: ["颅骨右顶 · 局灶浓聚", "候选 1 · 可疑 0.62"], en: ["R parietal skull · focal", "Cand. 1 · suspicious 0.62"] },
    { x: 121, y: 164, r: 5, side: "L", zh: ["左肩峰 · 轻度", "候选 3 · 退行性 0.71"], en: ["L acromion · mild", "Cand. 3 · degenerative 0.71"] },
    { x: 200, y: 214, r: 6 },
    { x: 238, y: 252, r: 5, side: "R", zh: ["右第 7 后肋 · 点状", "候选 4 · 外伤可能 0.44"], en: ["R 7th posterior rib · punctate", "Cand. 4 · likely trauma 0.44"] },
    { x: 200, y: 322, r: 6, side: "L", zh: ["腰 3 椎体 · 中度", "候选 2 · 转移 0.81"], en: ["L3 vertebral body · moderate", "Cand. 2 · metastasis 0.81"] },
    { x: 238, y: 396, r: 6, side: "R", zh: ["右髂骨 · 明显浓聚", "候选 5 · 转移 0.86"], en: ["R ilium · intense", "Cand. 5 · metastasis 0.86"] },
    { x: 165, y: 502, r: 5, side: "L", zh: ["左股骨近端 · 轻度", "候选 6 · 待定 0.52"], en: ["L proximal femur · mild", "Cand. 6 · indeterminate 0.52"] }
  ];
  var LW = 196, LH = 46;
  function heroSvg(lang) {
    var defs = '<defs><linearGradient id="fFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#60a5fa" stop-opacity=".26"/><stop offset=".55" stop-color="#60a5fa" stop-opacity=".14"/><stop offset="1" stop-color="#60a5fa" stop-opacity=".04"/></linearGradient>' +
      '<linearGradient id="fFade" x1="0" x2="0" y1="0" y2="1"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<pattern id="fDot" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1" fill="rgba(191,219,254,.55)"/></pattern>' +
      '<mask id="fBodyMask"><path d="' + BODY + '" fill="#fff"/></mask><mask id="fFadeMask"><rect x="-190" width="780" height="800" fill="url(#fFade)"/></mask>' +
      '<filter id="fBlur" x="-20%" y="-10%" width="140%" height="120%"><feGaussianBlur stdDeviation="10"/></filter>' +
      '<radialGradient id="fHot"><stop offset="0%" stop-color="#ffe8cf"/><stop offset="28%" stop-color="#fb923c" stop-opacity=".9"/><stop offset="100%" stop-color="#fb923c" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="fScan" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#67e8f9" stop-opacity="0"/><stop offset=".5" stop-color="#67e8f9" stop-opacity=".35"/><stop offset="1" stop-color="#67e8f9" stop-opacity="0"/></linearGradient></defs>';
    var arcs = '<g class="arcs" fill="none" stroke="rgba(147,197,253,.16)" stroke-width="1"><circle cx="200" cy="330" r="300" stroke-dasharray="2 10"/><path d="M-60,330 A260,260 0 0 1 200,70" stroke-dasharray="60 14 6 14" stroke="rgba(103,232,249,.35)"/><path d="M460,330 A260,260 0 0 1 200,590" stroke-dasharray="60 14 6 14" stroke="rgba(103,232,249,.25)"/></g>';
    var body = '<g mask="url(#fFadeMask)"><path d="' + BODY + '" fill="none" stroke="#67e8f9" stroke-opacity=".35" stroke-width="6" filter="url(#fBlur)"/><path d="' + BODY + '" fill="url(#fFill)" stroke="rgba(165,196,255,.45)" stroke-width="1"/><rect width="400" height="800" fill="url(#fDot)" mask="url(#fBodyMask)" opacity=".7"/><rect class="scan" x="0" y="-80" width="400" height="80" fill="url(#fScan)" mask="url(#fBodyMask)"/></g>';
    var spots = "", callouts = "";
    SPOTS.forEach(function (s, i) {
      spots += '<g class="spot" style="animation-delay:' + ((i * 0.41) % 2.6).toFixed(2) + 's"><circle cx="' + s.x + '" cy="' + s.y + '" r="' + s.r * 4 + '" fill="url(#fHot)"/><circle cx="' + s.x + '" cy="' + s.y + '" r="' + (s.r * 0.85).toFixed(2) + '" fill="#fff1e0"/></g>';
      if (!s.side) return;
      var right = s.side === "R", bx = right ? 330 : -176, by = s.y - LH / 2, ex = right ? bx : bx + LW, mx = right ? s.x + 46 : s.x - 46, t = s[lang] || s.zh;
      callouts += '<g class="callout" style="animation-delay:' + (0.35 + i * 0.18).toFixed(2) + 's"><polyline points="' + s.x + ',' + s.y + ' ' + mx + ',' + s.y + ' ' + ex + ',' + s.y + '" fill="none" stroke="rgba(147,197,253,.55)" stroke-width="1"/><circle cx="' + ex + '" cy="' + s.y + '" r="2" fill="#93c5fd"/><rect x="' + bx + '" y="' + by + '" width="' + LW + '" height="' + LH + '" rx="6" fill="rgba(10,16,30,.82)" stroke="rgba(103,232,249,.25)"/><text x="' + (bx + 12) + '" y="' + (by + 19) + '" class="ct">' + esc(t[0]) + '</text><text x="' + (bx + 12) + '" y="' + (by + 36) + '" class="cs">' + esc(t[1]) + '</text></g>';
    });
    return defs + arcs + body + spots + callouts;
  }
  var BOXES = {
    ant: [[188, 36, 52, 44, "1", "o"], [100, 140, 44, 44, "3", "b"], [214, 228, 48, 44, "4", "b"], [174, 298, 52, 44, "2", "o", true], [212, 372, 50, 44, "5", "o"], [140, 478, 48, 44, "6", "b"]],
    post: [[186, 40, 52, 44, "1", "o"], [222, 232, 48, 44, "4", "b"], [174, 298, 52, 44, "2", "o", true], [216, 376, 50, 44, "5", "o"]]
  };
  function miniSvg(kind) {
    var s = '<defs><linearGradient id="mFill' + kind + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#60a5fa" stop-opacity=".22"/><stop offset="1" stop-color="#60a5fa" stop-opacity=".06"/></linearGradient></defs><path d="' + BODY + '" fill="url(#mFill' + kind + ')" stroke="rgba(165,196,255,.35)" stroke-width="2"/>';
    (BOXES[kind] || []).forEach(function (b) {
      var col = b[5] === "o" ? "#fb923c" : "#60a5fa";
      s += '<rect class="bx ' + b[5] + (b[6] ? " hov" : "") + '" x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="4"/><rect x="' + b[0] + '" y="' + (b[1] - 30) + '" width="34" height="30" rx="4" fill="' + col + '"/><text class="lab" x="' + (b[0] + 17) + '" y="' + (b[1] - 8) + '" text-anchor="middle">' + b[4] + '</text>';
    });
    return s;
  }

  /* ---------- Sage 架构图 ---------- */
  var AT = {
    zh: { inputs: "输入", in1: "前位 / 后位图像", in2: "性别 · 年龄", in3: "临床诊断 · 病史", in4: "既往片结论", rt: "Sage 智能体运行时", rts: "FLOW: JUDGE · READ_IMAGE → JUDGE → TRIAGE → COMPOSE",
      n1: "候选检测", n1s: ["检测模型", "编号成框"], n2: "引导读图", n2s: ["多模态模型", "逐框判断"], n3: "自研大脑", n3s: ["状态模型", "分级 · 把握度"], n4: "分流与成文", n4s: ["自动出具", "或人工复核"],
      rules: "判读规则 · 独立成文 · 与模型解耦", rulesm: "JUDGE.MD", out: "结构化结果", o1: "病例级分级 + 把握度", o2: "逐框判断 + 部位", o3: "依据 + 引用规则", doc: "医生复核", docs: "确认 / 改判 / 关键病灶",
      data: "数据与评测", datas: "复核留痕 → 训练与评测集", re: "再训练 · 规则更新", res: "配对评测通过才替换", loop: "RSI 自我迭代回路" },
    en: { inputs: "Inputs", in1: "Anterior / posterior views", in2: "Sex · age", in3: "Diagnosis · history", in4: "Prior-scan conclusions", rt: "Sage agent runtime", rts: "FLOW: JUDGE · READ_IMAGE → JUDGE → TRIAGE → COMPOSE",
      n1: "Detect", n1s: ["detector", "numbered boxes"], n2: "Guided reading", n2s: ["multimodal model", "per-box calls"], n3: "Brain", n3s: ["case-level model", "grade · confidence"], n4: "Triage & compose", n4s: ["auto-issue", "or physician review"],
      rules: "Reading rules · separate document · decoupled from models", rulesm: "JUDGE.MD", out: "Structured record", o1: "Case grade + confidence", o2: "Per-box calls + sites", o3: "Evidence + rules cited", doc: "Physician review", docs: "confirm / override / key lesions",
      data: "Data & evaluation", datas: "review logs → train & eval sets", re: "Retrain · update rules", res: "replaces only after paired eval", loop: "RSI SELF-IMPROVEMENT LOOP" }
  };
  function ticks(x, y, w, h) {
    var l = 9, p = function (pts) { return '<polyline class="tick" points="' + pts + '"/>'; };
    return p((x) + "," + (y + l) + " " + x + "," + y + " " + (x + l) + "," + y) + p((x + w - l) + "," + y + " " + (x + w) + "," + y + " " + (x + w) + "," + (y + l)) + p(x + "," + (y + h - l) + " " + x + "," + (y + h) + " " + (x + l) + "," + (y + h)) + p((x + w - l) + "," + (y + h) + " " + (x + w) + "," + (y + h) + " " + (x + w) + "," + (y + h - l));
  }
  function abox(x, y, w, h, cls, title, lines, idx) {
    var s = '<g class="abox ' + (cls || "") + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8"/>';
    if (idx) s += '<text class="t3" x="' + (x + 14) + '" y="' + (y + 20) + '">' + idx + '</text>';
    s += '<text class="t1" x="' + (x + 14) + '" y="' + (y + (idx ? 46 : 30)) + '">' + esc(title) + '</text>';
    (lines || []).forEach(function (t, i) { var ly = y + (idx ? 68 : 56) + i * 22; s += '<circle class="dot" cx="' + (x + 18) + '" cy="' + (ly - 4) + '" r="2"/><text class="t2" x="' + (x + 28) + '" y="' + ly + '">' + esc(t) + '</text>'; });
    return s + "</g>";
  }
  function archSvg(lang) {
    var T = AT[lang] || AT.zh;
    var s = '<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#67e8f9"/></marker><marker id="arO" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#fb923c"/></marker></defs>';
    s += '<rect class="frame" x="290" y="70" width="640" height="350" rx="12"/>' + ticks(290, 70, 640, 350);
    s += '<text class="t1" x="310" y="100" style="font-size:15px">' + esc(T.rt) + '</text><text class="t3" x="912" y="100" text-anchor="end">' + esc(T.rts) + '</text>';
    s += abox(30, 150, 210, 190, "cy", T.inputs, [T.in1, T.in2, T.in3, T.in4]);
    var xs = [312, 467, 622, 777], names = ["n1", "n2", "n3", "n4"];
    names.forEach(function (k, i) { s += abox(xs[i], 120, 135, 120, i === 2 ? "hot" : "", T[k], T[k + "s"], "0" + (i + 1)); });
    s += '<g class="abox"><rect x="312" y="290" width="600" height="48" rx="8"/><text class="t1" x="330" y="320" style="font-size:13px">' + esc(T.rules) + '</text><text class="t3" x="894" y="320" text-anchor="end">' + T.rulesm + '</text></g>';
    s += abox(980, 110, 190, 160, "cy", T.out, [T.o1, T.o2, T.o3]);
    s += abox(980, 330, 190, 90, "hot", T.doc, [T.docs]);
    s += abox(700, 480, 230, 80, "", T.data, [T.datas]);
    s += abox(380, 480, 230, 80, "", T.re, [T.res]);
    s += '<text class="t4" x="1170" y="470" text-anchor="end">' + esc(T.loop) + '</text>';
    var fl = function (d, loop) { return '<path class="flow' + (loop ? " loop" : "") + '" d="' + d + '" marker-end="url(#' + (loop ? "arO" : "ar") + ')"/>'; };
    s += fl("M240,245 L266,245 L266,180 L310,180") + fl("M447,180 L465,180") + fl("M602,180 L620,180") + fl("M757,180 L775,180") + fl("M912,180 L978,180") + fl("M1075,270 L1075,328");
    s += '<path class="thin" d="M534,290 L534,240"/><path class="thin" d="M689,290 L689,240"/>';
    s += fl("M1075,420 L1075,520 L932,520", true) + fl("M700,520 L612,520", true) + fl("M495,480 L495,340", true);
    return s;
  }

  /* ---------- RSI 回路图 ---------- */
  var RT = {
    zh: { steps: [["判读", "结构化结论"], ["复核留痕", "逐框记录"], ["数据沉淀", "训练与评测样本"], ["配对评测", "新旧逐例对比"], ["版本放行", "过门槛才替换"]], c2: "递归自我改进", c3: "HUMAN IN THE LOOP · 02 · 05" },
    en: { steps: [["Read", "structured record"], ["Review & log", "box by box"], ["Curate", "train & eval sets"], ["Paired eval", "old vs new, per case"], ["Release gate", "ships only past the gate"]], c2: "Recursive self-improvement", c3: "HUMAN IN THE LOOP · 02 · 05" }
  };
  function rsiSvg(lang) {
    var T = RT[lang] || RT.zh, cx = 350, cy = 320, R = 190, n = T.steps.length, s;
    s = '<defs><linearGradient id="rsiGrad" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#67e8f9"/></linearGradient><marker id="rar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#67e8f9"/></marker><marker id="rarO" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#fb923c"/></marker></defs>';
    s += '<circle class="ring" cx="' + cx + '" cy="' + cy + '" r="' + (R + 28) + '"/><circle class="ring2" cx="' + cx + '" cy="' + cy + '" r="' + (R - 48) + '"/>';
    var pts = [];
    for (var i = 0; i < n; i++) { var a = (-90 + i * 360 / n) * Math.PI / 180; pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a), a]); }
    for (i = 0; i < n; i++) {
      var a1 = pts[i][2] + 0.19, a2 = pts[(i + 1) % n][2] - 0.19; if (a2 < a1) a2 += Math.PI * 2;
      var x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1), x2 = cx + R * Math.cos(a2), y2 = cy + R * Math.sin(a2), back = i === n - 1;
      s += '<path class="arc' + (back ? " back" : "") + '" d="M' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' A' + R + ',' + R + ' 0 0 1 ' + x2.toFixed(1) + ',' + y2.toFixed(1) + '" marker-end="url(#' + (back ? "rarO" : "rar") + ')"/>';
    }
    pts.forEach(function (p, i) {
      var human = i === 1 || i === 4, lx = cx + (R + 60) * Math.cos(p[2]), ly = cy + (R + 60) * Math.sin(p[2]), c = Math.cos(p[2]), anchor = Math.abs(c) < 0.35 ? "middle" : (c > 0 ? "start" : "end");
      if (i === 0) ly -= 12; else if (Math.sin(p[2]) > 0.5) ly += 14; else ly += 4;
      s += '<g class="node' + (human ? " human" : "") + '"><circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="30"/><text class="num" x="' + p[0].toFixed(1) + '" y="' + (p[1] + 5).toFixed(1) + '">0' + (i + 1) + '</text></g>';
      s += '<text class="lb1" x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="' + anchor + '">' + esc(T.steps[i][0]) + '</text><text class="lb2" x="' + lx.toFixed(1) + '" y="' + (ly + 18).toFixed(1) + '" text-anchor="' + anchor + '">' + esc(T.steps[i][1]) + '</text>';
    });
    s += '<text class="center1" x="' + cx + '" y="' + (cy + 12) + '">RSI</text><text class="center2" x="' + cx + '" y="' + (cy + 42) + '">' + esc(T.c2) + '</text><text class="center3" x="' + cx + '" y="' + (cy + 64) + '">' + esc(T.c3) + '</text>';
    return s;
  }

  /* ---------- 结构化输出：打字 ---------- */
  var JSON_SRC = '{\n  "case": "S7c2e…",\n  "tier": "possible_metastasis",\n  "confidence": 0.78,\n  "triage": "human_review",\n  "lesions": [\n    {"id": 2, "site": "L3", "call": "metastasis", "p": 0.81, "key": true},\n    {"id": 5, "site": "R ilium", "call": "metastasis", "p": 0.86, "key": true},\n    {"id": 1, "site": "R parietal", "call": "suspicious", "p": 0.62},\n    {"id": 6, "site": "L femur", "call": "indeterminate", "p": 0.52},\n    {"id": 3, "site": "L acromion", "call": "degenerative", "p": 0.71},\n    {"id": 4, "site": "R rib 7", "call": "trauma", "p": 0.44}\n  ],\n  "rules": ["I6b"],\n  "trace": ["read_image", "judge", "triage", "compose"],\n  "reviewed_by": null\n}';
  function highlight(src) {
    return esc(src).replace(/("[^"]*")(\s*:)/g, '<span class="k">$1</span>$2').replace(/:\s*("[^"]*")/g, function (m, q) { return m.replace(q, '<span class="s">' + q + '</span>'); }).replace(/\[("[^"]*"(?:,\s*"[^"]*")*)\]/g, function (m, inner) { return "[" + inner.replace(/"[^"]*"/g, function (q) { return '<span class="s">' + q + '</span>'; }) + "]"; }).replace(/:\s*(true|false|null)\b/g, function (m, b) { return m.replace(b, '<span class="b">' + b + '</span>'); }).replace(/:\s*(\d+(?:\.\d+)?)/g, function (m, d) { return m.replace(d, '<span class="n">' + d + '</span>'); });
  }
  var termEl = document.getElementById("termOut"), typed = false;
  function typeTerm() {
    if (typed || !termEl) return; typed = true;
    if (STATIC || REDUCED) { termEl.innerHTML = highlight(JSON_SRC); return; }
    var i = 0, step = function () { i = Math.min(JSON_SRC.length, i + 3); termEl.innerHTML = esc(JSON_SRC.slice(0, i)) + '<span class="caret">▍</span>'; if (i < JSON_SRC.length) setTimeout(step, 16); else termEl.innerHTML = highlight(JSON_SRC); };
    step();
  }

  /* ---------- 语言 ---------- */
  var heroEl = document.getElementById("heroFig"), archEl = document.getElementById("archSvg"), rsiEl = document.getElementById("rsiSvg");
  function setLang(l) {
    l = l === "en" ? "en" : "zh";
    root.dataset.lang = l; root.lang = l === "zh" ? "zh-CN" : "en";
    try { localStorage.setItem("mvb_lang", l); } catch (e) { /* 隐私模式 */ }
    document.title = l === "zh" ? "MediVision-Bone · 全身骨显像智能判读" : "MediVision-Bone · AI-assisted bone scintigraphy reading";
    Array.prototype.forEach.call(document.querySelectorAll(".lang-btn"), function (b) { b.classList.toggle("on", b.dataset.lang === l); });
    if (heroEl) heroEl.innerHTML = heroSvg(l);
    if (archEl) archEl.innerHTML = archSvg(l);
    if (rsiEl) rsiEl.innerHTML = rsiSvg(l);
  }
  Array.prototype.forEach.call(document.querySelectorAll(".lang-btn"), function (b) { b.addEventListener("click", function () { setLang(b.dataset.lang); }); });
  setLang(root.dataset.lang);
  Array.prototype.forEach.call(document.querySelectorAll(".mini[data-mini]"), function (el) { el.innerHTML = miniSvg(el.dataset.mini); });

  /* ---------- 背景微粒（固定种子，刷新一致） ---------- */
  var pc = document.getElementById("particles");
  if (pc) { var seed = 7, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, h = ""; for (var k = 0; k < 42; k++) { var sz = rnd() < .25 ? 3 : 2; h += '<i style="left:' + (rnd() * 100).toFixed(1) + '%;top:' + (rnd() * 100).toFixed(1) + '%;width:' + sz + 'px;height:' + sz + 'px;animation-delay:-' + (rnd() * 14).toFixed(1) + 's"></i>'; } pc.innerHTML = h; }

  /* ---------- 入场 / 静态模式 ---------- */
  var items = document.querySelectorAll(".reveal");
  if (STATIC) {
    root.classList.add("static");
    Array.prototype.forEach.call(items, function (el) { el.classList.add("in"); });
    var from = (location.search.match(/[?&]from=([a-z]+)/) || [])[1];
    if (from) { var tgt = document.getElementById(from); if (tgt) { var prev = tgt.previousElementSibling; while (prev) { var pp = prev.previousElementSibling; prev.remove(); prev = pp; } } }
    typeTerm();
  } else if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); if (e.target.querySelector && e.target.querySelector("#termOut")) typeTerm(); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  } else { Array.prototype.forEach.call(items, function (el) { el.classList.add("in"); }); typeTerm(); }
  setTimeout(function () { Array.prototype.forEach.call(items, function (el) { el.classList.add("in"); }); }, 2500);

  var nav = document.querySelector(".nav");
  function onScroll() { nav.style.background = window.scrollY > 40 ? "rgba(7,11,22,.85)" : "rgba(7,11,22,.55)"; }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
})();
