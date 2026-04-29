const scrollSection = document.querySelector(".website-scroll");
const yarnSvg = document.querySelector(".website-scroll__yarn");
const yarnShadow = document.querySelector(".website-scroll__yarn-shadow");
const yarnThread = document.querySelector(".website-scroll__yarn-thread");
const cardYarnSvg = document.querySelector(".website-card-yarn");
const cardYarnTrace = document.querySelector(".website-card-yarn__trace");
const cardYarnThread = document.querySelector(".website-card-yarn__thread");
const feeder = document.querySelector(".website-scroll__feeder");
const yarnTargets = Array.from(document.querySelectorAll("[data-yarn-target]"));
const layoutButtons = Array.from(document.querySelectorAll("[data-website-layout]"));
const cardPanels = Array.from(document.querySelectorAll("[data-card-panel]"));
const cardCones = Array.from(document.querySelectorAll(".website-card-panel__cone"));
const previousStory = document.querySelector(".previous-story");
const previousLayers = {
  photo: document.querySelector('[data-previous-layer="photo"]'),
  blue: document.querySelector('[data-previous-layer="blue"]'),
  green: document.querySelector('[data-previous-layer="green"]'),
};
const FEEDER_THREAD_OFFSET_X = 8;
const FEEDER_NUDGE_X = 0;

const pointer = { x: 0, y: 0, active: false };
const feederPosition = { x: 0, y: 0 };
const feederVelocity = { x: 0, y: 0 };
const pullPoint = { x: 0, y: 0 };
const yarnPickup = { y: 0, velocity: 0, initialized: false };
const feederTrace = [];
let nearestTarget = null;
let hasInitializedFeeder = false;
let cardLineProgress = 0;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function lerp(start, end, amount) {
  return start + (end - start) * amount;
}

function getSectionPoint(clientX, clientY) {
  const rect = scrollSection.getBoundingClientRect();
  return {
    x: clientX - rect.left,
    y: clientY - rect.top,
  };
}

function setPointer(event) {
  const isCardLineLayout = scrollSection.classList.contains("is-card-line-option");

  if (scrollSection.classList.contains("is-card-option") && !isCardLineLayout) {
    clearPointer();
    return;
  }

  const point = getSectionPoint(event.clientX, event.clientY);
  pointer.x = point.x;
  pointer.y = point.y;
  pointer.active = true;
  scrollSection.classList.add("is-feeding");
}

function clearPointer() {
  pointer.active = false;
  scrollSection.classList.remove("is-feeding");
  yarnTargets.forEach((target) => target.classList.remove("is-yarn-hover"));
}

function updateFeederTrace(now, isActive) {
  if (!cardYarnTrace) return;

  const previousPoint = feederTrace[feederTrace.length - 1];
  const hasMoved = !previousPoint || Math.hypot(feederPosition.x - previousPoint.x, feederPosition.y - previousPoint.y) > 4;

  if (isActive && hasMoved) {
    feederTrace.push({
      x: feederPosition.x,
      y: feederPosition.y,
      time: now,
    });
  }

  while (feederTrace.length && now - feederTrace[0].time > 820) {
    feederTrace.shift();
  }

  if (feederTrace.length < 2) {
    cardYarnTrace.setAttribute("d", "");
    cardYarnTrace.style.opacity = "0";
    return;
  }

  const path = feederTrace
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
    .join(" ");
  const oldestAge = now - feederTrace[0].time;
  const opacity = clamp(1 - oldestAge / 820, 0, 1) * 0.9;

  cardYarnTrace.setAttribute("d", path);
  cardYarnTrace.style.opacity = opacity.toFixed(3);
}

function isVisibleTarget(target) {
  const rect = target.getBoundingClientRect();
  const style = window.getComputedStyle(target);
  return rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none";
}

function getTargetGeometry(target, sectionRect) {
  const rect = target.getBoundingClientRect();
  const tip = {
    x: rect.left - sectionRect.left - 5,
    y: rect.top + rect.height / 2 - sectionRect.top,
  };
  const dock = {
    x: tip.x - FEEDER_THREAD_OFFSET_X,
    y: tip.y,
  };
  const distance = Math.hypot(pointer.x - tip.x, pointer.y - tip.y);

  return {
    element: target,
    dock,
    tip,
    distance,
    isHovered: target.matches(":hover, :focus-visible"),
  };
}

function getNearestTarget() {
  const sectionRect = scrollSection.getBoundingClientRect();
  let closest = null;
  let closestDistance = Infinity;

  yarnTargets.filter(isVisibleTarget).forEach((target) => {
    const geometry = getTargetGeometry(target, sectionRect);

    if (geometry.distance < closestDistance) {
      closest = geometry;
      closestDistance = geometry.distance;
    }
  });

  return closest;
}

function setWebsiteLayout(layout) {
  const isCardLayout = layout === "cards" || layout === "cards2";
  const isCardLineLayout = layout === "cards2";

  scrollSection.classList.toggle("is-card-option", isCardLayout);
  scrollSection.classList.toggle("is-card-line-option", isCardLineLayout);
  feederVelocity.x = 0;
  feederVelocity.y = 0;
  yarnPickup.velocity = 0;
  yarnPickup.initialized = false;
  feederTrace.length = 0;
  if (cardYarnTrace) {
    cardYarnTrace.setAttribute("d", "");
    cardYarnTrace.style.opacity = "0";
  }
  clearPointer();

  layoutButtons.forEach((button) => {
    const isActive = button.dataset.websiteLayout === layout;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function updateCardPanels() {
  if (!scrollSection.classList.contains("is-card-option")) {
    cardLineProgress = 0;
    cardPanels.forEach((panel) => {
      panel.style.transform = "";
    });
    return;
  }

  const entryStart = window.innerHeight * 0.92;
  const entryEnd = window.innerHeight * 0.5;
  const isCardLineLayout = scrollSection.classList.contains("is-card-line-option");
  const travel = isCardLineLayout ? 330 : 220;
  let progressTotal = 0;

  cardPanels.forEach((panel) => {
    const rect = panel.getBoundingClientRect();
    const panelCenter = rect.top + rect.height * 0.5;
    const progress = clamp((entryStart - panelCenter) / (entryStart - entryEnd), 0, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const direction = panel.classList.contains("website-card-panel--left") ? -1 : 1;
    const offset = direction * travel * (1 - eased);

    progressTotal += eased;
    panel.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
  });

  cardLineProgress = cardPanels.length ? progressTotal / cardPanels.length : 0;
}

function updateCardYarn(sectionWidth, sectionHeight) {
  if (!cardYarnSvg || !cardYarnThread) return;

  const isCardLineLayout = scrollSection.classList.contains("is-card-line-option");
  if (!isCardLineLayout) {
    if (cardYarnTrace) {
      cardYarnTrace.setAttribute("d", "");
      cardYarnTrace.style.opacity = "0";
    }
    cardYarnThread.setAttribute("d", "");
    return;
  }

  const sectionRect = scrollSection.getBoundingClientRect();
  const coneLocks = cardCones
    .map((cone, coneIndex) => {
      const rect = cone.getBoundingClientRect();
      const x = rect.left + rect.width * 0.5 - sectionRect.left;

      return {
        top: {
          x,
          coneIndex,
          y: rect.top + rect.height * 0.18 - sectionRect.top,
        },
        bottom: {
          x,
          coneIndex,
          y: rect.top + rect.height * 0.82 - sectionRect.top,
        },
      };
    })
    .filter((lock) => lock.bottom.y > -120 && lock.top.y < sectionHeight + 120)
    .sort((a, b) => a.top.y - b.top.y);

  if (!coneLocks.length) {
    cardYarnThread.setAttribute("d", "");
    return;
  }

  const centerX = sectionWidth * 0.5;
  const routePoints = [
    { x: centerX, y: 0, locked: false },
    ...coneLocks.flatMap((lock) => [
      { ...lock.top, locked: true },
      { ...lock.bottom, locked: true },
    ]),
    { x: centerX, y: sectionHeight, locked: false },
  ].sort((a, b) => a.y - b.y);

  if (!yarnPickup.initialized) {
    yarnPickup.y = clamp(pullPoint.y, 0, sectionHeight);
    yarnPickup.initialized = true;
  }

  const desiredPickupY = pointer.active ? clamp(pullPoint.y, 0, sectionHeight) : 0;
  const pickupSpring = pointer.active ? 0.016 : 0.026;
  const pickupFriction = pointer.active ? 0.72 : 0.76;
  yarnPickup.velocity = (yarnPickup.velocity + (desiredPickupY - yarnPickup.y) * pickupSpring) * pickupFriction;
  yarnPickup.y = clamp(yarnPickup.y + yarnPickup.velocity, 0, sectionHeight);

  coneLocks.forEach((lock) => {
    if (yarnPickup.y > lock.top.y && yarnPickup.y < lock.bottom.y) {
      yarnPickup.y = yarnPickup.velocity >= 0 ? lock.bottom.y : lock.top.y;
    }
  });

  function getRouteXAtY(y) {
    for (let index = 0; index < routePoints.length - 1; index += 1) {
      const current = routePoints[index];
      const next = routePoints[index + 1];

      if (y >= current.y && y <= next.y) {
        const span = Math.max(1, next.y - current.y);
        return lerp(current.x, next.x, (y - current.y) / span);
      }
    }

    return centerX;
  }

  const pickupPoint = {
    x: getRouteXAtY(yarnPickup.y),
    y: yarnPickup.y,
    locked: true,
    pickup: true,
  };
  const feederPoint = {
    x: pullPoint.x,
    y: pullPoint.y,
    locked: true,
    feeder: true,
  };
  const points = [routePoints[0]];
  let hasInsertedPickup = false;

  for (let index = 0; index < routePoints.length - 1; index += 1) {
    const current = routePoints[index];
    const next = routePoints[index + 1];
    const shouldInsertPickup = pointer.active && !hasInsertedPickup && yarnPickup.y >= current.y && yarnPickup.y <= next.y;

    if (shouldInsertPickup) {
      points.push(pickupPoint, feederPoint);
      hasInsertedPickup = true;
    }

    points.push(next);
  }

  cardYarnSvg.setAttribute("viewBox", `0 0 ${sectionWidth} ${sectionHeight}`);

  let path = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;

  for (let index = 0; index < points.length - 1; index += 1) {
    const isConeRun =
      points[index].locked &&
      points[index + 1].locked &&
      !points[index].feeder &&
      !points[index + 1].feeder &&
      Math.abs(points[index].x - points[index + 1].x) < 0.01;

    if (isConeRun) {
      path += ` L ${points[index + 1].x.toFixed(2)} ${points[index + 1].y.toFixed(2)}`;
      continue;
    }

    const previous = points[Math.max(0, index - 1)];
    const current = points[index];
    const next = points[index + 1];
    const afterNext = points[Math.min(points.length - 1, index + 2)];
    const controlOne = {
      x: current.x + (next.x - previous.x) / 6,
      y: current.y + (next.y - previous.y) / 6,
    };
    const controlTwo = {
      x: next.x - (afterNext.x - current.x) / 6,
      y: next.y - (afterNext.y - current.y) / 6,
    };

    path += ` C ${controlOne.x.toFixed(2)} ${controlOne.y.toFixed(2)}, ${controlTwo.x.toFixed(2)} ${controlTwo.y.toFixed(2)}, ${next.x.toFixed(2)} ${next.y.toFixed(2)}`;
  }

  cardYarnThread.setAttribute("d", path);
}

function easeOutCubic(value) {
  return 1 - Math.pow(1 - value, 3);
}

function updatePreviousStory() {
  if (!previousStory) return;

  const rect = previousStory.getBoundingClientRect();
  const componentEntry = window.innerHeight - rect.top;
  const componentProgress = clamp((componentEntry - rect.height * 0.2) / (window.innerHeight * 0.9), 0, 1);
  const layerSettings = [
    { element: previousLayers.photo, start: 0, end: 0.82, y: 230 },
    { element: previousLayers.blue, start: 0.12, end: 0.88, y: 150 },
    { element: previousLayers.green, start: 0.24, end: 1, y: 190 },
  ];

  layerSettings.forEach(({ element, start, end, y }) => {
    if (!element) return;
    const localProgress = clamp((componentProgress - start) / (end - start), 0, 1);
    const eased = easeOutCubic(localProgress);
    const translateY = y * (1 - eased);

    element.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
    element.style.opacity = "1";
  });
}

function drawYarn() {
  const sectionWidth = scrollSection.clientWidth;
  const sectionHeight = scrollSection.clientHeight;
  const baseX = sectionWidth / 2 + FEEDER_NUDGE_X;
  const topY = 0;
  const bottomY = sectionHeight;
  const idleY = 34;
  const idleFeederX = baseX - FEEDER_THREAD_OFFSET_X;
  const isCardLineLayout = scrollSection.classList.contains("is-card-line-option");

  yarnSvg.setAttribute("viewBox", `0 0 ${sectionWidth} ${sectionHeight}`);

  if (!hasInitializedFeeder) {
    feederPosition.x = idleFeederX;
    feederPosition.y = idleY;
    pullPoint.x = baseX;
    pullPoint.y = idleY;
    hasInitializedFeeder = true;
  }

  updatePreviousStory();
  updateCardPanels();

  if (isCardLineLayout) {
    const desiredFeederX = pointer.active ? pointer.x : baseX;
    const desiredFeederY = pointer.active ? pointer.y : idleY;
    const spring = pointer.active ? 0.03 : 0.024;
    const friction = pointer.active ? 0.68 : 0.72;

    feederVelocity.x = (feederVelocity.x + (desiredFeederX - feederPosition.x) * spring) * friction;
    feederVelocity.y = (feederVelocity.y + (desiredFeederY - feederPosition.y) * spring) * friction;
    feederPosition.x += feederVelocity.x;
    feederPosition.y += feederVelocity.y;
    pullPoint.x = feederPosition.x;
    pullPoint.y = feederPosition.y;

    updateCardYarn(sectionWidth, sectionHeight);
    updateFeederTrace(performance.now(), pointer.active);
    feeder.style.transform = `translate3d(${feederPosition.x.toFixed(2)}px, ${feederPosition.y.toFixed(2)}px, 0) translate(-50%, -50%)`;
    yarnTargets.forEach((target) => target.classList.remove("is-yarn-hover"));

    requestAnimationFrame(drawYarn);
    return;
  }

  updateCardYarn(sectionWidth, sectionHeight);

  const hoveredTarget = yarnTargets
    .filter(isVisibleTarget)
    .find((target) => target.matches(":hover, :focus-visible"));
  nearestTarget = pointer.active
    ? hoveredTarget
      ? getTargetGeometry(hoveredTarget, scrollSection.getBoundingClientRect())
      : getNearestTarget()
    : null;
  const targetLock = nearestTarget && (nearestTarget.isHovered || nearestTarget.distance < 110);
  const magnetStrength = nearestTarget ? clamp(1 - nearestTarget.distance / 170, 0, 1) : 0;
  const magnetEase = magnetStrength * magnetStrength;
  const desiredFeederX = pointer.active && nearestTarget
    ? targetLock
      ? nearestTarget.dock.x
      : lerp(pointer.x, nearestTarget.dock.x, magnetEase)
    : idleFeederX;
  const desiredFeederY = pointer.active && nearestTarget
    ? targetLock
      ? nearestTarget.dock.y
      : lerp(pointer.y, nearestTarget.dock.y, magnetEase)
    : idleY;

  feederPosition.x = lerp(feederPosition.x, desiredFeederX, pointer.active ? 0.24 : 0.1);
  feederPosition.y = lerp(feederPosition.y, desiredFeederY, pointer.active ? 0.24 : 0.1);

  const feederPointsRight = feederPosition.x <= baseX || Boolean(nearestTarget);
  const feederTipOffsetX = feederPointsRight ? FEEDER_THREAD_OFFSET_X : -FEEDER_THREAD_OFFSET_X;
  const feederTipOffsetY = 0;
  const desiredPullX = feederPosition.x + feederTipOffsetX;
  const desiredPullY = feederPosition.y + feederTipOffsetY;

  pullPoint.x = desiredPullX;
  pullPoint.y = desiredPullY;

  const pullAmount = clamp(Math.abs(pullPoint.x - baseX) / (sectionWidth * 0.34), 0, 1);
  const leadY = clamp(pullPoint.y - 150 - pullAmount * 60, topY + 80, bottomY - 180);
  const trailY = clamp(pullPoint.y + 150 + pullAmount * 60, topY + 180, bottomY - 80);
  const leadSag = (pullPoint.x - baseX) * 0.16;
  const trailSag = (pullPoint.x - baseX) * -0.12;

  const path = [
    `M ${baseX.toFixed(2)} ${topY}`,
    `C ${(baseX + leadSag).toFixed(2)} ${leadY.toFixed(2)}, ${(pullPoint.x - leadSag).toFixed(2)} ${(pullPoint.y - 92).toFixed(2)}, ${pullPoint.x.toFixed(2)} ${pullPoint.y.toFixed(2)}`,
    `C ${(pullPoint.x + trailSag).toFixed(2)} ${(pullPoint.y + 92).toFixed(2)}, ${(baseX - trailSag).toFixed(2)} ${trailY.toFixed(2)}, ${baseX.toFixed(2)} ${bottomY}`,
  ].join(" ");

  yarnShadow.setAttribute("d", path);
  yarnThread.setAttribute("d", path);
  feeder.style.transform = `translate3d(${feederPosition.x.toFixed(2)}px, ${feederPosition.y.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${feederPointsRight ? 0 : 180}deg)`;

  yarnTargets.forEach((target) => target.classList.remove("is-yarn-hover"));
  if (targetLock) {
    nearestTarget.element.classList.add("is-yarn-hover");
  }

  requestAnimationFrame(drawYarn);
}

scrollSection.addEventListener("pointermove", setPointer);
scrollSection.addEventListener("pointerleave", clearPointer);
scrollSection.addEventListener("pointerdown", setPointer);
window.addEventListener("blur", clearPointer);
layoutButtons.forEach((button) => {
  button.addEventListener("click", () => setWebsiteLayout(button.dataset.websiteLayout));
});

setWebsiteLayout("grid");
drawYarn();
