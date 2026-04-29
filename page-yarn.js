(() => {
  const app = document.querySelector(".app");
  const hero = document.querySelector(".manufacturing-hero");
  const demand = document.querySelector("#demand-production");
  const intro = document.querySelector(".demand-production__intro");
  const yarnSvg = document.querySelector(".page-yarn");
  const yarnPath = document.querySelector("#page-yarn-path");

  if (!app || !hero || !demand || !intro || !yarnSvg || !yarnPath) {
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let pathLength = 1;
  let ticking = false;

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function getAppY(element) {
    return element.getBoundingClientRect().top - app.getBoundingClientRect().top;
  }

  function buildPath() {
    const width = app.clientWidth;
    const height = Math.max(app.scrollHeight, window.innerHeight);
    const demandTop = getAppY(demand);
    const demandIntroTop = getAppY(intro);
    const borderX = intro.getBoundingClientRect().left - app.getBoundingClientRect().left;
    const entryY = demandIntroTop - clamp(window.innerHeight * 0.08, 44, 92);
    const railStartY = demandIntroTop;
    const railEndY = demandTop + demand.offsetHeight;

    yarnSvg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    yarnSvg.style.height = `${height}px`;

    yarnPath.setAttribute(
      "d",
      [
        `M ${-44} ${entryY}`,
        `C ${borderX * 0.34} ${entryY}, ${borderX - 38} ${railStartY - 28}, ${borderX} ${railStartY}`,
        `L ${borderX} ${railEndY}`,
      ].join(" ")
    );

    pathLength = yarnPath.getTotalLength();
    yarnPath.style.strokeDasharray = `${pathLength}`;
    updateProgress();
  }

  function updateProgress() {
    const demandRect = demand.getBoundingClientRect();
    const heroRect = hero.getBoundingClientRect();
    const scrollStart = window.innerHeight * 0.62;
    const scrollEnd = window.innerHeight * 0.12;
    const raw = (scrollStart - demandRect.top) / (scrollStart - scrollEnd);
    const progress = prefersReducedMotion.matches ? 1 : clamp(raw, 0, 1);
    const eased = progress * progress * (3 - 2 * progress);
    const heroExit = clamp((window.innerHeight - heroRect.bottom) / window.innerHeight, 0, 0.22);

    yarnPath.style.opacity = `${clamp(eased + heroExit, 0, 1)}`;
    yarnPath.style.strokeDashoffset = `${pathLength * (1 - eased)}`;
    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateProgress);
    }
  }

  window.addEventListener("resize", buildPath);
  window.addEventListener("scroll", requestUpdate, { passive: true });
  prefersReducedMotion.addEventListener("change", requestUpdate);

  buildPath();
})();
