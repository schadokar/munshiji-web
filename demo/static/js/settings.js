// Restore stays disabled until RESTORE is typed (the server checks it again).
document.addEventListener("input", (e) => {
  if (!e.target.matches("[data-confirm]")) return;
  document.querySelector('[data-testid="restore"]').disabled = e.target.value !== e.target.dataset.confirm;
});
