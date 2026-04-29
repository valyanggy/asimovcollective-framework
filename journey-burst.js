(() => {
  const trigger = document.querySelector("#journey-demand-trigger");
  const burstLayer = document.querySelector("#journey-burst-layer");

  if (!trigger || !burstLayer) return;

  let burstCount = 0;

  function createToast(triggerRect, layerRect, options) {
    const toast = document.createElement("div");
    const image = document.createElement("img");

    toast.className = "journey-burst-toast";
    image.className = "journey-burst-toast__image";
    image.src = "./journey-orderplaced.png";
    image.alt = "Order Placed!";

    toast.style.left = `${triggerRect.left - layerRect.left + triggerRect.width * 0.5}px`;
    toast.style.top = `${triggerRect.top - layerRect.top + triggerRect.height * 0.5}px`;
    toast.style.setProperty("--burst-delay", `${options.delay}ms`);
    toast.style.setProperty("--burst-duration", `${options.duration}ms`);
    toast.style.setProperty("--burst-x", `${options.offsetX}px`);
    toast.style.setProperty("--burst-y", `${options.offsetY}px`);
    toast.style.setProperty("--burst-drift-x", `${options.driftX}px`);
    toast.style.setProperty("--burst-drift-y", `${options.driftY}px`);
    toast.style.setProperty("--burst-start-scale", `${options.startScale}`);
    toast.style.setProperty("--burst-peak-scale", `${options.peakScale}`);
    toast.style.setProperty("--burst-end-scale", `${options.endScale}`);

    toast.append(image);
    burstLayer.appendChild(toast);

    toast.addEventListener(
      "animationend",
      () => {
        toast.remove();
      },
      { once: true }
    );
  }

  function spawnBurst() {
    const triggerRect = trigger.getBoundingClientRect();
    const layerRect = burstLayer.getBoundingClientRect();
    const burstPatterns = [
      { delay: 0, duration: 980, offsetX: -18, offsetY: 2, driftX: -42, driftY: -14, startScale: 0.62, peakScale: 0.98, endScale: 0.9 },
      { delay: 55, duration: 1120, offsetX: 10, offsetY: -10, driftX: 18, driftY: -38, startScale: 0.74, peakScale: 1.02, endScale: 0.92 },
      { delay: 110, duration: 1020, offsetX: -2, offsetY: 12, driftX: 38, driftY: -18, startScale: 0.68, peakScale: 0.96, endScale: 0.88 },
      { delay: 160, duration: 1180, offsetX: 26, offsetY: -4, driftX: -12, driftY: -52, startScale: 0.7, peakScale: 1.05, endScale: 0.94 },
      { delay: 220, duration: 960, offsetX: -28, offsetY: 10, driftX: 54, driftY: -12, startScale: 0.58, peakScale: 0.92, endScale: 0.86 },
    ];

    burstPatterns.forEach((pattern, index) => {
      const cycleOffset = ((burstCount + index) % 3) * 8 - 8;
      createToast(triggerRect, layerRect, {
        ...pattern,
        offsetX: pattern.offsetX + cycleOffset,
      });
    });

    burstCount += 1;
  }

  trigger.addEventListener("click", spawnBurst);
})();
