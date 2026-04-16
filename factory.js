const canvas = document.querySelector("#factory-canvas");
const ctx = canvas.getContext("2d");
const DPR = Math.min(window.devicePixelRatio || 1, 2);

let width = 0;
let height = 0;
let labels = [];

const palette = [
  "#7ca9ef",
  "#8acff3",
  "#9dc7b9",
  "#8fd7d0",
  "#beb6a1",
  "#bcb394",
  "#d7d86b",
  "#bfd66d",
  "#9ab85f",
];

const productTokens = [
  ["ACC", "BLT", "LTH", "BLU", "M"],
  ["ACC", "BLT", "LTH", "OLV", "L"],
  ["FTW", "SNK", "RUN", "WHT", "42"],
  ["FTW", "SNK", "RUN", "BLK", "43"],
  ["APP", "TSH", "SS", "BLK", "S"],
  ["APP", "TSH", "SS", "BLK", "M"],
  ["APP", "TSH", "SS", "WHT", "L"],
  ["APP", "TSH", "SS", "WHT", "XL"],
  ["APP", "HDY", "PO", "GRY", "L"],
  ["APP", "HDY", "PO", "BLK", "M"],
  ["APP", "SWT", "CRW", "NVY", "M"],
  ["APP", "SWT", "CRW", "GRY", "L"],
  ["APP", "JKT", "DNM", "BLU", "M"],
];

function createSeededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function buildLabelText(index) {
  const tokenSet = productTokens[index % productTokens.length];
  return tokenSet.join(" - ");
}

function buildLabels() {
  const count = Math.max(28, Math.round(width / 42));
  const splitIndex = Math.floor(count * 0.66);
  const random = createSeededRandom(count * 97 + Math.round(width));
  labels = [];

  for (let index = 0; index < count; index += 1) {
    const t = count <= 1 ? 0 : index / (count - 1);
    const lowerBranch = index < splitIndex;
    const localT = lowerBranch
      ? splitIndex <= 1
        ? 0
        : index / Math.max(1, splitIndex - 1)
      : (index - splitIndex) / Math.max(1, count - splitIndex - 1);

    const trunkX = width * (0.48 + (lowerBranch ? -0.26 : 0.3) * localT);
    const targetX = width * (0.03 + 0.94 * t);
    const elbowX = width * (0.56 + (lowerBranch ? -0.06 : 0.05) * localT);
    const topY = height * 0.02;
    const splitY = height * 0.26;
    const elbowY = lowerBranch
      ? height * (0.58 + localT * 0.12)
      : height * (0.14 + localT * 0.4);
    const targetY = lowerBranch
      ? height * 0.94
      : height * (0.02 + 0.58 * localT);
    const baseColor = palette[Math.floor(t * palette.length) % palette.length];

    labels.push({
      index,
      text: buildLabelText(index),
      color: baseColor,
      lowerBranch,
      progressOffset: random(),
      pulseOffset: random() * Math.PI * 2,
      speed: 0.11 + random() * 0.04,
      hangerLength: lowerBranch ? 20 + random() * 20 : 14 + random() * 12,
      swingAmount: lowerBranch ? 0.18 + random() * 0.14 : 0.08 + random() * 0.08,
      swayOffset: random() * Math.PI * 2,
      laneDelay: t * 0.72 + random() * 0.04,
      linePoints: [
        { x: width * 0.02, y: topY },
        { x: trunkX, y: splitY },
        { x: elbowX, y: elbowY },
        { x: targetX, y: targetY },
      ],
    });
  }
}

function resize() {
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.round(width * DPR);
  canvas.height = Math.round(height * DPR);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  buildLabels();
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function pointAtPolyline(points, t) {
  const segments = [];
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    const a = points[i - 1];
    const b = points[i];
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    segments.push({ a, b, length });
    total += length;
  }

  let target = total * Math.max(0, Math.min(1, t));
  for (const segment of segments) {
    if (target <= segment.length) {
      const localT = segment.length === 0 ? 0 : target / segment.length;
      return {
        x: lerp(segment.a.x, segment.b.x, localT),
        y: lerp(segment.a.y, segment.b.y, localT),
      };
    }
    target -= segment.length;
  }

  return points[points.length - 1];
}

function drawLine(points) {
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i += 1) {
    ctx.lineTo(points[i].x, points[i].y);
  }
  ctx.stroke();
}

function roundedRectPath(x, y, widthValue, heightValue, radius) {
  const r = Math.min(radius, widthValue * 0.5, heightValue * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + widthValue - r, y);
  ctx.quadraticCurveTo(x + widthValue, y, x + widthValue, y + r);
  ctx.lineTo(x + widthValue, y + heightValue - r);
  ctx.quadraticCurveTo(x + widthValue, y + heightValue, x + widthValue - r, y + heightValue);
  ctx.lineTo(x + r, y + heightValue);
  ctx.quadraticCurveTo(x, y + heightValue, x, y + heightValue - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawFactoryLabel(label, time) {
  const cycle = (time * 0.00003 * label.speed * 60 + label.progressOffset - label.laneDelay + 1) % 1;
  const travel = Math.max(0, Math.min(1, cycle));
  const easedTravel = 1 - Math.pow(1 - travel, 2.2);
  const routePhase = 0.12 + easedTravel * 0.88;
  const anchor = pointAtPolyline(label.linePoints, routePhase);
  const pulse = 0.35 + 0.65 * ((Math.sin(time * 0.0014 + label.pulseOffset) + 1) * 0.5);
  const swing = Math.sin(time * 0.002 + label.swayOffset + routePhase * Math.PI * 6) * label.swingAmount;
  const xOffset = label.lowerBranch ? Math.sin(time * 0.0016 + label.swayOffset) * 3.5 : 0;
  const hangX = anchor.x + Math.sin(swing) * label.hangerLength * 0.7 + xOffset;
  const hangY = anchor.y + Math.cos(swing) * label.hangerLength;
  const appear = Math.max(0, Math.min(1, easedTravel * 1.5));
  const textAlpha = (0.2 + pulse * 0.8) * appear;
  const cardWidth = label.lowerBranch ? 188 : 214;
  const cardHeight = 28;
  const dragSkew = (label.lowerBranch ? Math.sin(time * 0.0018 + label.swayOffset) : Math.sin(swing)) * 8;

  ctx.save();
  ctx.strokeStyle = label.color;
  ctx.globalAlpha = 0.2 + appear * 0.45;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(anchor.x, anchor.y);
  ctx.lineTo(hangX, hangY);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.translate(hangX, hangY);
  if (label.lowerBranch) {
    ctx.rotate(Math.PI * 0.5);
  }
  ctx.transform(1, 0, dragSkew * 0.012, 1, 0, 0);
  ctx.globalAlpha = 0.16 + appear * 0.82;
  ctx.fillStyle = "rgba(255,255,255,0.88)";
  ctx.strokeStyle = label.color;
  ctx.lineWidth = 1;
  roundedRectPath(10, -cardHeight * 0.5, cardWidth, cardHeight, 11);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(10, 0, 4.1, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = label.color;
  ctx.globalAlpha = textAlpha;
  ctx.font = `${label.lowerBranch ? 14 : 16}px Georgia, "Times New Roman", serif`;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(label.text, 24, 0);
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = label.color;
  ctx.fillStyle = "#ffffff";
  ctx.globalAlpha = 0.25 + appear * 0.67;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(anchor.x, anchor.y, 4.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawPackets(label, time) {
  const count = 2;
  for (let i = 0; i < count; i += 1) {
    const cycle = (time * 0.00005 * label.speed * 60 + label.progressOffset - label.laneDelay - i * 0.12 + 1) % 1;
    const travel = Math.max(0, Math.min(1, cycle));
    const easedTravel = 1 - Math.pow(1 - travel, 2.4);
    const point = pointAtPolyline(label.linePoints, 0.04 + easedTravel * 0.88);
    const alpha = 0.14 + (1 - i / count) * 0.34;
    const size = 1.6 + (1 - i / count) * 1.5;

    ctx.save();
    ctx.globalAlpha = alpha * Math.max(0, Math.min(1, travel * 1.8));
    ctx.fillStyle = label.color;
    ctx.beginPath();
    ctx.arc(point.x, point.y, size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function render(time) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#fbfaf6";
  ctx.fillRect(0, 0, width, height);

  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  for (const label of labels) {
    ctx.save();
    ctx.strokeStyle = "rgba(90, 84, 78, 0.15)";
    ctx.lineWidth = 1;
    drawLine(label.linePoints);
    ctx.restore();
  }

  for (const label of labels) {
    drawPackets(label, time);
  }

  for (const label of labels) {
    drawFactoryLabel(label, time);
  }

  window.requestAnimationFrame(render);
}

window.addEventListener("resize", resize);
resize();
window.requestAnimationFrame(render);
