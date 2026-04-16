const motifCanvas = document.querySelector("#motif-canvas");
const motifCtx = motifCanvas.getContext("2d");
const motifPanel = document.querySelector("#motif-panel");
const toggleMotifPanelButton = document.querySelector("#toggle-motif-panel");
const motifStatus = document.querySelector("#motif-status");
const motifDrawButton = document.querySelector("#motif-draw");
const motifEraseButton = document.querySelector("#motif-erase");
const motifClearButton = document.querySelector("#motif-clear");
const motifColsInput = document.querySelector("#motif-cols");
const motifRowsInput = document.querySelector("#motif-rows");
const motifColsValue = document.querySelector("#motif-cols-value");
const motifRowsValue = document.querySelector("#motif-rows-value");
const motifMirrorXInput = document.querySelector("#motif-mirror-x");
const motifMirrorYInput = document.querySelector("#motif-mirror-y");
const motifExportButton = document.querySelector("#motif-export");
const motifPrintButton = document.querySelector("#motif-print");

const DPR = Math.min(window.devicePixelRatio || 1, 2);
const SVG_NS = "http://www.w3.org/2000/svg";
const MOTIF_SVG_SOURCES = {
  "0": `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M45 10V15H31.4893L35.5645 22.4199C38.017 26.8867 37.3892 32.4142 33.998 36.2178C29.2245 41.5719 20.8546 41.5758 16.0635 36.248C12.6403 32.4414 11.9901 26.879 14.4561 22.3877L18.5098 15.0049H5V10.0049H18.999C22.5803 10.0049 24.8515 13.8432 23.1279 16.9824L18.8389 24.7939C17.398 27.4183 17.7766 30.6749 19.7812 32.9043C22.5855 36.0226 27.4799 36.0148 30.2656 32.8906C32.2475 30.6677 32.615 27.4367 31.1816 24.8262L26.8779 16.9893C25.1517 13.8447 27.4273 10 31.0146 10H45Z" fill="black" stroke="black"/></svg>`,
  "1": `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M45 40.2383V35.2383H31.4893L35.5645 27.8184C38.017 23.3516 37.3892 17.8241 33.998 14.0205C29.2245 8.66636 20.8546 8.66249 16.0635 13.9902C12.6403 17.7969 11.9901 23.3593 14.4561 27.8506L18.5098 35.2334H5V40.2334H18.999C22.5803 40.2334 24.8515 36.3951 23.1279 33.2559L18.8389 25.4443C17.398 22.82 17.7766 19.5634 19.7812 17.334C22.5855 14.2157 27.4799 14.2235 30.2656 17.3477C32.2475 19.5706 32.615 22.8016 31.1816 25.4121L26.8779 33.249C25.1517 36.3936 27.4273 40.2383 31.0146 40.2383H45Z" fill="black" stroke="black" stroke-width="2"/></svg>`,
  "2": `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 26.7633H16.4449C17.5787 26.7633 18.2978 27.9784 17.7521 28.9723L14.8583 34.2429C13.5404 36.6432 13.8872 39.618 15.7183 41.6542C18.2805 44.5034 22.7551 44.4993 25.3051 41.6392C27.1176 39.6063 27.4529 36.652 26.142 34.2646L22.8741 28.3126C22.4176 27.4811 22.7783 26.4373 23.6508 26.0651L25.216 25.3975M43.4319 24.0242H33.987C32.8532 24.0242 32.1341 22.8091 32.6798 21.8152L35.5737 16.5447C36.8916 14.1443 36.5447 11.1695 34.7137 9.13335C32.1515 6.28417 27.6768 6.28819 25.1268 9.14832C23.3144 11.1813 22.9791 14.1355 24.2899 16.5229L27.5579 22.4749C28.0144 23.3064 27.6536 24.3503 26.7811 24.7224L25.216 25.39" stroke="black" stroke-width="4"/></svg>`,
  "3": `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 7L43 43" stroke="black" stroke-width="5"/><path d="M7 43L19 31" stroke="black" stroke-width="5"/><path d="M31 19L43 7" stroke="black" stroke-width="5"/></svg>`,
  "4": `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M43 7L7 43" stroke="black" stroke-width="5"/><path d="M43 43L31 31" stroke="black" stroke-width="5"/><path d="M19 19L7 7" stroke="black" stroke-width="5"/></svg>`,
  "5": `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.2568 32.2559L11 28V40H23L18.582 35.5811L33.3252 21.1523V40H38V10L15.2568 32.2559Z" fill="black"/></svg>`,
  "6": `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.2568 17.7441L11 22V10H23L18.582 14.4189L33.3252 28.8477V10H38V40L15.2568 17.7441Z" fill="black"/></svg>`,
  "7": `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M33.7432 32.2559L38 28V40H26L30.418 35.5811L15.6748 21.1523V40H11V10L33.7432 32.2559Z" fill="black"/></svg>`,
  "8": `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M33.7432 17.7441L38 22V10H26L30.418 14.4189L15.6748 28.8477V10H11V40L33.7432 17.7441Z" fill="black"/></svg>`,
  "9": `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M42 22V28H8V22H42Z" fill="black"/></svg>`,
  "10": `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M38.0947 31.3564V33.5H43V38.5H33.0947V32.6543L25 18.1338L16.9053 32.6543V38.5H7V33.5H11.9053V31.3564L25 7.86523L38.0947 31.3564Z" fill="black"/></svg>`,
  "11": `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M38.0947 15.0088V12.8652H43V7.86523H33.0947V13.7109L25 28.2314L16.9053 13.7109V7.86523H7V12.8652H11.9053V15.0088L25 38.5L38.0947 15.0088Z" fill="black"/></svg>`,
  "12": `<svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M36.2764 17.5273L40.75 22V10H28.75L32.9492 14.2002L10 37.25L13.3252 40.6523L36.2764 17.5273Z" fill="black"/></svg>`,
};
const MOTIF_SYMBOLS = Object.keys(MOTIF_SVG_SOURCES);
const motifSymbolImages = new Map();
const motifExportCanvas = document.createElement("canvas");
const motifExportCtx = motifExportCanvas.getContext("2d");

let motifCols = Number(motifColsInput.value);
let motifRows = Number(motifRowsInput.value);
let motifMirrorX = motifMirrorXInput.checked;
let motifMirrorY = motifMirrorYInput.checked;
let motifTool = "draw";
let motifCells = [];
let motifHoverCell = null;
let motifPointerDown = false;
let motifPanelHidden = false;

function createMotifCells() {
  return Array.from({ length: motifRows }, () => Array.from({ length: motifCols }, () => null));
}

function initializeMotifSymbolImages() {
  for (const [key, svg] of Object.entries(MOTIF_SVG_SOURCES)) {
    const image = new Image();
    image.onload = () => {
      renderMotifCanvas();
    };
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    motifSymbolImages.set(key, image);
  }
}

function pickMotifSymbol(row, col) {
  const seed = ((row + 1) * 73856093) ^ ((col + 1) * 19349663);
  return MOTIF_SYMBOLS[Math.abs(seed) % MOTIF_SYMBOLS.length];
}

function getMotifCellOpacity(row, col) {
  const seed = ((row + 11) * 92837111) ^ ((col + 7) * 689287499);
  const normalized = (Math.abs(seed) % 1000) / 999;
  return 0.52 + normalized * 0.42;
}

function drawMotifSymbol(ctxRef, symbol, cx, cy, cellSize, color = "#3b2e22", alpha = 1) {
  const image = motifSymbolImages.get(symbol);
  if (image && image.complete) {
    const size = cellSize * 0.76;
    const left = cx - size * 0.5;
    const top = cy - size * 0.5;
    ctxRef.save();
    ctxRef.globalAlpha = alpha;
    ctxRef.drawImage(image, left, top, size, size);
    if (color !== "#3b2e22") {
      ctxRef.globalCompositeOperation = "source-atop";
      ctxRef.fillStyle = color;
      ctxRef.fillRect(left, top, size, size);
    }
    ctxRef.restore();
    return;
  }
}

function syncMotifControls() {
  motifColsValue.value = `${motifCols}`;
  motifRowsValue.value = `${motifRows}`;
  motifMirrorXInput.checked = motifMirrorX;
  motifMirrorYInput.checked = motifMirrorY;
  motifDrawButton.classList.toggle("control-button--light", motifTool !== "draw");
  motifEraseButton.classList.toggle("control-button--light", motifTool !== "erase");
  motifStatus.textContent =
    motifTool === "draw"
      ? motifMirrorX || motifMirrorY
        ? "Draw / symmetry on"
        : "Draw mode"
      : motifMirrorX || motifMirrorY
      ? "Erase / symmetry on"
      : "Erase mode";
  motifPanel.classList.toggle("is-hidden", motifPanelHidden);
  toggleMotifPanelButton.textContent = motifPanelHidden ? "Show" : "Hide";
  toggleMotifPanelButton.setAttribute("aria-expanded", String(!motifPanelHidden));
}

function getMotifLayout() {
  const bounds = motifCanvas.getBoundingClientRect();
  const innerPadding = Math.max(8, Math.min(bounds.width * 0.02, 18));
  const availableWidth = Math.max(80, bounds.width - innerPadding * 2);
  const availableHeight = Math.max(120, bounds.height - innerPadding * 2);
  const cellSize = Math.max(4, Math.floor(Math.min(availableWidth / motifCols, availableHeight / motifRows)));
  const gridWidth = cellSize * motifCols;
  const gridHeight = cellSize * motifRows;
  const x = Math.round((bounds.width - gridWidth) * 0.5);
  const y = Math.round((bounds.height - gridHeight) * 0.5);
  return { cellSize, gridWidth, gridHeight, x, y };
}

function resizeMotifCanvas() {
  const bounds = motifCanvas.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  motifCanvas.width = Math.max(1, Math.round(bounds.width * DPR));
  motifCanvas.height = Math.max(1, Math.round(bounds.height * DPR));
  motifCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
  renderMotifCanvas();
}

function renderMotifCanvas() {
  if (!motifCanvas.width || !motifCanvas.height) return;

  const bounds = motifCanvas.getBoundingClientRect();
  const { cellSize, gridWidth, gridHeight, x, y } = getMotifLayout();
  motifCtx.clearRect(0, 0, bounds.width, bounds.height);
  motifCtx.fillStyle = "#f8f3e8";
  motifCtx.fillRect(0, 0, bounds.width, bounds.height);

  motifCtx.strokeStyle = "rgba(68, 52, 35, 0.08)";
  motifCtx.lineWidth = 1;
  for (let col = 0; col <= motifCols; col += 1) {
    const drawX = x + col * cellSize + 0.5;
    motifCtx.beginPath();
    motifCtx.moveTo(drawX, y);
    motifCtx.lineTo(drawX, y + gridHeight);
    motifCtx.stroke();
  }

  for (let row = 0; row <= motifRows; row += 1) {
    const drawY = y + row * cellSize + 0.5;
    motifCtx.beginPath();
    motifCtx.moveTo(x, drawY);
    motifCtx.lineTo(x + gridWidth, drawY);
    motifCtx.stroke();
  }

  motifCtx.strokeStyle = "rgba(68, 52, 35, 0.16)";
  for (let col = 0; col <= motifCols; col += 5) {
    const drawX = x + col * cellSize + 0.5;
    motifCtx.beginPath();
    motifCtx.moveTo(drawX, y);
    motifCtx.lineTo(drawX, y + gridHeight);
    motifCtx.stroke();
  }
  for (let row = 0; row <= motifRows; row += 5) {
    const drawY = y + row * cellSize + 0.5;
    motifCtx.beginPath();
    motifCtx.moveTo(x, drawY);
    motifCtx.lineTo(x + gridWidth, drawY);
    motifCtx.stroke();
  }

  for (let row = 0; row < motifRows; row += 1) {
    for (let col = 0; col < motifCols; col += 1) {
      const symbol = motifCells[row]?.[col];
      if (!symbol) continue;
      const cx = x + col * cellSize + cellSize * 0.5;
      const cy = y + row * cellSize + cellSize * 0.5;
      drawMotifSymbol(motifCtx, symbol, cx, cy, cellSize, "#3b2e22", getMotifCellOpacity(row, col));
    }
  }

  motifCtx.strokeStyle = "rgba(68, 52, 35, 0.28)";
  motifCtx.lineWidth = 1.25;
  if (motifMirrorX) {
    const centerX = x + gridWidth * 0.5;
    motifCtx.beginPath();
    motifCtx.moveTo(centerX, y);
    motifCtx.lineTo(centerX, y + gridHeight);
    motifCtx.stroke();
  }
  if (motifMirrorY) {
    const centerY = y + gridHeight * 0.5;
    motifCtx.beginPath();
    motifCtx.moveTo(x, centerY);
    motifCtx.lineTo(x + gridWidth, centerY);
    motifCtx.stroke();
  }

  if (motifHoverCell) {
    motifCtx.fillStyle =
      motifTool === "draw" ? "rgba(217, 95, 79, 0.14)" : "rgba(40, 68, 129, 0.12)";
    motifCtx.fillRect(
      x + motifHoverCell.col * cellSize,
      y + motifHoverCell.row * cellSize,
      cellSize,
      cellSize
    );
  }
}

function getMotifCellFromPointer(clientX, clientY) {
  const bounds = motifCanvas.getBoundingClientRect();
  const { cellSize, gridWidth, gridHeight, x, y } = getMotifLayout();
  const localX = clientX - bounds.left;
  const localY = clientY - bounds.top;
  if (localX < x || localY < y || localX > x + gridWidth || localY > y + gridHeight) {
    return null;
  }

  const col = Math.floor((localX - x) / cellSize);
  const row = Math.floor((localY - y) / cellSize);
  if (col < 0 || col >= motifCols || row < 0 || row >= motifRows) return null;
  return { row, col };
}

function getMirroredMotifCells(row, col) {
  const seen = new Set();
  const cells = [];
  const candidates = [[row, col]];
  if (motifMirrorX) candidates.push([row, motifCols - 1 - col]);
  if (motifMirrorY) candidates.push([motifRows - 1 - row, col]);
  if (motifMirrorX && motifMirrorY) {
    candidates.push([motifRows - 1 - row, motifCols - 1 - col]);
  }

  for (const [candidateRow, candidateCol] of candidates) {
    const key = `${candidateRow}:${candidateCol}`;
    if (seen.has(key)) continue;
    seen.add(key);
    cells.push({ row: candidateRow, col: candidateCol });
  }

  return cells;
}

function paintMotifCell(row, col) {
  const nextValue = motifTool === "draw" ? pickMotifSymbol(row, col) : null;
  for (const cell of getMirroredMotifCells(row, col)) {
    motifCells[cell.row][cell.col] = nextValue;
  }
  renderMotifCanvas();
}

function rebuildMotifGrid() {
  motifCols = Number(motifColsInput.value);
  motifRows = Number(motifRowsInput.value);
  motifMirrorX = motifMirrorXInput.checked;
  motifMirrorY = motifMirrorYInput.checked;
  motifCells = createMotifCells();
  motifHoverCell = null;
  syncMotifControls();
  resizeMotifCanvas();
}

function buildMotifExportCanvas() {
  const cellSize = 22;
  const padding = 48;
  const chartWidth = motifCols * cellSize;
  const chartHeight = motifRows * cellSize;
  motifExportCanvas.width = chartWidth + padding * 2;
  motifExportCanvas.height = chartHeight + padding * 2 + 52;

  motifExportCtx.setTransform(1, 0, 0, 1, 0, 0);
  motifExportCtx.clearRect(0, 0, motifExportCanvas.width, motifExportCanvas.height);
  motifExportCtx.fillStyle = "#f8f3e8";
  motifExportCtx.fillRect(0, 0, motifExportCanvas.width, motifExportCanvas.height);

  const originX = padding;
  const originY = padding + 36;
  motifExportCtx.fillStyle = "#3b2e22";
  motifExportCtx.font = '600 24px Georgia, "Times New Roman", serif';
  motifExportCtx.fillText("framework motif chart", originX, padding - 4);

  motifExportCtx.strokeStyle = "rgba(68, 52, 35, 0.12)";
  motifExportCtx.lineWidth = 1;
  for (let col = 0; col <= motifCols; col += 1) {
    const drawX = originX + col * cellSize + 0.5;
    motifExportCtx.beginPath();
    motifExportCtx.moveTo(drawX, originY);
    motifExportCtx.lineTo(drawX, originY + chartHeight);
    motifExportCtx.stroke();
  }
  for (let row = 0; row <= motifRows; row += 1) {
    const drawY = originY + row * cellSize + 0.5;
    motifExportCtx.beginPath();
    motifExportCtx.moveTo(originX, drawY);
    motifExportCtx.lineTo(originX + chartWidth, drawY);
    motifExportCtx.stroke();
  }

  motifExportCtx.strokeStyle = "rgba(68, 52, 35, 0.18)";
  for (let col = 0; col <= motifCols; col += 5) {
    const drawX = originX + col * cellSize + 0.5;
    motifExportCtx.beginPath();
    motifExportCtx.moveTo(drawX, originY);
    motifExportCtx.lineTo(drawX, originY + chartHeight);
    motifExportCtx.stroke();
  }
  for (let row = 0; row <= motifRows; row += 5) {
    const drawY = originY + row * cellSize + 0.5;
    motifExportCtx.beginPath();
    motifExportCtx.moveTo(originX, drawY);
    motifExportCtx.lineTo(originX + chartWidth, drawY);
    motifExportCtx.stroke();
  }

  for (let row = 0; row < motifRows; row += 1) {
    for (let col = 0; col < motifCols; col += 1) {
      const symbol = motifCells[row]?.[col];
      if (!symbol) continue;
      const cx = originX + col * cellSize + cellSize * 0.5;
      const cy = originY + row * cellSize + cellSize * 0.5;
      drawMotifSymbol(
        motifExportCtx,
        symbol,
        cx,
        cy,
        cellSize,
        "#3b2e22",
        getMotifCellOpacity(row, col)
      );
    }
  }

  return motifExportCanvas;
}

function exportMotifChart() {
  const exportCanvas = buildMotifExportCanvas();
  const link = document.createElement("a");
  link.href = exportCanvas.toDataURL("image/png");
  link.download = "framework-motif-chart.png";
  link.click();
}

function printMotifChart() {
  const exportCanvas = buildMotifExportCanvas();
  const dataUrl = exportCanvas.toDataURL("image/png");
  const printWindow = window.open("", "_blank", "noopener,noreferrer");
  if (!printWindow) return;
  printWindow.document.write(`
    <!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <title>Framework Motif Chart</title>
        <style>
          html, body { margin: 0; padding: 0; background: #ffffff; }
          body { display: grid; place-items: center; padding: 24px; }
          img { max-width: 100%; height: auto; display: block; }
        </style>
      </head>
      <body>
        <img src="${dataUrl}" alt="Framework motif chart" />
      </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
}

function toggleMotifPanel() {
  motifPanelHidden = !motifPanelHidden;
  syncMotifControls();
}

window.addEventListener("resize", resizeMotifCanvas);
window.addEventListener("pointerup", () => {
  motifPointerDown = false;
});

motifDrawButton.addEventListener("click", () => {
  motifTool = "draw";
  syncMotifControls();
  renderMotifCanvas();
});

motifEraseButton.addEventListener("click", () => {
  motifTool = "erase";
  syncMotifControls();
  renderMotifCanvas();
});

motifClearButton.addEventListener("click", () => {
  motifCells = createMotifCells();
  renderMotifCanvas();
});

motifColsInput.addEventListener("input", rebuildMotifGrid);
motifRowsInput.addEventListener("input", rebuildMotifGrid);
motifMirrorXInput.addEventListener("input", rebuildMotifGrid);
motifMirrorYInput.addEventListener("input", rebuildMotifGrid);
motifExportButton.addEventListener("click", exportMotifChart);
motifPrintButton.addEventListener("click", printMotifChart);
toggleMotifPanelButton.addEventListener("click", toggleMotifPanel);

motifCanvas.addEventListener("pointerdown", (event) => {
  motifPointerDown = true;
  const cell = getMotifCellFromPointer(event.clientX, event.clientY);
  motifHoverCell = cell;
  if (cell) {
    paintMotifCell(cell.row, cell.col);
  } else {
    renderMotifCanvas();
  }
});

motifCanvas.addEventListener("pointermove", (event) => {
  const cell = getMotifCellFromPointer(event.clientX, event.clientY);
  motifHoverCell = cell;
  if (motifPointerDown && cell) {
    paintMotifCell(cell.row, cell.col);
  } else {
    renderMotifCanvas();
  }
});

motifCanvas.addEventListener("pointerleave", () => {
  motifHoverCell = null;
  motifPointerDown = false;
  renderMotifCanvas();
});

motifCells = createMotifCells();
initializeMotifSymbolImages();
syncMotifControls();
resizeMotifCanvas();
