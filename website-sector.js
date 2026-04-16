const scrollSection = document.querySelector(".website-scroll");
const yarnSvg = document.querySelector(".website-scroll__yarn");
const yarnShadow = document.querySelector(".website-scroll__yarn-shadow");
const yarnThread = document.querySelector(".website-scroll__yarn-thread");
const feeder = document.querySelector(".website-scroll__feeder");
const yarnTargets = Array.from(document.querySelectorAll("[data-yarn-target]"));
const FEEDER_THREAD_OFFSET_X = 8;
const FEEDER_NUDGE_X = 5;

const pointer = { x: 0, y: 0, active: false };
const feederPosition = { x: 0, y: 0 };
const pullPoint = { x: 0, y: 0 };
let nearestTarget = null;
let hasInitializedFeeder = false;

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

  yarnTargets.forEach((target) => {
    const geometry = getTargetGeometry(target, sectionRect);

    if (geometry.distance < closestDistance) {
      closest = geometry;
      closestDistance = geometry.distance;
    }
  });

  return closest;
}

function drawYarn() {
  const sectionWidth = scrollSection.clientWidth;
  const sectionHeight = scrollSection.clientHeight;
  const baseX = sectionWidth / 2 + FEEDER_NUDGE_X;
  const topY = 0;
  const bottomY = sectionHeight;
  const idleY = 34;
  const idleFeederX = baseX - FEEDER_THREAD_OFFSET_X;

  yarnSvg.setAttribute("viewBox", `0 0 ${sectionWidth} ${sectionHeight}`);

  if (!hasInitializedFeeder) {
    feederPosition.x = idleFeederX;
    feederPosition.y = idleY;
    pullPoint.x = baseX;
    pullPoint.y = idleY;
    hasInitializedFeeder = true;
  }

  const hoveredTarget = yarnTargets.find((target) => target.matches(":hover, :focus-visible"));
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

drawYarn();
