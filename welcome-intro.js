
/* Cinematic welcome intro: automatically reveals the existing portfolio. */
(() => {
  const intro = document.getElementById("welcome-intro");
  if (!intro) return;

  const reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duration = reducedMotion ? 350 : 4600;
  let finished = false;

  document.body.classList.add("intro-active");

  const revealPortfolio = () => {
    if (finished) return;
    finished = true;
    intro.classList.add("is-leaving");
    document.body.classList.remove("intro-active");
    window.setTimeout(() => intro.remove(), 1000);
  };

  window.setTimeout(revealPortfolio, duration);
})();
