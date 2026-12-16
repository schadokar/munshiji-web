// The drawer is filled by htmx; this opens and closes it, keeps keyboard focus inside while it is
// open, gives focus back to what opened it, and handles the catalogue picks.
(function () {
  let opener = null;
  let requester = null; // the element whose request opened or reloaded the drawer
  let typing = ""; // the field the user was in when the drawer reloaded itself
  const drawer = () => document.getElementById("drawer");
  const isOpen = () => document.body.classList.contains("open");
  const focusables = () =>
    [...drawer().querySelectorAll('a[href], button:not([disabled]), input:not([type=hidden]):not([disabled]), select:not([disabled]), textarea:not([disabled]), summary')];

  function open() {
    const first = !isOpen();
    if (first) opener = requester || document.activeElement; // Safari does not focus a button on click
    document.body.classList.add("open");
    const again = typing && drawer().querySelector('[name="' + CSS.escape(typing) + '"]');
    const items = focusables();
    (again || items.find((e) => e.matches("input, select, textarea")) || items[0])?.focus();
    typing = "";
  }
  function close() {
    document.body.classList.remove("open");
    document.getElementById("drawer-body").innerHTML = "";
    if (opener && document.contains(opener)) opener.focus();
    opener = null;
  }

  document.body.addEventListener("htmx:beforeRequest", (e) => { if (!isOpen()) requester = e.detail.elt; });
  document.body.addEventListener("htmx:beforeSwap", (e) => {
    if (e.target.id === "drawer-body" && isOpen() && drawer().contains(document.activeElement)) typing = document.activeElement.name || "";
  });
  // after settle, not after swap: by then htmx has wired the new fields, so the drawer is only "open" once it works
  document.body.addEventListener("htmx:afterSettle", (e) => { if (e.target.id === "drawer-body" && e.target.innerHTML.trim()) open(); });

  document.addEventListener("keydown", (e) => {
    if (!isOpen()) return;
    if (e.key === "Escape") { close(); return; }
    if (e.key !== "Tab") return;
    const items = focusables();
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (!drawer().contains(document.activeElement)) { first.focus(); e.preventDefault(); }
    else if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
    else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
    // Safari's Tab skips buttons, so "last" may never be reached: if focus left anyway, bring it back
    else setTimeout(() => { if (isOpen() && !drawer().contains(document.activeElement)) (e.shiftKey ? last : first).focus(); });
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-close]") || e.target.id === "scrim") close();

    const li = e.target.closest("#catres li[data-id]");
    if (li) {
      document.getElementById("name").value = li.dataset.name;
      document.getElementById("catalogue_id").value = li.dataset.id;
      document.getElementById("q").value = li.dataset.name;
      document.getElementById("catres").innerHTML = "";
      const p = document.getElementById("picked");
      p.hidden = false;
      p.textContent = "✓ Linked to the catalogue";
    }
    if (e.target.id === "typeit") {
      document.getElementById("catalogue_id").value = "";
      document.getElementById("catres").innerHTML = "";
      document.getElementById("q").value = "";
      const p = document.getElementById("picked");
      p.hidden = false;
      p.textContent = "Typed by hand: the account will show an “unlinked” badge.";
      document.getElementById("name").focus();
    }
  });
  // once the bank's EMI is typed, the formula stops overwriting it
  document.addEventListener("input", (e) => { if (e.target.id === "emi") document.getElementById("emi_touched").value = "1"; });
})();
