const skuCanvas = document.querySelector("#sku-flow");
const skuDotsCanvas = document.querySelector("#sku-dots");
const skuTooltip = document.querySelector("#sku-tooltip");
const skuTickerLabels = document.querySelector("#sku-ticker-labels");
const skuLineToggleButtons = document.querySelectorAll("[data-sku-line-mode]");

if (skuCanvas && skuDotsCanvas && skuTooltip) {
  const skuCtx = skuCanvas.getContext("2d");
  const skuDotsCtx = skuDotsCanvas.getContext("2d");
  const tooltipCode = skuTooltip.querySelector(".sku-tooltip__code");
  const tooltipName = skuTooltip.querySelector(".sku-tooltip__name");
  const tooltipMeta = skuTooltip.querySelector(".sku-tooltip__meta");
  const skuDpr = Math.min(window.devicePixelRatio || 1, 2);
  const SKU_BASE_SPEED = 0.0045;
  const SKU_SPEED_VARIANCE = 0.014;
  const SKU_CODE_BASE_SPEED = 0.0292;
  const SKU_CODE_SPEED_VARIANCE = 0;
  const SKU_TRAFFIC_EASE_IN = 4.8;
  const SKU_TRAFFIC_EASE_OUT = 6.5;
  const SKU_TRAFFIC_SLOWDOWN = 0.82;
  const SKU_TRAFFIC_BUNCH_EASE = 7.5;
  const SKU_SECTION_X_OFFSET = -10;
  const SKU_SECTION_SCALE = 0.5;
  const SKU_TICKER_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-";
  const SKU_CODE_TICKER_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const SKU_CODE_SCRAMBLE_INTERVAL = 140;
  const SKU_CODE_ENABLE_SCRAMBLE = true;
  const SKU_CODE_MAX_SCRAMBLE_CYCLES = 3;
  const SKU_LANE_SHIMMER_SPEED = 0.0051;
  const SKU_LANE_SHIMMER_MIN = 0.2;
  const SKU_LANE_SHIMMER_MAX = 1;
  const SKU_TICKER_X_SHIFT = -50;

  const yarnViewBox = { width: 1480, height: 481, originX: 679.245, originY: 263.5 };
  const curveLaneDefs = [
    {
      color: "#465500",
      d: "M315.184 263.5H680.001C1035.38 263.5 1151 0.5 1356 0.5C1561 0.5 1941.66 0.5 2054.33 0.5C2167 0.5 2272 0.5 2272 0.5",
    },
    {
      color: "#3E8BC4",
      d: "M314.25 263.5H679.245C1034.8 263.5 1143 74.5 1360 74.5C1577 74.5 1906.5 68.5 2019.23 68.5C2131.95 68.5 2237 263.5 2237 263.5",
    },
    {
      color: "#87C0EA",
      d: "M314.25 263.5H679.245C1034.8 263.5 1110 140.5 1366 140.5C1622 140.5 1906.5 140.5 2019.23 140.5C2131.95 140.5 2237 263.5 2237 263.5",
    },
    {
      color: "#C9E1F3",
      d: "M314.25 263.5H679.245C1034.8 263.5 1068.13 196.5 1434.79 196.5C1801.45 196.5 1906.5 196.5 2019.23 196.5C2131.95 196.5 2237 263.5 2237 263.5",
    },
    {
      color: "#C0D467",
      d: "M314.25 263.5H679.245C1034.8 263.5 1068.13 246.5 1434.79 246.5C1801.45 246.5 1911.05 246.5 2023.78 246.5C2136.51 246.5 2237 263.5 2237 263.5",
    },
    {
      color: "#F5C490",
      d: "M314.25 263.5H679.245C1034.8 263.5 1068.13 311.5 1434.79 311.5C1801.45 311.5 1893.64 311.5 2006.36 311.5C2119.09 311.5 2237 263.5 2237 263.5",
    },
    {
      color: "#C77B24",
      d: "M314.25 264.5H679.245C1034.8 264.5 1068.13 359.5 1434.79 359.5C1801.45 359.5 1906.5 359.5 2019.23 359.5C2131.95 359.5 2237 264.5 2237 264.5",
    },
    {
      color: "#E8A257",
      d: "M314.25 264.5H679.245C1034.8 264.5 1132 409.5 1351 409.5C1570 409.5 1906.5 409.5 2019.23 409.5C2131.95 409.5 2237 264.5 2237 264.5",
    },
    {
      color: "#F5C490",
      d: "M-311 264.5H679.245C1034.8 264.5 1165 479.5 1344 479.5C1523 479.5 1906.5 480.5 2019.23 480.5C2131.95 480.5 2237 480.5 2237 480.5",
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
  const codeSkuParts = {
    seasons: ["FW24", "SS25", "PS24", "HO24", "FW25"],
    products: ["TSHIRT", "HOODIE", "SWEATER", "CARDIGAN", "TANK", "PANT", "SKIRT", "VEST"],
    colors: ["BLK", "WHT", "NVY", "OLV", "RED", "CRM", "SLT", "SKY"],
    sizes: ["XS", "S", "M", "L", "XL"],
  };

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
  const initialLineMode =
    requestedLineMode === "straight" || requestedLineMode === "ticker" || requestedLineMode === "code"
      ? requestedLineMode
      : "curve";
  let activeLineMode = initialLineMode;
  let activeLaneDefs = activeLineMode === "straight" ? straightLaneDefs : curveLaneDefs;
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
    lane.opacity = 0.88;
    lane.opacityMin = SKU_LANE_SHIMMER_MIN;
    lane.opacityMax = SKU_LANE_SHIMMER_MAX;
    lane.shimmerOffset = Math.random() * Math.PI * 2;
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
          previousProgress: 0,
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
    skuDotsCanvas.width = Math.round(heroWidth * skuDpr);
    skuDotsCanvas.height = Math.round(heroHeight * skuDpr);
    skuCtx.setTransform(skuDpr, 0, 0, skuDpr, 0, 0);
    skuDotsCtx.setTransform(skuDpr, 0, 0, skuDpr, 0, 0);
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

  function getLaneProgressNearX(lane, targetX) {
    let closestProgress = 0.72;
    let closestDistance = Infinity;
    for (let step = 0; step <= 80; step += 1) {
      const progress = step / 80;
      const point = getLanePoint(lane, progress);
      const distance = Math.abs(point.x - targetX);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestProgress = progress;
      }
    }
    return closestProgress;
  }

  function drawLane(lane, now) {
    skuCtx.save();
    skuCtx.translate(yarnOffset.x, yarnOffset.y);
    skuCtx.scale(yarnScale, yarnScale);
    skuCtx.strokeStyle = lane.color;
    skuCtx.lineWidth = 1 / yarnScale;
    const shimmer = (Math.sin(now * SKU_LANE_SHIMMER_SPEED + lane.shimmerOffset) + 1) * 0.5;
    const minOpacity = lane.opacityMin ?? SKU_LANE_SHIMMER_MIN;
    const maxOpacity = lane.opacityMax ?? SKU_LANE_SHIMMER_MAX;
    skuCtx.globalAlpha = minOpacity + (maxOpacity - minOpacity) * shimmer;
    skuCtx.stroke(lane.path2d);
    skuCtx.restore();
  }

  function getRandomCodeSku() {
    const season = codeSkuParts.seasons[Math.floor(Math.random() * codeSkuParts.seasons.length)];
    const product = codeSkuParts.products[Math.floor(Math.random() * codeSkuParts.products.length)];
    const styleNumber = String(Math.floor(Math.random() * 999) + 1).padStart(3, "0");
    const color = codeSkuParts.colors[Math.floor(Math.random() * codeSkuParts.colors.length)];
    const size = codeSkuParts.sizes[Math.floor(Math.random() * codeSkuParts.sizes.length)];
    return `${season}-${product}-${styleNumber}-${color}-${size}`;
  }

  function updateDots(delta) {
    const heldLane = hoveredDot ? hoveredDot.laneIndex : -1;
    dots.forEach((dot) => {
      dot.previousProgress = dot.progress;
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

  function getRandomCodeTickerCharacter() {
    return SKU_CODE_TICKER_ALPHABET[Math.floor(Math.random() * SKU_CODE_TICKER_ALPHABET.length)];
  }

  function buildTickerDisplay(state, now) {
    const progress = state.compact
      ? Math.min(1, Math.max(0, state.revealProgress ?? 1))
      : (() => {
          const duration = state.endTime - state.startTime;
          return duration <= 0 ? 1 : Math.min(1, (now - state.startTime) / duration);
        })();
    const revealCount = Math.floor(progress * state.target.length);
    if (!state.compact || !state.scrambleOutput || now >= state.nextScrambleAt) {
      let scrambleOutput = "";
      for (let index = 0; index < state.target.length; index += 1) {
        if (state.target[index] === "-") {
          scrambleOutput += "-";
        } else {
          scrambleOutput += state.compact ? getRandomCodeTickerCharacter() : getRandomTickerCharacter();
        }
      }
      state.scrambleOutput = scrambleOutput;
      state.nextScrambleAt = now + (state.compact ? SKU_CODE_SCRAMBLE_INTERVAL : 0);
    }
    let output = "";
    for (let index = 0; index < state.target.length; index += 1) {
      if (index < revealCount) {
        output += state.target[index];
      } else if (state.target[index] === "-") {
        output += "-";
      } else {
        output += state.scrambleOutput[index];
      }
    }
    return output;
  }

  function renderCompactTickerLabel(state, now) {
    const progress = Math.min(1, Math.max(0, state.revealProgress ?? 1));
    const frontier = progress * state.target.length;
    if (
      SKU_CODE_ENABLE_SCRAMBLE &&
      state.scrambleCycles < SKU_CODE_MAX_SCRAMBLE_CYCLES &&
      (!state.scrambleOutput || now >= state.nextScrambleAt)
    ) {
      let scrambleOutput = "";
      for (let index = 0; index < state.target.length; index += 1) {
        scrambleOutput += state.target[index] === "-" ? "-" : getRandomCodeTickerCharacter();
      }
      state.scrambleOutput = scrambleOutput;
      state.nextScrambleAt = now + SKU_CODE_SCRAMBLE_INTERVAL;
      state.scrambleCycles += 1;
    }

    const fragment = document.createDocumentFragment();
    for (let index = 0; index < state.target.length; index += 1) {
      const span = document.createElement("span");
      span.className = "sku-ticker-char";
      const targetChar = state.target[index];
      if (targetChar === "-") {
        span.textContent = "-";
        span.style.opacity = "1";
        span.style.filter = "none";
      } else {
        const charProgress = Math.min(1, Math.max(0, frontier - index));
        span.textContent =
          SKU_CODE_ENABLE_SCRAMBLE && charProgress <= 0.58 ? state.scrambleOutput[index] : targetChar;
        span.style.opacity = `${0.24 + charProgress * 0.76}`;
        span.style.filter = `blur(${(1 - charProgress) * 4.5}px)`;
      }
      fragment.appendChild(span);
    }
    state.label.replaceChildren(fragment);
  }

  function updateCodeTickerSpan(state, laneIndex) {
    const lane = activeLaneDefs[laneIndex];
    const labelX = Math.max(120, heroWidth - 168) + SKU_TICKER_X_SHIFT;
    const charWidth = 0.68 * 11;
    const measuredWidth = state.target.length * charWidth + 12;
    state.triggerProgress = getLaneProgressNearX(lane, labelX + 2);
    state.settleProgress = getLaneProgressNearX(lane, labelX + measuredWidth + 8);
  }

  function activateCodeTickerState(state, dotId, now, laneIndex) {
    state.target = getRandomCodeSku();
    state.revealProgress = 0;
    state.activeTriggerId = dotId;
    state.scrambleOutput = state.target;
    state.nextScrambleAt = now;
    state.scrambleCycles = 0;
    state.startTime = now;
    state.endTime = now;
    updateCodeTickerSpan(state, laneIndex);
  }

  function createTickerLabels() {
    if (!skuTickerLabels) return;
    skuTickerLabels.replaceChildren();
    const isCode = activeLineMode === "code";
    tickerStates = activeLaneDefs.map((lane, index) => {
      const label = document.createElement("span");
      label.className = "sku-ticker-label";
      if (isCode) {
        label.classList.add("sku-ticker-label--compact");
      }
      skuTickerLabels.appendChild(label);
      const target = isCode ? getRandomCodeSku() : tickerSkuCodes[index % tickerSkuCodes.length];
      const startTime = performance.now();
      return {
        label,
        target,
        startTime,
        endTime: startTime + (isCode ? 1900 + index * 95 : 1200 + index * 55),
        nextChange: startTime + (isCode ? Infinity : 2400 + index * 180),
        triggerProgress: 0,
        settleProgress: 1,
        revealProgress: 1,
        activeTriggerId: null,
        scrambleOutput: target,
        nextScrambleAt: startTime,
        scrambleCycles: 0,
        compact: isCode,
      };
    });
  }

  function syncCodeTickerTriggers() {
    if (activeLineMode !== "code") return;
    tickerStates.forEach((state, index) => {
      updateCodeTickerSpan(state, index);
    });
  }

  function updateTickerLabels(now) {
    if (!skuTickerLabels) return;
    const isTicker = activeLineMode === "ticker" || activeLineMode === "code";
    skuTickerLabels.toggleAttribute("hidden", !isTicker);
    if (!isTicker) return;
    if (tickerStates.length !== activeLaneDefs.length) {
      createTickerLabels();
    }

    const isCode = activeLineMode === "code";
    const labelX = (isCode ? Math.max(120, heroWidth - 168) : Math.max(110, heroWidth - 220)) + SKU_TICKER_X_SHIFT;
    tickerStates.forEach((state, index) => {
      if (!isCode && now > state.nextChange) {
        state.target = getRandomTickerCode();
        state.startTime = now;
        state.endTime = now + 900 + Math.random() * 420;
        state.nextChange = now + 1450 + Math.random() * 1900;
      }

      const lane = activeLaneDefs[index];
      const point = getLanePointNearX(lane, labelX - 16);
      if (isCode) {
        renderCompactTickerLabel(state, now);
      } else {
        state.label.textContent = buildTickerDisplay(state, now);
      }
      state.label.style.left = `${labelX}px`;
      state.label.style.top = `${point.y}px`;
      state.label.style.color = lane.color;
      if (isCode) {
        state.label.style.opacity = "1";
        state.label.style.filter = "none";
      } else {
        state.label.style.opacity = "1";
        state.label.style.filter = "none";
      }
    });
  }

  function updateCodeTickerOnDotHits(now) {
    if (activeLineMode !== "code" || tickerStates.length !== activeLaneDefs.length) return;
    tickerStates.forEach((state, laneIndex) => {
      if (!state.activeTriggerId) return;
      const activeDot = dots.find((dot) => dot.id === state.activeTriggerId);
      if (!activeDot || activeDot.progress < 0 || activeDot.progress > 1) {
        state.revealProgress = 1;
        state.activeTriggerId = null;
      } else {
        const span = Math.max(0.001, state.settleProgress - state.triggerProgress);
        const travel = Math.min(1, Math.max(0, (activeDot.progress - state.triggerProgress) / span));
        state.revealProgress = Math.pow(travel, 1.08);
        if (travel >= 1) {
          state.revealProgress = 1;
          state.activeTriggerId = null;
        }
      }

      if (!state.activeTriggerId && state.pendingTriggers?.length) {
        const nextDotId = state.pendingTriggers.shift();
        const nextDot = dots.find((dot) => dot.id === nextDotId);
        if (nextDot && nextDot.progress >= 0 && nextDot.progress <= 1) {
          activateCodeTickerState(state, nextDot.id, now, laneIndex);
          const span = Math.max(0.001, state.settleProgress - state.triggerProgress);
          const travel = Math.min(1, Math.max(0, (nextDot.progress - state.triggerProgress) / span));
          state.revealProgress = Math.pow(travel, 1.08);
        }
      }
    });

    dots.forEach((dot) => {
      if (dot.progress < 0 || dot.progress > 1) return;
      const state = tickerStates[dot.laneIndex];
      if (!state) return;
      if (dot.previousProgress < state.triggerProgress && dot.progress >= state.triggerProgress) {
        if (state.activeTriggerId) {
          state.pendingTriggers ??= [];
          if (!state.pendingTriggers.includes(dot.id)) {
            state.pendingTriggers.push(dot.id);
          }
          return;
        }
        activateCodeTickerState(state, dot.id, now, dot.laneIndex);
      }
    });
  }

  function renderHeroStill() {
    skuCtx.clearRect(0, 0, heroWidth, heroHeight);
    skuDotsCtx.clearRect(0, 0, heroWidth, heroHeight);
    dots.forEach((dot) => {
      const lane = activeLaneDefs[dot.laneIndex];
      const point = getLanePoint(lane, dot.progress);
      dot.x = point.x;
      dot.y = point.y;
    });
    activeLaneDefs.forEach((lane) => drawLane(lane, performance.now()));
    drawDots();
  }

  function drawDots() {
    dots.forEach((dot) => {
      if (dot.progress < 0 || dot.progress > 1) return;
      const isHovered = hoveredDot?.id === dot.id;
      const sameLaneHeld = hoveredDot && dot.laneIndex === hoveredDot.laneIndex && dot.progress < hoveredDot.progress;
      const lane = activeLaneDefs[dot.laneIndex];
      skuDotsCtx.beginPath();
      skuDotsCtx.arc(dot.x, dot.y, isHovered ? dot.radius + 1.1 : dot.radius, 0, Math.PI * 2);
      if (activeLineMode === "code") {
        skuDotsCtx.fillStyle = "#ffffff";
        skuDotsCtx.globalAlpha = 1;
        skuDotsCtx.fill();
        skuDotsCtx.lineWidth = isHovered ? 1.8 : 1.4;
        skuDotsCtx.strokeStyle = lane.color;
        skuDotsCtx.globalAlpha = sameLaneHeld ? 0.88 : 1;
        skuDotsCtx.stroke();
      } else {
        skuDotsCtx.fillStyle = isHovered || sameLaneHeld ? "#050505" : "#070706";
        skuDotsCtx.globalAlpha = isHovered ? 1 : sameLaneHeld ? 0.92 : 0.98;
        skuDotsCtx.fill();
      }
      skuDotsCtx.globalAlpha = 1;
    });
  }

  function drawFrame(now) {
    const delta = Math.min(0.04, (now - lastTime) / 1000);
    lastTime = now;

    skuCtx.clearRect(0, 0, heroWidth, heroHeight);
    skuDotsCtx.clearRect(0, 0, heroWidth, heroHeight);
    activeLaneDefs.forEach((lane) => drawLane(lane, now));
    hoveredDot = findHoveredDot() ?? hoveredDot;
    if (!pointer.active || (hoveredDot && Math.hypot(pointer.x - hoveredDot.x, pointer.y - hoveredDot.y) > 22)) {
      hoveredDot = findHoveredDot();
    }
    updateDots(delta);
    updateCodeTickerOnDotHits(now);
    drawDots();
    syncTooltip();
    updateTickerLabels(now);
    window.requestAnimationFrame(drawFrame);
  }

  function applyLineModeStyling() {
    const isCode = activeLineMode === "code";
    activeLaneDefs.forEach((lane) => {
      lane.opacity = isCode ? 0.6 + Math.random() * 0.4 : 0.88;
      lane.opacityMin = isCode ? 0.2 + Math.random() * 0.1 : SKU_LANE_SHIMMER_MIN;
      lane.opacityMax = isCode ? 0.82 + Math.random() * 0.18 : SKU_LANE_SHIMMER_MAX;
    });
    dots.forEach((dot) => {
      dot.speed =
        (isCode ? SKU_CODE_BASE_SPEED : SKU_BASE_SPEED) +
        Math.random() * (isCode ? SKU_CODE_SPEED_VARIANCE : SKU_SPEED_VARIANCE);
      dot.radius = isCode ? 3.05 : 3.4;
      dot.previousProgress = dot.progress;
    });
    syncCodeTickerTriggers();
  }

  function setLineMode(mode) {
    if (mode !== "curve" && mode !== "straight" && mode !== "ticker" && mode !== "code") return;
    activeLineMode = mode;
    activeLaneDefs = activeLineMode === "straight" ? straightLaneDefs : curveLaneDefs;
    hoveredDot = null;
    skuTooltip.hidden = true;
    skuLineToggleButtons.forEach((button) => {
      const isActive = button.dataset.skuLineMode === activeLineMode;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
    createTickerLabels();
    applyLineModeStyling();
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
  syncCodeTickerTriggers();
  setLineMode(activeLineMode);
  window.requestAnimationFrame(drawFrame);
}
