// Date and month picker (D-066) for <input data-pick="date|month">. One popup, shared by every field.
// Delegated on document, so fields that htmx swaps in later work too.
(function () {
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`; // m is 0-based
  let pop = null, input = null, mode = "", cur = null; // cur = the highlighted day {y, m, d} (d = 1 in month mode)

  const parse = (s) => {
    const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(s.trim());
    return m ? { y: +m[1], m: +m[2] - 1, d: +(m[3] || 1) } : null;
  };
  const shift = (c, dy, dm, dd) => {
    const t = new Date(Date.UTC(c.y + dy, c.m + dm, c.d + dd));
    return { y: t.getUTCFullYear(), m: t.getUTCMonth(), d: t.getUTCDate() };
  };

  function el(tag, props, ...kids) {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids);
    return e;
  }
  const btn = (text, label, cls, v) => {
    const b = el("button", { type: "button", textContent: text, className: cls });
    b.setAttribute("aria-label", label);
    if (v !== undefined) b.dataset.v = v;
    return b;
  };

  function render(focus) {
    const chosen = parse(input.value);
    const now = new Date();
    const today = { y: now.getFullYear(), m: now.getMonth(), d: now.getDate() };
    const date = mode === "date";
    const head = el("div", { className: "dp-head" },
      btn("‹", date ? "Previous month" : "Previous year", "dp-nav", "prev"),
      el("span", { className: "dp-title", textContent: date ? `${MONTHS[cur.m].slice(0, 3)} ${cur.y}` : cur.y }),
      btn("›", date ? "Next month" : "Next year", "dp-nav", "next"));
    const grid = el("div", { className: date ? "dp-grid" : "dp-grid dp-months" });
    const cell = (text, label, v, cls, sel, isCur) => {
      const b = btn(text, label, "dp-cell " + cls, v);
      b.tabIndex = isCur ? 0 : -1;
      if (sel) b.setAttribute("aria-selected", "true");
      grid.append(b);
    };
    if (date) {
      "Mo Tu We Th Fr Sa Su".split(" ").forEach((d) => grid.append(el("span", { className: "dp-dow", textContent: d })));
      const lead = (new Date(Date.UTC(cur.y, cur.m, 1)).getUTCDay() + 6) % 7; // Monday first
      for (let i = 0; i < 42; i++) {
        const c = shift({ y: cur.y, m: cur.m, d: 1 }, 0, 0, i - lead);
        cell(c.d, `${c.d} ${MONTHS[c.m]} ${c.y}`, iso(c.y, c.m, c.d),
          (c.m !== cur.m ? "dp-out " : "") + (c.y === today.y && c.m === today.m && c.d === today.d ? "dp-today" : ""),
          chosen && chosen.y === c.y && chosen.m === c.m && chosen.d === c.d, c.m === cur.m && c.d === cur.d);
      }
    } else {
      MONTHS.forEach((name, m) =>
        cell(name.slice(0, 3), `${name} ${cur.y}`, `${cur.y}-${pad(m + 1)}`, cur.y === today.y && m === today.m ? "dp-today" : "",
          chosen && chosen.y === cur.y && chosen.m === m, cur.m === m));
    }
    pop.replaceChildren(head, grid);
    if (focus) pop.querySelector('[tabindex="0"]').focus({ preventScroll: true });
  }

  function place() {
    const r = input.getBoundingClientRect();
    const h = pop.offsetHeight;
    pop.style.left = Math.max(4, Math.min(r.left, innerWidth - pop.offsetWidth - 4)) + "px";
    pop.style.top = (r.bottom + 6 + h > innerHeight && r.top - 6 - h > 0 ? r.top - 6 - h : r.bottom + 6) + "px";
  }

  function open(field, focus) {
    if (input === field) return focus && pop.querySelector('[tabindex="0"]').focus({ preventScroll: true });
    close();
    input = field;
    mode = field.dataset.pick;
    const now = new Date();
    cur = parse(field.value) || { y: now.getFullYear(), m: now.getMonth(), d: now.getDate() };
    pop = el("div", { className: "datepick" });
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", mode === "date" ? "Choose a date" : "Choose a month");
    document.body.append(pop);
    render(focus);
    place();
  }

  function close(refocus) {
    if (!pop) return;
    const f = input;
    pop.remove();
    pop = input = null;
    if (refocus) f.focus();
  }

  function pick(v) {
    const f = input;
    f.value = v;
    close(true);
    f.dispatchEvent(new Event("input", { bubbles: true }));
    f.dispatchEvent(new Event("change", { bubbles: true }));
  }

  // moves the highlight; the view follows it into another month or year
  function move(dy, dm, dd) {
    if (mode === "month" || dy || dm) { // a month or year step keeps the day, cut to the new month's length
      const t = new Date(Date.UTC(cur.y + dy, cur.m + dm, 1));
      const last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
      cur = { y: t.getUTCFullYear(), m: t.getUTCMonth(), d: Math.min(cur.d, last) };
    } else cur = shift(cur, 0, 0, dd);
    render(true);
  }

  document.addEventListener("click", (e) => {
    const f = e.target.closest?.("[data-pick]");
    if (f) return open(f, false);
    const b = pop && e.target.closest(".datepick button");
    if (b) return b.dataset.v === "prev" || b.dataset.v === "next" ? move(...(mode === "date" ? [0, b.dataset.v === "next" ? 1 : -1, 0] : [b.dataset.v === "next" ? 1 : -1, 0, 0])) : pick(b.dataset.v);
    if (pop && !pop.contains(e.target)) close();
  });

  document.addEventListener("keydown", (e) => {
    const f = e.target.closest?.("[data-pick]");
    if (f && e.key === "ArrowDown") { e.preventDefault(); return open(f, true); }
    if (!pop) return;
    if (e.key === "Tab") return close(!!e.target.closest(".datepick")); // focus goes back to the field, then Tab moves on
    if (e.key === "Escape") { e.stopPropagation(); e.preventDefault(); return close(true); }
    if (!e.target.closest(".datepick")) return;
    const date = mode === "date";
    const keys = {
      ArrowLeft: date ? [0, 0, -1] : [0, -1, 0], ArrowRight: date ? [0, 0, 1] : [0, 1, 0],
      ArrowUp: date ? [0, 0, -7] : [0, -3, 0], ArrowDown: date ? [0, 0, 7] : [0, 3, 0],
      PageUp: date ? [0, -1, 0] : [-1, 0, 0], PageDown: date ? [0, 1, 0] : [1, 0, 0],
    };
    if (keys[e.key]) { e.preventDefault(); move(...keys[e.key]); }
  }, true);

  addEventListener("resize", () => close());
  document.addEventListener("scroll", (e) => { if (pop && !pop.contains(e.target)) close(); }, true);
})();
