// Touch-Steuerung für Snake (ergänzt script.js, ohne dessen Logik zu ändern):
// setzt dieselbe globale Variable "direction" mit denselben Regeln wie die Tastatur.
(function () {
  const opposite = { LEFT: "RIGHT", RIGHT: "LEFT", UP: "DOWN", DOWN: "UP" };
  const turn = (dir) => { if (direction !== opposite[dir]) direction = dir; };

  document.querySelectorAll(".dpad [data-dir]").forEach((btn) =>
    btn.addEventListener("pointerdown", (e) => { e.preventDefault(); turn(btn.dataset.dir); }));

  // Wischen auf dem Spielfeld
  const canvas = document.getElementById("canvas");
  let start = null;
  canvas.addEventListener("touchstart", (e) => { const t = e.touches[0]; start = { x: t.clientX, y: t.clientY }; }, { passive: true });
  canvas.addEventListener("touchmove", (e) => e.preventDefault(), { passive: false });
  canvas.addEventListener("touchend", (e) => {
    if (!start) return;
    const t = e.changedTouches[0], dx = t.clientX - start.x, dy = t.clientY - start.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 20) turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "RIGHT" : "LEFT") : (dy > 0 ? "DOWN" : "UP"));
    start = null;
  });
})();
