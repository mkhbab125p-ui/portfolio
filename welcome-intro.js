/* Double-gate intro: loading UI clears first, then the doors open. */
(() => {
  const intro = document.getElementById("welcome-intro");
  if (!intro) return;

  const bar = intro.querySelector(".intro-loader span");
  const percent = document.getElementById("gate-progress");
  const reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duration = reducedMotion ? 700 : 5200;
  const start = performance.now();
  let opened = false;

  document.body.classList.add("intro-active");

  function update(now) {
    if (opened) return;
    const progress = Math.min(100, ((now - start) / duration) * 100);
    if (bar) bar.style.width = progress.toFixed(1) + "%";
    if (percent) percent.textContent = Math.floor(progress) + "%";

    if (progress < 100) {
      requestAnimationFrame(update);
      return;
    }

    opened = true;
    if (percent) percent.textContent = "100%";

    // Step 1: remove the loading text, bar and gate decorations from view.
    intro.classList.add("loading-cleared");

    // Step 2: once the loading layer has faded away, open the two gate halves.
    window.setTimeout(() => {
      intro.classList.add("gate-opening");
      window.setTimeout(() => {
        intro.classList.add("is-leaving");
        document.body.classList.remove("intro-active");
        window.setTimeout(() => intro.remove(), reducedMotion ? 50 : 1100);
      }, reducedMotion ? 80 : 1950);
    }, reducedMotion ? 80 : 700);
  }

  requestAnimationFrame(update);
})();
