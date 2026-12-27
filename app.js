/* MediVision 团队主页：首屏闭环图、语言切换、背景微粒、入场动画；无依赖 */
(function () {
  "use strict";
  var root = document.documentElement;
  var STATIC = /[?&]static=1/.test(location.search);

  /* ---------- 首屏：数据 → 大脑 → 临床应用 闭环 ---------- */
  var LT = {
    zh: { nodes: [["数据", "脱敏 · 标注 · 评测集"], ["大脑", "U-SAM · 多模态 · 状态大脑"], ["落地", "Sage 流程 · 工作台 · 医生复核"]], ret: "复核留痕回流", c2: "递归自我改进 · 数据 · 大脑 · 落地", c3: "MEDIVISION-TEAM" },
    en: { nodes: [["Data", "de-identified · annotated · eval"], ["Brain", "U-SAM · MLLM · state brain"], ["Deploy", "Sage flows · workbench · review"]], ret: "review flows back", c2: "recursive self-improvement · data · brain · deploy", c3: "MEDIVISION-TEAM" }
  };
  function loopSvg(lang) {
    var T = LT[lang] || LT.zh, cx = 360, cy = 300, R = 180, r = 34;
    var ang = [-150, -30, 90].map(function (d) { return d * Math.PI / 180; });
    var P = ang.map(function (a) { return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
    function arc(i, j, cls) {
      var a1 = ang[i], a2 = ang[j], gap = (r + 10) / R, s = a1 + gap, e = a2 - gap;
      var x1 = cx + R * Math.cos(s), y1 = cy + R * Math.sin(s), x2 = cx + R * Math.cos(e), y2 = cy + R * Math.sin(e);
      var id = "m" + i + j;
      return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + (cls ? "#fb923c" : "#67e8f9") + '"/></marker></defs>' +
        '<path class="arc' + (cls ? " " + cls : "") + '" d="M' + x1.toFixed(1) + "," + y1.toFixed(1) + " A" + R + "," + R + " 0 0 1 " + x2.toFixed(1) + "," + y2.toFixed(1) + '" marker-end="url(#' + id + ')"/>';
    }
    var s = '<defs><linearGradient id="mvGrad" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#67e8f9"/></linearGradient></defs>';
    s += '<circle class="ring2" cx="' + cx + '" cy="' + cy + '" r="' + (R + 46) + '"/><circle class="ring" cx="' + cx + '" cy="' + cy + '" r="' + R + '"/><circle class="ring2" cx="' + cx + '" cy="' + cy + '" r="' + (R - 70) + '"/>';
    s += arc(0, 1) + arc(1, 2) + arc(2, 0, "back");
    var anchors = ["end", "start", "middle"], dx = [-(r + 14), r + 14, 0], dy = [-6, -6, r + 30];
    for (var i = 0; i < 3; i++) {
      var x = P[i][0], y = P[i][1], human = i === 2;
      s += '<g class="node' + (human ? " human" : "") + '"><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '"/><text class="num" x="' + x.toFixed(1) + '" y="' + (y + 4).toFixed(1) + '">0' + (i + 1) + "</text></g>";
      var lx = x + dx[i], ly = y + dy[i];
      s += '<text class="lb1" text-anchor="' + anchors[i] + '" x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '">' + T.nodes[i][0] + "</text>";
      s += '<text class="lb2" text-anchor="' + anchors[i] + '" x="' + lx.toFixed(1) + '" y="' + (ly + 20).toFixed(1) + '">' + T.nodes[i][1] + "</text>";
    }
    var mid = (90 + 210) / 2 * Math.PI / 180, rx = cx + (R + 26) * Math.cos(mid), ry = cy + (R + 26) * Math.sin(mid);
    s += '<text class="ret" text-anchor="end" x="' + (rx - 4).toFixed(1) + '" y="' + (ry + 4).toFixed(1) + '">' + T.ret + "</text>";
    s += '<text class="center1" x="' + cx + '" y="' + (cy + 8) + '">RSI</text><text class="center2" x="' + cx + '" y="' + (cy + 30) + '">' + T.c2 + '</text><text class="center3" x="' + cx + '" y="' + (cy + 52) + '">' + T.c3 + "</text>";
    return s;
  }

  /* ---------- 语言 ---------- */
  var fig = document.getElementById("loopFig");
  function setLang(l) {
    l = l === "en" ? "en" : "zh";
    root.dataset.lang = l; root.lang = l === "zh" ? "zh-CN" : "en";
    try { localStorage.setItem("mvb_lang", l); } catch (e) { /* 隐私模式 */ }
    document.title = l === "zh" ? "MediVision-Team · 核医学科学计算与 AI for Science" : "MediVision-Team · Scientific computing and AI for science in nuclear medicine";
    Array.prototype.forEach.call(document.querySelectorAll(".lang-btn"), function (b) { b.classList.toggle("on", b.dataset.lang === l); });
    if (fig) fig.innerHTML = loopSvg(l);
  }
  Array.prototype.forEach.call(document.querySelectorAll(".lang-btn"), function (b) { b.addEventListener("click", function () { setLang(b.dataset.lang); }); });
  setLang(root.dataset.lang);

  /* ---------- 背景微粒（固定种子） ---------- */
  var pc = document.getElementById("particles");
  if (pc) { var seed = 11, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, h = ""; for (var k = 0; k < 42; k++) { var sz = rnd() < .25 ? 3 : 2; h += '<i style="left:' + (rnd() * 100).toFixed(1) + '%;top:' + (rnd() * 100).toFixed(1) + '%;width:' + sz + 'px;height:' + sz + 'px;animation-delay:-' + (rnd() * 14).toFixed(1) + 's"></i>'; } pc.innerHTML = h; }

  /* ---------- 入场 / 静态模式 ---------- */
  var items = document.querySelectorAll(".reveal");
  if (STATIC) {
    root.classList.add("static");
    Array.prototype.forEach.call(items, function (el) { el.classList.add("in"); });
    var from = (location.search.match(/[?&]from=([a-z]+)/) || [])[1];
    if (from) { var tgt = document.getElementById(from); if (tgt) { var prev = tgt.previousElementSibling; while (prev) { var pp = prev.previousElementSibling; prev.remove(); prev = pp; } } }
  } else if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  } else { Array.prototype.forEach.call(items, function (el) { el.classList.add("in"); }); }
  setTimeout(function () { Array.prototype.forEach.call(items, function (el) { el.classList.add("in"); }); }, 2500);

  var nav = document.querySelector(".nav");
  function onScroll() { nav.style.background = window.scrollY > 40 ? "rgba(7,11,22,.85)" : "rgba(7,11,22,.55)"; }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
})();
