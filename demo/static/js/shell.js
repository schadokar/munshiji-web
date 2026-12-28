// Sidebar toggle. Loaded in <head> without defer so the saved state applies before first paint.
// Wide screens: the sidebar collapses to an icon rail (remembered). Narrow: the menu is hidden until opened.
(function () {
  const root = document.documentElement;
  if (localStorage.getItem("munshiji.nav") === "1") root.classList.add("collapsed");
  const narrowNow = () => matchMedia("(max-width:1023px)").matches;
  document.addEventListener("DOMContentLoaded", () => {
    const b = document.querySelector("[data-testid=nav-toggle]");
    if (b) b.setAttribute("aria-expanded", narrowNow() ? root.classList.contains("nav-open") : !root.classList.contains("collapsed"));
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-testid=nav-toggle]");
    if (!b) return;
    const narrow = narrowNow();
    const on = root.classList.toggle(narrow ? "nav-open" : "collapsed");
    b.setAttribute("aria-expanded", narrow ? on : !on);
    if (!narrow) localStorage.setItem("munshiji.nav", on ? "1" : "0");
  });
  // A select[data-nav] opens the URL in its value.
  document.addEventListener("change", (e) => { if (e.target.matches("select[data-nav]")) location = e.target.value; });
  // Phones: menus are bottom sheets; a tap on the scrim (the details itself) or outside closes them.
  document.addEventListener("click", (e) => {
    if (!matchMedia("(max-width:640px)").matches) return;
    document.querySelectorAll("details.dd[open],details.more[open]").forEach((d) => { if (e.target === d || !d.contains(e.target)) d.open = false; });
  });
})();
