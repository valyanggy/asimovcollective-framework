const skuCanvas = document.querySelector("#sku-flow");
const skuTooltip = document.querySelector("#sku-tooltip");
const skuTickerLabels = document.querySelector("#sku-ticker-labels");
const skuLineToggleButtons = document.querySelectorAll("[data-sku-line-mode]");

if (skuCanvas && skuTooltip) {
  const skuCtx = skuCanvas.getContext("2d");
  const tooltipCode = skuTooltip.querySelector(".sku-tooltip__code");
  const tooltipName = skuTooltip.querySelector(".sku-tooltip__name");
  const tooltipMeta = skuTooltip.querySelector(".sku-tooltip__meta");
  const skuDpr = Math.min(window.devicePixelRatio || 1, 2);
  const SKU_BASE_SPEED = 0.0045;
  const SKU_SPEED_VARIANCE = 0.014;
  const SKU_TRAFFIC_EASE_IN = 4.8;
  const SKU_TRAFFIC_EASE_OUT = 6.5;
  const SKU_TRAFFIC_SLOWDOWN = 0.82;
  const SKU_TRAFFIC_BUNCH_EASE = 7.5;
  const SKU_SECTION_X_OFFSET = -10;
  const SKU_SECTION_SCALE = 0.5;
  const SKU_TICKER_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-";

  const yarnViewBox = { width: 1480, height: 480, originX: 477.245, originY: 263.5 };
  const curveLaneDefs = [
    {
      color: "#465500",
      d: "M213.185 263.5H578.002C933.379 263.5 966.696 0.500002 1333.18 0.500002C1699.66 0.500002 1804.66 263.5 1917.33 263.5C2030 263.5 2135 263.5 2135 263.5",
    },
    {
      color: "#3E8BC4",
      d: "M212.25 263.5H577.245C932.795 263.5 966.128 74.5 1332.79 74.5C1699.45 74.5 1804.5 263.5 1917.23 263.5C2029.95 263.5 2135 263.5 2135 263.5",
    },
    {
      color: "#87C0EA",
      d: "M212.25 263.5H577.245C932.795 263.5 966.128 140.5 1332.79 140.5C1699.45 140.5 1804.5 263.5 1917.23 263.5C2029.95 263.5 2135 263.5 2135 263.5",
    },
    {
      color: "#C9E1F3",
      d: "M212.25 263.5H577.245C932.795 263.5 966.128 196.5 1332.79 196.5C1699.45 196.5 1804.5 263.5 1917.23 263.5C2029.95 263.5 2135 263.5 2135 263.5",
    },
    {
      color: "#C0D467",
      d: "M212.25 263.5H577.245C932.795 263.5 966.128 246.5 1332.79 246.5C1699.45 246.5 1804.5 263.5 1917.23 263.5C2029.95 263.5 2135 263.5 2135 263.5",
    },
    {
      color: "#F5C490",
      d: "M212.25 263.5H577.245C932.795 263.5 966.128 311.5 1332.79 311.5C1699.45 311.5 1804.5 263.5 1917.23 263.5C2029.95 263.5 2135 263.5 2135 263.5",
    },
    {
      color: "#C77B24",
      d: "M212.25 264.5H577.245C932.795 264.5 966.128 359.5 1332.79 359.5C1699.45 359.5 1804.5 264.5 1917.23 264.5C2029.95 264.5 2135 264.5 2135 264.5",
    },
    {
      color: "#E8A257",
      d: "M212.25 264.5H577.245C932.795 264.5 966.128 409.5 1332.79 409.5C1699.45 409.5 1804.5 264.5 1917.23 264.5C2029.95 264.5 2135 264.5 2135 264.5",
    },
    {
      color: "#F5C490",
      d: "M-413 264.5H577.245C932.795 264.5 966.128 479.5 1332.79 479.5C1699.45 479.5 1804.5 264.5 1917.23 264.5C2029.95 264.5 2135 264.5 2135 264.5",
    },
  ];
  const straightLaneDefs = [
    {
      color: "#465500",
      d: "M213.184 263.5H616L990 0.5C1356.48 0.5 1383.33 0.5 1496 0.5L2135 263.5",
    },
    {
      color: "#3E8BC4",
      d: "M212.25 263.5H618L990 75.8398C990 75.8398 1804.5 74.5 1917.23 74.5C2029.95 74.5 2135 263.5 2135 263.5",
    },
    {
      color: "#87C0EA",
      d: "M212.25 263.5H617L990 140.5C990 140.5 1804.5 140.5 1917.23 140.5C2029.95 140.5 2135 263.5 2135 263.5",
    },
    {
      color: "#C9E1F3",
      d: "M212.25 263.5L617 263.5L992 196.5H1917.23C2029.95 196.5 2135 263.5 2135 263.5",
    },
    {
      color: "#C0D467",
      d: "M212 263.5H616C971.597 263.5 965.976 264.5 1332.69 264.5C1699.39 264.5 1810.26 226.5 1923 226.5C2035.74 226.5 2135 479.5 2135 479.5",
    },
    {
      color: "#F5C490",
      d: "M212.25 263.5L619 263.5L990 311.5C990 311.5 1804.5 311.5 1917.23 311.5C2029.95 311.5 2135 311.5 2135 311.5",
    },
    {
      color: "#C77B24",
      d: "M212.25 264.5H618L989 359.5C1355.66 359.5 1810.5 359.5 1923.23 359.5C2035.95 359.5 2141 359.5 2141 359.5",
    },
    {
      color: "#E8A257",
      d: "M212.25 264.5H617L991 406.5C1357.66 406.5 1804.5 406.5 1917.23 406.5C2029.95 406.5 2135 406.5 2135 406.5",
    },
    {
      color: "#F5C490",
      d: "M-413 264.5H621L990 479.5C1356.66 479.5 1804.5 479.5 1917.23 479.5C2029.95 479.5 2135 479.5 2135 479.5",
    },
  ];

  const skuBases = [
    ["APR-HDY-0017-NVY-L", "Zip Hoodie / Navy / Large", "Reorder ready / 812 units"],
    ["APR-KNT-0421-MOS-M", "Rib Crew / Moss / Medium", "Whole-garment knit / 430 units"],
    ["APR-CRD-0188-INK-S", "Cropped Cardigan / Ink / Small", "Linked panel route / 96 units"],
    ["APR-PNT-0309-CLY-XL", "Wide Pant / Clay / XL", "Elastic waist run / 215 units"],
    ["APR-TNK-0112-ICE-XS", "Fine Tank / Ice / XS", "Light gauge / 640 units"],
    ["APR-VST-0264-RED-M", "Utility Vest / Red / Medium", "Pocket trim queued / 74 units"],
    ["APR-SWT-0745-OAT-L", "Merino Sweat / Oat / Large", "Fiber blend approved / 388 units"],
    ["APR-DRS-0506-BLK-S", "Column Dress / Black / Small", "Finish pack locked / 122 units"],
    ["APR-SCR-0084-PIN-OS", "Soft Scarf / Pine / One Size", "Accessory batch / 560 units"],
    ["APR-TEE-0662-WHT-M", "Compact Tee / White / Medium", "Core replenishment / 980 units"],
    ["APR-PLV-0973-SKY-L", "Half Zip Pullover / Sky / Large", "Collar update applied / 341 units"],
    ["APR-SKT-0140-ALM-S", "Pleated Skirt / Almond / Small", "Size curve balanced / 184 units"],
  ];
  const tickerSkuCodes = [
    ...skuBases.map((sku) => sku[0]),
    "APR-TEE-0662-WHT-M",
    "APR-HDY-0017-NVY-L",
    "APR-SWT-CRW-NVY-M",
    "APR-BLT-LTH-OLV-L",
    "ACC-BLT-LTH-BLU-M",
    "FTW-SNK-RUN-WHT-42",
    "APR-TNK-RIB-ICE-XS",
    "APR-PLV-HZP-SKY-L",
    "APR-SCR-FNE-PIN-OS",
    "APR-DRS-COL-BLK-S",
  ];

  const dots = [];
  const pointer = { x: 0, y: 0, active: false };
  let heroWidth = 0;
  let heroHeight = 0;
  let sourcePoint = { x: 0, y: 0 };
  let yarnScale = 1;
  let yarnOffset = { x: 0, y: 0 };
  let hoveredDot = null;
  let lastTime = performance.now();
  const requestedLineMode = new URLSearchParams(window.location.search).get("line");
  const initialLineMode = requestedLineMode === "straight" || requestedLineMode === "ticker" ? requestedLineMode : "curve";
  let activeLineMode = initialLineMode;
  let activeLaneDefs = activeLineMode === "curve" ? curveLaneDefs : straightLaneDefs;
  let tickerStates = [];

  const pathSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  pathSvg.setAttribute("width", "0");
  pathSvg.setAttribute("height", "0");
  pathSvg.setAttribute("aria-hidden", "true");
  pathSvg.style.cssText = "position:absolute;left:-9999px;top:-9999px;overflow:hidden;";

  [...curveLaneDefs, ...straightLaneDefs].forEach((lane) => {
    lane.path2d = new Path2D(lane.d);
    lane.pathElement = document.createElementNS("http://www.w3.org/2000/svg", "path");
    lane.pathElement.setAttribute("d", lane.d);
    pathSvg.appendChild(lane.pathElement);
  });

  document.body.appendChild(pathSvg);

  [...curveLaneDefs, ...straightLaneDefs].forEach((lane) => {
    const length = lane.pathElement.getTotalLength();
    let branchLength = 0;
    for (let distance = 0; distance <= length; distance += 2) {
      const point = lane.pathElement.getPointAtLength(distance);
      if (point.x >= yarnViewBox.originX) {
        branchLength = distance;
        break;
      }
    }
    lane.branchLength = branchLength;
    lane.pathLength = length;
  });

  function makeDots() {
    dots.length = 0;
    activeLaneDefs.forEach((lane, laneIndex) => {
      const count = laneIndex % 3 === 0 ? 7 : 6;
      for (let index = 0; index < count; index += 1) {
        const sku = skuBases[(laneIndex * 3 + index) % skuBases.length];
        dots.push({
          id: `${laneIndex}-${index}`,
          laneIndex,
          progress: index / count + Math.random() * 0.08,
          speed: SKU_BASE_SPEED + Math.random() * SKU_SPEED_VARIANCE,
          radius: 3.4,
          trafficEase: 0,
          sku,
          x: 0,
          y: 0,
        });
      }
    });
  }

  function resizeHeroCanvas() {
    const rect = skuCanvas.getBoundingClientRect();
    heroWidth = Math.max(1, rect.width);
    heroHeight = Math.max(1, rect.height);
    skuCanvas.width = Math.round(heroWidth * skuDpr);
    skuCanvas.height = Math.round(heroHeight * skuDpr);
    skuCtx.setTransform(skuDpr, 0, 0, skuDpr, 0, 0);
    yarnScale = (heroHeight / yarnViewBox.height) * SKU_SECTION_SCALE;
    sourcePoint = {
      x: Math.max(26, heroWidth * 0.01) + SKU_SECTION_X_OFFSET,
      y: heroHeight * 0.5,
    };
    yarnOffset = {
      x: sourcePoint.x - yarnViewBox.originX * yarnScale,
      y: sourcePoint.y - yarnViewBox.originY * yarnScale,
    };
  }

  function getLanePoint(lane, progress) {
    const activeLength = lane.pathLength - lane.branchLength;
    const point = lane.pathElement.getPointAtLength(lane.branchLength + Math.max(0, Math.min(1, progress)) * activeLength);
    return {
      x: yarnOffset.x + point.x * yarnScale,
      y: yarnOffset.y + point.y * yarnScale,
    };
  }

  function getLanePointNearX(lane, targetX) {
    let closest = getLanePoint(lane, 0.72);
    let closestDistance = Math.abs(closest.x - targetX);
    for (let step = 0; step <= 54; step += 1) {
      const point = getLanePoint(lane, step / 54);
      const distance = Math.abs(point.x - targetX);
      if (distance < closestDistance) {
        closest = point;
        closestDistance = distance;
      }
    }
    return closest;
  }

  function drawLane(lane) {
    skuCtx.save();
    skuCtx.translate(yarnOffset.x, yarnOffset.y);
    skuCtx.scale(yarnScale, yarnScale);
    skuCtx.strokeStyle = lane.color;
    skuCtx.lineWidth = 1 / yarnScale;
    skuCtx.globalAlpha = 0.88;
    skuCtx.stroke(lane.path2d);
    skuCtx.restore();
  }

  function updateDots(delta) {
    const heldLane = hoveredDot ? hoveredDot.laneIndex : -1;
    dots.forEach((dot) => {
      const inTraffic = hoveredDot && dot.laneIndex === heldLane && dot.progress < hoveredDot.progress;
      const targetEase = inTraffic ? 1 : 0;
      const easeRate = inTraffic ? SKU_TRAFFIC_EASE_IN : SKU_TRAFFIC_EASE_OUT;
      dot.trafficEase += (targetEase - dot.trafficEase) * (1 - Math.exp(-easeRate * delta));

      if (hoveredDot?.id === dot.id) return;
      const speedScale = 1 - dot.trafficEase * SKU_TRAFFIC_SLOWDOWN;
      dot.progress += dot.speed * delta * speedScale;
      if (dot.progress > 1.08) {
        dot.progress = -0.1 - Math.random() * 0.18;
        dot.trafficEase = 0;
      }
    });

    if (hoveredDot) {
      const sameLane = dots
        .filter((dot) => dot.laneIndex === hoveredDot.laneIndex && dot.id !== hoveredDot.id && dot.progress < hoveredDot.progress)
        .sort((a, b) => b.progress - a.progress);

      sameLane.forEach((dot, index) => {
        const cap = hoveredDot.progress - 0.023 * (index + 1);
        if (dot.progress > cap) {
          dot.progress += (cap - dot.progress) * (1 - Math.exp(-SKU_TRAFFIC_BUNCH_EASE * delta));
        }
      });
    }

    dots.forEach((dot) => {
      const lane = activeLaneDefs[dot.laneIndex];
      const point = getLanePoint(lane, dot.progress);
      dot.x = point.x;
      dot.y = point.y;
    });
  }

  function findHoveredDot() {
    if (!pointer.active) return null;
    let nearest = null;
    let nearestDistance = 15;
    dots.forEach((dot) => {
      if (dot.progress < 0 || dot.progress > 1) return;
      const distance = Math.hypot(pointer.x - dot.x, pointer.y - dot.y);
      if (distance < nearestDistance) {
        nearest = dot;
        nearestDistance = distance;
      }
    });
    return nearest;
  }

  function syncTooltip() {
    if (!hoveredDot || activeLineMode === "ticker") {
      skuTooltip.hidden = true;
      return;
    }

    const [code, name, meta] = hoveredDot.sku;
    const tooltipX = Math.min(Math.max(hoveredDot.x, 140), heroWidth - 150);
    const tooltipY = Math.max(72, hoveredDot.y - 86);

    tooltipCode.textContent = code;
    tooltipName.textContent = name;
    tooltipMeta.textContent = meta;
    skuTooltip.style.left = `${tooltipX}px`;
    skuTooltip.style.top = `${tooltipY}px`;
    skuTooltip.style.setProperty("--leader-height", `${Math.max(34, Math.abs(hoveredDot.y - tooltipY) - 16)}px`);
    skuTooltip.hidden = false;
  }

  function getRandomTickerCode() {
    return tickerSkuCodes[Math.floor(Math.random() * tickerSkuCodes.length)];
  }

  function getRandomTickerCharacter() {
    return SKU_TICKER_ALPHABET[Math.floor(Math.random() * SKU_TICKER_ALPHABET.length)];
  }

  function buildTickerDisplay(state, now) {
    const duration = state.endTime - state.startTime;
    const progress = duration <= 0 ? 1 : Math.min(1, (now - state.startTime) / duration);
    const revealCount = Math.floor(progress * state.target.length);
    let output = "";
    for (let index = 0; index < state.target.length; index += 1) {
      if (index < revealCount) {
        output += state.target[index];
      } else if (state.target[index] === "-") {
        output += "-";
      } else {
        output += getRandomTickerCharacter();
      }
    }
    return output;
  }

  function createTickerLabels() {
    if (!skuTickerLabels) return;
    skuTickerLabels.replaceChildren();
    tickerStates = activeLaneDefs.map((lane, index) => {
      const label = document.createElement("span");
      label.className = "sku-ticker-label";
      skuTickerLabels.appendChild(label);
      const target = tickerSkuCodes[index % tickerSkuCodes.length];
      return {
        label,
        target,
        startTime: performance.now(),
        endTime: performance.now() + 1200 + index * 55,
        nextChange: performance.now() + 2400 + index * 180,
      };
    });
  }

  function updateTickerLabels(now) {
    if (!skuTickerLabels) return;
    const isTicker = activeLineMode === "ticker";
    skuTickerLabels.toggleAttribute("hidden", !isTicker);
    if (!isTicker) return;
    if (tickerStates.length !== activeLaneDefs.length) {
      createTickerLabels();
    }

    const labelX = Math.max(110, heroWidth - 220);
    tickerStates.forEach((state, index) => {
      if (now > state.nextChange) {
        state.target = getRandomTickerCode();
        state.startTime = now;
        state.endTime = now + 900 + Math.random() * 420;
        state.nextChange = now + 1450 + Math.random() * 1900;
      }

      const lane = activeLaneDefs[index];
      const point = getLanePointNearX(lane, labelX - 16);
      state.label.textContent = buildTickerDisplay(state, now);
      state.label.style.left = `${labelX}px`;
      state.label.style.top = `${point.y}px`;
    });
  }

  function renderHeroStill() {
    skuCtx.clearRect(0, 0, heroWidth, heroHeight);
    dots.forEach((dot) => {
      const lane = activeLaneDefs[dot.laneIndex];
      const point = getLanePoint(lane, dot.progress);
      dot.x = point.x;
      dot.y = point.y;
    });
    activeLaneDefs.forEach(drawLane);
    drawDots();
  }

  function drawDots() {
    dots.forEach((dot) => {
      if (dot.progress < 0 || dot.progress > 1) return;
      const isHovered = hoveredDot?.id === dot.id;
      const sameLaneHeld = hoveredDot && dot.laneIndex === hoveredDot.laneIndex && dot.progress < hoveredDot.progress;
      skuCtx.beginPath();
      skuCtx.arc(dot.x, dot.y, isHovered ? dot.radius + 1.1 : dot.radius, 0, Math.PI * 2);
      skuCtx.fillStyle = isHovered || sameLaneHeld ? "#050505" : "#070706";
      skuCtx.globalAlpha = isHovered ? 1 : sameLaneHeld ? 0.92 : 0.98;
      skuCtx.fill();
      skuCtx.globalAlpha = 1;
    });
  }

  function drawFrame(now) {
    const delta = Math.min(0.04, (now - lastTime) / 1000);
    lastTime = now;

    skuCtx.clearRect(0, 0, heroWidth, heroHeight);
    activeLaneDefs.forEach(drawLane);
    hoveredDot = findHoveredDot() ?? hoveredDot;
    if (!pointer.active || (hoveredDot && Math.hypot(pointer.x - hoveredDot.x, pointer.y - hoveredDot.y) > 22)) {
      hoveredDot = findHoveredDot();
    }
    updateDots(delta);
    drawDots();
    syncTooltip();
    updateTickerLabels(now);
    window.requestAnimationFrame(drawFrame);
  }

  function setLineMode(mode) {
    if (mode !== "curve" && mode !== "straight" && mode !== "ticker") return;
    activeLineMode = mode;
    activeLaneDefs = activeLineMode === "curve" ? curveLaneDefs : straightLaneDefs;
    hoveredDot = null;
    skuTooltip.hidden = true;
    skuLineToggleButtons.forEach((button) => {
      const isActive = button.dataset.skuLineMode === activeLineMode;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
    createTickerLabels();
    updateTickerLabels(performance.now());
    updateDots(0);
    renderHeroStill();
  }

  skuCanvas.addEventListener("pointermove", (event) => {
    const rect = skuCanvas.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.active = true;
  });

  skuCanvas.addEventListener("pointerleave", () => {
    pointer.active = false;
    hoveredDot = null;
  });

  window.addEventListener("resize", resizeHeroCanvas);
  skuLineToggleButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.skuLineMode === activeLineMode));
    button.addEventListener("click", () => {
      setLineMode(button.dataset.skuLineMode);
    });
  });

  makeDots();
  resizeHeroCanvas();
  setLineMode(activeLineMode);
  window.requestAnimationFrame(drawFrame);
}
