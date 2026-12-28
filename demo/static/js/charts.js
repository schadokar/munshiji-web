// Draws the dashboard charts from the JSON the server embedded in the page.
(function () {
  const read = (id) => { const s = document.getElementById(id); return s && JSON.parse(s.textContent); };
  const font = { fontFamily: 'Inter, system-ui, sans-serif', fontSize: 12, color: '#18181b' };
  const charts = [];

  const sk = read("sankey-data");
  const phone = matchMedia("(max-width:640px)");
  let skChart, skBars;
  // phone (D-128): the same JSON as ranked bars, largest first; the right-hand nodes are where the money went
  const esc = (t) => t.replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const drawBars = () => {
    const to = Object.fromEntries(sk.links.filter((l) => l.source === "Money in").map((l) => [l.target, l.value]));
    const mid = sk.nodes.find((n) => n.side === "middle");
    skBars = document.createElement("div");
    skBars.className = "sbars";
    skBars.innerHTML = `<p class="muted">${esc(mid.label)}</p>` + sk.nodes.filter((n) => n.side === "right").sort((a, b) => to[b.name] - to[a.name]).map((n) => {
      const i = n.label.lastIndexOf(" · "), j = n.label.indexOf("  "); // label = "Name  ₹amount · NN%"
      const pct = n.label.slice(i + 3), amt = n.label.slice(j + 2, i);
      return `<div class="srow2"><span>${esc(n.name)}</span><span><b>${esc(amt)}</b> <span class="muted">${pct}</span></span></div><div class="sbar"><i style="width:${pct};background:${n.colour}"></i></div>`;
    }).join("");
    document.getElementById("sankey").after(skBars);
  };
  const drawSankey = () => {
    const colour = Object.fromEntries(sk.nodes.map((n) => [n.name, n.colour]));
    // margins sized to the longest label on each side, so the bands get the rest of the width
    const ctx = document.createElement("canvas").getContext("2d");
    ctx.font = `${font.fontSize}px ${font.fontFamily}`;
    const widest = (side) => Math.max(0, ...sk.nodes.filter((n) => n.side === side).map((n) => ctx.measureText(n.label).width));
    // hourglass (D-074): the middle node takes WAIST of the height; each side spreads over the full height
    const el = document.getElementById("sankey"), padTop = 30, padBottom = 10, WAIST = 4 / 7;
    const H = el.clientHeight - padTop - padBottom;
    // a node's value is the larger of what flows in and out, as ECharts sizes it
    const inn = {}, out = {};
    sk.links.forEach((l) => { out[l.source] = (out[l.source] || 0) + l.value; inn[l.target] = (inn[l.target] || 0) + l.value; });
    const value = Object.fromEntries(sk.nodes.map((n) => [n.name, Math.max(inn[n.name] || 0, out[n.name] || 0)]));
    const nodesOf = (s) => sk.nodes.filter((n) => n.side === s);
    const busiest = Math.max(nodesOf("left").length, nodesOf("right").length);
    const gap = busiest > 1 ? ((1 - WAIST) * H) / (busiest - 1) : 0;
    const total = Math.max(0, ...nodesOf("middle").map((n) => value[n.name] || 0)) || 1;
    const ky = (WAIST * H) / total;
    const localY = {};
    for (const s of ["left", "right"]) {
      const ns = nodesOf(s), used = ns.reduce((a, n) => a + (value[n.name] || 0) * ky, 0);
      const g = ns.length > 1 ? (H - used) / (ns.length - 1) : 0;
      let y = ns.length > 1 ? 0 : (H - used) / 2;
      for (const n of ns) { localY[n.name] = y / H; y += (value[n.name] || 0) * ky + g; }
    }
    nodesOf("middle").forEach((n) => (localY[n.name] = (1 - WAIST) / 2));
    const c = echarts.init(el);
    c.setOption({
      animation: false,
      series: [{
        type: "sankey", left: Math.ceil(widest("left")) + 16, right: Math.ceil(widest("right")) + 16, top: padTop, bottom: padBottom, nodeWidth: 10, nodeGap: gap,
        nodeAlign: "justify", layoutIterations: 0, draggable: false, emphasis: { focus: "adjacency" },
        lineStyle: { opacity: 0.45, curveness: 0.5 },
        label: font,
        data: sk.nodes.map((n) => ({
          name: n.name, localY: localY[n.name], itemStyle: { color: n.colour },
          label: { formatter: n.label, position: n.side === "left" ? "left" : n.side === "middle" ? "top" : "right", ...font,
                   // the middle label sits where the bands fan out, so it gets a backing to stay readable
                   ...(n.side === "middle" ? { backgroundColor: "rgba(255,255,255,0.9)", padding: [2, 6], borderRadius: 4 } : {}) },
        })),
        links: sk.links.map((l) => ({ ...l, lineStyle: { color: colour[l.source === "Money in" ? l.target : l.source] } })),
      }],
    });
    skChart = c;
    charts.push(c);
  };
  const pick = () => {
    if (skChart) { charts.splice(charts.indexOf(skChart), 1); skChart.dispose(); skChart = null; }
    if (skBars) { skBars.remove(); skBars = null; }
    phone.matches ? drawBars() : drawSankey();
  };
  if (sk) { pick(); phone.addEventListener("change", pick); }

  const nw = read("nw-data");
  if (nw) {
    // paise -> Indian short form (₹1.2 L, ₹3.0 Cr); full ₹ with lakh grouping for the tooltip
    const short = (p) => {
      const r = Math.abs(p) / 100, s = p < 0 ? "−" : "";
      if (r >= 1e7) return s + "₹" + (r / 1e7).toFixed(1) + " Cr";
      if (r >= 1e5) return s + "₹" + (r / 1e5).toFixed(1) + " L";
      return s + "₹" + Math.round(r).toLocaleString("en-IN");
    };
    const full = (p) => (p < 0 ? "−" : "") + "₹" + Math.round(Math.abs(p) / 100).toLocaleString("en-IN");
    const muted = { ...font, color: "#52525b", fontSize: 12 };
    const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
    const c = echarts.init(document.getElementById("nwchart"));
    c.setOption({
      animation: false,
      grid: { left: 8, right: 16, top: 8, bottom: 32, containLabel: true },
      legend: { bottom: 0, icon: "roundRect", itemWidth: 14, itemHeight: 3, textStyle: muted },
      xAxis: { type: "category", data: nw.labels, boundaryGap: false, axisTick: { show: false },
               axisLabel: { ...muted, interval: (i) => i === 0 || i === nw.labels.length - 1, alignMinLabel: "left", alignMaxLabel: "right" } },
      yAxis: { type: "value", scale: true, splitNumber: 3, axisLabel: { ...muted, formatter: short },
               splitLine: { lineStyle: { color: "#e4e4e7" } } },
      tooltip: { trigger: "axis", textStyle: font, valueFormatter: full },
      series: [
        ["Assets", nw.assets, css("--income")], ["Liabilities", nw.liabilities, css("--spending")], ["Net worth", nw.values, css("--accent")],
      ].map(([name, data, color]) => ({ name, type: "line", data, symbol: "none", lineStyle: { width: 2.5, color }, itemStyle: { color } })),
    });
    charts.push(c);
  }
  // asset mix donut: a click on a slice opens or closes its account list in the legend (the legend works without JS)
  const mix = read("mix-data");
  if (mix) {
    const c = echarts.init(document.getElementById("mixchart"));
    c.setOption({
      animation: false,
      tooltip: { trigger: "item", textStyle: font, formatter: (p) => `${p.name}: ₹${Math.round(p.value / 100).toLocaleString("en-IN")} · ${Math.round(p.percent)}%` },
      series: [{ type: "pie", radius: ["55%", "85%"], label: { show: false }, itemStyle: { borderColor: "#fff", borderWidth: 2 },
                 data: mix.map((m) => ({ name: m.name, value: m.value, class: m.class, itemStyle: { color: m.colour } })) }],
    });
    c.on("click", (p) => { const d = document.querySelector(`details[data-class="${p.data.class}"]`); d.open = !d.open; });
    charts.push(c);
  }
  window.addEventListener("resize", () => charts.forEach((c) => c.resize()));
})();
