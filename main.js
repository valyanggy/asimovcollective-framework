const canvas = document.querySelector("#scene");
const ctx = canvas.getContext("2d");
const warpCountInput = document.querySelector("#warp-count");
const warpWidthInput = document.querySelector("#warp-width");
const weftWidthInput = document.querySelector("#weft-width");
const warpSpacingInput = document.querySelector("#warp-spacing");
const untangleLengthInput = document.querySelector("#untangle-length");
const stripsImageUploadInput = document.querySelector("#strips-image-upload");
const stripsTextUploadInput = document.querySelector("#strips-text-upload");
const stripDensityInput = document.querySelector("#strip-density");
const stripsBgColorInput = document.querySelector("#strips-bg-color");
const yarnColorInput = document.querySelector("#yarn-color");
const peopleBackUploadInput = document.querySelector("#people-back-upload");
const peopleFrontUploadInput = document.querySelector("#people-front-upload");
const peopleRecoverLengthInput = document.querySelector("#people-recover-length");
const untangleResetButton = document.querySelector("#untangle-reset");
const peopleRecoverButton = document.querySelector("#people-recover-button");
const toggleControlsButton = document.querySelector("#toggle-controls");
const toggleTabsButton = document.querySelector("#toggle-tabs");
const basicTab = document.querySelector("#basic-tab");
const textTab = document.querySelector("#text-tab");
const fwMarkTab = document.querySelector("#fw-mark-tab");
const stripsTab = document.querySelector("#strips-tab");
const stripsClassicTab = document.querySelector("#strips-classic-tab");
const peopleWeaveTab = document.querySelector("#people-weave-tab");
const motifTab = document.querySelector("#motif-tab");
const patternMotionTab = document.querySelector("#pattern-motion-tab");
const decodeTab = document.querySelector("#decode-tab");
const deviceTab = document.querySelector("#device-tab");
const mathDeviceTab = document.querySelector("#math-device-tab");
const untangleTab = document.querySelector("#untangle-tab");
const hint = document.querySelector("#hint");
const controlsPanel = document.querySelector(".controls");
const tabsPanel = document.querySelector(".tabs");
const warpCountValue = document.querySelector("#warp-count-value");
const warpWidthValue = document.querySelector("#warp-width-value");
const weftWidthValue = document.querySelector("#weft-width-value");
const warpSpacingValue = document.querySelector("#warp-spacing-value");
const untangleLengthValue = document.querySelector("#untangle-length-value");
const stripDensityValue = document.querySelector("#strip-density-value");
const controlWarpCount = document.querySelector("#control-warp-count");
const controlWarpWidth = document.querySelector("#control-warp-width");
const controlWeftWidth = document.querySelector("#control-weft-width");
const controlWeftWidthLabel = controlWeftWidth.querySelector("span");
const controlYarnColor = document.querySelector("#control-yarn-color");
const controlWarpSpacing = document.querySelector("#control-warp-spacing");
const controlUntangleLength = document.querySelector("#control-untangle-length");
const controlStripsImage = document.querySelector("#control-strips-image");
const controlStripsText = document.querySelector("#control-strips-text");
const controlStripDensity = document.querySelector("#control-strip-density");
const controlStripsBg = document.querySelector("#control-strips-bg");
const controlPeopleBack = document.querySelector("#control-people-back");
const controlPeopleFront = document.querySelector("#control-people-front");
const peopleRecoverPanel = document.querySelector("#people-recover-panel");
const peopleRecoverLengthValue = document.querySelector("#people-recover-length-value");
const motifLab = document.querySelector("#motif-lab");
const motifStatus = document.querySelector("#motif-status");
const motifCanvas = document.querySelector("#motif-canvas");
const motifPanel = document.querySelector(".motif-panel");
const toggleMotifPanelButton = document.querySelector("#toggle-motif-panel");
const motifCtx = motifCanvas.getContext("2d");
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
const scannerTab = document.querySelector("#scanner-tab");
const brandTreeTab = document.querySelector("#brand-tree-tab");
const patternLab = document.querySelector("#pattern-lab");
const brandTreeLab = document.querySelector("#brand-tree-lab");
const decodeLab = document.querySelector("#decode-lab");
const deviceLab = document.querySelector("#device-lab");
const mathDeviceLab = document.querySelector("#math-device-lab");
const decodeStatus = document.querySelector("#decode-status");
const startDecodeCameraButton = document.querySelector("#start-decode-camera");
const decodeDensityInput = document.querySelector("#decode-density");
const decodeScaleInput = document.querySelector("#decode-scale");
const decodeSpacingInput = document.querySelector("#decode-spacing");
const decodeDensityValue = document.querySelector("#decode-density-value");
const decodeScaleValue = document.querySelector("#decode-scale-value");
const decodeSpacingValue = document.querySelector("#decode-spacing-value");
const decodePrinterCanvas = document.querySelector("#decode-printer");
const decodePrinterCtx = decodePrinterCanvas.getContext("2d");
const deviceStatus = document.querySelector("#device-status");
const devicePanelStatus = document.querySelector("#device-panel-status");
const deviceVideoUploadInput = document.querySelector("#device-video-upload");
const deviceBgColorInput = document.querySelector("#device-bg-color");
const deviceBlockColorInput = document.querySelector("#device-block-color");
const deviceSymbolColorInput = document.querySelector("#device-symbol-color");
const mathDeviceStatus = document.querySelector("#math-device-status");
const mathDeviceWhiteUploadInput = document.querySelector("#math-device-white-upload");
const mathDeviceBlueUploadInput = document.querySelector("#math-device-blue-upload");
const mathDeviceYellowUploadInput = document.querySelector("#math-device-yellow-upload");
const mathDeviceXUploadInput = document.querySelector("#math-device-x-upload");
const mathDeviceBgColorInput = document.querySelector("#math-device-bg-color");
const mathDeviceLightColorInput = document.querySelector("#math-device-light-color");
const mathDeviceWarmColorInput = document.querySelector("#math-device-warm-color");
const mathDeviceCoolColorInput = document.querySelector("#math-device-cool-color");
const mathDeviceSpeedInput = document.querySelector("#math-device-speed");
const mathDeviceSpeedValue = document.querySelector("#math-device-speed-value");
const scannerStatus = document.querySelector("#scanner-status");
const startCameraButton = document.querySelector("#start-camera");
const captureFrameButton = document.querySelector("#capture-frame");
const patternUploadInput = document.querySelector("#pattern-upload");
const patternVideo = document.querySelector("#pattern-video");
const patternSourceCanvas = document.querySelector("#pattern-source");
const patternSourceCtx = patternSourceCanvas.getContext("2d");
const gridChartCanvas = document.querySelector("#grid-chart");
const gridChartCtx = gridChartCanvas.getContext("2d");
const flowChartCanvas = document.querySelector("#flow-chart");
const flowChartCtx = flowChartCanvas.getContext("2d");
const decodeVideo = document.querySelector("#decode-video");
const decodeCanvas = document.querySelector("#decode-canvas");
const decodeCtx = decodeCanvas.getContext("2d");
const deviceVideo = document.querySelector("#device-video");
const deviceCanvas = document.querySelector("#device-canvas");
const deviceCtx = deviceCanvas.getContext("2d");
const mathDeviceCanvas = document.querySelector("#math-device-canvas");
const mathDeviceCtx = mathDeviceCanvas.getContext("2d");
const brandTreeSvg = document.querySelector("#brand-tree-svg");
const brandTreeCount = document.querySelector("#brand-tree-count");
const brandTreeKicker = document.querySelector("#brand-tree-kicker");
const brandTreeTitle = document.querySelector("#brand-tree-title");
const brandTreeSummary = document.querySelector("#brand-tree-summary");
const brandTreePath = document.querySelector("#brand-tree-path");
const brandTreeChildCount = document.querySelector("#brand-tree-child-count");
const brandTreeDepth = document.querySelector("#brand-tree-depth");
const brandTreeChildren = document.querySelector("#brand-tree-children");
const brandYarnSvg = document.querySelector("#brand-yarn-svg");
const brandYarnScroll = document.querySelector("#brand-yarn-scroll");
const brandYarnProgressInput = document.querySelector("#brand-yarn-progress");
const brandYarnPhase = document.querySelector("#brand-yarn-phase");

const DPR = Math.min(window.devicePixelRatio || 1, 2);
const CHAIN_POINTS = 240;
const TEXT_TAIL_POINTS = 80;
const UNTANGLE_TAIL_POINTS = 36;
const PATTERN_ROWS = 12;
const PATTERN_COLS = 32;
const CAMERA_SAMPLE_SIZE = 96;
const MIN_SEGMENT_LENGTH = 5;
const MAX_SEGMENT_LENGTH = 9;
const MIN_CHAIN_LENGTH = 1200;
const CHAIN_LENGTH_FACTOR = 1.28;
const SVG_NS = "http://www.w3.org/2000/svg";
const NAV_MODE_HASHES = new Set([
  "basic",
  "text",
  "fw-mark",
  "strips",
  "strips-classic",
  "people-weave",
  "motif",
  "pattern-motion",
  "decode",
  "device",
  "math-device",
  "untangle",
  "scanner",
  "brand-tree",
]);
const BRAND_TREE_DATA = {
  label: "Framework story map",
  summary: "A taxonomy that connects garment construction, operations, interface language, and failure states.",
  children: [
    {
      label: "Garment",
      summary: "The product branch: how a knit is built, joined, stocked, and tuned.",
      children: [
        {
          label: "Construction",
          summary: "Construction defines the making logic before the garment reaches an order screen.",
          children: [
            {
              label: "Knit method",
              summary: "The foundational production route for each garment style.",
              children: [
                { label: "3D whole-garment", summary: "A full-body knit route built around minimal assembly." },
                { label: "Flat panel + link", summary: "Panels are produced separately and linked into a finished garment." },
                { label: "Tubular sleeve", summary: "Sleeves are knitted as tubes for a cleaner structural read." },
                { label: "Intarsia color block", summary: "Color fields become part of the narrative around graphic knit surfaces." },
                { label: "Jacquard", summary: "Pattern-rich knit logic suited to denser visual storytelling." },
                { label: "Rib structure", summary: "Elastic structure that signals fit, edge behavior, and tactility." },
                { label: "Mesh / open", summary: "Open structures that foreground breathability and transparency." },
                { label: "Double-face", summary: "Two-sided construction that hints at reversibility and depth." },
              ],
            },
            {
              label: "Join type",
              summary: "How separate knitted parts become a finished garment.",
              children: [
                { label: "Seamless (whole garment)", summary: "No visible join; the story is continuity." },
                {
                  label: "Linked",
                  summary: "Assembly is visible and configurable, which makes it narratively legible.",
                  children: [
                    { label: "Standard", summary: "A default linking route for regular production." },
                    { label: "Reinforced", summary: "A stronger join used when durability matters." },
                    { label: "Invisible", summary: "A cleaner finish where the join recedes from view." },
                  ],
                },
              ],
            },
            {
              label: "Material",
              summary: "Availability adds an operational layer to the product story.",
              children: [
                { label: "Available", summary: "In-stock yarn and material routes ready for ordering." },
                { label: "Out of stock", summary: "A supply interruption that should surface upstream." },
              ],
            },
            {
              label: "Fiber blend",
              summary: "Fiber pairing shapes feel, pricing, and use-case language.",
              children: [
                { label: "Merino / synthetic", summary: "Performance blend balancing softness with resilience." },
                { label: "Cotton / blend", summary: "Natural-feel route with different drape and seasonality." },
              ],
            },
            {
              label: "Accessories",
              summary: "Production notes that tune how a style is run on the machine.",
              children: [
                { label: "Tension note", summary: "A machine-side tuning note that changes fabric behavior." },
                { label: "Machine speed", summary: "A speed parameter with quality and throughput implications." },
              ],
            },
          ],
        },
      ],
    },
    {
      label: "Order",
      summary: "The order branch turns production logic into customer-facing fulfillment states.",
      children: [
        {
          label: "Fulfillment",
          summary: "Order status language that maps directly onto production progress.",
          children: [
            { label: "Standard", summary: "Normal fulfillment path." },
            { label: "Hover (in-pick)", summary: "A pre-confirmation or staged state before shipping." },
            { label: "Active (shipping)", summary: "The order is in motion and should read as live." },
          ],
        },
        {
          label: "Actions",
          summary: "Decision points that bend the order flow.",
          children: [
            { label: "Reorder", summary: "Repeat an existing order route." },
            { label: "Cancel", summary: "Terminate the order path." },
            { label: "Hold", summary: "Pause fulfillment pending review." },
            { label: "Rush", summary: "Prioritize speed over the default schedule." },
          ],
        },
      ],
    },
    {
      label: "SKU",
      summary: "The SKU branch captures assortment logic and how users navigate variants.",
      children: [
        {
          label: "Size range",
          summary: "The sizing model attached to each SKU family.",
          children: [
            { label: "Default (S-XL)", summary: "The baseline size run." },
            { label: "Minimal (one-size)", summary: "A simplified size strategy." },
            { label: "Extended (XS-3XL)", summary: "A broader size range with wider coverage." },
          ],
        },
        {
          label: "Actions",
          summary: "Catalog controls that shape browsing and comparison.",
          children: [
            { label: "Sort", summary: "Reorders the SKU set for faster scanning." },
            {
              label: "Filter",
              summary: "Slices the assortment into smaller narrative views.",
              children: [
                { label: "By style", summary: "Filter around silhouette or construction family." },
                { label: "By fiber", summary: "Filter by material composition." },
                { label: "By date", summary: "Filter using release or order chronology." },
              ],
            },
            { label: "Expand colorways", summary: "Reveal full color variation inside a single SKU family." },
          ],
        },
      ],
    },
    {
      label: "Brand dashboard",
      summary: "The interface branch where command language and product logic become UI.",
      children: [
        { label: "Title", summary: "The top-level framing copy for the dashboard." },
        {
          label: "Command format",
          summary: "How actions are represented to the user.",
          children: [
            {
              label: "Text",
              summary: "Text-first controls for a more explicit command language.",
              children: [
                { label: "Simple", summary: "Single-action label." },
                { label: "Dropdown", summary: "Text action with nested options." },
              ],
            },
            {
              label: "Icon",
              summary: "Icon-led controls for denser visual interfaces.",
              children: [
                { label: "Simple", summary: "Single icon action." },
                { label: "Dropdown", summary: "Icon action with expanded choices." },
              ],
            },
          ],
        },
        {
          label: "Command state",
          summary: "State logic that tells a user which actions are safe, live, or blocked.",
          children: [
            { label: "Enabled normal", summary: "Ready-to-use primary action." },
            { label: "Enabled destructive", summary: "Available action with higher consequence." },
            { label: "Disabled", summary: "Unavailable action due to state or permissions." },
          ],
        },
      ],
    },
    {
      label: "Keyboard nav",
      summary: "The interaction branch for accessibility and speed.",
      children: [
        { label: "Enter", summary: "Commit or confirm the current focus." },
        { label: "Tab", summary: "Move focus through the interface order." },
        { label: "Arrow up", summary: "Navigate upward through lists or menus." },
        { label: "Arrow down", summary: "Navigate downward through lists or menus." },
      ],
    },
    {
      label: "Error handling",
      summary: "Breakage is part of the story too; failures reveal system edges.",
      children: [
        { label: "Yarn conflict", summary: "A product or production mismatch between intended and available yarn." },
        { label: "Machine load failure", summary: "A manufacturing failure state that interrupts execution." },
      ],
    },
  ],
};
const KNIT_REFERENCE_STRIP_COLORS = [
  "#9ab6ad",
  "#95b4b0",
  "#aac0bf",
  "#b9d6c8",
  "#c6e0c3",
  "#c1dfb2",
  "#a6cb9d",
  "#98c5ab",
  "#87b9b0",
  "#8aa5a7",
  "#95a9a4",
  "#b6ccc5",
  "#d2e7bf",
  "#afd596",
  "#9ecf79",
  "#79c844",
  "#b8d4bf",
  "#c9e1d3",
  "#a5c7be",
  "#89aca7",
  "#6da0a0",
  "#3b7279",
  "#264943",
  "#1b3734",
  "#c9e4ca",
  "#d6ecbf",
  "#bfdcce",
  "#a6c8c3",
  "#8fafa9",
  "#a4ce78",
  "#56a83c",
  "#87c975",
];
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
const DEFAULTS = {
  warpCount: 22,
  warpRadius: 1,
  weftRadius: 4.2,
  warpSpacing: 100,
};
const LAYERED_NAME_VIEWBOX = { width: 1311.08, height: 453.26 };
const FW_MARK_VIEWBOX = { width: 830.8, height: 455.27 };
const FW_MARK_F_POLYGON =
  "589.7 73.44 589.7 0 265.7 0 265.7 73.5 265.7 246.67 265.7 414.4 265.7 514.08 265.7 514.08 352.82 514.08 352.82 514.08 352.82 324.4 352.82 290.16 378.07 290.16 378.06 290.17 471.07 290.17 471.07 290.16 570.26 290.16 570.26 217.44 496.18 217.44 496.19 217.41 414.06 217.41 414.04 217.44 352.82 217.44 352.82 73.44 589.7 73.44";
const FW_MARK_W_PATH =
  "M265.47,80.98s24.52,61.27-59.48,175.27S45.99,369.25,25.99,354.25-49.01,255.25,110.99,87.25s219.96-44.84,223-19c10,85-103.67,264.04-225.76,386.67c0,0,429.8-521.4,386.76-384.67s-211.6,343.91-222,353c0,0,40,20,235-213S845.88-31,828.93,59.62";
const FW_MARK_THREAD_COLOR = "#b09cf4";
const TEXT_GUIDES = [
  {
    id: "f",
    viewBox: LAYERED_NAME_VIEWBOX,
    paths: [
      "M575.96.69c-7.87,12.08-17.25,23.25-28.43,32.41-10.21,8.36-21.94,14.88-34.56,18.77-13.1,4.04-26.9,5.19-40.53,4.02-7.6-.65-15.12-2.03-22.5-3.93-6.05-1.56-11.97-3.58-18.06-4.99-13.2-3.07-26.72-4.84-40.22-5.87-15.34-1.17-30.81-1.31-46.15,0-13.75,1.18-27.8,3.35-40.72,8.35-11.32,4.38-21.93,10.69-31.84,17.65-11.11,7.8-21.65,16.68-30.52,26.99-7.31,8.49-14.38,18.64-16.07,29.98-.36,2.38-.48,4.77-.26,7.16.18,1.91,3.18,1.92,3,0-.98-10.67,4.63-20.83,10.74-29.14,7.89-10.72,17.98-19.92,28.54-27.95,10.05-7.65,20.86-14.53,32.37-19.76,11.81-5.36,24.75-8.02,37.57-9.55,15.23-1.81,30.64-2.02,45.94-1.21,13.99.74,27.98,2.32,41.71,5.13,5.52,1.13,10.94,2.53,16.32,4.18,7.45,2.27,15.06,4.04,22.77,5.13,13.81,1.95,27.91,1.75,41.54-1.36,12.83-2.93,25-8.43,35.79-15.95,11.53-8.04,21.4-18.17,29.81-29.4,2.23-2.97,4.35-6.03,6.37-9.14,1.06-1.62-1.54-3.13-2.59-1.51h0Z",
      "M454.44,79.38c-18.34-6.61-38.79-2.69-55.75,5.96s-32.32,22.81-46.59,36.34c-14.84,14.07-29.3,28.54-43.37,43.38-14.07,14.84-27.74,30.06-40.99,45.63-13.24,15.55-26.06,31.46-38.46,47.69s-24.52,33.25-36.37,50.19c-12,17.16-23.98,34.35-36.96,50.78-12.04,15.24-24.94,29.83-39.28,42.96s-28.79,23.8-45.24,32.59c-16.88,9.02-36.33,16.87-55.84,15.1-4.73-.43-9.37-1.54-13.79-3.29-1.8-.71-2.57,2.19-.8,2.89,18.68,7.4,39.51,2.43,57.3-5.11,17.14-7.26,32.97-17.27,47.48-28.9,14.63-11.73,27.9-25.1,40.11-39.31,13.61-15.83,25.99-32.68,38.04-49.71s23.77-34.17,36.12-50.93c12.15-16.48,24.74-32.64,37.75-48.44,13-15.79,26.42-31.23,40.24-46.3s28.05-29.77,42.65-44.09c7.25-7.11,14.59-14.14,22.05-21.03s14.72-13.24,22.81-18.95c15.85-11.19,34.76-19.29,54.53-17.57,4.63.4,9.18,1.42,13.55,3,1.82.66,2.6-2.24.8-2.89h0Z",
      "M148.85,287.74c13.61-12.96,29.06-23.85,45.59-32.76s34.67-16.04,53.02-21.25c20.34-5.77,41.24-9.39,62.27-11.48,20.24-2.01,40.79-3.03,61.13-2.14,19.11.84,38.51,3.81,56.02,11.85,2.17.99,4.3,2.07,6.4,3.2,1.7.92,3.21-1.67,1.51-2.59-17.24-9.35-36.63-13.49-56.05-14.99-20.39-1.57-41.06-.7-61.41.98s-42.42,4.94-63.08,10.23c-19.01,4.87-37.57,11.56-55.12,20.37-16.94,8.5-32.91,19.01-47.11,31.59-1.8,1.59-3.56,3.22-5.3,4.87-1.4,1.33.72,3.45,2.12,2.12h0Z",
    ],
  },
  {
    id: "r",
    viewBox: LAYERED_NAME_VIEWBOX,
    paths: [
      "M3,120.78c.25-10.91,4.79-21.24,10.4-30.42,6.5-10.63,14.66-20.17,23.15-29.24,8.3-8.87,17.07-17.27,25.69-25.83,6.53-6.48,13.42-13.04,18.54-20.74,1.62-2.43,3.14-5.15,3.54-8.08.16-1.19.14-2.41-.23-3.56-.18-.56-.43-1.12-.74-1.62-.18-.28-.39-.63-.63-.85-.72-.66-1.85-.41-2.74-.36-5.93.35-11.98,1.14-17.59,3.17-3.83,1.39-7.62,3.38-10.36,6.47-4.79,5.41-4.71,12.58-1.9,18.92,3.38,7.63,9.91,13.75,16.73,18.34,8.1,5.45,17.51,9.04,27.21,10.19,10.34,1.22,20.95-.75,29.94-6.09,2.4-1.43,4.66-3.08,6.79-4.88,1.41-1.19-.39-2.99-1.82-2.36-5.63,2.48-10.63,6.41-15.28,10.37-6.31,5.38-12.12,11.32-17.68,17.46-6.47,7.15-12.57,14.63-18.39,22.3-6.02,7.92-11.73,16.08-17.08,24.46-5.05,7.91-9.8,16.02-14.01,24.41-3.55,7.07-6.8,14.38-9.05,21.98-1.63,5.51-2.9,11.48-2.04,17.24.65,4.34,2.99,8.23,7.11,10.03,5.56,2.44,12.21,1.28,17.86-.21,10.39-2.73,20.25-7.6,29.68-12.67,3.11-1.67,6.19-3.4,9.24-5.18,1.67-.97.16-3.56-1.51-2.59-10.29,5.98-20.92,11.73-32.18,15.68-3.67,1.29-7.43,2.38-11.28,2.98-.63.1-1.25.18-2.12.25-.71.06-1.42.1-2.13.1-.65,0-1.31-.01-1.96-.06-.3-.02-.59-.05-.89-.09-.21-.02.24.04-.14-.02-.17-.03-.35-.06-.52-.09-.56-.1-1.11-.24-1.66-.4-.24-.07-.48-.16-.72-.24-.12-.04-.23-.09-.35-.14-.2-.08.29.14-.1-.05-.44-.21-.87-.43-1.28-.7-.19-.12-.38-.26-.57-.39-.32-.23.16.13-.03-.02-.11-.09-.22-.18-.32-.27-.36-.32-.68-.66-.99-1.02-.07-.08-.14-.17-.21-.26.19.24.09.13-.02-.03-.14-.2-.27-.39-.4-.6-.25-.4-.46-.82-.67-1.25-.17-.36.07.19-.02-.05-.04-.11-.09-.22-.13-.33-.09-.26-.18-.51-.26-.77-.16-.51-.29-1.03-.39-1.55-.05-.26-.09-.51-.13-.77-.06-.38.01.11-.01-.1-.02-.15-.04-.3-.05-.45-.12-1.21-.14-2.42-.09-3.63.03-.65.08-1.3.14-1.94.1-.94.1-.99.23-1.83.23-1.49.54-2.96.89-4.42,1.74-7.14,4.53-13.91,7.62-20.47,3.84-8.14,8.25-16,12.96-23.66,5.09-8.29,10.54-16.34,16.29-24.19s11.57-15.19,17.82-22.4c5.58-6.43,11.41-12.66,17.67-18.42,4.87-4.49,9.63-8.53,15.39-11.79,1.06-.6,2.14-1.16,3.26-1.65l-1.82-2.36c-7.93,6.72-17.9,10.39-28.29,10.45-9.56.06-19.06-2.71-27.39-7.32-7.25-4.01-14.14-9.57-18.47-16.67-.91-1.48-1.71-3.07-2.24-4.53s-.99-3.27-1.09-4.43c-.29-3.05.2-5.63,1.78-8.13,1.78-2.83,4.8-4.93,8.03-6.41,4.82-2.21,10.23-3.17,15.47-3.68,1.73-.17,3.47-.28,5.21-.36l-1.06-.44c-.26-.33.15.23.23.36s.35.69.28.53.13.37.16.52c.05.17.16.88.11.43.06.51.05,1.01.01,1.52-.01.19-.05.35,0,.06-.02.14-.04.28-.07.42-.06.29-.13.58-.21.86-.39,1.38-.72,2.06-1.46,3.39-.78,1.42-1.69,2.77-2.64,4.08-5.28,7.23-12.06,13.66-18.46,19.99-8.32,8.23-16.75,16.36-24.73,24.92s-15.94,17.91-22.29,28.03C5.92,96.61,1.35,106.52.23,117.11c-.13,1.22-.2,2.44-.23,3.67-.04,1.93,2.96,1.93,3,0h0Z",
    ],
  },
  {
    id: "ame",
    viewBox: LAYERED_NAME_VIEWBOX,
    paths: [
      "M144.45,122.16c-7.53-5.32-15.29-10.59-24.07-13.64s-17.35-2.89-26.12-1.14c-16.66,3.32-31.32,12.92-43.7,24.22-13.15,12-24.46,26.12-33.91,41.19-5.03,8.03-9.49,16.49-12.61,25.45-2.73,7.82-4.96,16.73-3.68,25.05.96,6.24,4.48,11.92,10.05,15.02s12.73,3.4,19.03,1.82c8.6-2.15,16.74-6.48,24.05-11.41,7.6-5.13,14.57-11.13,21.31-17.33,3.6-3.31,7.09-6.67,10.52-10.13,4.44-4.48,8.87-8.97,13.29-13.46,6.15-6.25,12.3-12.52,18.43-18.79,6.71-6.87,13.41-13.75,20.1-20.65,6.18-6.38,12.34-12.78,18.46-19.22,4.55-4.79,9.09-9.58,13.51-14.49,1.3-1.44,2.6-2.88,3.82-4.39.62-.77,1.72-1.84,1.71-2.92,0-2.25-2.33-1.52-3.42-.72-1.61,1.19-3.12,2.53-4.63,3.85-5.05,4.43-9.81,9.24-14.7,13.84-6.1,5.73-12.18,11.49-18.09,17.41-11.8,11.82-23.29,24.36-32.06,38.65-3.91,6.37-7.27,13.19-9.32,20.39-1.99,6.98-2.01,14.62,1.6,21.1,1.65,2.96,4.08,5.52,7.06,7.16,2.52,1.38,5.32,2.02,8.15,2.36,4.4.52,8.89-.01,13.16-1.13,10.47-2.74,19.97-8.75,28.57-15.14,10.63-7.9,20.37-16.93,29.76-26.25,9.74-9.67,19.09-19.73,28.44-29.79,8.2-8.83,16.34-17.73,25-26.11,3.4-3.29,6.97-6.34,10.56-9.43,6.44-5.54,12.94-11.27,20.55-15.17,3.52-1.8,7.4-3.21,11.39-3.36,1.59-.06,2.88.19,4.17,1.16.81.6,1.45,1.42,1.84,2.35.97,2.29.64,5.01.11,7.36-.67,3.02-1.82,5.93-3.12,8.72-2.78,5.94-6.27,11.43-10.19,16.68-5.6,7.51-11.73,14.62-17.97,21.61-12.44,13.92-25.49,27.39-36.37,42.62-2.76,3.87-5.34,7.86-7.84,11.91-1.98,3.2-5.28,7.17-2.24,10.78,2.12,2.52,5.78,2.59,8.09.31.23-.23.45-.48.68-.71,4.05-4.26,8.11-8.52,12.16-12.78,6.99-7.34,13.97-14.68,20.96-22.02s14.01-14.72,21.02-22.09c4.21-4.42,8.42-8.84,12.63-13.27,9.45-9.92,19.67-19.07,30.77-27.11,12-8.68,24.97-16.27,38.46-22.4,3.43-1.56,6.94-3.01,10.58-4.04.69-.2,1.39-.37,2.1-.52.31-.07.62-.13.93-.18.18-.03.98-.15.58-.1,1-.12,2-.17,3.01-.06-.48-.05.05,0,.23.05s.38.1.57.15c.08.02.17.06.25.09.32.1-.22-.11-.06-.03.14.08.29.16.43.23.07.03.13.09.2.13.15.09-.3-.27-.07-.06.12.11.23.23.35.34.3.28-.11-.26.08.1.07.14.16.29.24.43.16.28-.09-.26-.03-.09.02.08.06.15.08.23.04.16.08.32.13.48.02.08.03.17.05.25.04.18-.03-.42,0-.07.01.2.03.4.04.59,0,.42-.02.84-.06,1.27-.03.32.01-.07,0-.03-.02.11-.03.23-.05.34-.04.25-.09.5-.14.75-.24,1.08-.57,2.14-.95,3.18-.52,1.44-.8,2.06-1.45,3.44-1.4,2.98-3,5.87-4.68,8.7-4.4,7.43-9.29,14.55-14.26,21.61-5.9,8.39-11.96,16.66-18,24.94-6.18,8.47-12.37,16.94-18.39,25.53-5.43,7.74-10.76,15.57-15.64,23.67-3.59,5.96-7.06,12.13-9.42,18.7l2.89.8c3.09-8.84,8.02-17.03,13.44-24.67,6.46-9.12,13.85-17.57,21.61-25.6,8.47-8.77,17.45-17.06,26.75-24.95,9.13-7.75,18.57-15.13,28.29-22.13,8.75-6.29,17.72-12.29,26.98-17.79,7.02-4.17,14.67-8.38,21.95-11.38,2.7-1.11,5.47-2.13,8.31-2.82.56-.13,1.12-.25,1.68-.35.26-.05.52-.09.79-.13-.4.06.25-.03.48-.05.47-.04.93-.07,1.4-.06.19,0,.39.01.58.02.31.02.63.09.28.02.36.07.7.16,1.05.25.47.13-.16-.12.13.05.13.08.28.17.41.24.3.16-.22-.26.06.05.1.11.21.22.31.33-.23-.24-.1-.17.04.09.04.07.07.14.11.2.16.26-.12-.37-.03-.07.04.14.09.28.13.42.02.07.03.15.05.22.09.34,0-.15,0-.05.02.37.02.73,0,1.1-.03.61.05-.1-.04.33-.05.24-.09.47-.15.71-.12.5-.27.99-.44,1.47-.09.25-.18.5-.28.75-.02.06-.21.5-.13.31.07-.16-.13.3-.17.38-.29.64-.6,1.27-.93,1.9-.78,1.48-1.65,2.91-2.57,4.32-3.2,4.93-6.94,9.49-10.43,14.21-8.64,11.66-16.89,23.66-24.12,36.25-5.15,8.97-9.87,18.31-13.16,28.14-2.21,6.6-3.88,13.69-3.47,20.69.3,5.19,1.85,10.23,5.23,14.25,3.16,3.76,7.67,6.12,12.33,7.44,5.75,1.63,11.87,1.87,17.8,1.53,7.51-.43,14.96-1.81,22.25-3.62,8.5-2.12,16.84-4.88,25.02-8.02,9.16-3.52,18.15-7.52,26.94-11.88,9.31-4.62,18.41-9.64,27.3-15.03,9.03-5.48,17.84-11.33,26.37-17.56s16.45-12.57,24.16-19.46c7.21-6.45,14.11-13.27,20.45-20.58,3.01-3.47,5.89-7.04,8.61-10.74,2.28-3.09,4.69-6.22,5.55-10.05,1.58-7.06-2.13-13.69-7.59-17.97-7.28-5.7-16.87-7.88-25.97-7.86-12.77.03-25.25,4.36-36.12,10.87-14.49,8.68-26.48,21.23-36.16,34.96-4.9,6.96-9.16,14.38-12.49,22.22-2.92,6.87-5.17,14.05-6.26,21.45-.95,6.43-1.07,12.98.2,19.38,1.11,5.57,3.37,10.9,6.91,15.36,3.52,4.43,8.25,7.69,13.5,9.72,6.25,2.42,13.13,3.03,19.78,2.64,9.03-.53,17.91-2.79,26.41-5.81,11.5-4.1,22.47-9.61,32.99-15.77,13.78-8.06,26.85-17.3,39.46-27.08,16.08-12.48,31.4-25.94,46.19-39.92,14.43-13.64,28.78-27.39,43-41.25,11.03-10.74,21.94-21.61,32.45-32.86s19.63-21.78,28.87-33.16c10.68-13.16,20.88-26.69,30.88-40.36,1.14-1.56-1.46-3.06-2.59-1.51-10.25,14.01-20.71,27.87-31.68,41.32-9.18,11.24-18.73,22.17-28.67,32.75-10.52,11.2-21.43,22.04-32.44,32.75-14.18,13.79-28.45,27.5-42.84,41.07s-29.83,27.11-45.76,39.43c-12.5,9.67-25.49,18.77-39.17,26.71-10.29,5.97-21,11.34-32.24,15.27-8.27,2.89-16.87,5.06-25.53,5.48-6.61.32-12.74-.3-18.91-2.8-.1-.04-.19-.08-.29-.12.05.02.28.12.02,0-.15-.07-.3-.13-.45-.2-.34-.15-.67-.31-1-.47-.61-.3-1.22-.62-1.81-.96s-1.15-.69-1.71-1.06c-.28-.18-.55-.37-.82-.57-.13-.09-.25-.18-.38-.28-.08-.06-.16-.12-.23-.17-.23-.17.13.1-.02-.01-1.04-.81-2.03-1.7-2.95-2.65-.45-.46-.89-.94-1.31-1.44-.2-.23-.39-.47-.58-.71-.17-.21-.22-.29-.15-.19-.1-.14-.21-.27-.31-.41-3.34-4.54-5.07-9.28-6-14.89-.16-.95-.18-1.1-.27-1.89-.08-.74-.15-1.48-.2-2.22-.11-1.55-.14-3.11-.11-4.66.06-3.39.4-6.5.95-9.63,1.28-7.27,3.67-14.46,6.65-21.05,3.54-7.83,8.01-15.24,13.1-22.16,10.11-13.74,22.66-26.17,37.89-34.12,10.57-5.52,22.58-8.78,34.57-7.81,8.11.66,16.73,3.43,22.3,9.38,2.11,2.26,3.56,4.82,4.13,7.95.18.99.15,3.09-.06,4.13-.33,1.72-.81,2.92-1.62,4.35-2.05,3.62-4.82,6.96-7.42,10.2-2.88,3.6-5.91,7.07-9.06,10.45-6.64,7.14-13.77,13.82-21.2,20.13-7.84,6.67-16.04,12.92-24.48,18.81s-17.39,11.59-26.43,16.83c-8.81,5.11-17.82,9.86-27.02,14.2-8.56,4.04-17.3,7.72-26.23,10.89-7.9,2.81-15.96,5.24-24.17,6.99-6.94,1.48-13.56,2.45-20.72,2.43-1.5,0-3-.06-4.49-.17-.73-.06-1.46-.13-2.19-.21-.16-.02-.33-.04-.49-.06-.25-.03.37.05-.03,0-.08-.01-.16-.02-.24-.03-.36-.05-.72-.11-1.07-.17-2.52-.43-5.02-1.09-7.38-2.07.12.05.09.04-.17-.08-.13-.06-.25-.11-.38-.17-.28-.13-.56-.26-.84-.4-.51-.26-1.01-.54-1.51-.83s-.95-.6-1.41-.92c-.11-.08-.21-.15-.32-.23-.21-.15-.23-.18-.12-.09-.22-.17-.43-.34-.64-.52-.86-.73-1.64-1.54-2.36-2.4-.08-.1-.16-.2-.24-.3-.16-.2.18.25-.06-.08-.17-.23-.34-.47-.5-.71-.31-.46-.6-.93-.87-1.41s-.52-1-.76-1.51c-.12-.27-.12-.27-.07-.15-.05-.13-.1-.25-.15-.38-.11-.29-.22-.58-.32-.87-.4-1.17-.71-2.38-.92-3.6-.05-.3-.1-.6-.14-.9-.03-.2.02.2-.02-.17-.02-.19-.04-.39-.06-.58-.07-.68-.11-1.36-.14-2.04-.05-1.51,0-3.03.12-4.54.27-3.22.95-6.6,1.87-9.99,1.13-4.16,2.6-8.22,4.26-12.19,4.4-10.5,10.09-20.46,16.16-30.07,3.92-6.22,8.06-12.3,12.32-18.29,4.31-6.04,8.89-11.88,13.25-17.88,2.11-2.9,4.15-5.91,5.76-9.12,1.05-2.09,2.01-4.34,2.18-6.7.28-4.01-2.95-5.9-6.58-5.8-5.52.15-11.04,2.59-15.99,4.79-7.88,3.51-15.42,7.78-22.78,12.28-9.27,5.67-18.27,11.79-27.03,18.21-9.71,7.11-19.15,14.6-28.26,22.46-9.14,7.89-17.96,16.15-26.26,24.92-7.62,8.04-14.83,16.52-21.14,25.64-5.11,7.4-9.67,15.3-12.64,23.82-.64,1.83,2.25,2.6,2.89.8,2.3-6.41,6-12.86,9.68-18.91,4.89-8.04,10.21-15.82,15.62-23.52,5.97-8.49,12.09-16.87,18.21-25.25,5.95-8.15,11.91-16.28,17.71-24.54,4.91-6.98,9.75-14.03,14.11-21.37,2.92-4.92,6.04-10.2,7.38-15.82.83-3.47.62-7.65-3.31-8.97-2.01-.68-4.27-.41-6.31-.03-3.16.59-6.22,1.7-9.19,2.9-4.58,1.84-9.02,3.99-13.4,6.25-6.9,3.57-13.68,7.39-20.22,11.59-14.71,9.47-28.26,20.73-40.33,33.4-3.07,3.22-6.14,6.45-9.21,9.68-6.52,6.85-13.05,13.71-19.57,20.56-7.17,7.53-14.33,15.06-21.5,22.59-5.09,5.35-10.18,10.7-15.28,16.05-.88.93-1.74,1.89-2.66,2.79-1.51,1.49-4.42.66-4.28-1.72.05-.88.68-1.66,1.11-2.38.7-1.18,1.42-2.36,2.14-3.53,1.28-2.06,2.58-4.11,3.9-6.14,10.1-15.45,22.85-28.93,35.2-42.57,6.25-6.9,12.44-13.85,18.24-21.12,4.54-5.69,8.88-11.5,12.39-17.89,2.94-5.34,5.76-11.18,6.41-17.31.27-2.52.03-5.25-1.31-7.46s-4.08-4.13-6.79-4.22c-8.23-.27-15.99,4.19-22.46,8.84-5.74,4.13-11.1,8.82-16.45,13.44-8.14,7.03-15.53,14.92-22.88,22.76-9.06,9.65-17.98,19.43-27.14,28.98s-18.94,19.31-29.21,28.1c-8.8,7.54-18.22,14.73-28.75,19.71-7.93,3.75-17.39,6.39-26.01,3.71-6.66-2.07-10.4-8.71-11.03-15.35-.67-7.15,1.99-14.3,4.98-20.68,6.84-14.61,17.44-27.28,28.39-38.97s23.16-22.9,35-34.08c2.9-2.74,5.73-5.52,8.79-8.07.33-.28.66-.55,1-.82.13-.1.25-.2.38-.3-.46.36,0,0,.12-.08.18-.13.37-.25.55-.38.27-.2.48-.11.02-.05-.63.09-1.67-.34-1.72-1.38-.01-.25.27-.68.08-.46-.11.13-.19.3-.29.44-.06.09-.13.17-.19.26-.28.4.19-.24-.06.08-1.09,1.36-2.23,2.66-3.39,3.96-4.14,4.64-8.41,9.15-12.69,13.67-5.95,6.28-11.95,12.52-17.96,18.74-6.62,6.85-13.27,13.68-19.93,20.5-6.17,6.32-12.35,12.63-18.54,18.92-4.66,4.73-9.32,9.46-13.99,14.18-2.06,2.08-4.09,4.19-6.2,6.21-12.82,12.27-26.67,24.93-43.5,31.33-6.42,2.44-13.33,4.09-20.06,1.86-5.68-1.88-9.73-6.5-11.21-12.25-.94-3.66-.82-7.44-.35-11.16.56-4.41,1.64-8.76,3.02-12.98,2.93-8.96,7.32-17.41,12.27-25.41,9.28-15.01,20.46-29.02,33.44-40.99,12.2-11.25,26.63-20.78,43.14-24.02,3.96-.78,8.01-1.18,12.05-1.15,4.31.03,8.63,1.02,12.67,2.47,8.35,2.98,15.77,8.12,22.96,13.2,1.58,1.12,3.08-1.48,1.51-2.59h0Z",
    ],
  },
];
const UNTANGLE_GUIDE = {
  viewBox: { width: 717.44, height: 162.59 },
  path: "M3.4,63.21c-1.12-12.8-.23-26.51,6.51-37.79,5.42-9.08,14.28-15.17,24.23-18.38,11.59-3.74,24.08-4.05,36.12-3.02,6.94.6,13.83,1.7,20.64,3.15,8.81,1.87,17.35,4.7,25.97,7.31,19.82,5.99,39.81,11.73,60.33,14.77,9.09,1.35,18.4,2.44,27.6,2.07,6.19-.25,13.46-.91,18.42-5.04,2.18-1.81,3.8-4.64,3.54-7.53s-1.51-5.52-3.36-7.76c-4.08-4.92-10.57-7.73-16.6-9.37-11.88-3.23-24.77-1.52-35.8,3.76-11.31,5.41-20.5,14.41-28.04,24.28-8.49,11.12-15.09,23.63-20.69,36.41s-10.43,26.53-14.57,40.16c-.97,3.19-1.91,6.39-2.82,9.6-.44,1.53-.79,3.11-1.31,4.62-.72,2.07-1.68,4.09-2.66,6.05-3.79,7.62-9.08,14.55-15.89,19.71-8.91,6.75-19.44,11.33-30.55,12.87-9.25,1.28-20.56.36-26.74-7.6-6.39-8.23-4.88-19.82-1.47-28.95,2.98-7.97,8.38-14.72,15.02-19.97,7.05-5.58,15.39-9.49,23.82-12.49,9.5-3.38,19.35-5.69,29.24-7.57s20.13-3.34,30.24-4.77c9.22-1.3,18.47-2.55,27.61-4.34,7.22-1.42,14.56-3.12,21.23-6.32,2.55-1.23,5.01-2.74,7.07-4.69.92-.88,1.76-1.86,2.46-2.91.33-.49.63-1,.88-1.52.93-1.95-1.23-3.34-2.82-2.09-1.22.96-2.02,2.61-2.7,3.97-1,2.02-1.8,4.16-2.27,6.37-.84,3.98-.2,7.88,1.23,11.64s3.35,7.19,4.46,11c1.19,4.11,1.23,8.44,1.09,12.68-.21,6.59-1.59,14.42,2.03,20.4,2.05,3.39,5.67,5.09,9.59,4.77,4.56-.37,8.84-2.62,12.53-5.19,4.56-3.17,8.61-7.08,12.08-11.41s6.42-9.07,8.27-14.29c1.68-4.76,2.56-10.9.1-15.56-1.05-1.98-3-3.24-5.28-3.01-2.5.25-4.71,1.83-6.5,3.49-4.21,3.91-6.74,9.29-7.96,14.84-1.31,5.93-1.24,13.91,3.89,18.12,6,4.93,14.68,1.55,20.25-2.34,6.55-4.58,11.63-10.69,16.24-17.13.88-1.23,1.75-2.48,2.73-3.63.27-.32.55-.62.85-.91.27-.27.09,0,.15-.13.09-.21.08,0-.25,0-.28-.01-.57-.3-.69-.36.16.09.12.26.05.07.06.17.11.34.16.51.25.88.39,1.79.57,2.69,1.08,5.54,2.71,14.72,9.59,15.59,3.4.43,6.49-1.74,8.53-4.26,2.69-3.33,4.67-7.24,6.49-11.1,1.53-3.26,2.7-6.79,4.5-9.91.08-.14.24-.36.27-.46.16-.54,0,.08,0-.05l-1.56-.37-.03-.03c-.09.21.1.88.12,1.11.02.34.05.67.09,1.01-.06-.49,0,.18.02.39.02.32.02.64.02.97,0,4.09-.43,8.19-.61,12.27-.21,4.61-.38,9.31.37,13.88.47,2.86,1.77,6.9,5.37,6.66,2.09-.13,3.76-1.61,5.3-2.87,3.05-2.5,5.43-5.7,7.96-8.69,1.26-1.48,2.55-2.94,3.99-4.26.69-.63,1.4-1.23,2.17-1.75.38-.26.77-.51,1.17-.74.14-.08.3-.19.45-.25-.4.16-.15-.01-.04.04.19.09.24.07.43.44.25.5.31,1.17.35,1.72.13,1.68,0,3.37-.07,5.04-.14,2.88-.33,5.92.18,8.77.29,1.6,1.02,3.38,2.68,3.94,3.3,1.12,6.74-2.75,8.72-4.83,3.3-3.48,6.19-7.32,9.22-11.03,1.13-1.37,2.25-2.79,3.56-4,.12-.11.72-.61.39-.35.74-.57,1.38-1.25,2.11-1.84,1.12-.9,2.61-1.91,4.13-1.79,3.12.26,4.39,4.65,5.41,6.98,1.41,3.25,2.64,6.61,4.53,9.63,1.75,2.8,4.14,5.25,7.36,6.25,3.04.94,6.58,0,9.45-1.13,6.66-2.65,12.31-7.55,17.03-12.84,4.64-5.2,8.75-11.11,11.41-17.58,1.2-2.92,2.05-5.94,1.66-9.12s-1.73-5.91-4.3-7.66c-4.86-3.31-11.89-.65-16.15,2.5-8.84,6.53-13.23,18.68-12.51,29.43.35,5.12,1.91,10.27,5.37,14.16,1.67,1.88,3.77,3.33,6.08,4.29,3.84,1.6,8.51.59,12.15-1.05,7.6-3.42,13.51-10.36,18.19-17.04,2.29-3.27,4.36-6.67,6.33-10.14.75-1.33,1.46-2.68,2.22-4.01.7-1.22,1.43-3.48,2.75-4.13l-2.05-.54c.61.98.48,2.2.47,3.31-.02,1.41.05,2.81.09,4.21.09,2.8.25,5.59.61,8.37.57,4.39,1.37,10.03,5.06,12.99,7.95,6.39,15.8-5.81,18.89-11.69,2.52-4.81,4.59-10.08,5.36-15.49.26-1.85-2.38-2.72-2.89-.8-1.8,6.8-1.87,14.1-.75,21.01.96,5.92,3.02,12.75,7.91,16.64,5.34,4.24,11.96,2.26,17-1.46,6.91-5.1,11.2-12.3,14.31-20.19,1.8-4.56,3.14-9.34,3.6-14.23.39-4.04.12-8.49-2.09-12.02-.86-1.36-2.61-.66-2.8.76-.46,3.46,2.69,6.32,5.33,7.98,2.99,1.88,6.61,2.37,10.09,2.16,3.72-.23,7.36-1.13,10.94-2.12,1.74-.48,3.46-.99,5.21-1.45.25-.07.63-.09.86-.21.47-.25.1.13.1-.02,0,.01-.31-.33-.26-.33.06,0-.01.22.05.12-.01.02,0,.51,0,.64-.19,1.98-1.06,4.02-1.42,5.94-.46,2.49-.93,4.97-.9,7.56.06,5.14,1.44,10.91,5.49,14.41,4.83,4.17,11.85,4.02,17.24,1.03,5.81-3.22,10.22-9.35,10.86-16.02.34-3.47-.14-7.22-2.51-9.94-1.15-1.32-2.9-2.34-4.71-1.93-1.41.32-2.53,1.63-2.17,3.12.8,3.3,5.64,2.81,8.1,2.32,2.01-.4,3.95-1.21,5.7-2.27,7.11-4.33,11.14-12.21,15.06-19.24.8-1.43,1.6-2.87,2.51-4.24.4-.61.71-1.05,1.02-1.41.18-.22.37-.43.57-.63.12-.12.56-.5.46-.42-.13.1.34-.21.46-.28.26-.15-.11.04-.03,0,.1-.04.22-.08.32-.09-.13.01.12,0,.09,0-.24-.06.54.24.14.03.2.1.57.37.37.2.22.18.41.38.6.58.31.34.77,1.06,1.14,1.71,1.65,2.96,2.66,6.33,3.54,9.59,1.09,4.06,1.81,8.22,2.13,12.41.67,8.8-.73,17.55-.67,26.34.03,3.93.12,8.4,1.52,12.13.87,2.32,2.6,4.39,5.27,4.44,2.49.04,4.77-1.61,6.41-3.33,2.37-2.48,3.98-5.67,5.45-8.74,6.77-14.09,8.56-29.8,10.61-45.11,1.02-7.62,2.1-15.26,3.95-22.73,1.78-7.18,4.15-14.35,7.22-21.09s6.81-13.02,12.13-18.01c1.36-1.28,3.7-2.55,5.42-2.63,1.19-.06,1.97.35,2.54,1.24,1.77,2.75,1.59,6.99,1.32,10.31-.32,3.9-1.11,7.89-2.51,11.55-2.45,6.4-5.81,13.13-9.26,19.34-3.96,7.14-8.2,14.14-11.89,21.44-1.83,3.63-3.53,7.33-4.97,11.14-1.27,3.36-2.2,6.82-3.18,10.28s-1.89,7.01-2.21,10.62c-.16,1.83-.71,7.36,2.24,7.3,2.46-.05,3.96-4.22,4.79-5.97,1.28-2.71,2.44-5.48,3.69-8.2,2.64-5.76,5.48-12.06,10.05-16.57,2.3-2.27,8.7-6.73,10.38-1.75,1.58,4.68-1.95,9.57-4.95,12.78-2,2.14-4.45,3.81-6.76,5.61-2.06,1.61-4.24,3.4-5.41,5.8-.56,1.14-.89,2.4-.86,3.68s.89,2.52,1.67,3.54c1.65,2.16,3.88,3.81,6.29,5.04,5.14,2.62,11.2,3.73,16.94,3.39,2.67-.16,5.34-.61,7.77-1.76,2.73-1.29,5.35-2.8,7.87-4.47,11-7.32,19.91-17.38,27.93-27.76,8.45-10.94,15.98-22.55,23.83-33.92,3.52-5.1,7.09-10.16,10.93-15.02,1.18-1.5-.93-3.64-2.12-2.12-7.97,10.1-14.97,20.93-22.24,31.53-7.59,11.07-15.43,22.08-24.75,31.78-4.29,4.46-8.9,8.66-14,12.18-2.4,1.66-4.91,3.19-7.52,4.51-2.33,1.18-4.64,1.83-7.25,2.02-5.44.4-11.27-.54-16.12-3.09-2.16-1.14-4.25-2.65-5.59-4.73-.14-.22-.27-.44-.4-.67-.16-.28-.25-.8-.22-.32-.04-.55.04-1.08.19-1.61.31-1.04.95-1.95,1.67-2.74,1.87-2.06,4.23-3.64,6.42-5.34,1.12-.87,2.22-1.76,3.23-2.74s1.74-2.05,2.62-3.08c3.04-3.53,5.35-8.9,3.64-13.56-.68-1.85-2.02-3.36-3.94-3.94-2.35-.71-4.89.18-6.93,1.32-5.48,3.07-8.92,8.61-11.77,14.02s-5.04,11.53-8.05,17.05c-.31.57-.63,1.16-1.01,1.68-.1.14-.28.3-.36.44-.22.38-.15-.05.06.04-.48-.21,1.62.35,1.27.58.02-.01-.1-.41-.1-.45-.02-.33-.12-.68-.15-1.02-.07-.79-.07-1.59-.04-2.38.16-3.44,1.05-6.84,1.97-10.14.93-3.36,1.82-6.76,3.02-10.03,1.33-3.64,2.92-7.18,4.65-10.64,3.55-7.12,7.65-13.94,11.53-20.87,1.96-3.49,3.87-7.02,5.62-10.62,1.53-3.15,2.8-6.39,4.2-9.59,1.52-3.49,2.33-7.29,2.83-11.05.69-5.2,1.46-17.89-7-17-5.67.6-9.78,5.85-12.88,10.11-4.28,5.88-7.36,12.57-9.88,19.36s-4.51,13.7-5.88,20.78-2.35,14.88-3.35,22.35c-1.99,14.8-4.36,30.07-12.03,43.16-1.27,2.17-2.99,4.62-5.43,5.58-2.03.8-3.25-.58-3.86-2.44-1.26-3.84-1.29-8.24-1.25-12.25.05-4.21.4-8.41.63-12.62.48-8.48.06-16.85-2.09-25.11-.89-3.42-1.98-6.9-3.59-10.05-.66-1.29-1.45-2.64-2.57-3.59-5.01-4.26-9.17,4.83-11,8.14-3.65,6.58-7.54,14.24-14.43,17.95-1.63.88-3.44,1.48-5.29,1.66-.79.08-1.68.17-2.46-.03-.37-.1-.76-.51-.8,0-.03.37-.05.16.41.27,1.58.38,2.5,2.61,2.86,4.01,1.65,6.47-2.15,13.48-7.35,17.18-4.57,3.25-11.39,4.43-15.81.22-3.62-3.45-4.43-9.01-4.17-13.77.11-2.1.55-4.53.98-6.33.49-2.05,1.6-4.22,1.27-6.37-.51-3.22-3.88-2.22-6.05-1.62-3.41.94-6.79,1.98-10.27,2.61-3.28.59-6.78.82-9.98-.27-2.48-.84-6.36-3.41-5.96-6.44l-2.8.76c1.73,2.76,1.96,6.13,1.78,9.31-.23,3.97-1.22,7.89-2.49,11.65-2.41,7.12-5.96,14.28-11.61,19.38-3.95,3.56-9.95,7.51-15.1,4.38-4.51-2.75-6.43-8.84-7.44-13.73-1.46-6.98-1.45-14.55.37-21.46l-2.89-.8c-.61,4.26-2.03,8.43-3.85,12.32s-4.13,7.94-7.17,11.14c-2.1,2.21-5.36,4.51-8.31,2.31-1.49-1.11-2.28-2.94-2.77-4.67-.7-2.43-1.19-4.89-1.47-7.41-.3-2.74-.37-5.47-.49-8.22-.11-2.52.46-5.64-.94-7.9-.45-.72-1.31-.91-2.05-.54-1.47.73-2.22,2.31-2.95,3.69-.64,1.21-1.34,2.39-2.01,3.59-1.63,2.96-3.33,5.88-5.16,8.72-4.18,6.5-9.15,12.94-15.66,17.26-3.13,2.07-6.73,3.65-10.56,3.45-2.44-.13-4.62-1.24-6.43-2.84-3.22-2.85-4.89-6.93-5.56-11.1-1.46-9.03,1.52-19.48,7.7-26.25,3.03-3.32,7.17-5.98,11.74-6.39,5.95-.54,8.24,5.52,7.08,10.51-1.28,5.46-4.6,10.64-7.86,15.1-3.81,5.22-8.4,10.11-13.74,13.79-2.43,1.67-5.05,3.14-7.89,4.01-2.56.79-5.18,1.22-7.61-.18s-4.09-4.07-5.36-6.59c-1.42-2.82-2.58-5.78-3.79-8.68-1.09-2.62-2.67-5.47-5.44-6.59s-5.68.24-7.89,1.99c-2.81,2.22-5.1,4.86-7.35,7.64-2.66,3.3-5.26,6.67-8.18,9.75-1.14,1.2-2.45,2.52-3.67,3.35-.27.19-.55.36-.84.52-.13.07-.26.14-.4.2.02,0,.1-.03-.19.06-.12.04-.24.07-.36.09-.29.06.28-.07,0,0-.05.01-.44.06-.17,0,.24-.05-.28-.1-.06-.02.24.09-.09-.04-.14-.1.2.22.08.08-.02-.05-.21-.27.09.15-.06-.08-.09-.14-.16-.28-.23-.43.09.2-.17-.57-.21-.76-.09-.39-.14-.7-.18-1.08-.28-2.7-.09-5.5.04-8.21.11-2.43.47-5.54-.87-7.72-.62-1-1.67-1.63-2.85-1.67-1.49-.05-2.98,1.23-4.11,2.09-5.49,4.23-8.9,10.51-14.28,14.88-.62.5-1.24.98-1.96,1.33-.39.19-.66.27-1.16.24.53.03-.42-.13-.19-.06-.11-.03-.17-.1-.26-.18s-.17-.18-.26-.27c0,0,.08.13-.07-.1-.17-.26-.31-.53-.44-.81,0-.02.02.07-.08-.2-.05-.13-.1-.27-.14-.41-.12-.37-.22-.74-.31-1.11-.18-.76-.32-1.6-.39-2.29-.22-1.96-.28-3.94-.29-5.91-.01-4.2.26-8.39.51-12.57.17-2.92.21-5.77.11-8.67-.04-1.14-.28-2.76-1.59-3.12-1.22-.33-2.09.67-2.66,1.59-1.56,2.55-2.53,5.55-3.76,8.26-1.58,3.49-3.26,6.98-5.37,10.19-1.54,2.33-3.6,5.28-6.66,5.59s-4.82-2.65-5.72-5.08-1.61-5.16-2.13-7.82c-.28-1.44-.39-3.19-1.16-4.48-.88-1.48-2.51-1.35-3.71-.35-1.72,1.44-3,3.55-4.29,5.36-2.04,2.85-4.09,5.6-6.47,8.19-4.52,4.92-10.02,10.08-16.68,11.76-2.77.7-6.1.77-8.5-.99-2.08-1.53-3.09-4.03-3.56-6.49-.53-2.79-.34-5.75.24-8.51.5-2.41,1.29-4.95,2.36-7.17s2.48-4.22,4.18-5.96c1.35-1.38,2.97-2.77,4.88-3.25.59-.15,1.17-.13,1.61.07.67.3,1.16,1.05,1.48,1.81.89,2.11.98,4.65.79,6.91-.37,4.26-2.15,8.38-4.25,12.06-4.6,8.09-11.56,15.61-19.8,20.07-2.9,1.57-6.57,2.94-9.53,2.46-1.44-.23-2.57-.76-3.5-1.64-1.18-1.11-1.94-2.6-2.44-4.23-.91-2.97-.84-6.06-.75-9.14.11-4.05.44-8.1.3-12.15-.12-3.58-.67-7.16-1.91-10.53s-2.84-6.32-4.01-9.58-1.66-6.45-.89-9.8c.44-1.93,1.14-3.8,2.05-5.57.43-.84,1.07-2.51,2-2.91l-1.16.15.17.04-.9-.69.11.21v-1.51c-.27.56-.58,1.1-.92,1.62-.49.73-.43.66-1,1.3-.43.48-.88.94-1.36,1.37-.25.22-.5.44-.76.65-.41.34-.17.15-.66.5-2.59,1.88-5.52,3.24-8.28,4.27-7.92,2.98-16.38,4.52-24.71,5.9-10.28,1.7-20.63,3.01-30.94,4.54-10.88,1.61-21.75,3.42-32.44,6.04-10.06,2.47-20.05,5.65-29.29,10.41-8.37,4.32-16.08,10.1-21.66,17.76-2.76,3.79-4.91,8.01-6.41,12.45-.79,2.32-1.39,4.7-1.82,7.12-.49,2.75-.95,5.65-.75,8.44.41,5.9,2.23,11.76,6.33,16.15,3.55,3.81,8.47,6.06,13.53,7.03,11.69,2.25,24.25-.91,34.82-5.93,5.98-2.84,11.6-6.63,16.39-11.21,6.66-6.36,11.52-14.36,14.86-22.89,1.29-3.3,2.01-6.9,3.01-10.3s2.08-6.94,3.18-10.39c2.31-7.25,4.79-14.44,7.52-21.54,5.45-14.16,11.87-28.08,20.21-40.78,7.39-11.26,16.57-21.9,28.35-28.71,11.07-6.4,24.56-8.96,37.05-5.69,6.07,1.59,13.23,4.48,16.69,10.08,1.48,2.4,2.17,5.24.6,7.76-1.58,2.52-4.62,3.8-7.36,4.59-7.61,2.17-15.94,1.71-23.73,1.1-10.96-.86-21.82-2.7-32.55-5.08-10.92-2.42-21.7-5.39-32.43-8.54-5.23-1.54-10.44-3.12-15.65-4.71-4.76-1.45-9.5-3.02-14.35-4.18C82.64,2.06,67.95-.1,53.39.69c-11.95.64-24.33,3.35-34.21,10.41C9.26,18.19,3.31,28.98,1.16,40.86c-1.34,7.37-1.41,14.9-.75,22.35.17,1.91,3.17,1.93,3,0h0Z",
};

let width = 0;
let height = 0;
let segmentLength = 0;
let points = [];
let cursor = { x: 0, y: 0 };
let anchor = { x: 0, y: 0 };
let warpXs = [];
let lastTime = 0;
let pointerInside = false;
let warpRadius = DEFAULTS.warpRadius;
let weftRadius = DEFAULTS.weftRadius;
let warpCount = DEFAULTS.warpCount;
let warpSpacing = DEFAULTS.warpSpacing;
let previousWarpCrossings = [];
let currentMode = "basic";
let brandTreeRoot = null;
let brandTreeIndex = new Map();
let brandTreeSelectedId = null;
let brandTreeHoveredId = null;
let brandYarnRootId = null;
let brandYarnProgress = 0;
let textTailSegmentLength = 8;
let textThreads = [];
let activeTextThreadId = null;
let activeFWMarkThread = false;
let untangleThread = null;
let untangleDragActive = false;
let untangleLength = 0;
let controlsHidden = false;
let tabsHidden = false;
let patternMatrix = [];
let patternStream = null;
let patternImageLoaded = false;
let lastPatternAnalysis = 0;
let scannerAutoStartAttempted = false;
let scannerFrozen = false;
let uploadedPatternImage = null;
let textStripBands = [];
let stripsImage = null;
let stripsTextImage = null;
let stripDensity = Number(stripDensityInput.value);
let stripsBgColor = stripsBgColorInput.value;
let yarnColor = yarnColorInput.value;
let peopleBackImage = null;
let peopleFrontImage = null;
let peopleWeaveRecovering = false;
let peopleWeaveHistory = [];
let stripSampleImageData = null;
let stripSampleImageWidth = 0;
let stripSampleImageHeight = 0;
let stripFabricScan = 0;
let motifCols = Number(motifColsInput.value);
let motifRows = Number(motifRowsInput.value);
let motifMirrorX = motifMirrorXInput.checked;
let motifMirrorY = motifMirrorYInput.checked;
let motifTool = "draw";
let motifCells = [];
let motifHoverCell = null;
let motifPointerDown = false;
let motifPanelHidden = false;
let lastDecodeRender = 0;
let lastDecodePrint = 0;
let lastDeviceRender = 0;
let lastMathDeviceRender = 0;
let lastPatternMotionRender = 0;
let decodeDensity = Number(decodeDensityInput.value);
let decodeScale = Number(decodeScaleInput.value);
let decodeSpacing = Number(decodeSpacingInput.value);
let decodePrinterRows = [];
let deviceVideoLoaded = false;
let deviceBgColor = deviceBgColorInput.value;
let deviceBlockColor = deviceBlockColorInput.value;
let deviceSymbolColor = deviceSymbolColorInput.value;
let mathDeviceBgColor = mathDeviceBgColorInput.value;
let mathDeviceLightColor = mathDeviceLightColorInput.value;
let mathDeviceWarmColor = mathDeviceWarmColorInput.value;
let mathDeviceCoolColor = mathDeviceCoolColorInput.value;
let mathDeviceSpeed = Number(mathDeviceSpeedInput.value);
const mathDeviceTileImages = {
  white: null,
  blue: null,
  yellow: null,
  x: null,
};
const motifSymbolImages = new Map();
const motifSymbolImagesLight = new Map();
let fwMarkThread = null;
let fwMarkBasePolygon = [];
const measureSvg = document.createElementNS(SVG_NS, "svg");
measureSvg.setAttribute("width", "0");
measureSvg.setAttribute("height", "0");
measureSvg.style.position = "absolute";
measureSvg.style.opacity = "0";
measureSvg.style.pointerEvents = "none";
document.body.appendChild(measureSvg);
const patternAnalysisCanvas = document.createElement("canvas");
const patternAnalysisCtx = patternAnalysisCanvas.getContext("2d");
const stripSampleCanvas = document.createElement("canvas");
const stripSampleCtx = stripSampleCanvas.getContext("2d");
const motifExportCanvas = document.createElement("canvas");
const motifExportCtx = motifExportCanvas.getContext("2d");
const decodeAnalysisCanvas = document.createElement("canvas");
const decodeAnalysisCtx = decodeAnalysisCanvas.getContext("2d");
const deviceAnalysisCanvas = document.createElement("canvas");
const deviceAnalysisCtx = deviceAnalysisCanvas.getContext("2d");

function slugifyLabel(label) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function buildBrandTreeIndex(rootNode) {
  const index = new Map();

  function visit(node, parent = null, depth = 0) {
    const baseId = slugifyLabel(node.label);
    const siblingCount = Array.from(index.values()).filter((entry) => entry.baseId === baseId).length;
    const id = siblingCount === 0 ? baseId : `${baseId}-${siblingCount + 1}`;
    const nextNode = {
      ...node,
      baseId,
      id,
      parentId: parent?.id ?? null,
      depth,
      children: [],
    };
    index.set(id, nextNode);
    nextNode.children = (node.children ?? []).map((child) => visit(child, nextNode, depth + 1));
    return nextNode;
  }

  return {
    root: visit(rootNode),
    index,
  };
}

function getBrandTreePath(nodeId) {
  const path = [];
  let cursorNode = brandTreeIndex.get(nodeId) ?? null;
  while (cursorNode) {
    path.unshift(cursorNode);
    cursorNode = cursorNode.parentId ? brandTreeIndex.get(cursorNode.parentId) ?? null : null;
  }
  return path;
}

function countBrandTreeNodes(node) {
  return 1 + (node.children ?? []).reduce((sum, child) => sum + countBrandTreeNodes(child), 0);
}

function countBrandTreeLeaves(node) {
  if (!node.children?.length) return 1;
  return node.children.reduce((sum, child) => sum + countBrandTreeLeaves(child), 0);
}

function hashString(value) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function lerp(start, end, amount) {
  return start + (end - start) * amount;
}

function getBrandTreeMaxDepth(node) {
  if (!node.children?.length) return node.depth;
  return Math.max(...node.children.map(getBrandTreeMaxDepth));
}

function getBrandTreeActivePathIds() {
  return new Set(getBrandTreePath(brandTreeHoveredId ?? brandTreeSelectedId).map((node) => node.id));
}

function getBrandTreeNodeByLabels(labels) {
  let cursorNode = brandTreeRoot;
  for (const label of labels) {
    cursorNode = cursorNode?.children.find((child) => child.label === label) ?? null;
  }
  return cursorNode;
}

function getBrandYarnPhaseLabel(progress) {
  if (progress < 0.2) return "Rigid taxonomy";
  if (progress < 0.45) return "Tension easing";
  if (progress < 0.75) return "Branch dropping";
  return "Loose yarn";
}

function easeInOutCubic(value) {
  return value < 0.5 ? 4 * value * value * value : 1 - ((-2 * value + 2) ** 3) / 2;
}

function buildBrandThreadPath(startX, startY, endX, endY, seedValue) {
  const horizontalDistance = endX - startX;
  const verticalDistance = endY - startY;
  const bend = horizontalDistance * (0.22 + (seedValue % 5) * 0.035);
  const sway = verticalDistance * 0.18 + ((seedValue % 17) - 8) * 2.4;
  const midX = startX + horizontalDistance * 0.42;
  const c1x = startX + bend;
  const c1y = startY + sway;
  const c2x = endX - bend * 0.58;
  const c2y = endY - sway * 0.72;
  return `M ${startX} ${startY} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${endX} ${endY}`;
}

function buildRigidToYarnPath(startX, startY, endX, endY, progress, seedValue, index, total) {
  const release = easeInOutCubic(progress);
  const fanOffset = (index - (total - 1) / 2) * 2.4;
  const rigidC1x = lerp(startX + 110, startX + 180, index / Math.max(total - 1, 1));
  const rigidC1y = startY + fanOffset;
  const rigidC2x = lerp(endX - 250, endX - 165, index / Math.max(total - 1, 1));
  const rigidC2y = lerp(endY - 40, endY + 20, index / Math.max(total - 1, 1));

  const strandVariance = (seedValue % 29) - 14;
  const sag = 120 + index * 14 + Math.abs(strandVariance) * 5;
  const looseC1x = startX + 140 + index * 8;
  const looseC1y = startY - 12 + index * 4;
  const looseC2x = lerp(endX - 250, endX - 90, release) + strandVariance * 2.6;
  const looseC2y = endY + sag;

  const c1x = lerp(rigidC1x, looseC1x, release);
  const c1y = lerp(rigidC1y, looseC1y, release);
  const c2x = lerp(rigidC2x, looseC2x, release);
  const c2y = lerp(rigidC2y, looseC2y, release);

  return `M ${startX} ${startY} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${endX} ${endY}`;
}

function layoutBrandTree(root) {
  const positions = new Map();
  let nextLeafIndex = 0;

  function visit(node) {
    if (!node.children.length) {
      positions.set(node.id, { row: nextLeafIndex, depth: node.depth });
      nextLeafIndex += 1;
      return positions.get(node.id).row;
    }

    const childRows = node.children.map(visit);
    const row = childRows.reduce((sum, value) => sum + value, 0) / childRows.length;
    positions.set(node.id, { row, depth: node.depth });
    return row;
  }

  visit(root);
  return {
    positions,
    leafCount: Math.max(nextLeafIndex, 1),
    maxDepth: getBrandTreeMaxDepth(root),
  };
}

function updateBrandTreeDetails() {
  const node = brandTreeIndex.get(brandTreeSelectedId) ?? brandTreeRoot;
  const path = getBrandTreePath(node.id);
  const childCount = node.children.length;

  brandTreeKicker.textContent = childCount > 0 ? "Branch" : "Leaf";
  brandTreeTitle.textContent = node.label;
  brandTreeSummary.textContent = node.summary;
  brandTreeChildCount.textContent = `${childCount}`;
  brandTreeDepth.textContent = `${node.depth}`;
  brandTreePath.replaceChildren();

  path.forEach((pathNode) => {
    const item = document.createElement("span");
    item.className = "brand-tree-path-item";
    item.textContent = pathNode.label;
    brandTreePath.appendChild(item);
  });

  brandTreeChildren.replaceChildren();
  if (!childCount) {
    const empty = document.createElement("span");
    empty.className = "brand-tree-pill brand-tree-pill--muted";
    empty.textContent = "Terminal node";
    brandTreeChildren.appendChild(empty);
    return;
  }

  node.children.forEach((child) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "brand-tree-pill";
    button.textContent = child.label;
    button.addEventListener("click", () => {
      selectBrandTreeNode(child.id);
    });
    brandTreeChildren.appendChild(button);
  });
}

function renderBrandTree() {
  if (!brandTreeSvg || !brandTreeRoot) return;

  const layout = layoutBrandTree(brandTreeRoot);
  const paddingLeft = 64;
  const paddingTop = 48;
  const rowGap = 48;
  const depthGap = 220;
  const widthValue = paddingLeft + layout.maxDepth * depthGap + 360;
  const heightValue = paddingTop * 2 + (layout.leafCount - 1) * rowGap + 60;
  const activePathIds = getBrandTreeActivePathIds();

  brandTreeSvg.setAttribute("viewBox", `0 0 ${widthValue} ${heightValue}`);
  brandTreeSvg.setAttribute("height", `${heightValue}`);
  brandTreeSvg.replaceChildren();

  const linkLayer = document.createElementNS(SVG_NS, "g");
  const nodeLayer = document.createElementNS(SVG_NS, "g");

  brandTreeIndex.forEach((node) => {
    if (!node.parentId) return;
    const parentNode = brandTreeIndex.get(node.parentId);
    const nodePosition = layout.positions.get(node.id);
    const parentPosition = layout.positions.get(parentNode.id);
    const startX = paddingLeft + parentPosition.depth * depthGap + 18;
    const startY = paddingTop + parentPosition.row * rowGap;
    const endX = paddingLeft + nodePosition.depth * depthGap - 18;
    const endY = paddingTop + nodePosition.row * rowGap;
    const inActivePath = activePathIds.has(node.id) && activePathIds.has(parentNode.id);
    const seedValue = hashString(`${parentNode.id}:${node.id}`);
    const pathData = buildBrandThreadPath(startX, startY, endX, endY, seedValue);
    const shadow = document.createElementNS(SVG_NS, "path");
    shadow.setAttribute("d", pathData);
    shadow.setAttribute(
      "class",
      `brand-tree-link brand-tree-link--shadow${inActivePath ? " is-active" : ""}${activePathIds.size && !inActivePath ? " is-muted" : ""}`
    );
    linkLayer.appendChild(shadow);

    const thread = document.createElementNS(SVG_NS, "path");
    thread.setAttribute("d", pathData);
    thread.setAttribute(
      "class",
      `brand-tree-link brand-tree-link--thread${inActivePath ? " is-active" : ""}${activePathIds.size && !inActivePath ? " is-muted" : ""}`
    );
    linkLayer.appendChild(thread);
  });

  brandTreeIndex.forEach((node) => {
    const position = layout.positions.get(node.id);
    const x = paddingLeft + position.depth * depthGap;
    const y = paddingTop + position.row * rowGap;
    const group = document.createElementNS(SVG_NS, "g");
    const isSelected = node.id === brandTreeSelectedId;
    const isHovered = node.id === brandTreeHoveredId;
    const isAncestor = activePathIds.has(node.id) && !isSelected && !isHovered;
    const isBranch = node.children.length > 0;
    const isMuted = activePathIds.size > 0 && !activePathIds.has(node.id) && brandTreeSelectedId !== node.id;
    group.setAttribute(
      "class",
      `brand-tree-node${isSelected ? " is-selected" : ""}${isHovered ? " is-hovered" : ""}${isAncestor ? " is-ancestor" : ""}${isBranch ? " is-branch" : ""}${isMuted ? " is-muted" : ""}`
    );
    group.setAttribute("transform", `translate(${x}, ${y})`);
    group.setAttribute("tabindex", "0");
    group.setAttribute("role", "button");
    group.setAttribute("aria-label", `${node.label}, depth ${node.depth}`);

    const circle = document.createElementNS(SVG_NS, "circle");
    circle.setAttribute("r", isBranch ? "8" : "6");
    group.appendChild(circle);

    const label = document.createElementNS(SVG_NS, "text");
    label.setAttribute("class", "brand-tree-node__label");
    label.setAttribute("x", "18");
    label.setAttribute("y", "4");
    label.textContent = node.label;
    group.appendChild(label);

    const meta = document.createElementNS(SVG_NS, "text");
    meta.setAttribute("class", "brand-tree-node__meta");
    meta.setAttribute("x", "18");
    meta.setAttribute("y", "20");
    meta.textContent = node.children.length > 0 ? `${node.children.length} branches` : "detail node";
    group.appendChild(meta);

    const activate = () => selectBrandTreeNode(node.id);
    group.addEventListener("mouseenter", () => {
      brandTreeHoveredId = node.id;
      renderBrandTree();
    });
    group.addEventListener("mouseleave", () => {
      brandTreeHoveredId = null;
      renderBrandTree();
    });
    group.addEventListener("focus", () => {
      brandTreeHoveredId = node.id;
      renderBrandTree();
    });
    group.addEventListener("blur", () => {
      brandTreeHoveredId = null;
      renderBrandTree();
    });
    group.addEventListener("click", activate);
    group.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activate();
      }
    });
    nodeLayer.appendChild(group);
  });

  brandTreeSvg.append(linkLayer, nodeLayer);
}

function renderBrandYarnScene() {
  if (!brandYarnSvg || !brandTreeRoot || !brandYarnRootId) return;

  const rootNode = brandTreeIndex.get(brandYarnRootId);
  const childNodes = rootNode?.children ?? [];
  if (!rootNode || childNodes.length === 0) return;

  const widthValue = 1200;
  const heightValue = 780;
  const startX = 118;
  const startY = 98;
  const endX = 1028;
  const rigidTop = 560;
  const rigidGap = 28;
  const looseTop = 582;
  const looseGap = 26;
  const progress = clamp(brandYarnProgress, 0, 1);
  const activeNodeId = brandTreeHoveredId ?? brandTreeSelectedId;

  brandYarnSvg.setAttribute("viewBox", `0 0 ${widthValue} ${heightValue}`);
  brandYarnSvg.replaceChildren();

  const background = document.createElementNS(SVG_NS, "rect");
  background.setAttribute("width", `${widthValue}`);
  background.setAttribute("height", `${heightValue}`);
  background.setAttribute("fill", "transparent");
  brandYarnSvg.appendChild(background);

  const threadLayer = document.createElementNS(SVG_NS, "g");
  const nodeLayer = document.createElementNS(SVG_NS, "g");

  childNodes.forEach((node, index) => {
    const rigidY = rigidTop + index * rigidGap;
    const looseY = looseTop + index * looseGap + index * index * 3.5;
    const endY = lerp(rigidY, looseY, easeInOutCubic(progress));
    const seedValue = hashString(node.id);
    const pathData = buildRigidToYarnPath(startX, startY, endX, endY, progress, seedValue, index, childNodes.length);
    const isActive = activeNodeId === node.id || activeNodeId === rootNode.id;
    const shadow = document.createElementNS(SVG_NS, "path");
    shadow.setAttribute("d", pathData);
    shadow.setAttribute("class", "brand-yarn-thread brand-yarn-thread--shadow");
    shadow.setAttribute("stroke-width", `${lerp(3.2, 8.8, progress)}`);
    shadow.setAttribute("opacity", isActive ? "0.18" : "0.08");
    threadLayer.appendChild(shadow);

    const thread = document.createElementNS(SVG_NS, "path");
    thread.setAttribute("d", pathData);
    thread.setAttribute("class", "brand-yarn-thread brand-yarn-thread--main");
    thread.setAttribute("stroke-width", `${lerp(1.1, 2.1, progress)}`);
    thread.setAttribute("opacity", activeNodeId && !isActive ? "0.22" : "0.72");
    thread.addEventListener("mouseenter", () => {
      brandTreeHoveredId = node.id;
      renderBrandYarnScene();
    });
    thread.addEventListener("mouseleave", () => {
      brandTreeHoveredId = null;
      renderBrandYarnScene();
    });
    thread.addEventListener("click", () => {
      selectBrandTreeNode(node.id);
    });
    threadLayer.appendChild(thread);

    const leafGroup = document.createElementNS(SVG_NS, "g");
    leafGroup.setAttribute(
      "class",
      `brand-yarn-node brand-yarn-node--leaf${brandTreeSelectedId === node.id ? " is-selected" : ""}${brandTreeHoveredId === node.id ? " is-hovered" : ""}`
    );
    leafGroup.setAttribute("transform", `translate(${endX}, ${endY})`);
    leafGroup.setAttribute("tabindex", "0");
    leafGroup.setAttribute("role", "button");
    leafGroup.setAttribute("aria-label", node.label);

    const dot = document.createElementNS(SVG_NS, "circle");
    dot.setAttribute("r", "2.4");
    leafGroup.appendChild(dot);

    const label = document.createElementNS(SVG_NS, "text");
    label.setAttribute("x", "14");
    label.setAttribute("y", "4");
    label.textContent = node.label;
    leafGroup.appendChild(label);

    const activate = () => selectBrandTreeNode(node.id);
    leafGroup.addEventListener("mouseenter", () => {
      brandTreeHoveredId = node.id;
      renderBrandYarnScene();
    });
    leafGroup.addEventListener("mouseleave", () => {
      brandTreeHoveredId = null;
      renderBrandYarnScene();
    });
    leafGroup.addEventListener("focus", () => {
      brandTreeHoveredId = node.id;
      renderBrandYarnScene();
    });
    leafGroup.addEventListener("blur", () => {
      brandTreeHoveredId = null;
      renderBrandYarnScene();
    });
    leafGroup.addEventListener("click", activate);
    leafGroup.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activate();
      }
    });
    nodeLayer.appendChild(leafGroup);
  });

  const rootGroup = document.createElementNS(SVG_NS, "g");
  rootGroup.setAttribute(
    "class",
    `brand-yarn-node${brandTreeSelectedId === rootNode.id ? " is-selected" : ""}${brandTreeHoveredId === rootNode.id ? " is-hovered" : ""}`
  );
  rootGroup.setAttribute("transform", `translate(${startX}, ${startY})`);
  rootGroup.setAttribute("tabindex", "0");
  rootGroup.setAttribute("role", "button");
  rootGroup.setAttribute("aria-label", rootNode.label);

  const rootDot = document.createElementNS(SVG_NS, "circle");
  rootDot.setAttribute("r", "3.6");
  rootGroup.appendChild(rootDot);

  const rootLabel = document.createElementNS(SVG_NS, "text");
  rootLabel.setAttribute("x", "-14");
  rootLabel.setAttribute("y", "4");
  rootLabel.setAttribute("text-anchor", "end");
  rootLabel.textContent = rootNode.label;
  rootGroup.appendChild(rootLabel);

  const selectRoot = () => selectBrandTreeNode(rootNode.id);
  rootGroup.addEventListener("mouseenter", () => {
    brandTreeHoveredId = rootNode.id;
    renderBrandYarnScene();
  });
  rootGroup.addEventListener("mouseleave", () => {
    brandTreeHoveredId = null;
    renderBrandYarnScene();
  });
  rootGroup.addEventListener("focus", () => {
    brandTreeHoveredId = rootNode.id;
    renderBrandYarnScene();
  });
  rootGroup.addEventListener("blur", () => {
    brandTreeHoveredId = null;
    renderBrandYarnScene();
  });
  rootGroup.addEventListener("click", selectRoot);
  rootGroup.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectRoot();
    }
  });

  brandYarnPhase.textContent = getBrandYarnPhaseLabel(progress);
  brandYarnSvg.append(threadLayer, nodeLayer, rootGroup);
}

function selectBrandTreeNode(nodeId) {
  brandTreeSelectedId = nodeId;
  brandTreeHoveredId = nodeId;
  updateBrandTreeDetails();
  renderBrandTree();
  renderBrandYarnScene();
}

function initializeBrandTree() {
  const builtTree = buildBrandTreeIndex(BRAND_TREE_DATA);
  brandTreeRoot = builtTree.root;
  brandTreeIndex = builtTree.index;
  const knitMethodNode = getBrandTreeNodeByLabels(["Garment", "Construction", "Knit method"]);
  brandYarnRootId = knitMethodNode?.id ?? brandTreeRoot.id;
  brandTreeSelectedId = brandYarnRootId;
  brandTreeCount.textContent = `${countBrandTreeNodes(brandTreeRoot)} nodes mapped`;
  updateBrandTreeDetails();
  renderBrandTree();
  renderBrandYarnScene();
}

function createPoint(x, y) {
  return { x, y, px: x, py: y };
}

function createSeededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function hexToRgb(hex) {
  if (hex.startsWith("rgb")) {
    const parts = hex.match(/[\d.]+/g) ?? [];
    return {
      r: Number(parts[0] ?? 0),
      g: Number(parts[1] ?? 0),
      b: Number(parts[2] ?? 0),
    };
  }

  const normalized = hex.replace("#", "");
  const value = normalized.length === 3
    ? normalized
        .split("")
        .map((channel) => `${channel}${channel}`)
        .join("")
    : normalized;

  return {
    r: Number.parseInt(value.slice(0, 2), 16),
    g: Number.parseInt(value.slice(2, 4), 16),
    b: Number.parseInt(value.slice(4, 6), 16),
  };
}

function mixColors(colorA, colorB, weight = 0.5) {
  const a = hexToRgb(colorA);
  const b = hexToRgb(colorB);
  const t = Math.max(0, Math.min(1, weight));
  const mix = (start, end) => Math.round(start + (end - start) * t);
  return `rgb(${mix(a.r, b.r)}, ${mix(a.g, b.g)}, ${mix(a.b, b.b)})`;
}

function rgbToCss(r, g, b) {
  return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
}

function buildChainPoints(start, end, count) {
  return Array.from({ length: count }, (_, index) => {
    const t = index / (count - 1);
    return createPoint(
      start.x + (end.x - start.x) * t,
      start.y + (end.y - start.y) * t
    );
  });
}

function clonePoint(point) {
  return createPoint(point.x, point.y);
}

function createMeasuringPath(d) {
  const path = document.createElementNS(SVG_NS, "path");
  path.setAttribute("d", d);
  measureSvg.appendChild(path);
  return path;
}

function samplePath(path, step) {
  const totalLength = path.getTotalLength();
  const sampled = [];

  for (let length = 0; length <= totalLength; length += step) {
    const point = path.getPointAtLength(length);
    sampled.push({ x: point.x, y: point.y });
  }

  const end = path.getPointAtLength(totalLength);
  sampled.push({ x: end.x, y: end.y });
  return sampled;
}

function smoothPathPoints(pathPoints, passes = 1) {
  let pointsList = pathPoints.map((point) => ({ x: point.x, y: point.y }));

  for (let pass = 0; pass < passes; pass += 1) {
    const nextPoints = pointsList.map((point, index) => {
      if (index === 0 || index === pointsList.length - 1) {
        return { x: point.x, y: point.y };
      }

      const prev = pointsList[index - 1];
      const next = pointsList[index + 1];
      return {
        x: prev.x * 0.2 + point.x * 0.6 + next.x * 0.2,
        y: prev.y * 0.2 + point.y * 0.6 + next.y * 0.2,
      };
    });

    pointsList = nextPoints;
  }

  return pointsList;
}

function createTextThreads() {
  return TEXT_GUIDES.map((guide) => ({
    id: guide.id,
    viewBox: guide.viewBox,
    rawPaths: guide.paths.map((d) => createMeasuringPath(d)),
    sampledPaths: [],
    basePaths: [],
    transformedPaths: [],
    handle: { x: 0, y: 0 },
    baseHandle: { x: 0, y: 0 },
    restTarget: { x: 0, y: 0 },
    tailPoints: [],
    tailTarget: { x: 0, y: 0 },
    offset: { x: 0, y: 0 },
    desiredOffset: { x: 0, y: 0 },
  }));
}

function parsePolygonPoints(pointsString) {
  const values = pointsString
    .trim()
    .split(/[\s,]+/)
    .map(Number)
    .filter((value) => Number.isFinite(value));
  const points = [];
  for (let index = 0; index < values.length - 1; index += 2) {
    points.push({ x: values[index], y: values[index + 1] });
  }
  return points;
}

function createFWMarkThread() {
  const path = createMeasuringPath(FW_MARK_W_PATH);
  return {
    rawPath: path,
    basePath: [],
    orderedBasePath: [],
    segmentLengths: [],
    averageSegmentLength: 0,
    points: [],
    handleIndex: 0,
    anchorIndex: 0,
    dragTarget: { x: 0, y: 0 },
    tailPoints: [],
    recovering: false,
    history: [],
    recoveryIndex: -1,
  };
}

function createUntangleThread() {
  const path = createMeasuringPath(UNTANGLE_GUIDE.path);
  return {
    rawPath: path,
    basePath: [],
    orderedBasePath: [],
    segmentLengths: [],
    averageSegmentLength: 0,
    points: [],
    handleIndex: 0,
    anchorIndex: 0,
    dragTarget: { x: 0, y: 0 },
    tailPoints: [],
    recovering: false,
    history: [],
    recoveryIndex: -1,
  };
}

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

    const lightImage = new Image();
    lightImage.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
      svg.replace(/black/g, "white")
    )}`;
    motifSymbolImagesLight.set(key, lightImage);
  }
}

function pickMotifSymbol(row, col) {
  const seed = ((row + 1) * 73856093) ^ ((col + 1) * 19349663);
  return MOTIF_SYMBOLS[Math.abs(seed) % MOTIF_SYMBOLS.length];
}

function drawMotifSymbol(ctxRef, symbol, cx, cy, cellSize, color = "#201d1a") {
  const image = motifSymbolImages.get(symbol);
  if (image && image.complete) {
    const size = cellSize * 0.76;
    const left = cx - size * 0.5;
    const top = cy - size * 0.5;
    ctxRef.save();
    ctxRef.drawImage(image, left, top, size, size);
    if (color !== "#201d1a") {
      ctxRef.globalCompositeOperation = "source-atop";
      ctxRef.fillStyle = color;
      ctxRef.fillRect(left, top, size, size);
    }
    ctxRef.restore();
    return;
  }

  ctxRef.save();
  ctxRef.strokeStyle = color;
  ctxRef.fillStyle = color;
  ctxRef.lineWidth = Math.max(1.25, cellSize * 0.12);
  ctxRef.lineCap = "round";
  ctxRef.lineJoin = "round";

  if (symbol === "x") {
    ctxRef.beginPath();
    ctxRef.moveTo(cx - cellSize * 0.24, cy - cellSize * 0.24);
    ctxRef.lineTo(cx + cellSize * 0.24, cy + cellSize * 0.24);
    ctxRef.moveTo(cx + cellSize * 0.24, cy - cellSize * 0.24);
    ctxRef.lineTo(cx - cellSize * 0.24, cy + cellSize * 0.24);
    ctxRef.stroke();
  } else if (symbol === "ring") {
    ctxRef.beginPath();
    ctxRef.arc(cx, cy, Math.max(2.2, cellSize * 0.26), 0, Math.PI * 2);
    ctxRef.stroke();
  } else if (symbol === "diamond") {
    ctxRef.beginPath();
    ctxRef.moveTo(cx, cy - cellSize * 0.28);
    ctxRef.lineTo(cx + cellSize * 0.24, cy);
    ctxRef.lineTo(cx, cy + cellSize * 0.28);
    ctxRef.lineTo(cx - cellSize * 0.24, cy);
    ctxRef.closePath();
    ctxRef.stroke();
  } else {
    ctxRef.beginPath();
    ctxRef.arc(cx, cy, Math.max(2.2, cellSize * 0.28), 0, Math.PI * 2);
    ctxRef.fill();
  }

  ctxRef.restore();
}

function createPatternPlaceholder() {
  return Array.from({ length: PATTERN_ROWS }, (_, row) =>
    Array.from({ length: PATTERN_COLS }, (_, col) => {
      const wave = Math.sin(col * 0.34 + row * 0.9);
      const band = Math.cos(col * 0.22 - row * 0.8);
      const value = wave + band * 0.65;
      if (value > 1.02) return "o";
      if (value > 0.45) return "/";
      if (value < -0.7) return "^";
      if (Math.abs(wave - band) < 0.15) return "-";
      return "|";
    })
  );
}

function setScannerStatus(message) {
  scannerStatus.textContent = message;
}

function setDecodeStatus(message) {
  decodeStatus.textContent = message;
}

function setDeviceStatus(message) {
  deviceStatus.textContent = message;
  devicePanelStatus.textContent = message;
}

function syncMathDeviceControls() {
  if (!mathDeviceStatus.textContent || mathDeviceStatus.textContent === "Procedural animation live") {
    mathDeviceStatus.textContent = "Reference composition live";
  }
  mathDeviceSpeedValue.value = mathDeviceSpeed.toFixed(2);
}

function syncScannerButtons() {
  startCameraButton.textContent = patternStream ? "Camera live" : "Camera on";
  captureFrameButton.textContent = scannerFrozen ? "Resume live" : "Freeze scan";
}

function syncDecodeButton() {
  startDecodeCameraButton.textContent = patternStream ? "Camera live" : "Camera on";
}

function syncDecodeControls() {
  decodeDensityValue.value = `${decodeDensity}`;
  decodeScaleValue.value = decodeScale.toFixed(2);
  decodeSpacingValue.value = decodeSpacing.toFixed(2);
}

async function syncCameraConsumers() {
  if (!patternStream) return;

  if (patternVideo.srcObject !== patternStream) {
    patternVideo.srcObject = patternStream;
  }
  if (decodeVideo.srcObject !== patternStream) {
    decodeVideo.srcObject = patternStream;
  }

  try {
    await Promise.allSettled([patternVideo.play(), decodeVideo.play()]);
  } catch (error) {
    console.error(error);
  }
}

function resizePatternCanvases() {
  const sourceRect = patternSourceCanvas.getBoundingClientRect();
  const gridRect = gridChartCanvas.getBoundingClientRect();
  const flowRect = flowChartCanvas.getBoundingClientRect();
  const setCanvasSize = (element, rect, fallbackHeight) => {
    const widthValue = Math.max(1, Math.round((rect.width || element.width) * DPR));
    const heightValue = Math.max(
      1,
      Math.round(((rect.height || fallbackHeight || element.height) * DPR))
    );
    element.width = widthValue;
    element.height = heightValue;
  };

  setCanvasSize(patternSourceCanvas, sourceRect, sourceRect.width * 1.25 || 520);
  patternAnalysisCanvas.width = patternSourceCanvas.width;
  patternAnalysisCanvas.height = patternSourceCanvas.height;
  setCanvasSize(gridChartCanvas, gridRect, 300);
  setCanvasSize(flowChartCanvas, flowRect, 320);
}

function resizeDecodeCanvas() {
  const bounds = decodeCanvas.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  decodeCanvas.width = Math.max(1, Math.round(bounds.width * DPR));
  decodeCanvas.height = Math.max(1, Math.round(bounds.height * DPR));
  decodeCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
  decodeAnalysisCanvas.width = 160;
  decodeAnalysisCanvas.height = 160;

  const printerBounds = decodePrinterCanvas.getBoundingClientRect();
  if (printerBounds.width && printerBounds.height) {
    decodePrinterCanvas.width = Math.max(1, Math.round(printerBounds.width * DPR));
    decodePrinterCanvas.height = Math.max(1, Math.round(printerBounds.height * DPR));
    decodePrinterCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  renderDecodePrinter();
}

function resizeDeviceCanvas() {
  const bounds = deviceCanvas.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  deviceCanvas.width = Math.max(1, Math.round(bounds.width * DPR));
  deviceCanvas.height = Math.max(1, Math.round(bounds.height * DPR));
  deviceCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
  deviceAnalysisCanvas.width = 120;
  deviceAnalysisCanvas.height = 160;
}

function resizeMathDeviceCanvas() {
  const bounds = mathDeviceCanvas.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  mathDeviceCanvas.width = Math.max(1, Math.round(bounds.width * DPR));
  mathDeviceCanvas.height = Math.max(1, Math.round(bounds.height * DPR));
  mathDeviceCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
}

function handleMathDeviceTileUpload(file, key, label) {
  if (!file) return;
  const image = new Image();
  const objectUrl = URL.createObjectURL(file);
  image.onload = () => {
    mathDeviceTileImages[key] = image;
    mathDeviceStatus.textContent = `${label} loaded`;
    renderMathDevice();
    URL.revokeObjectURL(objectUrl);
  };
  image.src = objectUrl;
}

function drawPatternPlaceholder() {
  const { width: canvasWidth, height: canvasHeight } = patternSourceCanvas;
  patternSourceCtx.clearRect(0, 0, canvasWidth, canvasHeight);

  patternSourceCtx.fillStyle = "rgba(255, 246, 236, 0.9)";
  patternSourceCtx.font = `${Math.max(22, canvasWidth * 0.04)}px Georgia`;
  patternSourceCtx.fillText("Live knit scan preview", canvasWidth * 0.08, canvasHeight * 0.12);
}

function syncMotifControls() {
  motifColsValue.value = `${motifCols}`;
  motifRowsValue.value = `${motifRows}`;
  motifMirrorXInput.checked = motifMirrorX;
  motifMirrorYInput.checked = motifMirrorY;
  motifDrawButton.classList.toggle("control-button--light", motifTool !== "draw");
  motifEraseButton.classList.toggle("control-button--light", motifTool !== "erase");
  motifEraseButton.classList.toggle("control-button", true);
  motifDrawButton.classList.toggle("control-button", true);
  motifStatus.textContent =
    motifTool === "draw"
      ? motifMirrorX || motifMirrorY
        ? "Draw mode / symmetry on"
        : "Draw mode"
      : motifMirrorX || motifMirrorY
      ? "Erase mode / symmetry on"
      : "Erase mode";
  motifPanel.classList.toggle("is-hidden", motifPanelHidden);
  toggleMotifPanelButton.textContent = motifPanelHidden ? "Show motif panel" : "Hide motif panel";
  toggleMotifPanelButton.setAttribute("aria-expanded", String(!motifPanelHidden));
}

function getMotifLayout() {
  const bounds = motifCanvas.getBoundingClientRect();
  const innerPadding = Math.max(24, Math.min(bounds.width * 0.05, 40));
  const availableWidth = Math.max(80, bounds.width - innerPadding * 2);
  const availableHeight = Math.max(120, bounds.height - innerPadding * 2);
  const cellSize = Math.floor(Math.min(availableWidth / motifCols, availableHeight / motifRows));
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
  motifCtx.fillStyle = "#fffdfa";
  motifCtx.fillRect(0, 0, bounds.width, bounds.height);

  motifCtx.fillStyle = "#fcfaf4";
  motifCtx.fillRect(x, y, gridWidth, gridHeight);

  motifCtx.strokeStyle = "rgba(24, 22, 19, 0.14)";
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

  motifCtx.fillStyle = "#201d1a";
  for (let row = 0; row < motifRows; row += 1) {
    for (let col = 0; col < motifCols; col += 1) {
      const symbol = motifCells[row]?.[col];
      if (!symbol) continue;
      const cx = x + col * cellSize + cellSize * 0.5;
      const cy = y + row * cellSize + cellSize * 0.5;
      drawMotifSymbol(motifCtx, symbol, cx, cy, cellSize);
    }
  }

  motifCtx.strokeStyle = "rgba(24, 22, 19, 0.48)";
  motifCtx.lineWidth = 1.5;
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
    motifCtx.fillStyle = motifTool === "draw" ? "rgba(217, 95, 79, 0.2)" : "rgba(40, 68, 129, 0.18)";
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
  const cellSize = 24;
  const padding = 64;
  const labelBand = 42;
  const chartWidth = motifCols * cellSize;
  const chartHeight = motifRows * cellSize;
  motifExportCanvas.width = chartWidth + padding * 2;
  motifExportCanvas.height = chartHeight + padding * 2 + labelBand;

  motifExportCtx.setTransform(1, 0, 0, 1, 0, 0);
  motifExportCtx.clearRect(0, 0, motifExportCanvas.width, motifExportCanvas.height);
  motifExportCtx.fillStyle = "#ffffff";
  motifExportCtx.fillRect(0, 0, motifExportCanvas.width, motifExportCanvas.height);

  const originX = padding;
  const originY = padding + labelBand;
  motifExportCtx.fillStyle = "#111111";
  motifExportCtx.font = '600 22px "Avenir Next", Arial, sans-serif';
  motifExportCtx.fillText("Motif Chart", originX, padding - 16);

  motifExportCtx.strokeStyle = "rgba(0, 0, 0, 0.14)";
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

  motifExportCtx.fillStyle = "#111111";
  for (let row = 0; row < motifRows; row += 1) {
    for (let col = 0; col < motifCols; col += 1) {
      const symbol = motifCells[row]?.[col];
      if (!symbol) continue;
      const cx = originX + col * cellSize + cellSize * 0.5;
      const cy = originY + row * cellSize + cellSize * 0.5;
      drawMotifSymbol(motifExportCtx, symbol, cx, cy, cellSize, "#111111");
    }
  }

  return motifExportCanvas;
}

function exportMotifChart() {
  const exportCanvas = buildMotifExportCanvas();
  const link = document.createElement("a");
  link.href = exportCanvas.toDataURL("image/png");
  link.download = "motif-chart.png";
  link.click();
}

function printMotifChart() {
  const exportCanvas = buildMotifExportCanvas();
  const dataUrl = exportCanvas.toDataURL("image/png");
  const printWindow = window.open("", "_blank", "noopener,noreferrer");
  if (!printWindow) return;
  printWindow.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Motif Chart</title>
        <style>
          body { margin: 0; display: grid; place-items: center; min-height: 100vh; background: #fff; }
          img { max-width: 100%; height: auto; }
        </style>
      </head>
      <body>
        <img src="${dataUrl}" alt="Motif chart" />
        <script>
          window.onload = () => { window.print(); };
        <\/script>
      </body>
    </html>
  `);
  printWindow.document.close();
}

function getCellLuminance(data, widthValue, x0, y0, x1, y1) {
  let total = 0;
  let count = 0;
  for (let y = y0; y < y1; y += 1) {
    for (let x = x0; x < x1; x += 1) {
      const index = (y * widthValue + x) * 4;
      const r = data[index];
      const g = data[index + 1];
      const b = data[index + 2];
      total += 0.2126 * r + 0.7152 * g + 0.0722 * b;
      count += 1;
    }
  }
  return count ? total / count : 0;
}

function getCellGradient(data, widthValue, x0, y0, x1, y1) {
  let horizontal = 0;
  let vertical = 0;
  let count = 0;
  for (let y = y0; y < y1 - 1; y += 2) {
    for (let x = x0; x < x1 - 1; x += 2) {
      const index = (y * widthValue + x) * 4;
      const rightIndex = (y * widthValue + (x + 1)) * 4;
      const bottomIndex = ((y + 1) * widthValue + x) * 4;
      const luminance = 0.2126 * data[index] + 0.7152 * data[index + 1] + 0.0722 * data[index + 2];
      const right =
        0.2126 * data[rightIndex] + 0.7152 * data[rightIndex + 1] + 0.0722 * data[rightIndex + 2];
      const bottom =
        0.2126 * data[bottomIndex] +
        0.7152 * data[bottomIndex + 1] +
        0.0722 * data[bottomIndex + 2];
      horizontal += Math.abs(right - luminance);
      vertical += Math.abs(bottom - luminance);
      count += 1;
    }
  }
  return {
    horizontal: count ? horizontal / count : 0,
    vertical: count ? vertical / count : 0,
  };
}

function symbolFromMetrics(luminance, contrast, horizontal, vertical) {
  if (contrast > 42 && horizontal > vertical * 1.15) return "-";
  if (contrast > 42 && vertical > horizontal * 1.15) return "|";
  if (luminance > 178) return "o";
  if (luminance < 92) return "^";
  if (horizontal + vertical > 56) return "/";
  return "|";
}

function analyzePatternFromCanvas() {
  const sampleCanvas = document.createElement("canvas");
  sampleCanvas.width = CAMERA_SAMPLE_SIZE;
  sampleCanvas.height = CAMERA_SAMPLE_SIZE;
  const sampleCtx = sampleCanvas.getContext("2d");
  sampleCtx.drawImage(patternAnalysisCanvas, 0, 0, sampleCanvas.width, sampleCanvas.height);
  const imageData = sampleCtx.getImageData(0, 0, sampleCanvas.width, sampleCanvas.height);
  const { data } = imageData;
  const matrix = [];

  for (let row = 0; row < PATTERN_ROWS; row += 1) {
    const rowSymbols = [];
    for (let col = 0; col < PATTERN_COLS; col += 1) {
      const x0 = Math.floor((col / PATTERN_COLS) * sampleCanvas.width);
      const x1 = Math.floor(((col + 1) / PATTERN_COLS) * sampleCanvas.width);
      const y0 = Math.floor((row / PATTERN_ROWS) * sampleCanvas.height);
      const y1 = Math.floor(((row + 1) / PATTERN_ROWS) * sampleCanvas.height);
      const luminance = getCellLuminance(data, sampleCanvas.width, x0, y0, x1, y1);
      const gradients = getCellGradient(data, sampleCanvas.width, x0, y0, x1, y1);
      const contrast = Math.abs(gradients.horizontal - gradients.vertical);
      rowSymbols.push(
        symbolFromMetrics(luminance, contrast, gradients.horizontal, gradients.vertical)
      );
    }
    matrix.push(rowSymbols);
  }

  patternMatrix = matrix;
  drawPatternOverlay();
  drawGridChart();
  drawFlowChart();
  lastPatternAnalysis = performance.now();
}

function drawSymbol(ctxRef, symbol, x, y, size, color) {
  ctxRef.save();
  ctxRef.translate(x, y);
  ctxRef.strokeStyle = color;
  ctxRef.fillStyle = color;
  ctxRef.lineWidth = Math.max(1.5, size * 0.1);
  ctxRef.lineCap = "round";

  if (symbol === "o") {
    ctxRef.beginPath();
    ctxRef.arc(0, 0, size * 0.18, 0, Math.PI * 2);
    ctxRef.stroke();
  } else if (symbol === "^") {
    ctxRef.beginPath();
    ctxRef.moveTo(-size * 0.18, size * 0.18);
    ctxRef.lineTo(0, -size * 0.18);
    ctxRef.lineTo(size * 0.18, size * 0.18);
    ctxRef.stroke();
  } else if (symbol === "-") {
    ctxRef.beginPath();
    ctxRef.moveTo(-size * 0.22, 0);
    ctxRef.lineTo(size * 0.22, 0);
    ctxRef.stroke();
  } else if (symbol === "/") {
    ctxRef.beginPath();
    ctxRef.moveTo(-size * 0.18, size * 0.18);
    ctxRef.lineTo(size * 0.18, -size * 0.18);
    ctxRef.stroke();
  } else {
    ctxRef.beginPath();
    ctxRef.moveTo(0, -size * 0.22);
    ctxRef.lineTo(0, size * 0.22);
    ctxRef.stroke();
  }

  ctxRef.restore();
}

function drawMediaCover(ctxRef, source, dx, dy, dw, dh) {
  const sourceWidth =
    source.videoWidth ||
    source.naturalWidth ||
    source.width ||
    dw;
  const sourceHeight =
    source.videoHeight ||
    source.naturalHeight ||
    source.height ||
    dh;

  if (!sourceWidth || !sourceHeight) return;

  const sourceRatio = sourceWidth / sourceHeight;
  const targetRatio = dw / dh;
  let sx = 0;
  let sy = 0;
  let sw = sourceWidth;
  let sh = sourceHeight;

  if (sourceRatio > targetRatio) {
    sw = sourceHeight * targetRatio;
    sx = (sourceWidth - sw) * 0.5;
  } else {
    sh = sourceWidth / targetRatio;
    sy = (sourceHeight - sh) * 0.5;
  }

  ctxRef.drawImage(source, sx, sy, sw, sh, dx, dy, dw, dh);
}

function pickDecodeSymbol(luminance, horizontal, vertical, energy) {
  if (energy < 10) return null;
  if (horizontal > vertical * 1.42) return "9";
  if (vertical > horizontal * 1.42) return "10";
  if (luminance < 58) return "3";
  if (luminance < 96) return "4";
  if (luminance > 196) return "0";
  if (energy > 72) return "12";
  if (energy > 54) return "2";
  return MOTIF_SYMBOLS[Math.max(0, Math.min(MOTIF_SYMBOLS.length - 1, Math.floor((luminance / 255) * MOTIF_SYMBOLS.length)))];
}

function getDecodeSymbolGrid(viewWidth, viewHeight) {
  const columns = Math.max(20, Math.round((decodeDensity * 0.82) / decodeSpacing));
  const rows = Math.max(32, Math.round((viewHeight / Math.max(1, viewWidth)) * columns * 2.3));
  return {
    columns,
    rows,
    cellWidth: viewWidth / columns,
    cellHeight: viewHeight / rows,
  };
}

function captureDecodePrinterRow() {
  if (!patternStream || decodeVideo.readyState < 2) return;

  const printerColumns = Math.max(28, Math.min(120, Math.round(decodeDensity * 0.8)));
  const rowSymbols = [];
  const bandY = Math.floor(decodeAnalysisCanvas.height * 0.5);
  const analysis = decodeAnalysisCtx.getImageData(0, 0, decodeAnalysisCanvas.width, decodeAnalysisCanvas.height);

  for (let col = 0; col < printerColumns; col += 1) {
    const x0 = Math.floor((col / printerColumns) * decodeAnalysisCanvas.width * 0.5);
    const x1 = Math.max(
      x0 + 1,
      Math.floor(((col + 1) / printerColumns) * decodeAnalysisCanvas.width * 0.5)
    );
    const y0 = Math.max(0, bandY - 4);
    const y1 = Math.min(decodeAnalysisCanvas.height, bandY + 4);
    const luminance = getCellLuminance(analysis.data, decodeAnalysisCanvas.width, x0, y0, x1, y1);
    const gradients = getCellGradient(analysis.data, decodeAnalysisCanvas.width, x0, y0, x1, y1);
    const energy = gradients.horizontal + gradients.vertical;
    rowSymbols.push(pickDecodeSymbol(luminance, gradients.horizontal, gradients.vertical, energy));
  }

  decodePrinterRows.push(rowSymbols);
  const maxRows = 160;
  if (decodePrinterRows.length > maxRows) {
    decodePrinterRows = decodePrinterRows.slice(-maxRows);
  }
  renderDecodePrinter();
}

function renderDecodePrinter() {
  if (!decodePrinterCanvas.width || !decodePrinterCanvas.height) return;

  const bounds = decodePrinterCanvas.getBoundingClientRect();
  const viewWidth = bounds.width;
  const viewHeight = bounds.height;
  if (!viewWidth || !viewHeight) return;

  decodePrinterCtx.clearRect(0, 0, viewWidth, viewHeight);
  decodePrinterCtx.fillStyle = "#fffdf8";
  decodePrinterCtx.fillRect(0, 0, viewWidth, viewHeight);

  if (decodePrinterRows.length === 0) {
    decodePrinterCtx.fillStyle = "rgba(40, 33, 26, 0.58)";
    decodePrinterCtx.font = '600 14px "Avenir Next", sans-serif';
    decodePrinterCtx.fillText("Decoded rows print here live.", 18, 28);
    return;
  }

  const columns = Math.max(...decodePrinterRows.map((row) => row.length), 1);
  const cellSize = Math.max(5, Math.min(viewWidth / columns, 14));
  const visibleRows = Math.max(1, Math.floor((viewHeight - 18) / cellSize));
  const startRow = Math.max(0, decodePrinterRows.length - visibleRows);
  const rowsToDraw = decodePrinterRows.slice(startRow);
  const drawWidth = columns * cellSize;
  const offsetX = Math.max(12, (viewWidth - drawWidth) * 0.5);
  const offsetY = 12;

  decodePrinterCtx.strokeStyle = "rgba(31, 26, 22, 0.08)";
  decodePrinterCtx.lineWidth = 1;
  for (let rowIndex = 0; rowIndex <= rowsToDraw.length; rowIndex += 1) {
    const y = offsetY + rowIndex * cellSize + 0.5;
    decodePrinterCtx.beginPath();
    decodePrinterCtx.moveTo(offsetX, y);
    decodePrinterCtx.lineTo(offsetX + drawWidth, y);
    decodePrinterCtx.stroke();
  }

  rowsToDraw.forEach((rowSymbols, rowIndex) => {
    rowSymbols.forEach((symbol, colIndex) => {
      if (!symbol) return;
      const x = offsetX + colIndex * cellSize + cellSize * 0.5;
      const y = offsetY + rowIndex * cellSize + cellSize * 0.5;
      drawMotifSymbol(decodePrinterCtx, symbol, x, y, cellSize * 0.92, "#201d1a");
    });
  });
}

function drawDecodeProcessedLayer(viewWidth, viewHeight) {
  decodeCtx.save();
  decodeCtx.filter = "contrast(185%) saturate(72%) brightness(102%)";
  drawMediaCover(decodeCtx, decodeVideo, 0, 0, viewWidth, viewHeight);
  decodeCtx.restore();
}

function renderDecodeGate() {
  if (!decodeCanvas.width || !decodeCanvas.height) return;

  const bounds = decodeCanvas.getBoundingClientRect();
  const viewWidth = bounds.width;
  const viewHeight = bounds.height;
  if (!viewWidth || !viewHeight) return;

  decodeCtx.clearRect(0, 0, viewWidth, viewHeight);
  decodeCtx.fillStyle = "#efe7d9";
  decodeCtx.fillRect(0, 0, viewWidth, viewHeight);

  const hasVideoFrame = patternStream && decodeVideo.readyState >= 2;
  if (!hasVideoFrame) {
    decodeCtx.fillStyle = "rgba(43, 33, 24, 0.12)";
    decodeCtx.fillRect(0, 0, viewWidth, viewHeight);
    decodeCtx.fillStyle = "rgba(43, 33, 24, 0.7)";
    decodeCtx.font = '600 24px "Avenir Next", sans-serif';
    decodeCtx.fillText("Turn the camera on to start the live decode.", 40, Math.max(160, viewHeight * 0.22));
    return;
  }

  const gateX = viewWidth * 0.5;
  decodeCtx.save();
  decodeCtx.beginPath();
  decodeCtx.rect(0, 0, gateX, viewHeight);
  decodeCtx.clip();
  drawDecodeProcessedLayer(viewWidth, viewHeight);
  decodeCtx.restore();

  decodeAnalysisCtx.clearRect(0, 0, decodeAnalysisCanvas.width, decodeAnalysisCanvas.height);
  decodeAnalysisCtx.filter = "contrast(210%) saturate(70%) brightness(104%)";
  drawMediaCover(decodeAnalysisCtx, decodeVideo, 0, 0, decodeAnalysisCanvas.width, decodeAnalysisCanvas.height);
  decodeAnalysisCtx.filter = "none";

  decodeCtx.save();
  decodeCtx.beginPath();
  decodeCtx.rect(gateX, 0, viewWidth - gateX, viewHeight);
  decodeCtx.clip();
  decodeCtx.globalAlpha = 0.96;
  drawMediaCover(decodeCtx, decodeVideo, 0, 0, viewWidth, viewHeight);
  decodeCtx.restore();

  const analysis = decodeAnalysisCtx.getImageData(0, 0, decodeAnalysisCanvas.width, decodeAnalysisCanvas.height);
  const { columns, rows, cellWidth, cellHeight } = getDecodeSymbolGrid(viewWidth, viewHeight);

  decodeCtx.save();
  decodeCtx.beginPath();
  decodeCtx.rect(0, 0, gateX, viewHeight);
  decodeCtx.clip();

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < columns; col += 1) {
      const centerX = col * cellWidth + cellWidth * 0.5;
      if (centerX > gateX) continue;

      const x0 = Math.floor((col / columns) * decodeAnalysisCanvas.width);
      const x1 = Math.max(x0 + 1, Math.floor(((col + 1) / columns) * decodeAnalysisCanvas.width));
      const y0 = Math.floor((row / rows) * decodeAnalysisCanvas.height);
      const y1 = Math.max(y0 + 1, Math.floor(((row + 1) / rows) * decodeAnalysisCanvas.height));
      const luminance = getCellLuminance(analysis.data, decodeAnalysisCanvas.width, x0, y0, x1, y1);
      const gradients = getCellGradient(analysis.data, decodeAnalysisCanvas.width, x0, y0, x1, y1);
      const energy = gradients.horizontal + gradients.vertical;
      const symbol = pickDecodeSymbol(luminance, gradients.horizontal, gradients.vertical, energy);
      if (!symbol) continue;
      const alpha = Math.max(0.18, Math.min(0.92, 0.26 + energy / 105));
      decodeCtx.save();
      decodeCtx.globalAlpha = alpha;
      drawMotifSymbol(
        decodeCtx,
        symbol,
        centerX,
        row * cellHeight + cellHeight * 0.5,
        Math.min(cellWidth, cellHeight) * decodeScale,
        "#ffffff"
      );
      decodeCtx.restore();
    }
  }
  decodeCtx.restore();

  decodeCtx.save();
  decodeCtx.strokeStyle = "rgba(76, 67, 55, 0.32)";
  decodeCtx.lineWidth = 1.2;
  decodeCtx.beginPath();
  decodeCtx.moveTo(gateX, 24);
  decodeCtx.lineTo(gateX, viewHeight - 24);
  decodeCtx.stroke();
  decodeCtx.restore();
}

function renderDevicePlaceholder() {
  const bounds = deviceCanvas.getBoundingClientRect();
  const viewWidth = bounds.width;
  const viewHeight = bounds.height;
  if (!viewWidth || !viewHeight) return;

  deviceCtx.clearRect(0, 0, viewWidth, viewHeight);
  deviceCtx.fillStyle = deviceBgColor;
  deviceCtx.fillRect(0, 0, viewWidth, viewHeight);
}

function handleDeviceVideoUpload(file) {
  if (!file) return;
  if (deviceVideo.src) {
    URL.revokeObjectURL(deviceVideo.src);
  }
  const objectUrl = URL.createObjectURL(file);
  deviceVideo.src = objectUrl;
  deviceVideoLoaded = false;
  deviceVideo.onloadeddata = async () => {
    deviceVideoLoaded = true;
    deviceVideo.currentTime = 0;
    try {
      await deviceVideo.play();
      setDeviceStatus("Video processing live");
    } catch (error) {
      console.error(error);
      setDeviceStatus("Video loaded");
    }
  };
}

function renderDeviceVideo() {
  if (!deviceCanvas.width || !deviceCanvas.height) return;

  const bounds = deviceCanvas.getBoundingClientRect();
  const viewWidth = bounds.width;
  const viewHeight = bounds.height;
  if (!viewWidth || !viewHeight) return;

  deviceCtx.clearRect(0, 0, viewWidth, viewHeight);
  deviceCtx.fillStyle = deviceBgColor;
  deviceCtx.fillRect(0, 0, viewWidth, viewHeight);

  if (!deviceVideoLoaded || deviceVideo.readyState < 2) {
    renderDevicePlaceholder();
    return;
  }

  drawMediaCover(deviceAnalysisCtx, deviceVideo, 0, 0, deviceAnalysisCanvas.width, deviceAnalysisCanvas.height);
  const analysis = deviceAnalysisCtx.getImageData(0, 0, deviceAnalysisCanvas.width, deviceAnalysisCanvas.height);
  const cols = 54;
  const targetRows = Math.max(60, Math.round((viewHeight / Math.max(1, viewWidth)) * cols * 1.7));
  const cellSize = Math.min(viewWidth / cols, viewHeight / targetRows);
  const rows = Math.max(1, Math.floor(viewHeight / cellSize));
  const gridWidth = cols * cellSize;
  const gridHeight = rows * cellSize;
  const offsetX = (viewWidth - gridWidth) * 0.5;
  const offsetY = (viewHeight - gridHeight) * 0.5;

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const x0 = Math.floor((col / cols) * deviceAnalysisCanvas.width);
      const x1 = Math.max(x0 + 1, Math.floor(((col + 1) / cols) * deviceAnalysisCanvas.width));
      const y0 = Math.floor((row / rows) * deviceAnalysisCanvas.height);
      const y1 = Math.max(y0 + 1, Math.floor(((row + 1) / rows) * deviceAnalysisCanvas.height));
      const gradients = getCellGradient(analysis.data, deviceAnalysisCanvas.width, x0, y0, x1, y1);
      const energy = gradients.horizontal + gradients.vertical;
      const luminance = getCellLuminance(analysis.data, deviceAnalysisCanvas.width, x0, y0, x1, y1);
      const symbol = pickDecodeSymbol(luminance, gradients.horizontal, gradients.vertical, energy * 1.08);
      const px = (y0 * deviceAnalysisCanvas.width + x0) * 4;
      const r = analysis.data[px];
      const g = analysis.data[px + 1];
      const b = analysis.data[px + 2];
      const sampleColor = rgbToCss(r, g, b);
      const centerX = offsetX + col * cellSize + cellSize * 0.5;
      const centerY = offsetY + row * cellSize + cellSize * 0.5;
      const blockX = offsetX + col * cellSize;
      const blockY = offsetY + row * cellSize;
      const blockColor = mixColors(sampleColor, deviceBlockColor, 0.28);
      const symbolColor = mixColors(sampleColor, deviceSymbolColor, 0.36);

      deviceCtx.fillStyle = blockColor;
      deviceCtx.fillRect(blockX, blockY, cellSize + 0.5, cellSize + 0.5);

      if (!symbol) continue;
      deviceCtx.save();
      deviceCtx.globalAlpha = Math.max(0.7, Math.min(1, 0.64 + energy / 110));
      drawMotifSymbol(
        deviceCtx,
        symbol,
        centerX,
        centerY,
        cellSize * 0.96,
        symbolColor
      );
      deviceCtx.restore();
    }
  }
}

function renderMathDevice(timestamp = performance.now()) {
  if (!mathDeviceCanvas.width || !mathDeviceCanvas.height) return;

  const bounds = mathDeviceCanvas.getBoundingClientRect();
  const viewWidth = bounds.width;
  const viewHeight = bounds.height;
  if (!viewWidth || !viewHeight) return;

  mathDeviceCtx.clearRect(0, 0, viewWidth, viewHeight);
  mathDeviceCtx.fillStyle = mathDeviceBgColor;
  mathDeviceCtx.fillRect(0, 0, viewWidth, viewHeight);

  const cols = 58;
  const targetRows = Math.max(66, Math.round((viewHeight / Math.max(1, viewWidth)) * cols * 1.8));
  const cellSize = Math.min(viewWidth / cols, viewHeight / targetRows);
  const rows = Math.max(1, Math.floor(viewHeight / cellSize));
  const gridWidth = cols * cellSize;
  const gridHeight = rows * cellSize;
  const offsetX = (viewWidth - gridWidth) * 0.5;
  const offsetY = (viewHeight - gridHeight) * 0.5;
  const t = (timestamp * 0.001) * mathDeviceSpeed;

  function drawUploadedOrFallback(kind, x, y, size, fillColor, strokeColor = null) {
    const image = mathDeviceTileImages[kind];
    if (image && image.complete) {
      mathDeviceCtx.drawImage(image, x, y, size, size);
      mathDeviceCtx.save();
      mathDeviceCtx.globalCompositeOperation = "source-atop";
      mathDeviceCtx.fillStyle = fillColor;
      mathDeviceCtx.fillRect(x, y, size, size);
      mathDeviceCtx.restore();
      return;
    }

    mathDeviceCtx.save();
    if (kind === "white") {
      mathDeviceCtx.fillStyle = fillColor;
      mathDeviceCtx.fillRect(x, y, size, size);
      mathDeviceCtx.strokeStyle = strokeColor ?? mixColors(fillColor, mathDeviceBgColor, 0.55);
      mathDeviceCtx.lineWidth = Math.max(1, size * 0.06);
      mathDeviceCtx.strokeRect(x, y, size, size);
    } else if (kind === "blue") {
      mathDeviceCtx.fillStyle = fillColor;
      mathDeviceCtx.beginPath();
      mathDeviceCtx.moveTo(x + size * 0.5, y);
      mathDeviceCtx.lineTo(x + size, y + size * 0.5);
      mathDeviceCtx.lineTo(x + size * 0.5, y + size);
      mathDeviceCtx.lineTo(x, y + size * 0.5);
      mathDeviceCtx.closePath();
      mathDeviceCtx.fill();
    } else if (kind === "yellow") {
      mathDeviceCtx.fillStyle = fillColor;
      mathDeviceCtx.fillRect(x, y, size, size);
      mathDeviceCtx.strokeStyle = strokeColor ?? "#6d2132";
      mathDeviceCtx.lineWidth = Math.max(1, size * 0.08);
      mathDeviceCtx.strokeRect(x, y, size, size);
      mathDeviceCtx.beginPath();
      mathDeviceCtx.arc(x + size * 0.5, y + size * 0.5, size * 0.23, 0, Math.PI * 2);
      mathDeviceCtx.stroke();
    } else {
      mathDeviceCtx.strokeStyle = fillColor;
      mathDeviceCtx.lineWidth = Math.max(1.5, size * 0.14);
      mathDeviceCtx.beginPath();
      mathDeviceCtx.moveTo(x + size * 0.24, y + size * 0.24);
      mathDeviceCtx.lineTo(x + size * 0.76, y + size * 0.76);
      mathDeviceCtx.moveTo(x + size * 0.76, y + size * 0.24);
      mathDeviceCtx.lineTo(x + size * 0.24, y + size * 0.76);
      mathDeviceCtx.stroke();
    }
    mathDeviceCtx.restore();
  }

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const u = (col + 0.5) / cols * 2 - 1;
      const v = (row + 0.5) / rows * 2 - 1;
      const ry = v;
      const spine =
        -0.18 +
        0.62 * ry +
        Math.sin((ry + 0.16) * 4.9 + t * 0.34) * 0.19 +
        Math.sin((ry - 0.08) * 9.4 - t * 0.16) * 0.06;
      const repeatedOffsets = [-0.76, -0.48, -0.2, 0.08, 0.36, 0.64, 0.92];
      let nearestDistance = Infinity;
      let nearestIndex = 0;
      for (let index = 0; index < repeatedOffsets.length; index += 1) {
        const distance = Math.abs(u - (spine + repeatedOffsets[index]));
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      }

      const localWave = Math.sin((ry * 10.8) - nearestIndex * 0.68 + t * 0.22);
      const lineStripe = Math.sin((ry * 18.6) + nearestIndex * 0.42 - t * 0.18);
      const checkerPhase = (row + col + nearestIndex) % 2 === 0;
      const centerBias = 1 - Math.min(1, Math.abs(ry) * 0.78);
      const wideBlueField = nearestIndex >= 2 && nearestIndex <= 4 && nearestDistance < (0.074 + centerBias * 0.038);
      const whiteRidge = nearestIndex >= 4 && nearestDistance < 0.032;
      const yellowRidge = nearestIndex >= 1 && nearestIndex <= 5 && nearestDistance < 0.108;
      const blueCorner = u > 0.42 && v > 0.18 && nearestDistance < 0.13;
      const checkerLeft = u < -0.44 && nearestDistance < 0.118;
      const checkerRight = u > 0.52 && nearestDistance < 0.096;
      const xBand = nearestDistance >= 0.108 && nearestDistance < 0.142;
      const dotField = (row + col) % 3 === 0;

      const x = offsetX + col * cellSize;
      const y = offsetY + row * cellSize;
      mathDeviceCtx.fillStyle = mathDeviceBgColor;
      mathDeviceCtx.fillRect(x, y, cellSize + 0.5, cellSize + 0.5);

      const inset = cellSize * 0.12;
      const tileX = x + inset;
      const tileY = y + inset;
      const tileSize = cellSize - inset * 2;

      if (wideBlueField && lineStripe > -0.92) {
        drawUploadedOrFallback("blue", tileX, tileY, tileSize, mixColors(mathDeviceCoolColor, "#86d7ff", 0.18));
      } else if (whiteRidge || ((checkerLeft || checkerRight) && checkerPhase)) {
        drawUploadedOrFallback("white", tileX, tileY, tileSize, mixColors(mathDeviceLightColor, "#ffffff", 0.22), "#6a2335");
        if (xBand && checkerPhase) {
          drawUploadedOrFallback("x", tileX, tileY, tileSize, mixColors(mathDeviceWarmColor, "#ff8f34", 0.28));
        }
      } else if (yellowRidge && localWave > -0.86) {
        drawUploadedOrFallback("yellow", tileX, tileY, tileSize, mixColors(mathDeviceWarmColor, "#fff36a", 0.18), "#6f2434");
      } else if (blueCorner) {
        drawUploadedOrFallback("yellow", tileX, tileY, tileSize, mixColors(mathDeviceCoolColor, "#0c4f9c", 0.18), "#5b2138");
      } else if (xBand && lineStripe > -0.24) {
        drawUploadedOrFallback("x", tileX, tileY, tileSize, mixColors(mathDeviceWarmColor, "#d48b22", 0.16));
      } else if (dotField) {
        mathDeviceCtx.save();
        mathDeviceCtx.fillStyle = mixColors(mathDeviceBgColor, "#9a5c72", 0.2);
        mathDeviceCtx.beginPath();
        mathDeviceCtx.arc(x + cellSize * 0.5, y + cellSize * 0.5, cellSize * 0.06, 0, Math.PI * 2);
        mathDeviceCtx.fill();
        mathDeviceCtx.restore();
      }
    }
  }
}

function drawGridChart() {
  const widthValue = gridChartCanvas.width;
  const heightValue = gridChartCanvas.height;
  gridChartCtx.clearRect(0, 0, widthValue, heightValue);
  gridChartCtx.fillStyle = "#fffdf9";
  gridChartCtx.fillRect(0, 0, widthValue, heightValue);

  const paddingX = widthValue * 0.035;
  const paddingY = heightValue * 0.13;
  const cellWidth = (widthValue - paddingX * 2) / PATTERN_COLS;
  const cellHeight = (heightValue - paddingY * 2) / PATTERN_ROWS;

  gridChartCtx.strokeStyle = "rgba(24, 22, 19, 0.14)";
  gridChartCtx.lineWidth = 1;
  for (let col = 0; col <= PATTERN_COLS; col += 1) {
    const x = paddingX + col * cellWidth;
    gridChartCtx.beginPath();
    gridChartCtx.moveTo(x, paddingY);
    gridChartCtx.lineTo(x, heightValue - paddingY);
    gridChartCtx.stroke();
  }

  for (let row = 0; row <= PATTERN_ROWS; row += 1) {
    const y = paddingY + row * cellHeight;
    gridChartCtx.beginPath();
    gridChartCtx.moveTo(paddingX, y);
    gridChartCtx.lineTo(widthValue - paddingX, y);
    gridChartCtx.stroke();
  }

  patternMatrix.forEach((row, rowIndex) => {
    row.forEach((symbol, colIndex) => {
      drawSymbol(
        gridChartCtx,
        symbol,
        paddingX + colIndex * cellWidth + cellWidth * 0.5,
        paddingY + rowIndex * cellHeight + cellHeight * 0.5,
        Math.min(cellWidth, cellHeight),
        "#1c1916"
      );
    });
  });
}

function drawFlowChart() {
  const widthValue = flowChartCanvas.width;
  const heightValue = flowChartCanvas.height;
  flowChartCtx.clearRect(0, 0, widthValue, heightValue);
  flowChartCtx.fillStyle = "#fffdf9";
  flowChartCtx.fillRect(0, 0, widthValue, heightValue);

  const paddingX = widthValue * 0.04;
  const paddingY = heightValue * 0.14;
  const stepX = (widthValue - paddingX * 2) / Math.max(1, PATTERN_COLS - 1);
  const rowGap = (heightValue - paddingY * 2) / Math.max(1, PATTERN_ROWS - 1);

  patternMatrix.forEach((row, rowIndex) => {
    flowChartCtx.strokeStyle = "rgba(28, 25, 22, 0.72)";
    flowChartCtx.lineWidth = Math.max(2, widthValue * 0.0022);
    flowChartCtx.setLineDash([10 * DPR, 18 * DPR]);
    flowChartCtx.beginPath();
    row.forEach((_, colIndex) => {
      const x = paddingX + colIndex * stepX;
      const wave = Math.sin(colIndex * 0.55 + rowIndex * 0.9) * rowGap * 0.34;
      const y = paddingY + rowIndex * rowGap + wave;
      if (colIndex === 0) {
        flowChartCtx.moveTo(x, y);
      } else {
        flowChartCtx.lineTo(x, y);
      }
    });
    flowChartCtx.stroke();
    flowChartCtx.setLineDash([]);

    row.forEach((symbol, colIndex) => {
      const x = paddingX + colIndex * stepX;
      const wave = Math.sin(colIndex * 0.55 + rowIndex * 0.9) * rowGap * 0.34;
      const y = paddingY + rowIndex * rowGap + wave;
      drawSymbol(flowChartCtx, symbol, x, y, Math.min(stepX, rowGap), "rgba(28, 25, 22, 0.92)");
    });
  });
}

function drawPatternSourceFromVideo() {
  if (!patternStream || patternVideo.readyState < 2) return;
  patternAnalysisCtx.drawImage(
    patternVideo,
    0,
    0,
    patternAnalysisCanvas.width,
    patternAnalysisCanvas.height
  );
}

function drawUploadedPatternToAnalysisCanvas() {
  if (!uploadedPatternImage) return;

  patternAnalysisCtx.clearRect(0, 0, patternAnalysisCanvas.width, patternAnalysisCanvas.height);
  const canvasRatio = patternAnalysisCanvas.width / patternAnalysisCanvas.height;
  const imageRatio = uploadedPatternImage.width / uploadedPatternImage.height;
  let drawWidth = patternAnalysisCanvas.width;
  let drawHeight = patternAnalysisCanvas.height;
  let offsetX = 0;
  let offsetY = 0;

  if (imageRatio > canvasRatio) {
    drawHeight = patternAnalysisCanvas.height;
    drawWidth = drawHeight * imageRatio;
    offsetX = (patternAnalysisCanvas.width - drawWidth) * 0.5;
  } else {
    drawWidth = patternAnalysisCanvas.width;
    drawHeight = drawWidth / imageRatio;
    offsetY = (patternAnalysisCanvas.height - drawHeight) * 0.5;
  }

  patternAnalysisCtx.drawImage(uploadedPatternImage, offsetX, offsetY, drawWidth, drawHeight);
}

function drawPatternOverlay() {
  const widthValue = patternSourceCanvas.width;
  const heightValue = patternSourceCanvas.height;
  patternSourceCtx.clearRect(0, 0, widthValue, heightValue);

  if (patternMatrix.length === 0) return;

  const stepX = widthValue / PATTERN_COLS;
  const stepY = heightValue / PATTERN_ROWS;
  patternSourceCtx.strokeStyle = "rgba(255, 248, 240, 0.94)";
  patternSourceCtx.fillStyle = "rgba(255, 248, 240, 0.94)";
  patternSourceCtx.lineWidth = Math.max(1.4 * DPR, stepX * 0.055);
  patternSourceCtx.lineCap = "round";
  patternSourceCtx.lineJoin = "round";

  patternMatrix.forEach((row, rowIndex) => {
    row.forEach((symbol, colIndex) => {
      const x = colIndex * stepX + stepX * 0.5;
      const y = rowIndex * stepY + stepY * 0.5;
      drawSymbol(
        patternSourceCtx,
        symbol,
        x,
        y,
        Math.min(stepX, stepY) * 1.08,
        "rgba(255, 248, 240, 0.96)"
      );
    });
  });

  patternSourceCtx.strokeStyle = "rgba(255, 248, 240, 0.22)";
  patternSourceCtx.lineWidth = 1;
  for (let row = 0; row <= PATTERN_ROWS; row += 1) {
    const y = row * stepY;
    patternSourceCtx.beginPath();
    patternSourceCtx.moveTo(0, y);
    patternSourceCtx.lineTo(widthValue, y);
    patternSourceCtx.stroke();
  }
}

function capturePatternFrame() {
  if (patternStream) {
    scannerFrozen = !scannerFrozen;
    if (scannerFrozen) {
      drawPatternSourceFromVideo();
      analyzePatternFromCanvas();
      setScannerStatus("Live scan frozen on current frame");
    } else {
      setScannerStatus("Live scan resumed");
    }
    syncScannerButtons();
    return;
  }

  if (!patternImageLoaded) {
    setScannerStatus("Upload a knit image or start the camera first");
    return;
  }

  analyzePatternFromCanvas();
  setScannerStatus("Pattern translated into both chart systems");
}

async function startCamera() {
  if (patternStream) {
    setScannerStatus("Camera is already live");
    setDecodeStatus("Camera live: hold a garment or texture in frame");
    syncScannerButtons();
    syncDecodeButton();
    void syncCameraConsumers();
    return;
  }

  try {
    patternStream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: "environment",
      },
      audio: false,
    });
    await syncCameraConsumers();
    patternImageLoaded = true;
    scannerFrozen = false;
    drawPatternSourceFromVideo();
    analyzePatternFromCanvas();
    setScannerStatus("Camera live: hold a knit texture in the frame");
    setDecodeStatus("Camera live: left side decodes the texture into symbol logic");
    syncScannerButtons();
    syncDecodeButton();
  } catch (error) {
    console.error(error);
    setScannerStatus("Camera unavailable, use image upload instead");
    setDecodeStatus("Camera unavailable in this browser session");
    syncScannerButtons();
    syncDecodeButton();
  }
}

function handlePatternUpload(file) {
  if (!file) return;
  const image = new Image();
  const objectUrl = URL.createObjectURL(file);
  image.onload = () => {
    uploadedPatternImage = image;
    drawUploadedPatternToAnalysisCanvas();
    patternImageLoaded = true;
    scannerFrozen = true;
    analyzePatternFromCanvas();
    setScannerStatus("Uploaded texture sampled into stitch logic");
    syncScannerButtons();
    URL.revokeObjectURL(objectUrl);
  };
  image.src = objectUrl;
}

function handleStripsImageUpload(file) {
  if (!file) return;
  const image = new Image();
  const objectUrl = URL.createObjectURL(file);
  image.onload = () => {
    stripsImage = image;
    rebuildTextStripBands();
    URL.revokeObjectURL(objectUrl);
  };
  image.src = objectUrl;
}

function handleStripsTextUpload(file) {
  if (!file) return;
  const image = new Image();
  const objectUrl = URL.createObjectURL(file);
  image.onload = () => {
    stripsTextImage = image;
    URL.revokeObjectURL(objectUrl);
  };
  image.src = objectUrl;
}

function loadImageFile(file, onLoad) {
  if (!file) return;
  const image = new Image();
  const objectUrl = URL.createObjectURL(file);
  image.onload = () => {
    onLoad(image);
    URL.revokeObjectURL(objectUrl);
  };
  image.src = objectUrl;
}

function handlePeopleBackUpload(file) {
  loadImageFile(file, (image) => {
    peopleBackImage = image;
  });
}

function handlePeopleFrontUpload(file) {
  loadImageFile(file, (image) => {
    peopleFrontImage = image;
  });
}

function applyOffsetToPaths(pathGroups, offset) {
  return pathGroups.map((pathPoints) =>
    pathPoints.map((point) => ({
      x: point.x + offset.x,
      y: point.y + offset.y,
    }))
  );
}

function refreshTextThread(thread, resetTail = false) {
  thread.transformedPaths = applyOffsetToPaths(thread.basePaths, thread.offset);
  thread.handle = {
    x: thread.baseHandle.x + thread.offset.x,
    y: thread.baseHandle.y + thread.offset.y,
  };
  thread.restTarget = {
    x: thread.handle.x + Math.max(40, weftRadius * 4),
    y: thread.handle.y - Math.max(8, weftRadius),
  };

  if (resetTail || thread.tailPoints.length === 0) {
    thread.tailTarget = { ...thread.restTarget };
    thread.tailPoints = buildChainPoints(thread.restTarget, thread.handle, TEXT_TAIL_POINTS);
    return;
  }

  const head = thread.tailPoints[0];
  const dx = thread.tailTarget.x - head.x;
  const dy = thread.tailTarget.y - head.y;
  thread.tailPoints = buildChainPoints(
    { x: thread.handle.x + dx, y: thread.handle.y + dy },
    thread.handle,
    TEXT_TAIL_POINTS
  );
}

function getRibbonStripsImageFrame() {
  if (!stripsImage) {
    return null;
  }

  const frameWidth = width;
  const frameHeight = Math.max(96, Math.min(128, height * 0.12));

  return {
    x: 0,
    y: Math.max(64, height * 0.05),
    width: frameWidth,
    height: frameHeight,
  };
}

function getClassicStripsImageFrame() {
  if (!stripsImage) {
    return null;
  }

  const maxWidth = Math.min(width * 0.9, 1100);
  const maxHeight = Math.min(height * 0.42, 430);
  const scale = Math.min(maxWidth / stripsImage.width, maxHeight / stripsImage.height);
  const frameWidth = stripsImage.width * scale;
  const frameHeight = stripsImage.height * scale;

  return {
    x: (width - frameWidth) * 0.5,
    y: Math.max(height * 0.58, height - frameHeight - 30),
    width: frameWidth,
    height: frameHeight,
  };
}

function getStripsImageFrame(mode = currentMode) {
  return mode === "strips-classic"
    ? getClassicStripsImageFrame()
    : getRibbonStripsImageFrame();
}

function getStripsTextFrame(mode = currentMode) {
  if (!stripsTextImage) {
    return null;
  }

  if (mode === "strips-classic") {
    const outputFrame = getClassicStripsImageFrame();
    if (!outputFrame) return null;

    const maxWidth = Math.min(width * 0.72, 980);
    const maxHeight = Math.min((outputFrame.y - 72) * 0.58, 300);
    const scale = Math.min(maxWidth / stripsTextImage.width, maxHeight / stripsTextImage.height);
    const frameWidth = stripsTextImage.width * scale;
    const frameHeight = stripsTextImage.height * scale;
    const topBandHeight = Math.max(120, outputFrame.y - 60);

    return {
      x: (width - frameWidth) * 0.5,
      y: Math.max(70, topBandHeight * 0.28 - frameHeight * 0.18),
      width: frameWidth,
      height: frameHeight,
    };
  }

  const maxWidth = Math.min(width * 0.72, 980);
  const maxHeight = Math.min(height * 0.48, 540);
  const scale = Math.min(maxWidth / stripsTextImage.width, maxHeight / stripsTextImage.height);
  const frameWidth = stripsTextImage.width * scale;
  const frameHeight = stripsTextImage.height * scale;
  const sourceFrame = getStripsImageFrame(mode);
  const topY = sourceFrame
    ? sourceFrame.y + sourceFrame.height + Math.min(height * 0.08, 72)
    : height * 0.27;

  return {
    x: (width - frameWidth) * 0.5,
    y: topY,
    width: frameWidth,
    height: frameHeight,
  };
}

function rebuildTextStripBands(mode = currentMode) {
  const random = createSeededRandom(
    Math.round(
      width * 17 +
        height * 31 +
        warpCount * 43 +
        warpSpacing * 7 +
        weftRadius * 101 +
        stripDensity * 19 +
        (mode === "strips-classic" ? 911 : 0)
    )
  );
  const frame = getStripsImageFrame(mode);
  const bands = [];
  const maxDensity = 720;

  if (stripsImage && frame) {
    const densityRatio = (stripDensity - 24) / (maxDensity - 24);
    const targetPitch = 11 - Math.max(0, Math.min(1, densityRatio)) * 8.5;
    const count = Math.max(18, Math.round(frame.width / targetPitch));
    const step = frame.width / count;
    const widthFactor = mode === "strips-classic" ? 0.86 : 1.45;
    const bandWidth = Math.max(2, step * widthFactor);

    stripSampleCanvas.width = count;
    stripSampleCanvas.height = 160;
    stripSampleCtx.clearRect(0, 0, stripSampleCanvas.width, stripSampleCanvas.height);
    const imageRatio = stripsImage.width / stripsImage.height;
    const frameRatio = frame.width / frame.height;
    let sourceWidth = stripsImage.width;
    let sourceHeight = stripsImage.height;
    let sourceX = 0;
    let sourceY = 0;

    if (imageRatio > frameRatio) {
      sourceHeight = stripsImage.height;
      sourceWidth = sourceHeight * frameRatio;
      sourceX = (stripsImage.width - sourceWidth) * 0.5;
    } else {
      sourceWidth = stripsImage.width;
      sourceHeight = sourceWidth / frameRatio;
      sourceY = Math.max(0, stripsImage.height - sourceHeight);
    }

    stripSampleCtx.drawImage(
      stripsImage,
      sourceX,
      sourceY,
      sourceWidth,
      sourceHeight,
      0,
      0,
      stripSampleCanvas.width,
      stripSampleCanvas.height
    );
    const imageData = stripSampleCtx.getImageData(0, 0, stripSampleCanvas.width, stripSampleCanvas.height);
    const { data } = imageData;
    stripSampleImageData = data;
    stripSampleImageWidth = stripSampleCanvas.width;
    stripSampleImageHeight = stripSampleCanvas.height;
    const startY = mode === "strips-classic" ? Math.max(16, height * 0.02) : frame.y + frame.height;
    const endY = mode === "strips-classic" ? frame.y : height + 40;

    for (let index = 0; index < count; index += 1) {
      let totalR = 0;
      let totalG = 0;
      let totalB = 0;
      let visibleSamples = 0;

      for (let sampleY = 0; sampleY < stripSampleCanvas.height; sampleY += 1) {
        const pixelIndex = (sampleY * stripSampleCanvas.width + index) * 4;
        const alpha = data[pixelIndex + 3];
        if (alpha < 24) continue;
        totalR += data[pixelIndex];
        totalG += data[pixelIndex + 1];
        totalB += data[pixelIndex + 2];
        visibleSamples += 1;
      }

      const baseColor = visibleSamples === 0
        ? KNIT_REFERENCE_STRIP_COLORS[index % KNIT_REFERENCE_STRIP_COLORS.length]
        : rgbToCss(totalR / visibleSamples, totalG / visibleSamples, totalB / visibleSamples);
      const centerX = frame.x + step * index + step * 0.5;

      bands.push({
        color: baseColor,
        highlight: mixColors(baseColor, "#f6ffe8", 0.16 + random() * 0.08),
        shadow: mixColors(baseColor, "#0f261d", 0.16 + random() * 0.12),
        alpha: mode === "strips-classic" ? 0.9 : 0.96,
        overText: mode === "strips-classic" ? random() > 0.88 : random() > 0.7,
        x: centerX,
        width: bandWidth,
        startY,
        endY,
        sampleColumn: index,
        bend: 0,
        bendTarget: 0,
        stretch: 0,
        stretchTarget: 0,
      });
    }
  } else {
    stripSampleImageData = null;
    stripSampleImageWidth = 0;
    stripSampleImageHeight = 0;
    const densityRatio = (stripDensity - 24) / (maxDensity - 24);
    const count = Math.max(24, Math.round(34 + Math.max(0, Math.min(1, densityRatio)) * 220));
    const step = width / count;
    const widthFactor = mode === "strips-classic" ? 0.86 : 1.45;
    const bandWidth = Math.max(2, step * widthFactor);
    const startY = mode === "strips-classic" ? Math.max(16, height * 0.02) : Math.max(112, height * 0.17);
    const endY = mode === "strips-classic" ? Math.max(height * 0.58, height - 260) : height + 40;
    for (let index = 0; index < count; index += 1) {
      const baseColor = KNIT_REFERENCE_STRIP_COLORS[index % KNIT_REFERENCE_STRIP_COLORS.length];
      bands.push({
        color: baseColor,
        highlight: mixColors(baseColor, "#f6ffe8", 0.14 + random() * 0.08),
        shadow: mixColors(baseColor, "#0f261d", 0.16 + random() * 0.1),
        alpha: mode === "strips-classic" ? 0.88 : 0.95,
        overText: mode === "strips-classic" ? random() > 0.9 : random() > 0.72,
        x: step * index + step * 0.5,
        width: bandWidth,
        startY,
        endY,
        sampleColumn: index,
        bend: 0,
        bendTarget: 0,
        stretch: 0,
        stretchTarget: 0,
      });
    }
  }

  textStripBands = bands;
}

function resize() {
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.round(width * DPR);
  canvas.height = Math.round(height * DPR);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

  anchor = {
    x: -Math.max(160, width * 0.14),
    y: Math.min(height - 54, height * 0.86),
  };

  updateWarpLayout();

  updateChainMetrics();
  updateTextLayout(true);
  updateFWMarkLayout(true);
  rebuildTextStripBands();
  updateUntangleLayout(true);
  resizePatternCanvases();
  resizeMotifCanvas();
  resizeDecodeCanvas();
  resizeDeviceCanvas();
  resizeMathDeviceCanvas();
  renderBrandTree();
  renderBrandYarnScene();
  renderDecodeGate();
  renderDeviceVideo();
  renderMathDevice();
  if (patternStream || patternImageLoaded) {
    if (patternStream) {
      drawPatternSourceFromVideo();
    } else if (uploadedPatternImage) {
      drawUploadedPatternToAnalysisCanvas();
    }
    drawPatternOverlay();
    drawGridChart();
    drawFlowChart();
  } else {
    drawPatternPlaceholder();
  }

  const target = points.at(-1) ?? {
    x: width * 0.82,
    y: height * 0.25,
  };

  points = buildChainPoints(target, anchor, CHAIN_POINTS);

  cursor = { ...target };
  peopleWeaveHistory = [];
  peopleWeaveRecovering = false;
  previousWarpCrossings = [];
}

function updateCursor(x, y) {
  cursor.x = x;
  cursor.y = y;
}

function updateWarpLayout() {
  const leftPadding = Math.min(width * 0.08, 72);
  const rightPadding = Math.min(width * 0.08, 72);
  const minSpan = Math.max(120, width * 0.18);
  const maxSpan = Math.max(minSpan, width - leftPadding - rightPadding);
  const span = minSpan + (maxSpan - minSpan) * (warpSpacing / 100);
  const loomStart = leftPadding;
  const spacing = warpCount > 1 ? span / (warpCount - 1) : 0;
  warpXs = Array.from({ length: warpCount }, (_, index) => loomStart + index * spacing);
}

function updateChainMetrics() {
  const thicknessRatio = Math.min(1, Math.max(0, weftRadius / 32));
  const thicknessLength =
    MIN_SEGMENT_LENGTH + (MAX_SEGMENT_LENGTH - MIN_SEGMENT_LENGTH) * thicknessRatio;
  const targetLength = Math.max(width * CHAIN_LENGTH_FACTOR, MIN_CHAIN_LENGTH);
  const targetSegmentLength = targetLength / Math.max(1, CHAIN_POINTS - 1);
  segmentLength = Math.max(thicknessLength, targetSegmentLength);
  textTailSegmentLength = Math.max(weftRadius * 0.9 + 2, 7);
}

function updateTextLayout(resetTail = false) {
  const { scale, origin } = getLayeredNameTransform();

  for (const thread of textThreads) {
    thread.sampledPaths = thread.rawPaths.map((path) => samplePath(path, 8));
    thread.basePaths = thread.sampledPaths.map((pathPoints) =>
      pathPoints.map((point) => ({
        x: origin.x + point.x * scale,
        y: origin.y + point.y * scale,
      }))
    );

    const endpoints = [];
    for (const pathPoints of thread.basePaths) {
      if (pathPoints.length === 0) continue;
      endpoints.push(pathPoints[0], pathPoints.at(-1));
    }

    let handle = endpoints[0] ?? { x: origin.x, y: origin.y };
    for (const endpoint of endpoints) {
      if (endpoint.x > handle.x) {
        handle = endpoint;
      }
    }

    thread.baseHandle = { ...handle };
    if (resetTail) {
      thread.offset = { x: 0, y: 0 };
      thread.desiredOffset = { x: 0, y: 0 };
    }
    refreshTextThread(thread, resetTail);
  }
}

function getFWMarkTransform() {
  const targetWidth = Math.min(width * 0.6, 720);
  const targetHeight = Math.min(height * 0.58, 430);
  const scale = Math.min(
    targetWidth / FW_MARK_VIEWBOX.width,
    targetHeight / FW_MARK_VIEWBOX.height
  );
  return {
    scale,
    origin: {
      x: (width - FW_MARK_VIEWBOX.width * scale) * 0.5,
      y: (height - FW_MARK_VIEWBOX.height * scale) * 0.5,
    },
  };
}

function updateFWMarkLayout(reset = false) {
  if (!fwMarkThread) return;

  const { scale, origin } = getFWMarkTransform();
  fwMarkBasePolygon = parsePolygonPoints(FW_MARK_F_POLYGON).map((point) => ({
    x: origin.x + point.x * scale,
    y: origin.y + point.y * scale,
  }));

  const sampled = smoothPathPoints(samplePath(fwMarkThread.rawPath, 7), 1);
  fwMarkThread.basePath = sampled.map((point) => ({
    x: origin.x + point.x * scale,
    y: origin.y + point.y * scale,
  }));

  const first = fwMarkThread.basePath[0];
  const last = fwMarkThread.basePath.at(-1);
  fwMarkThread.handleIndex = last.x > first.x ? fwMarkThread.basePath.length - 1 : 0;
  fwMarkThread.anchorIndex = fwMarkThread.handleIndex === 0 ? fwMarkThread.basePath.length - 1 : 0;

  fwMarkThread.orderedBasePath =
    fwMarkThread.handleIndex === 0
      ? fwMarkThread.basePath.map((point) => ({ x: point.x, y: point.y }))
      : fwMarkThread.basePath
          .slice()
          .reverse()
          .map((point) => ({ x: point.x, y: point.y }));

  fwMarkThread.segmentLengths = [];
  for (let i = 1; i < fwMarkThread.orderedBasePath.length; i += 1) {
    const prevPoint = fwMarkThread.orderedBasePath[i - 1];
    const point = fwMarkThread.orderedBasePath[i];
    fwMarkThread.segmentLengths.push(Math.max(2, Math.hypot(point.x - prevPoint.x, point.y - prevPoint.y)));
  }
  fwMarkThread.averageSegmentLength =
    fwMarkThread.segmentLengths.reduce((sum, value) => sum + value, 0) /
      Math.max(1, fwMarkThread.segmentLengths.length) || 1;

  fwMarkThread.handleIndex = 0;
  fwMarkThread.anchorIndex = Math.max(0, fwMarkThread.orderedBasePath.length - 1);

  if (reset || fwMarkThread.points.length === 0) {
    fwMarkThread.points = fwMarkThread.orderedBasePath.map(clonePoint);
    fwMarkThread.dragTarget = getFWMarkRestTarget(fwMarkThread.points);
    fwMarkThread.recovering = false;
    fwMarkThread.history = [];
    fwMarkThread.recoveryIndex = -1;
  }

  fwMarkThread.tailPoints = buildChainPoints(
    fwMarkThread.dragTarget,
    fwMarkThread.points[fwMarkThread.handleIndex],
    UNTANGLE_TAIL_POINTS
  );
}

function getFWMarkRestTarget(pointList = fwMarkThread?.points) {
  if (!pointList || pointList.length === 0) {
    return { x: width * 0.5, y: height * 0.5 };
  }

  const handle = pointList[0];
  const neighbor = pointList[Math.min(4, pointList.length - 1)] ?? handle;
  const dx = handle.x - neighbor.x;
  const dy = handle.y - neighbor.y;
  const distance = Math.hypot(dx, dy) || 1;
  const visibleTailLength = Math.max(72, Math.min(140, width * 0.08));

  return {
    x: handle.x + (dx / distance) * visibleTailLength,
    y: handle.y + (dy / distance) * visibleTailLength,
  };
}

function getLayeredNameTransform() {
  const targetWidth = Math.min(width * 0.76, 1080);
  const targetHeight = Math.min(height * 0.42, 374);
  return {
    scale: Math.min(
      targetWidth / LAYERED_NAME_VIEWBOX.width,
      targetHeight / LAYERED_NAME_VIEWBOX.height
    ),
    origin: {
      x: width * 0.05,
      y: height * 0.08,
    },
  };
}

function updateUntangleLayout(reset = false) {
  const targetWidth = Math.min(width * 0.62, 920);
  const targetHeight = Math.min(height * 0.24, 200);
  const scale = Math.min(
    targetWidth / UNTANGLE_GUIDE.viewBox.width,
    targetHeight / UNTANGLE_GUIDE.viewBox.height
  );
  const origin = {
    x: width * 0.16,
    y: height * 0.3,
  };

  const sampled = smoothPathPoints(samplePath(untangleThread.rawPath, 8), 1);
  untangleThread.basePath = sampled.map((point) => ({
    x: origin.x + point.x * scale,
    y: origin.y + point.y * scale,
  }));

  const first = untangleThread.basePath[0];
  const last = untangleThread.basePath.at(-1);
  untangleThread.handleIndex = last.x > first.x ? untangleThread.basePath.length - 1 : 0;
  untangleThread.anchorIndex = untangleThread.handleIndex === 0 ? untangleThread.basePath.length - 1 : 0;

  untangleThread.orderedBasePath =
    untangleThread.handleIndex === 0
      ? untangleThread.basePath.map((point) => ({ x: point.x, y: point.y }))
      : untangleThread.basePath
          .slice()
          .reverse()
          .map((point) => ({ x: point.x, y: point.y }));
  untangleThread.segmentLengths = [];
  for (let i = 1; i < untangleThread.orderedBasePath.length; i += 1) {
    const prevPoint = untangleThread.orderedBasePath[i - 1];
    const point = untangleThread.orderedBasePath[i];
    untangleThread.segmentLengths.push(
      Math.max(2, Math.hypot(point.x - prevPoint.x, point.y - prevPoint.y))
    );
  }
  untangleThread.averageSegmentLength =
    untangleThread.segmentLengths.reduce((sum, value) => sum + value, 0) /
      Math.max(1, untangleThread.segmentLengths.length) || 1;
  untangleThread.handleIndex = 0;
  untangleThread.anchorIndex = Math.max(0, untangleThread.orderedBasePath.length - 1);

  if (reset || untangleThread.points.length === 0) {
    untangleThread.points = untangleThread.orderedBasePath.map(clonePoint);
    untangleThread.dragTarget = {
      x: untangleThread.points[untangleThread.handleIndex].x,
      y: untangleThread.points[untangleThread.handleIndex].y,
    };
    untangleThread.recovering = false;
    untangleThread.history = [];
    untangleThread.recoveryIndex = -1;
    untangleThread.tailPoints = buildChainPoints(
      untangleThread.dragTarget,
      untangleThread.points[untangleThread.handleIndex],
      UNTANGLE_TAIL_POINTS
    );
  }
}

function getUntangleSlackLength() {
  return 6 + (untangleLength / 100) * 120;
}

function getPeopleWeaveRecoverSteps() {
  return 1 + Math.round((untangleLength / 100) * 7);
}

function updatePeopleWeaveChain() {
  if (peopleWeaveRecovering) {
    const rewindSteps = getPeopleWeaveRecoverSteps();

    for (let step = 0; step < rewindSteps; step += 1) {
      const snapshot = peopleWeaveHistory.pop();
      if (!snapshot) {
        peopleWeaveRecovering = false;
        break;
      }

      for (let index = 0; index < points.length; index += 1) {
        points[index].x = snapshot[index].x;
        points[index].y = snapshot[index].y;
      }
    }

    if (peopleWeaveHistory.length === 0) {
      peopleWeaveRecovering = false;
    }
    return;
  }

  updateChain(points, anchor, cursor, segmentLength);
  peopleWeaveHistory.push(points.map((point) => ({ x: point.x, y: point.y })));
  if (peopleWeaveHistory.length > 720) {
    peopleWeaveHistory.shift();
  }
}

function updateChain(pointsList, anchorPoint, targetPoint, pointSpacing, lead = 0.24, settle = 0.14) {
  if (pointsList.length === 0) return;

  const head = pointsList[0];
  head.x += (targetPoint.x - head.x) * lead;
  head.y += (targetPoint.y - head.y) * lead;

  for (let i = 1; i < pointsList.length; i += 1) {
    const prev = pointsList[i - 1];
    const point = pointsList[i];
    const dx = point.x - prev.x;
    const dy = point.y - prev.y;
    const distance = Math.hypot(dx, dy) || 0.0001;
    const ratio = pointSpacing / distance;

    point.x = prev.x + dx * ratio;
    point.y = prev.y + dy * ratio;
  }

  const tail = pointsList.at(-1);
  tail.x = anchorPoint.x;
  tail.y = anchorPoint.y;

  for (let i = pointsList.length - 2; i >= 0; i -= 1) {
    const next = pointsList[i + 1];
    const point = pointsList[i];
    const dx = point.x - next.x;
    const dy = point.y - next.y;
    const distance = Math.hypot(dx, dy) || 0.0001;
    const ratio = pointSpacing / distance;

    point.x = next.x + dx * ratio;
    point.y = next.y + dy * ratio;
  }

  head.x += (targetPoint.x - head.x) * settle;
  head.y += (targetPoint.y - head.y) * settle;
}

function updateUntangleThread() {
  if (!untangleThread || untangleThread.points.length === 0) return;

  const {
    points: pts,
    orderedBasePath,
    segmentLengths,
    averageSegmentLength,
    dragTarget,
    handleIndex,
  } = untangleThread;
  const head = pts[handleIndex];
  const slackLength = getUntangleSlackLength();
  const dragDx = dragTarget.x - head.x;
  const dragDy = dragTarget.y - head.y;
  const dragDistance = Math.hypot(dragDx, dragDy) || 0.0001;
  const previousPositions = pts.map((point) => ({ x: point.x, y: point.y }));

  if (untangleDragActive) {
    untangleThread.recovering = false;
    untangleThread.recoveryIndex = -1;
    const pullDistance = Math.max(0, dragDistance - slackLength);
    const targetX = head.x + (dragDx / dragDistance) * pullDistance;
    const targetY = head.y + (dragDy / dragDistance) * pullDistance;

    head.x += (targetX - head.x) * 0.42;
    head.y += (targetY - head.y) * 0.42;

    for (let i = 1; i < pts.length; i += 1) {
      const leader = previousPositions[i - 1];
      const point = pts[i];
      point.x += (leader.x - point.x) * 0.34;
      point.y += (leader.y - point.y) * 0.34;

      const followerDx = point.x - pts[i - 1].x;
      const followerDy = point.y - pts[i - 1].y;
      const followerDistance = Math.hypot(followerDx, followerDy) || 0.0001;
      const segmentLength = segmentLengths[i - 1];
      const ratio = segmentLength / followerDistance;
      point.x = pts[i - 1].x + followerDx * ratio;
      point.y = pts[i - 1].y + followerDy * ratio;
    }

    untangleThread.history.push(pts.map((point) => ({ x: point.x, y: point.y })));
    if (untangleThread.history.length > 720) {
      untangleThread.history.shift();
    }
  } else if (untangleThread.recovering) {
    if (untangleThread.recoveryIndex >= 0) {
      const snapshot = untangleThread.history[untangleThread.recoveryIndex];
      if (snapshot) {
        for (let i = 0; i < pts.length; i += 1) {
          pts[i].x = snapshot[i].x;
          pts[i].y = snapshot[i].y;
        }
      }
      untangleThread.recoveryIndex -= 1;
    } else {
      for (let i = 0; i < pts.length; i += 1) {
        pts[i].x = orderedBasePath[i].x;
        pts[i].y = orderedBasePath[i].y;
      }
      untangleThread.recovering = false;
      untangleThread.history = [];
    }
  }

  const visibleTailLength = Math.min(slackLength, dragDistance);
  const tailStart = {
    x: pts[handleIndex].x + (dragDx / dragDistance) * visibleTailLength,
    y: pts[handleIndex].y + (dragDy / dragDistance) * visibleTailLength,
  };
  untangleThread.tailPoints = buildChainPoints(
    tailStart,
    { x: pts[handleIndex].x, y: pts[handleIndex].y },
    UNTANGLE_TAIL_POINTS
  );
}

function updateFWMarkThread() {
  if (!fwMarkThread || fwMarkThread.points.length === 0) return;

  const {
    points: pts,
    orderedBasePath,
    segmentLengths,
    dragTarget,
    handleIndex,
  } = fwMarkThread;
  const head = pts[handleIndex];
  const slackLength = getUntangleSlackLength();
  const dragDx = dragTarget.x - head.x;
  const dragDy = dragTarget.y - head.y;
  const dragDistance = Math.hypot(dragDx, dragDy) || 0.0001;
  const previousPositions = pts.map((point) => ({ x: point.x, y: point.y }));

  if (activeFWMarkThread) {
    fwMarkThread.recovering = false;
    fwMarkThread.recoveryIndex = -1;
    const pullDistance = Math.max(0, dragDistance - slackLength);
    const targetX = head.x + (dragDx / dragDistance) * pullDistance;
    const targetY = head.y + (dragDy / dragDistance) * pullDistance;

    head.x += (targetX - head.x) * 0.42;
    head.y += (targetY - head.y) * 0.42;

    for (let i = 1; i < pts.length; i += 1) {
      const leader = previousPositions[i - 1];
      const point = pts[i];
      point.x += (leader.x - point.x) * 0.34;
      point.y += (leader.y - point.y) * 0.34;

      const followerDx = point.x - pts[i - 1].x;
      const followerDy = point.y - pts[i - 1].y;
      const followerDistance = Math.hypot(followerDx, followerDy) || 0.0001;
      const segmentLength = segmentLengths[i - 1];
      const ratio = segmentLength / followerDistance;
      point.x = pts[i - 1].x + followerDx * ratio;
      point.y = pts[i - 1].y + followerDy * ratio;
    }

    fwMarkThread.history.push(pts.map((point) => ({ x: point.x, y: point.y })));
    if (fwMarkThread.history.length > 720) {
      fwMarkThread.history.shift();
    }
  } else if (fwMarkThread.recovering) {
    if (fwMarkThread.recoveryIndex >= 0) {
      const snapshot = fwMarkThread.history[fwMarkThread.recoveryIndex];
      if (snapshot) {
        for (let i = 0; i < pts.length; i += 1) {
          pts[i].x = snapshot[i].x;
          pts[i].y = snapshot[i].y;
        }
      }
      fwMarkThread.recoveryIndex -= 1;
    } else {
      for (let i = 0; i < pts.length; i += 1) {
        pts[i].x = orderedBasePath[i].x;
        pts[i].y = orderedBasePath[i].y;
      }
      fwMarkThread.recovering = false;
      fwMarkThread.history = [];
    }
  }

  const visibleTailLength = Math.min(slackLength, dragDistance);
  const tailStart = {
    x: pts[handleIndex].x + (dragDx / dragDistance) * visibleTailLength,
    y: pts[handleIndex].y + (dragDy / dragDistance) * visibleTailLength,
  };
  fwMarkThread.tailPoints = buildChainPoints(
    tailStart,
    { x: pts[handleIndex].x, y: pts[handleIndex].y },
    UNTANGLE_TAIL_POINTS
  );
}

function drawCurve(pathPoints) {
  if (pathPoints.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(pathPoints[0].x, pathPoints[0].y);

  for (let i = 1; i < pathPoints.length - 1; i += 1) {
    const xc = (pathPoints[i].x + pathPoints[i + 1].x) * 0.5;
    const yc = (pathPoints[i].y + pathPoints[i + 1].y) * 0.5;
    ctx.quadraticCurveTo(pathPoints[i].x, pathPoints[i].y, xc, yc);
  }

  ctx.lineTo(pathPoints.at(-1).x, pathPoints.at(-1).y);
  ctx.stroke();
}

function drawYarnStroke(pathPoints, color) {
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = Math.max(weftRadius * 2, 0.2);
  drawCurve(pathPoints);
}

function drawWarpThreads() {
  for (const x of warpXs) {
    ctx.strokeStyle = "#fefefe";
    ctx.lineCap = "round";
    ctx.lineWidth = Math.max(warpRadius * 2, 0.2);
    ctx.beginPath();
    ctx.moveTo(x, -40);
    ctx.lineTo(x, height + 40);
    ctx.stroke();
  }
}

function getCrossingsForPath(pathPoints) {
  const candidatesByWarp = warpXs.map(() => []);

  for (let i = 1; i < pathPoints.length; i += 1) {
    const prev = pathPoints[i - 1];
    const point = pathPoints[i];

    for (let warpIndex = 0; warpIndex < warpXs.length; warpIndex += 1) {
      const warpX = warpXs[warpIndex];
      const crossedLeftToRight = prev.x <= warpX && point.x > warpX;
      const crossedRightToLeft = prev.x > warpX && point.x <= warpX;

      if (!crossedLeftToRight && !crossedRightToLeft) continue;

      const span = point.x - prev.x;
      const t = Math.abs(span) < 0.0001 ? 0 : (warpX - prev.x) / span;
      const crossingY = prev.y + (point.y - prev.y) * t;

      candidatesByWarp[warpIndex].push({
        x: warpX,
        y: crossingY,
        t,
        segmentIndex: i - 1,
        warpIndex,
      });
    }
  }

  const fallbackY = height * 0.5;
  const crossings = candidatesByWarp
    .map((candidates, warpIndex) => {
      if (candidates.length === 0) return null;

      const previous = previousWarpCrossings[warpIndex];
      const targetY = previous ? previous.y : fallbackY;

      let best = candidates[0];
      let bestDistance = Math.abs(best.y - targetY);

      for (let i = 1; i < candidates.length; i += 1) {
        const distance = Math.abs(candidates[i].y - targetY);
        if (distance < bestDistance) {
          best = candidates[i];
          bestDistance = distance;
        }
      }

      return {
        ...best,
        inFront: warpIndex % 2 === 0,
      };
    })
    .filter(Boolean);

  previousWarpCrossings = crossings;
  return crossings;
}

function interpolatePoint(a, b, t) {
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
  };
}

function buildWrappedPath(pathPoints, crossings) {
  if (pathPoints.length < 2 || crossings.length === 0) {
    return pathPoints;
  }

  const crossingsBySegment = new Map();
  for (const crossing of crossings) {
    if (!crossingsBySegment.has(crossing.segmentIndex)) {
      crossingsBySegment.set(crossing.segmentIndex, []);
    }
    crossingsBySegment.get(crossing.segmentIndex).push(crossing);
  }

  for (const segmentCrossings of crossingsBySegment.values()) {
    segmentCrossings.sort((a, b) => a.t - b.t);
  }

  const wrapped = [{ x: pathPoints[0].x, y: pathPoints[0].y }];

  for (let segmentIndex = 0; segmentIndex < pathPoints.length - 1; segmentIndex += 1) {
    const start = pathPoints[segmentIndex];
    const end = pathPoints[segmentIndex + 1];
    const segmentCrossings = crossingsBySegment.get(segmentIndex);

    if (!segmentCrossings || segmentCrossings.length === 0) {
      wrapped.push({ x: end.x, y: end.y });
      continue;
    }

    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const distance = Math.hypot(dx, dy) || 0.0001;
    const tangent = { x: dx / distance, y: dy / distance };
    const normal = { x: -tangent.y, y: tangent.x };
    const bendDepth = Math.max(warpRadius * 0.9, weftRadius * 1.1, 6);
    const tangentReach = Math.min(0.22, Math.max(0.06, (warpRadius * 1.1) / distance));

    for (const crossing of segmentCrossings) {
      const beforeT = Math.max(0, crossing.t - tangentReach);
      const afterT = Math.min(1, crossing.t + tangentReach);
      const beforePoint = interpolatePoint(start, end, beforeT);
      const afterPoint = interpolatePoint(start, end, afterT);
      const bendSign = crossing.inFront ? 1 : -1;
      const bendPoint = {
        x: crossing.x + normal.x * bendDepth * bendSign,
        y: crossing.y + normal.y * bendDepth * bendSign,
      };

      wrapped.push(beforePoint, bendPoint, afterPoint);
    }

    wrapped.push({ x: end.x, y: end.y });
  }

  return wrapped;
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

function drawFrontCrossings(crossings) {
  for (const crossing of crossings) {
    if (!crossing.inFront) continue;

    const clipWidth = Math.max(warpRadius * 2 + weftRadius * 1.6, 14);
    const clipHeight = Math.max(warpRadius * 6.5, 44);
    const clipX = crossing.x - clipWidth * 0.5;
    const clipY = crossing.y - clipHeight * 0.5;

    ctx.save();
    roundedRectPath(clipX, clipY, clipWidth, clipHeight, clipWidth * 0.5);
    ctx.clip();
    drawYarnStroke(points, "#f1a0ee");
    ctx.restore();
  }
}

function drawAnchor() {
}

function clipFrontWarpWindows(drawFn) {
  for (let warpIndex = 0; warpIndex < warpXs.length; warpIndex += 1) {
    if (warpIndex % 2 !== 0) continue;

    const warpX = warpXs[warpIndex];
    const clipWidth = Math.max(warpRadius * 2 + weftRadius * 1.6, 14);

    ctx.save();
    roundedRectPath(warpX - clipWidth * 0.5, -40, clipWidth, height + 80, clipWidth * 0.5);
    ctx.clip();
    drawFn();
    ctx.restore();
  }
}

function drawGuidePaths(pathGroups) {
  for (const pathPoints of pathGroups) {
    if (pathPoints.length < 2) continue;
    drawYarnStroke(pathPoints, "#f1a0ee");
  }
}

function drawTextPathGroups(pathGroups, color, lineWidth) {
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = lineWidth;

  for (const pathPoints of pathGroups) {
    if (pathPoints.length < 2) continue;
    drawCurve(pathPoints);
  }
}

function drawSourceImageFrame(mode = currentMode) {
  const frame = getStripsImageFrame(mode);
  if (!frame || !stripsImage) return null;

  const imageRatio = stripsImage.width / stripsImage.height;
  const frameRatio = frame.width / frame.height;
  let sourceWidth = stripsImage.width;
  let sourceHeight = stripsImage.height;
  let sourceX = 0;
  let sourceY = 0;

  if (imageRatio > frameRatio) {
    sourceHeight = stripsImage.height;
    sourceWidth = sourceHeight * frameRatio;
    sourceX = (stripsImage.width - sourceWidth) * 0.5;
  } else {
    sourceWidth = stripsImage.width;
    sourceHeight = sourceWidth / frameRatio;
    sourceY = Math.max(0, stripsImage.height - sourceHeight);
  }

  ctx.save();
  if (mode === "strips-classic") {
    ctx.fillStyle = "rgba(255, 255, 255, 0.86)";
    ctx.fillRect(frame.x - 10, frame.y - 10, frame.width + 20, frame.height + 20);
  }
  ctx.drawImage(
    stripsImage,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    frame.x,
    frame.y,
    frame.width,
    frame.height
  );
  if (mode === "strips-classic") {
    ctx.strokeStyle = "rgba(255, 255, 255, 0.82)";
    ctx.lineWidth = 2;
    ctx.strokeRect(frame.x, frame.y, frame.width, frame.height);
  }
  ctx.restore();

  return frame;
}

function updateStripMotion() {
  const influenceRadiusX = Math.max(110, width * 0.1);
  const influenceRadiusY = Math.max(170, height * 0.26);
  const stretchRadiusX = Math.max(30, width * 0.025);
  const stretchRadiusY = Math.max(110, height * 0.18);

  for (const strip of textStripBands) {
    let target = 0;
    let stretchTarget = 0;

    if ((currentMode === "strips" || currentMode === "strips-classic") && pointerInside) {
      const stripBottom = strip.endY ?? height;
      const midY = strip.startY + (stripBottom - strip.startY) * 0.45;
      const dx = cursor.x - strip.x;
      const dy = cursor.y - midY;
      const proximityX = Math.max(0, 1 - Math.abs(dx) / influenceRadiusX);
      const proximityY = Math.max(0, 1 - Math.abs(dy) / influenceRadiusY);
      const influence = proximityX * proximityY;
      const direction = dx >= 0 ? 1 : -1;
      const stretchBase = currentMode === "strips-classic" ? 22 : 10;
      const stretchFactor = currentMode === "strips-classic" ? 2.2 : 1.35;
      target = direction * influence * Math.max(stretchBase, strip.width * stretchFactor);

      const directX = Math.max(0, 1 - Math.abs(dx) / stretchRadiusX);
      const directY = Math.max(0, 1 - Math.abs(dy) / stretchRadiusY);
      stretchTarget = directX * directY;
    }

    strip.bendTarget = target;
    const looseness = currentMode === "strips-classic" ? 0.08 : 0.12;
    strip.bend += (strip.bendTarget - strip.bend) * looseness;
    strip.stretchTarget = stretchTarget;
    strip.stretch += (strip.stretchTarget - strip.stretch) * (currentMode === "strips-classic" ? 0.1 : 0.14);

    if (currentMode === "strips-classic" && stripSampleImageData && stripSampleImageWidth > 0 && stripSampleImageHeight > 0) {
      const sampleTravel = stripFabricScan * (stripSampleImageHeight - 1);
      const sampleY = Math.max(0, Math.min(stripSampleImageHeight - 1, Math.round(sampleTravel)));
      const sampleX = Math.max(0, Math.min(stripSampleImageWidth - 1, strip.sampleColumn ?? 0));
      const blurRadius = 10;
      let totalR = 0;
      let totalG = 0;
      let totalB = 0;
      let sampleCount = 0;

      for (let offsetY = -blurRadius; offsetY <= blurRadius; offsetY += 1) {
        const blendedY = Math.max(0, Math.min(stripSampleImageHeight - 1, sampleY + offsetY));
        const pixelIndex = (blendedY * stripSampleImageWidth + sampleX) * 4;
        const weight = 1 - Math.abs(offsetY) / (blurRadius + 1);
        totalR += stripSampleImageData[pixelIndex] * weight;
        totalG += stripSampleImageData[pixelIndex + 1] * weight;
        totalB += stripSampleImageData[pixelIndex + 2] * weight;
        sampleCount += weight;
      }

      const animatedColor = rgbToCss(
        totalR / Math.max(1, sampleCount),
        totalG / Math.max(1, sampleCount),
        totalB / Math.max(1, sampleCount)
      );
      strip.color = animatedColor;
      strip.highlight = mixColors(animatedColor, "#f4f8e8", 0.18);
      strip.shadow = mixColors(animatedColor, "#12201b", 0.12);
    }
  }
}

function drawFuzzyStripEdges(strip, bottomY, bend) {
  const hairCount = Math.max(6, Math.round(strip.width * 1.2));
  const random = createSeededRandom(
    Math.round(strip.x * 13 + strip.width * 31 + strip.startY * 7 + (strip.sampleColumn ?? 0) * 19)
  );

  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.strokeStyle = mixColors(strip.highlight, "#ffffff", 0.3);
  ctx.lineWidth = 0.75;

  for (let index = 0; index < hairCount; index += 1) {
    const side = index % 2 === 0 ? -1 : 1;
    const edgeX = strip.x + side * strip.width * 0.5;
    const edgeBend = bend + side * (random() * 1.8);
    const startJitter = (random() - 0.5) * strip.width * 0.16;
    const midJitter = (random() - 0.5) * strip.width * 0.34;
    const endJitter = (random() - 0.5) * strip.width * 0.42;

    ctx.beginPath();
    ctx.moveTo(edgeX + startJitter, strip.startY);
    ctx.bezierCurveTo(
      edgeX + startJitter,
      strip.startY + (bottomY - strip.startY) * 0.24,
      edgeX + edgeBend + midJitter,
      strip.startY + (bottomY - strip.startY) * 0.56,
      edgeX + edgeBend * 0.55 + endJitter,
      bottomY
    );
    ctx.stroke();
  }

  ctx.restore();
}

function drawStraightStrip(strip) {
  const gradient = ctx.createLinearGradient(strip.x, strip.startY, strip.x, height);
  gradient.addColorStop(0, strip.highlight);
  gradient.addColorStop(0.16, strip.color);
  gradient.addColorStop(0.84, strip.color);
  gradient.addColorStop(1, strip.shadow);

  const bottomY = strip.endY ?? height + 40;
  const midY = strip.startY + (bottomY - strip.startY) * 0.46;
  const bend = strip.bend || 0;
  const slackFactor = currentMode === "strips-classic" ? 0.16 : 0.08;
  const stretch = strip.stretch || 0;
  const topHalfWidth = strip.width * (0.5 + stretch * 0.02);
  const midHalfWidth = strip.width * (0.5 + stretch * 0.18);
  const bottomHalfWidth = strip.width * (0.5 + stretch * 0.32);
  const stretchDrop = stretch * Math.max(10, (bottomY - strip.startY) * 0.06);
  const relaxedBottomY = bottomY + stretchDrop;

  ctx.save();
  ctx.globalAlpha = strip.alpha;
  if (currentMode === "strips-classic") {
    ctx.shadowColor = mixColors(strip.color, "#f7fff7", 0.28);
    ctx.shadowBlur = 7;
  }
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.moveTo(strip.x - topHalfWidth, strip.startY);
  ctx.bezierCurveTo(
    strip.x - topHalfWidth,
    strip.startY + (bottomY - strip.startY) * (0.18 + slackFactor),
    strip.x + bend - midHalfWidth,
    midY - (bottomY - strip.startY) * (0.08 - slackFactor * 0.18),
    strip.x + bend - midHalfWidth,
    midY
  );
  ctx.bezierCurveTo(
    strip.x + bend - midHalfWidth,
    midY + (bottomY - strip.startY) * (0.08 + slackFactor * 0.24),
    strip.x + bend * 0.5 - bottomHalfWidth,
    bottomY - (bottomY - strip.startY) * (0.12 - slackFactor * 0.2),
    strip.x + bend * 0.5 - bottomHalfWidth,
    relaxedBottomY
  );
  ctx.lineTo(strip.x + bend * 0.5 + bottomHalfWidth, relaxedBottomY);
  ctx.bezierCurveTo(
    strip.x + bend * 0.5 + bottomHalfWidth,
    bottomY - (bottomY - strip.startY) * (0.12 - slackFactor * 0.2),
    strip.x + bend + midHalfWidth,
    midY + (bottomY - strip.startY) * (0.08 + slackFactor * 0.24),
    strip.x + bend + midHalfWidth,
    midY
  );
  ctx.bezierCurveTo(
    strip.x + bend + midHalfWidth,
    midY - (bottomY - strip.startY) * (0.08 - slackFactor * 0.18),
    strip.x + topHalfWidth,
    strip.startY + (bottomY - strip.startY) * (0.18 + slackFactor),
    strip.x + topHalfWidth,
    strip.startY
  );
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  if (currentMode === "strips-classic") {
    drawFuzzyStripEdges(strip, relaxedBottomY, bend);
  }
}

function drawTextStripLayer(overText) {
  for (const strip of textStripBands) {
    if (strip.overText !== overText) continue;
    drawStraightStrip(strip);
  }
}

function drawStripsTextImage(mode = currentMode) {
  const frame = getStripsTextFrame(mode);
  if (!frame || !stripsTextImage) return;

  ctx.save();
  ctx.drawImage(stripsTextImage, frame.x, frame.y, frame.width, frame.height);
  ctx.restore();
}

function drawClassicStripFeed() {
  const gateFrame = getClassicStripsImageFrame();
  if (!gateFrame || !stripsImage) return;

  const imageRatio = stripsImage.width / stripsImage.height;
  const frameRatio = gateFrame.width / gateFrame.height;
  let sourceWidth = stripsImage.width;
  let sourceHeight = stripsImage.height;
  let sourceX = 0;
  let sourceY = 0;

  if (imageRatio > frameRatio) {
    sourceHeight = stripsImage.height;
    sourceWidth = sourceHeight * frameRatio;
    sourceX = (stripsImage.width - sourceWidth) * 0.5;
  } else {
    sourceWidth = stripsImage.width;
    sourceHeight = sourceWidth / frameRatio;
    sourceY = Math.max(0, stripsImage.height - sourceHeight);
  }

  const travelTop = -gateFrame.height * 0.92;
  const travelBottom = gateFrame.y + gateFrame.height * 0.06;
  const travelY = travelTop + (travelBottom - travelTop) * stripFabricScan;

  ctx.save();
  ctx.beginPath();
  ctx.rect(gateFrame.x, gateFrame.y, gateFrame.width, height - gateFrame.y);
  ctx.clip();
  ctx.globalAlpha = 0.58 + Math.sin(stripFabricScan * Math.PI) * 0.08;
  ctx.drawImage(
    stripsImage,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    gateFrame.x,
    travelY,
    gateFrame.width,
    gateFrame.height
  );
  ctx.restore();
}

function drawClassicStripGate() {
  const outputFrame = getClassicStripsImageFrame();
  if (!outputFrame) return;

  ctx.save();
  ctx.strokeStyle = "rgba(104, 173, 239, 0.9)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, outputFrame.y);
  ctx.lineTo(width, outputFrame.y);
  ctx.stroke();
  ctx.restore();
}

function getUntangleHandlePoint() {
  return untangleThread.points[untangleThread.handleIndex];
}

function syncPeopleRecoverControls() {
  untangleLengthInput.value = `${untangleLength}`;
  untangleLengthValue.value = `${untangleLength}`;
  peopleRecoverLengthInput.value = `${untangleLength}`;
  peopleRecoverLengthValue.value = `${untangleLength}`;
  peopleRecoverPanel.toggleAttribute("hidden", currentMode !== "people-weave");
}

function syncModeSpecificControls() {
  const showWarpControls = currentMode === "basic" || currentMode === "text" || currentMode === "untangle";
  const showUntangleControls = currentMode === "untangle" || currentMode === "fw-mark";
  const showStripControls = currentMode === "strips" || currentMode === "strips-classic";
  const showPeopleControls = currentMode === "people-weave";

  controlWarpCount.hidden = !showWarpControls;
  controlWarpWidth.hidden = !showWarpControls;
  controlWarpSpacing.hidden = !showWarpControls;
  controlUntangleLength.hidden = !showUntangleControls;
  untangleResetButton.hidden = !showUntangleControls;
  controlStripsImage.hidden = !showStripControls;
  controlStripsText.hidden = !showStripControls;
  controlStripDensity.hidden = !showStripControls;
  controlStripsBg.hidden = !showStripControls;
  controlYarnColor.hidden = !showPeopleControls;
  controlPeopleBack.hidden = !showPeopleControls;
  controlPeopleFront.hidden = !showPeopleControls;

  controlWeftWidth.hidden = false;
  controlWeftWidthLabel.textContent = showPeopleControls ? "Yarn thickness" : "Pink yarn thickness";
}

function syncControls() {
  warpCountValue.value = `${warpCount}`;
  warpWidthValue.value = warpRadius.toFixed(1);
  weftWidthValue.value = weftRadius.toFixed(1);
  warpSpacingValue.value = `${warpSpacing}`;
  untangleLengthValue.value = `${untangleLength}`;
  stripDensityValue.value = `${stripDensity}`;
  stripsBgColorInput.value = stripsBgColor;
  yarnColorInput.value = yarnColor;
  untangleResetButton.disabled = currentMode !== "untangle" && currentMode !== "fw-mark";
  untangleResetButton.textContent = currentMode === "fw-mark" ? "Recover FW Mark" : "Recover Untangle";
  controlsPanel.classList.toggle("is-hidden", controlsHidden);
  controlsPanel.toggleAttribute(
    "hidden",
    currentMode === "scanner" ||
      currentMode === "brand-tree" ||
      currentMode === "motif" ||
      currentMode === "decode" ||
      currentMode === "device" ||
      currentMode === "math-device"
  );
  toggleControlsButton.toggleAttribute(
    "hidden",
    currentMode === "scanner" ||
      currentMode === "brand-tree" ||
      currentMode === "motif" ||
      currentMode === "decode" ||
      currentMode === "device" ||
      currentMode === "math-device"
  );
  patternLab.classList.toggle("is-hidden", currentMode !== "scanner");
  brandTreeLab.classList.toggle("is-hidden", currentMode !== "brand-tree");
  motifLab.classList.toggle("is-hidden", currentMode !== "motif");
  decodeLab.classList.toggle("is-hidden", currentMode !== "decode");
  deviceLab.classList.toggle("is-hidden", currentMode !== "device");
  mathDeviceLab.classList.toggle("is-hidden", currentMode !== "math-device");
  toggleControlsButton.textContent = controlsHidden ? "Show controls" : "Hide controls";
  toggleControlsButton.setAttribute("aria-expanded", String(!controlsHidden));
  syncMotifControls();
  syncDecodeButton();
  syncDecodeControls();
  syncMathDeviceControls();
  syncPeopleRecoverControls();
  syncModeSpecificControls();
}

function updateSettings() {
  warpCount = Number(warpCountInput.value);
  warpRadius = Number(warpWidthInput.value);
  weftRadius = Number(weftWidthInput.value);
  warpSpacing = Number(warpSpacingInput.value);
  untangleLength = Number(untangleLengthInput.value);
  stripDensity = Number(stripDensityInput.value);
  stripsBgColor = stripsBgColorInput.value;
  yarnColor = yarnColorInput.value;
  updateChainMetrics();
  syncControls();
  updateWarpLayout();
  updateTextLayout(true);
  updateFWMarkLayout(true);
  rebuildTextStripBands();
  updateUntangleLayout(true);
  previousWarpCrossings = [];
}

function renderBasic() {
  ctx.clearRect(0, 0, width, height);
  const crossings = getCrossingsForPath(points);
  const wrappedPoints = buildWrappedPath(points, crossings);

  drawYarnStroke(wrappedPoints, "#f1a0ee");
  drawWarpThreads();
  for (const crossing of crossings) {
    if (!crossing.inFront) continue;

    const clipWidth = Math.max(warpRadius * 2 + weftRadius * 1.6, 14);
    const clipHeight = Math.max(warpRadius * 6.5, 44);
    const clipX = crossing.x - clipWidth * 0.5;
    const clipY = crossing.y - clipHeight * 0.5;

    ctx.save();
    roundedRectPath(clipX, clipY, clipWidth, clipHeight, clipWidth * 0.5);
    ctx.clip();
    drawYarnStroke(wrappedPoints, "#f1a0ee");
    ctx.restore();
  }

  drawAnchor();
}

function renderText() {
  ctx.clearRect(0, 0, width, height);

  for (const thread of textThreads) {
    drawGuidePaths(thread.transformedPaths);
    drawYarnStroke(thread.tailPoints, "#f1a0ee");
  }
  drawWarpThreads();
  clipFrontWarpWindows(() => {
    for (const thread of textThreads) {
      drawGuidePaths(thread.transformedPaths);
      drawYarnStroke(thread.tailPoints, "#f1a0ee");
    }
  });
}

function drawFWMarkBase() {
  if (fwMarkBasePolygon.length < 3) return;
  ctx.save();
  ctx.fillStyle = "#000000";
  ctx.beginPath();
  ctx.moveTo(fwMarkBasePolygon[0].x, fwMarkBasePolygon[0].y);
  for (let index = 1; index < fwMarkBasePolygon.length; index += 1) {
    ctx.lineTo(fwMarkBasePolygon[index].x, fwMarkBasePolygon[index].y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function renderFWMark() {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  drawFWMarkBase();
  if (!fwMarkThread) return;
  drawYarnStroke(fwMarkThread.points, FW_MARK_THREAD_COLOR);
  if (fwMarkThread.tailPoints.length > 1) {
    drawYarnStroke(fwMarkThread.tailPoints, FW_MARK_THREAD_COLOR);
  }
}

function renderStrips() {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = stripsBgColor;
  ctx.fillRect(0, 0, width, height);

  drawSourceImageFrame("strips");
  drawTextStripLayer(false);
  drawStripsTextImage("strips");
  drawTextStripLayer(true);
}

function renderStripsClassic() {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = stripsBgColor;
  ctx.fillRect(0, 0, width, height);

  drawClassicStripFeed();
  drawTextStripLayer(false);
  drawStripsTextImage("strips-classic");
  drawTextStripLayer(true);
  drawClassicStripGate();
}

function getPeopleWeaveFrame() {
  return {
    x: width * 0.04,
    y: height * 0.08,
    width: width * 0.92,
    height: height * 0.78,
  };
}

function drawContainedSceneImage(image, frame) {
  if (!image) return;

  const imageRatio = image.width / image.height;
  const frameRatio = frame.width / frame.height;
  let drawWidth = frame.width;
  let drawHeight = frame.height;

  if (imageRatio > frameRatio) {
    drawHeight = drawWidth / imageRatio;
  } else {
    drawWidth = drawHeight * imageRatio;
  }

  const drawX = frame.x + (frame.width - drawWidth) * 0.5;
  const drawY = frame.y + frame.height - drawHeight;
  ctx.drawImage(image, drawX, drawY, drawWidth, drawHeight);
}

function renderPeopleWeave() {
  ctx.clearRect(0, 0, width, height);

  // const gradient = ctx.createLinearGradient(0, 0, 0, height);
  // gradient.addColorStop(0, "#f7f4ef");
  // gradient.addColorStop(1, "#ece7df");
  ctx.fillStyle = "#F9F8F9";
  ctx.fillRect(0, 0, width, height);

  const frame = getPeopleWeaveFrame();
  drawContainedSceneImage(peopleBackImage, frame);
  ctx.save();
  // ctx.shadowColor = "rgba(32, 22, 16, 0.18)";
  // ctx.shadowBlur = 14;
  // ctx.shadowOffsetY = 6;
  drawYarnStroke(points, yarnColor);
  ctx.restore();
  drawContainedSceneImage(peopleFrontImage, frame);

  if (!peopleBackImage || !peopleFrontImage) {
    ctx.save();
    ctx.fillStyle = "#F9F8F9";
    ctx.font = '600 15px "Avenir Next", "Helvetica Neue", Helvetica, Arial, sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("Upload back and front people PNGs to split the thread depth.", width * 0.5, height * 0.92);
    ctx.restore();
  }
}

function renderUntangle() {
  ctx.clearRect(0, 0, width, height);

  drawYarnStroke(untangleThread.points, FW_MARK_THREAD_COLOR);
  if (untangleDragActive || untangleThread.recovering) {
    drawYarnStroke(untangleThread.tailPoints, FW_MARK_THREAD_COLOR);
  }
  drawWarpThreads();
  clipFrontWarpWindows(() => {
    drawYarnStroke(untangleThread.points, FW_MARK_THREAD_COLOR);
    if (untangleDragActive || untangleThread.recovering) {
      drawYarnStroke(untangleThread.tailPoints, FW_MARK_THREAD_COLOR);
    }
  });
}

function renderScanner() {
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(255, 250, 244, 0.22)";
  ctx.lineWidth = Math.max(warpRadius * 1.8, 1);
  for (let x = -40; x < width + 40; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 120, height);
    ctx.stroke();
  }
}

function renderMotif() {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ede6d8";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(24, 22, 19, 0.06)";
  ctx.lineWidth = 1;
  for (let x = -20; x < width + 20; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
}

function renderPatternMotion(timestamp = performance.now()) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#241103";
  ctx.fillRect(0, 0, width, height);

  const cols = Math.max(48, Math.round(width / 26));
  const rows = Math.max(24, Math.round(height / 28));
  const usableWidth = width * 0.96;
  const usableHeight = height * 0.92;
  const offsetX = (width - usableWidth) * 0.5;
  const offsetY = (height - usableHeight) * 0.5;
  const stepX = usableWidth / (cols - 1);
  const stepY = usableHeight / (rows - 1);
  const time = timestamp * 0.001;
  const repeatCols = 16;
  const repeatRows = 12;
  const plaidColor = "rgba(246, 237, 228, 0.14)";
  const centerCol = (cols - 1) * 0.5;
  const centerRow = (rows - 1) * 0.5;

  ctx.save();
  ctx.strokeStyle = plaidColor;
  ctx.lineWidth = 1;
  for (let x = offsetX - usableHeight; x < offsetX + usableWidth + usableHeight; x += stepX * repeatCols) {
    ctx.beginPath();
    ctx.moveTo(x, offsetY);
    ctx.lineTo(x + usableHeight, offsetY + usableHeight);
    ctx.stroke();
  }
  for (let x = offsetX - usableHeight; x < offsetX + usableWidth + usableHeight; x += stepX * repeatCols) {
    ctx.beginPath();
    ctx.moveTo(x, offsetY + usableHeight);
    ctx.lineTo(x + usableHeight, offsetY);
    ctx.stroke();
  }
  ctx.restore();

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const x = offsetX + stepX * col;
      const y = offsetY + stepY * row;
      const mirroredCol = Math.abs(col - centerCol);
      const mirroredRow = Math.abs(row - centerRow);
      const cx = (mirroredCol / repeatCols) % 1;
      const cy = (mirroredRow / repeatRows) % 1;
      const centeredX = cx - 0.5;
      const centeredY = cy - 0.5;
      const diamondDistance = Math.abs(centeredX) + Math.abs(centeredY);
      const outerDiamond = diamondDistance < 0.5;
      const innerDiamond = diamondDistance < 0.26;
      const plaidA = Math.abs(((mirroredCol + mirroredRow) % repeatCols) - repeatCols * 0.5) < 0.6;
      const plaidB =
        Math.abs(((mirroredCol - mirroredRow + repeatCols * 20) % repeatCols) - repeatCols * 0.5) < 0.6;
      const stripeMask = plaidA || plaidB;
      const wave = (Math.sin(time * 1.6 + mirroredRow * 0.2 + mirroredCol * 0.1) + 1) * 0.5;
      const blink = (Math.cos(time * 1.1 + mirroredCol * 0.24 - mirroredRow * 0.14) + 1) * 0.5;
      const fillMask = innerDiamond || (outerDiamond && wave > 0.72);
      const openRing = outerDiamond || stripeMask;
      const radius = fillMask ? 4.7 : 4.15;

      ctx.save();
      ctx.translate(x, y);

      if (fillMask) {
        const alpha = innerDiamond ? 0.88 : 0.48 + blink * 0.18;
        ctx.fillStyle = `rgba(230, 223, 214, ${alpha})`;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (openRing) {
        const ringRadius = fillMask ? radius + 0.8 : 4.35;
        const alpha = stripeMask ? 0.64 : outerDiamond ? 0.44 : 0.18;
        ctx.strokeStyle = `rgba(230, 223, 214, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();
    }
  }
}

function renderDecode() {
  ctx.clearRect(0, 0, width, height);
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "#f7f2e8");
  gradient.addColorStop(1, "#ede4d4");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
}

function renderDevice() {
  ctx.clearRect(0, 0, width, height);
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "#260814");
  gradient.addColorStop(1, "#3b0f20");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
}

function render() {
  if (currentMode === "scanner") {
    renderScanner();
    return;
  }

  if (currentMode === "text") {
    renderText();
    return;
  }

  if (currentMode === "fw-mark") {
    renderFWMark();
    return;
  }

  if (currentMode === "strips") {
    renderStrips();
    return;
  }

  if (currentMode === "strips-classic") {
    renderStripsClassic();
    return;
  }

  if (currentMode === "people-weave") {
    renderPeopleWeave();
    return;
  }

  if (currentMode === "untangle") {
    renderUntangle();
    return;
  }

  if (currentMode === "motif") {
    renderMotif();
    return;
  }

  if (currentMode === "pattern-motion") {
    renderPatternMotion();
    return;
  }

  if (currentMode === "decode") {
    renderDecode();
    return;
  }

  if (currentMode === "device") {
    renderDevice();
    return;
  }

  if (currentMode === "math-device") {
    renderDevice();
    return;
  }

  renderBasic();
}

function setMode(mode) {
  currentMode = mode;
  basicTab.classList.toggle("is-active", mode === "basic");
  textTab.classList.toggle("is-active", mode === "text");
  fwMarkTab.classList.toggle("is-active", mode === "fw-mark");
  stripsTab.classList.toggle("is-active", mode === "strips");
  stripsClassicTab.classList.toggle("is-active", mode === "strips-classic");
  peopleWeaveTab.classList.toggle("is-active", mode === "people-weave");
  motifTab.classList.toggle("is-active", mode === "motif");
  patternMotionTab.classList.toggle("is-active", mode === "pattern-motion");
  decodeTab.classList.toggle("is-active", mode === "decode");
  deviceTab.classList.toggle("is-active", mode === "device");
  mathDeviceTab.classList.toggle("is-active", mode === "math-device");
  untangleTab.classList.toggle("is-active", mode === "untangle");
  scannerTab.classList.toggle("is-active", mode === "scanner");
  brandTreeTab.classList.toggle("is-active", mode === "brand-tree");
  basicTab.setAttribute("aria-selected", String(mode === "basic"));
  textTab.setAttribute("aria-selected", String(mode === "text"));
  fwMarkTab.setAttribute("aria-selected", String(mode === "fw-mark"));
  stripsTab.setAttribute("aria-selected", String(mode === "strips"));
  stripsClassicTab.setAttribute("aria-selected", String(mode === "strips-classic"));
  peopleWeaveTab.setAttribute("aria-selected", String(mode === "people-weave"));
  motifTab.setAttribute("aria-selected", String(mode === "motif"));
  patternMotionTab.setAttribute("aria-selected", String(mode === "pattern-motion"));
  decodeTab.setAttribute("aria-selected", String(mode === "decode"));
  deviceTab.setAttribute("aria-selected", String(mode === "device"));
  mathDeviceTab.setAttribute("aria-selected", String(mode === "math-device"));
  untangleTab.setAttribute("aria-selected", String(mode === "untangle"));
  scannerTab.setAttribute("aria-selected", String(mode === "scanner"));
  brandTreeTab.setAttribute("aria-selected", String(mode === "brand-tree"));
  hint.textContent =
    mode === "scanner"
      ? "Aim the camera at a knit texture to translate it into a flat chart and a flowing chart."
      : mode === "brand-tree"
      ? "Read the brand as a system map: construction, order logic, SKU logic, interface behavior, and failure states."
      : mode === "decode"
      ? "Live camera split: left side decodes into SVG symbols while the right side stays photographic."
      : mode === "fw-mark"
      ? "Pull the lavender W thread while the black F stays fixed."
      : mode === "device"
      ? "Upload a video to process it into a dense symbolic color field."
      : mode === "math-device"
      ? "Reference composition with customizable tile families."
      : mode === "untangle"
      ? "Click and drag a strand to pull the lettering loose."
      : mode === "strips-classic"
      ? "Classic centered-image version with the same uploads and strip controls."
      : mode === "strips"
      ? "Upload a knit image for the strips and a transparent PNG for the white artwork."
      : mode === "people-weave"
      ? ""
      : mode === "motif"
      ? "Draw directly on the chart grid to build a symmetrical sweater motif."
      : mode === "pattern-motion"
      ? "Animated sweater-chart dots pulse through a repeating knit pattern field."
      : mode === "text"
      ? "Move the cursor to pull the yarn tail from the lettering."
      : "Move the cursor to weave the pink yarn through the warp threads.";
  hint.toggleAttribute(
    "hidden",
    mode === "scanner" ||
      mode === "brand-tree" ||
      mode === "motif" ||
      mode === "decode" ||
      mode === "device" ||
      mode === "math-device"
  );
  if (mode === "strips" || mode === "strips-classic") {
    rebuildTextStripBands(mode);
  }
  syncControls();
  syncScannerButtons();
  if (mode === "motif") {
    resizeMotifCanvas();
  }
  if (mode === "decode") {
    resizeDecodeCanvas();
    renderDecodeGate();
  }
  if (mode === "device") {
    resizeDeviceCanvas();
    renderDeviceVideo();
  }
  if (mode === "math-device") {
    resizeMathDeviceCanvas();
    renderMathDevice();
  }
  if (mode === "brand-tree") {
    renderBrandTree();
    renderBrandYarnScene();
  }

  if (mode === "scanner" && !patternStream && !scannerAutoStartAttempted) {
    scannerAutoStartAttempted = true;
    startCamera();
  }
  if (mode === "decode" && !patternStream && !scannerAutoStartAttempted) {
    scannerAutoStartAttempted = true;
    startCamera();
  }
}

function syncModeFromLocation() {
  const requestedMode = window.location.hash.replace("#", "") || "home";
  const isHome = requestedMode === "home" || !NAV_MODE_HASHES.has(requestedMode);
  document.body.classList.toggle("home", isHome);
  if (isHome) {
    return;
  }
  setMode(requestedMode);
  resize();
}

function resetUntangleThread() {
  if (currentMode === "people-weave") {
    if (peopleWeaveHistory.length === 0) return;
    peopleWeaveRecovering = true;
    return;
  }

  if (currentMode === "fw-mark") {
    if (!fwMarkThread || fwMarkThread.history.length === 0) return;
    fwMarkThread.recovering = true;
    fwMarkThread.recoveryIndex = fwMarkThread.history.length - 1;
    fwMarkThread.dragTarget = getFWMarkRestTarget(fwMarkThread.points);
    return;
  }

  if (!untangleThread || untangleThread.history.length === 0) return;
  untangleThread.recovering = true;
  untangleThread.recoveryIndex = untangleThread.history.length - 1;
  const targetHandle = untangleThread.orderedBasePath[untangleThread.handleIndex];
  untangleThread.dragTarget = { x: targetHandle.x, y: targetHandle.y };
}

function toggleControls() {
  controlsHidden = !controlsHidden;
  syncControls();
}

function toggleTabs() {
  tabsHidden = !tabsHidden;
  tabsPanel.classList.toggle("is-collapsed", tabsHidden);
  toggleTabsButton.textContent = tabsHidden ? "+" : "−";
  toggleTabsButton.setAttribute("aria-expanded", String(!tabsHidden));
  toggleTabsButton.setAttribute("aria-label", tabsHidden ? "Show tabs" : "Minimize tabs");
}

function toggleMotifPanel() {
  motifPanelHidden = !motifPanelHidden;
  syncMotifControls();
}

function findClosestTextThread(x, y) {
  let closestThread = null;
  let closestDistance = Infinity;
  const hitRadius = Math.max(26, weftRadius * 3);

  for (const thread of textThreads) {
    const head = thread.tailPoints[0] ?? thread.restTarget;
    const distance = Math.hypot(head.x - x, head.y - y);
    if (distance < hitRadius && distance < closestDistance) {
      closestThread = thread;
      closestDistance = distance;
    }
  }

  return closestThread;
}

function isNearFWMarkHandle(x, y) {
  if (!fwMarkThread || fwMarkThread.points.length === 0) return false;
  const head = fwMarkThread.tailPoints[0] ?? fwMarkThread.dragTarget;
  return Math.hypot(head.x - x, head.y - y) < Math.max(28, weftRadius * 3);
}

function isNearUntangleHandle(x, y) {
  const handle = getUntangleHandlePoint();
  return Math.hypot(handle.x - x, handle.y - y) < Math.max(28, weftRadius * 3);
}

function frame(timestamp) {
  const dt = Math.min(24, timestamp - lastTime || 16);
  lastTime = timestamp;
  void dt;

  if (
    currentMode === "scanner" &&
    patternStream &&
    patternVideo.readyState >= 2 &&
    !scannerFrozen
  ) {
    drawPatternSourceFromVideo();
    if (timestamp - lastPatternAnalysis > 360) {
      analyzePatternFromCanvas();
      setScannerStatus("Live scan updating");
    }
  }

  if (currentMode === "decode" && patternStream && decodeVideo.readyState >= 2) {
    if (timestamp - lastDecodeRender > 72) {
      renderDecodeGate();
      lastDecodeRender = timestamp;
    }
    if (timestamp - lastDecodePrint > 1250) {
      captureDecodePrinterRow();
      lastDecodePrint = timestamp;
    }
  }

  if (currentMode === "device" && deviceVideoLoaded && deviceVideo.readyState >= 2) {
    if (timestamp - lastDeviceRender > 66) {
      renderDeviceVideo();
      lastDeviceRender = timestamp;
    }
  }

  if (currentMode === "math-device") {
    if (timestamp - lastMathDeviceRender > 72) {
      renderMathDevice(timestamp);
      lastMathDeviceRender = timestamp;
    }
  }

  if (currentMode === "pattern-motion") {
    if (timestamp - lastPatternMotionRender > 40) {
      renderPatternMotion(timestamp);
      lastPatternMotionRender = timestamp;
    }
  }

  stripFabricScan = (timestamp * 0.000014) % 1;

  if (currentMode === "people-weave") {
    updatePeopleWeaveChain();
  } else {
    updateChain(points, anchor, cursor, segmentLength);
  }

  for (const thread of textThreads) {
    if (currentMode === "untangle" && thread.id === activeTextThreadId) {
      thread.offset.x += (thread.desiredOffset.x - thread.offset.x) * 0.18;
      thread.offset.y += (thread.desiredOffset.y - thread.offset.y) * 0.18;
      refreshTextThread(thread);
      thread.tailTarget = { ...thread.restTarget };
    } else {
      if (currentMode === "untangle") {
        thread.desiredOffset.x += (0 - thread.desiredOffset.x) * 0.08;
        thread.desiredOffset.y += (0 - thread.desiredOffset.y) * 0.08;
      }
      thread.offset.x += (thread.desiredOffset.x - thread.offset.x) * 0.1;
      thread.offset.y += (thread.desiredOffset.y - thread.offset.y) * 0.1;
      refreshTextThread(thread);
    }

    if (currentMode !== "untangle" && thread.id !== activeTextThreadId) {
      thread.tailTarget.x += (thread.restTarget.x - thread.tailTarget.x) * 0.08;
      thread.tailTarget.y += (thread.restTarget.y - thread.tailTarget.y) * 0.08;
    }

    updateChain(
      thread.tailPoints,
      thread.handle,
      currentMode === "untangle" ? thread.restTarget : thread.tailTarget,
      textTailSegmentLength,
      0.28,
      0.18
    );
  }

  if (currentMode === "fw-mark") {
    updateFWMarkThread();
  }

  if (currentMode === "untangle") {
    updateUntangleThread();
  }

  if (textStripBands.length > 0) {
    updateStripMotion();
  }

  render();
  window.requestAnimationFrame(frame);
}

window.addEventListener("resize", resize);
window.addEventListener("pointermove", (event) => {
  pointerInside = true;

  if (currentMode === "people-weave") {
    peopleWeaveRecovering = false;
  }

  if (currentMode === "text" && activeTextThreadId) {
    const activeThread = textThreads.find((thread) => thread.id === activeTextThreadId);
    if (activeThread) {
      activeThread.tailTarget = { x: event.clientX, y: event.clientY };
    }
    return;
  }

  if (currentMode === "fw-mark" && activeFWMarkThread && fwMarkThread) {
    fwMarkThread.dragTarget = { x: event.clientX, y: event.clientY };
    return;
  }

  if (currentMode === "untangle" && untangleDragActive) {
    untangleThread.dragTarget = { x: event.clientX, y: event.clientY };
    return;
  }

  updateCursor(event.clientX, event.clientY);
});

window.addEventListener("pointerleave", () => {
  pointerInside = false;
});

window.addEventListener("pointerdown", (event) => {
  if (currentMode === "people-weave") {
    peopleWeaveRecovering = false;
  }

  if (currentMode === "untangle" && isNearUntangleHandle(event.clientX, event.clientY)) {
    untangleDragActive = true;
    untangleThread.history = [];
    untangleThread.recoveryIndex = -1;
    untangleThread.recovering = false;
    untangleThread.dragTarget = { x: event.clientX, y: event.clientY };
    return;
  }

  if (currentMode === "text") {
    const thread = findClosestTextThread(event.clientX, event.clientY);
    if (thread) {
      activeTextThreadId = thread.id;
      thread.tailTarget = { x: event.clientX, y: event.clientY };
      return;
    }
  }

  if (currentMode === "fw-mark" && fwMarkThread && isNearFWMarkHandle(event.clientX, event.clientY)) {
    activeFWMarkThread = true;
    fwMarkThread.recovering = false;
    fwMarkThread.recoveryIndex = -1;
    fwMarkThread.history = [];
    fwMarkThread.dragTarget = { x: event.clientX, y: event.clientY };
    return;
  }

  updateCursor(event.clientX, event.clientY);
});

window.addEventListener("pointerup", () => {
  activeTextThreadId = null;
  activeFWMarkThread = false;
  untangleDragActive = false;
  if (untangleThread) {
    const handle = getUntangleHandlePoint();
    untangleThread.dragTarget = { x: handle.x, y: handle.y };
  }
  if (fwMarkThread) {
    fwMarkThread.dragTarget = getFWMarkRestTarget(fwMarkThread.points);
  }
});

window.addEventListener("pointercancel", () => {
  activeTextThreadId = null;
  activeFWMarkThread = false;
  untangleDragActive = false;
  if (untangleThread) {
    const handle = getUntangleHandlePoint();
    untangleThread.dragTarget = { x: handle.x, y: handle.y };
  }
  if (fwMarkThread) {
    fwMarkThread.dragTarget = getFWMarkRestTarget(fwMarkThread.points);
  }
});

basicTab.addEventListener("click", () => {
  setMode("basic");
});

textTab.addEventListener("click", () => {
  setMode("text");
});

fwMarkTab.addEventListener("click", () => {
  setMode("fw-mark");
});

stripsTab.addEventListener("click", () => {
  setMode("strips");
});

stripsClassicTab.addEventListener("click", () => {
  setMode("strips-classic");
});

peopleWeaveTab.addEventListener("click", () => {
  setMode("people-weave");
});

motifTab.addEventListener("click", () => {
  setMode("motif");
});

patternMotionTab.addEventListener("click", () => {
  setMode("pattern-motion");
});

decodeTab.addEventListener("click", () => {
  setMode("decode");
});

deviceTab.addEventListener("click", () => {
  setMode("device");
});

mathDeviceTab.addEventListener("click", () => {
  setMode("math-device");
});

untangleTab.addEventListener("click", () => {
  setMode("untangle");
});

scannerTab.addEventListener("click", () => {
  setMode("scanner");
});

brandTreeTab.addEventListener("click", () => {
  setMode("brand-tree");
});

brandYarnProgressInput.addEventListener("input", () => {
  brandYarnProgress = Number(brandYarnProgressInput.value) / 1000;
  const maxScroll = Math.max(brandYarnScroll.scrollWidth - brandYarnScroll.clientWidth, 0);
  brandYarnScroll.scrollLeft = brandYarnProgress * maxScroll;
  renderBrandYarnScene();
});

brandYarnScroll.addEventListener("scroll", () => {
  const maxScroll = Math.max(brandYarnScroll.scrollWidth - brandYarnScroll.clientWidth, 1);
  brandYarnProgress = clamp(brandYarnScroll.scrollLeft / maxScroll, 0, 1);
  brandYarnProgressInput.value = `${Math.round(brandYarnProgress * 1000)}`;
  renderBrandYarnScene();
});

warpCountInput.addEventListener("input", updateSettings);
warpWidthInput.addEventListener("input", updateSettings);
weftWidthInput.addEventListener("input", updateSettings);
warpSpacingInput.addEventListener("input", updateSettings);
untangleLengthInput.addEventListener("input", updateSettings);
peopleRecoverLengthInput.addEventListener("input", () => {
  untangleLength = Number(peopleRecoverLengthInput.value);
  syncPeopleRecoverControls();
});
stripDensityInput.addEventListener("input", updateSettings);
stripsBgColorInput.addEventListener("input", updateSettings);
yarnColorInput.addEventListener("input", updateSettings);
untangleResetButton.addEventListener("click", resetUntangleThread);
peopleRecoverButton.addEventListener("click", resetUntangleThread);
toggleControlsButton.addEventListener("click", toggleControls);
toggleTabsButton.addEventListener("click", toggleTabs);
startCameraButton.addEventListener("click", startCamera);
startDecodeCameraButton.addEventListener("click", startCamera);
captureFrameButton.addEventListener("click", capturePatternFrame);
patternUploadInput.addEventListener("input", (event) => {
  const [file] = event.target.files ?? [];
  handlePatternUpload(file);
});
deviceVideoUploadInput.addEventListener("input", (event) => {
  const [file] = event.target.files ?? [];
  handleDeviceVideoUpload(file);
});
deviceBgColorInput.addEventListener("input", () => {
  deviceBgColor = deviceBgColorInput.value;
  renderDeviceVideo();
});
deviceBlockColorInput.addEventListener("input", () => {
  deviceBlockColor = deviceBlockColorInput.value;
  renderDeviceVideo();
});
deviceSymbolColorInput.addEventListener("input", () => {
  deviceSymbolColor = deviceSymbolColorInput.value;
  renderDeviceVideo();
});
mathDeviceBgColorInput.addEventListener("input", () => {
  mathDeviceBgColor = mathDeviceBgColorInput.value;
  renderMathDevice();
});
mathDeviceLightColorInput.addEventListener("input", () => {
  mathDeviceLightColor = mathDeviceLightColorInput.value;
  renderMathDevice();
});
mathDeviceWarmColorInput.addEventListener("input", () => {
  mathDeviceWarmColor = mathDeviceWarmColorInput.value;
  renderMathDevice();
});
mathDeviceCoolColorInput.addEventListener("input", () => {
  mathDeviceCoolColor = mathDeviceCoolColorInput.value;
  renderMathDevice();
});
mathDeviceSpeedInput.addEventListener("input", () => {
  mathDeviceSpeed = Number(mathDeviceSpeedInput.value);
  syncMathDeviceControls();
  renderMathDevice();
});
mathDeviceWhiteUploadInput.addEventListener("input", (event) => {
  const [file] = event.target.files ?? [];
  handleMathDeviceTileUpload(file, "white", "White tile");
});
mathDeviceBlueUploadInput.addEventListener("input", (event) => {
  const [file] = event.target.files ?? [];
  handleMathDeviceTileUpload(file, "blue", "Blue tile");
});
mathDeviceYellowUploadInput.addEventListener("input", (event) => {
  const [file] = event.target.files ?? [];
  handleMathDeviceTileUpload(file, "yellow", "Yellow tile");
});
mathDeviceXUploadInput.addEventListener("input", (event) => {
  const [file] = event.target.files ?? [];
  handleMathDeviceTileUpload(file, "x", "X tile");
});
stripsImageUploadInput.addEventListener("input", (event) => {
  const [file] = event.target.files ?? [];
  handleStripsImageUpload(file);
});
stripsTextUploadInput.addEventListener("input", (event) => {
  const [file] = event.target.files ?? [];
  handleStripsTextUpload(file);
});
peopleBackUploadInput.addEventListener("input", (event) => {
  const [file] = event.target.files ?? [];
  handlePeopleBackUpload(file);
});
peopleFrontUploadInput.addEventListener("input", (event) => {
  const [file] = event.target.files ?? [];
  handlePeopleFrontUpload(file);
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
decodeDensityInput.addEventListener("input", () => {
  decodeDensity = Number(decodeDensityInput.value);
  decodePrinterRows = [];
  syncDecodeControls();
  renderDecodePrinter();
  renderDecodeGate();
});
decodeScaleInput.addEventListener("input", () => {
  decodeScale = Number(decodeScaleInput.value);
  syncDecodeControls();
  renderDecodeGate();
});
decodeSpacingInput.addEventListener("input", () => {
  decodeSpacing = Number(decodeSpacingInput.value);
  decodePrinterRows = [];
  syncDecodeControls();
  renderDecodePrinter();
  renderDecodeGate();
});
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
  renderMotifCanvas();
});
window.addEventListener("pointerup", () => {
  motifPointerDown = false;
});

initializeBrandTree();
textThreads = createTextThreads();
fwMarkThread = createFWMarkThread();
untangleThread = createUntangleThread();
patternMatrix = createPatternPlaceholder();
motifCells = createMotifCells();
initializeMotifSymbolImages();
syncControls();
resize();
updateSettings();
syncModeFromLocation();
drawGridChart();
drawFlowChart();
window.addEventListener("hashchange", syncModeFromLocation);
window.requestAnimationFrame(frame);
