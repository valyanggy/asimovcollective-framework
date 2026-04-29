(() => {
  const section = document.querySelector("#gradient-scroll-story");
  const field = section?.querySelector(".gradient-scroll-story__field");
  const copy = section?.querySelector(".gradient-scroll-story__copy");
  const next = section?.querySelector(".gradient-scroll-story__next");

  if (!section || !field || !copy || !next) {
    return;
  }

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const mix = (start, end, amount) => start + (end - start) * amount;
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const state = {
    current: 0,
    target: 0,
    raf: 0,
  };

  function apply(progress, rawProgress) {
    const blueTranslateY = mix(0, -10, progress);
    const blueScaleX = mix(1.08, 0.98, progress);
    const blueScaleY = mix(1.34, 0.92, progress);
    const blueBlur = mix(10, 18, progress);
    const darkTranslateY = mix(0, -18, progress);
    const darkScaleX = mix(1.08, 1.16, progress);
    const darkScaleY = mix(1.02, 0.78, progress);
    const darkBlur = mix(12, 20, progress);
    const waistTranslateY = mix(0, -14, progress);
    const waistScaleX = mix(1.04, 0.74, progress);
    const waistScaleY = mix(1.18, 0.58, progress);
    const waistOpacity = mix(0.16, 0.42, progress);
    const fieldScaleY = mix(1.08, 0.96, progress);
    const fieldTranslateY = mix(0, -4, progress);
    const copyOpacity = clamp((rawProgress - 0.42) / 0.22, 0, 1);
    const nextOpacity = clamp((rawProgress - 0.76) / 0.18, 0, 1);

    field.style.setProperty("--gradient-blue-translate-y", `${blueTranslateY.toFixed(1)}vh`);
    field.style.setProperty("--gradient-blue-scale-x", blueScaleX.toFixed(3));
    field.style.setProperty("--gradient-blue-scale-y", blueScaleY.toFixed(3));
    field.style.setProperty("--gradient-blue-blur", `${blueBlur.toFixed(1)}px`);
    field.style.setProperty("--gradient-dark-translate-y", `${darkTranslateY.toFixed(1)}vh`);
    field.style.setProperty("--gradient-dark-scale-x", darkScaleX.toFixed(3));
    field.style.setProperty("--gradient-dark-scale-y", darkScaleY.toFixed(3));
    field.style.setProperty("--gradient-dark-blur", `${darkBlur.toFixed(1)}px`);
    field.style.setProperty("--gradient-waist-translate-y", `${waistTranslateY.toFixed(1)}vh`);
    field.style.setProperty("--gradient-waist-scale-x", waistScaleX.toFixed(3));
    field.style.setProperty("--gradient-waist-scale-y", waistScaleY.toFixed(3));
    field.style.setProperty("--gradient-waist-opacity", waistOpacity.toFixed(3));
    field.style.setProperty("--gradient-stretch-y", fieldScaleY.toFixed(3));
    field.style.setProperty("--gradient-translate-y", `${fieldTranslateY.toFixed(1)}vh`);
    copy.style.setProperty("--copy-opacity", copyOpacity.toFixed(3));
    next.style.setProperty("--next-opacity", nextOpacity.toFixed(3));
  }

  function tick() {
    const delta = state.target - state.current;
    state.current += delta * 0.12;

    if (Math.abs(delta) < 0.001) {
      state.current = state.target;
    } else {
      state.raf = window.requestAnimationFrame(tick);
    }

    apply(ease(state.current), state.current);
  }

  function updateTarget() {
    const rect = section.getBoundingClientRect();
    const travel = Math.max(1, rect.height - window.innerHeight);
    state.target = clamp(-rect.top / travel, 0, 1);

    if (!state.raf) {
      state.raf = window.requestAnimationFrame(() => {
        state.raf = 0;
        tick();
      });
    }
  }

  apply(0, 0);
  updateTarget();
  window.addEventListener("scroll", updateTarget, { passive: true });
  window.addEventListener("resize", updateTarget);
})();
