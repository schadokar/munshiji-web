// Draws the Insights projection from the JSON the server embedded: solid history, dashed path, log y-axis, a line and a dot per crore level.
(function () {
  // (i) popovers: a click pins one open; a second click, a click elsewhere or Esc closes it
  const closeInfo = (except) => document.querySelectorAll('.info[aria-expanded="true"]').forEach((b) => b !== except && b.setAttribute("aria-expanded", "false"));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeInfo(); document.activeElement.closest?.(".info")?.blur(); } });
  document.addEventListener("click", (e) => {
    const info = e.target.closest(".info");
    closeInfo(info);
    if (info) info.setAttribute("aria-expanded", String(info.getAttribute("aria-expanded") !== "true"));
    if ((info || e.target.closest(".tip")) && e.target.closest("summary")) e.preventDefault(); // the icon and its text never open or close Assumptions
  });

  const s = document.getElementById("insight-projection");
  if (!s) return;
  const d = JSON.parse(s.textContent), hist = d.history || [], path = d.path || [];
  const muted = { fontFamily: 'Inter, system-ui, sans-serif', fontSize: 12, color: "#52525b" };
  const short = (r) => (r < 0 ? "−" + short(-r) : r >= 1e7 ? "₹" + +(r / 1e7).toFixed(1) + " Cr" : r >= 1e5 ? "₹" + +(r / 1e5).toFixed(1) + " L" : "₹" + Math.round(r).toLocaleString("en-IN"));
  const full = (r) => "₹" + Math.round(r).toLocaleString("en-IN");
  const day = (p) => [p[0] + "-01", p[1]];
  // a log axis cannot draw zero or negative values: fall back to linear, and keep only the Cr lines near the data
  const log = d.log;
  const top = Math.max(0, ...hist.map((p) => p[1]), ...path.map((p) => p[1]));
  // log axis whose path reaches ₹10 Cr: stop at ₹20 Cr unless the history is already above it
  const cap = log && top >= 1e8 && Math.max(0, ...hist.map((p) => p[1])) <= 2e8 ? 2e8 : undefined;
  const shown = d.markers.filter((m) => (log || m.target <= 2 * top) && (!cap || m.target <= cap));
  const accent = "#4f46e5";
  const narrow = document.getElementById("insight-chart").clientWidth < 640; // phone: the dots already name each Cr, so the line labels would only overlap them
  const c = echarts.init(document.getElementById("insight-chart"));
  c.setOption({
    animation: false, textStyle: muted,
    grid: { left: 8, right: 16, top: 16, bottom: 8, containLabel: true },
    tooltip: { trigger: "axis", valueFormatter: full },
    xAxis: { type: "time", axisLabel: muted },
    yAxis: { type: log ? "log" : "value", max: cap, min: log && hist.length ? Math.min(...hist.map((p) => p[1])) / 2 : undefined, axisLabel: { ...muted, formatter: short }, splitLine: { lineStyle: { color: "#e4e4e7" } } },
    series: [
      { name: "Actual", type: "line", data: hist.map(day), symbol: "none", lineStyle: { width: 2.5, color: accent }, itemStyle: { color: accent },
        markLine: { silent: true, symbol: "none", lineStyle: { type: "dotted", color: "#a1a1aa" }, label: { show: !narrow, ...muted, position: "insideStartTop", formatter: (p) => p.name },
          data: shown.map((m) => ({ name: m.label, yAxis: m.target })) } },
      { name: "Projected", type: "line", data: path.map(day), symbol: "none", lineStyle: { width: 2, type: "dashed", color: accent }, itemStyle: { color: accent } },
      { name: "Milestones", type: "scatter", symbolSize: 9, itemStyle: { color: accent }, tooltip: { valueFormatter: full },
        label: { show: true, ...muted, color: "#27272a", position: "top", align: "right", distance: 6, offset: [-6, -4], padding: [2, 6], borderRadius: 4, backgroundColor: "rgba(255,255,255,.92)", formatter: (p) => p.data[2] },
        data: shown.filter((m) => m.month).map((m) => [m.month + "-01", m.target, m.label + " · " + m.years]) },
    ],
  });
  window.addEventListener("resize", () => { c.resize(); c.setOption({ series: [{ markLine: { label: { show: c.getWidth() >= 640 } } }] }); });
})();
