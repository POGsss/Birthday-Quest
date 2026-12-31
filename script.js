if (window.lucide) {
  window.lucide.createIcons();
}

// ============================================================================
// CENTRAL BRAND THEME (reads directly from :root CSS variables in style.css!)
// ============================================================================
function loadBrandTheme() {
  const cs = getComputedStyle(document.documentElement);
  const v = (name, fallback) => {
    const val = cs.getPropertyValue(name).trim();
    return val || fallback;
  };
  return {
    red: v("--brand-red", "#D1193E"),
    redDark: v("--brand-red-dark", "#B51435"),
    redDeep: v("--brand-red-deep", "#9E102E"),
    bg: v("--brand-bg", "#F6D1D8"),
    bgVoid: v("--brand-bg-void", "#E2C3CA"),
    cream: v("--brand-cream", "#FAE8EC"),
    yellow: v("--brand-yellow", "#FFC756"),
    yellowDark: v("--brand-yellow-dark", "#E5AD3D"),
    yellowDeep: v("--brand-yellow-deep", "#D1982A"),
    white: v("--brand-white", "#FFFFFF"),
    ink: v("--brand-ink", "#7A1E32"),
    skin: v("--brand-skin", "#FDEBE4"),
    skinBack: v("--brand-skin-back", "#EBD5CC"),
    hair: v("--brand-hair", "#231C20"),
    hairShade: v("--brand-hair-shade", "#171215"),
    concrete: v("--brand-concrete", "#C7B0B5"),
    concreteMid: v("--brand-concrete-mid", "#B8A0A6"),
    concreteDark: v("--brand-concrete-dark", "#A38B91"),
    wallFront: v("--brand-wall-front", "#E5B2BE"),
    pondBank: v("--brand-pond-bank", "#EFC4CF"),
    pondShallow: v("--brand-pond-shallow", "#F6CDD7"),
    pondWater: v("--brand-pond-water", "#E7A3B5"),
    giftBody: v("--brand-gift-body", "#EAE6E8"),
    lightGlow: v("--brand-light-glow", "#FFF4CC"),
    spawn: v("--brand-spawn", "#1E8E5A"),
  };
}
const THEME = loadBrandTheme();

// ============================================================================
// EDITABLE COMPANION LINES, HINTS, ITEMS & DEFAULT LEVEL
// ============================================================================
const COMPANION_LINES = {
  intro: [
    "Follow me! Actually no, I'll follow you.",
    "Happy birthday! Try not to get lost ok?",
  ],
  idle: [
    "Hello?? Are we moving today?",
    "You're thinking too hard, babe.",
    "Still cute even when you're just standing there.",
    "Did you forget the controls?",
    "Take your time... I'll wait. Maybe.",
  ],
  running: [
    "Whoa slow down, athlete!",
    "Why are we sprinting?!",
    "Wait for me!!",
    "My tiny legs can't keep up!",
  ],
  jumping: [
    "Boing!",
    "Why are you jumping?",
    "Okay bunny, calm down.",
    "10/10 form, zero purpose.",
  ],
};

const COMPANION_HINTS = {
  title: "Hint",
  lines: [
    "Try exploring around — there are 4 gift boxes waiting for you!",
    "Remember you can hold Shift to run and Space to jump whenever we hit obstacles.",
    "Come talk to me anytime you feel stuck on a puzzle, okay?",
  ],
};

const ITEM_DETAILS = {
  scissors: {
    title: "Scissors",
    text: "You found Scissors! Keep them handy for cutting through tangled ribbons.",
  },
  flashlight: {
    title: "Flashlight",
    text: "You found a Flashlight! Ready to light up any dark places ahead.",
  },
  hammer: {
    title: "Hammer",
    text: "You found a Hammer! Heavy enough to crack through fragile blocks.",
  },
  key: {
    title: "Golden Key",
    text: "You found the Golden Key! Hold onto it for something special.",
  },
  master: {
    title: "Master Gift",
    text: "Happy 23rd Birthday! You found the final gift!",
  },
};

const STORAGE_KEY = "birthday23_custom_level_v1";
const SCENES_STORAGE_KEY = "birthday23_scenes_v1";

const DEFAULT_LEVEL = {
  spawn: { x: 0, y: 0 },
  boxes: [
    { id: "gift_flashlight_my8z4kzp_isma", x: -1560, y: -1040, itemId: "flashlight" },
  ],
  notes: [],
  walls: [
    { id: "wall_my8h43mp_yuhp", x: -2200, y: -1200, w: 400, h: 20 },
    { id: "wall_my8h43mp_zuok", x: -2200, y: -1180, w: 20, h: 580 },
    { id: "wall_my8h43mp_gmbm", x: -1520, y: -1080, w: 20, h: 280 },
    { id: "wall_my8h43mp_h92q", x: -1820, y: -820, w: 300, h: 20 },
    { id: "wall_my8h43mp_tfmu", x: -1820, y: -1100, w: 320, h: 20 },
    { id: "wall_my8h43mp_qoz3", x: -1820, y: -1180, w: 20, h: 80 },
    { id: "wall_my8h43mp_j5dg", x: -1820, y: -900, w: 20, h: 300 },
    { id: "wall_my8h43mp_oiuz", x: -1820, y: -1080, w: 20, h: 80 },
    { id: "wall_my8h43mp_uhl2", x: -2000, y: -620, w: 180, h: 20 },
    { id: "wall_my8h43mp_a99h", x: -2180, y: -620, w: 80, h: 20 },
    { id: "wall_my8z5eav_3h1o", x: -400, y: -320, w: 100, h: 20 },
    { id: "wall_my8z5gsn_6hur", x: -600, y: -320, w: 100, h: 20 },
    { id: "wall_my8z5n5c_sir0", x: -320, y: -700, w: 20, h: 400 },
    { id: "wall_my8z5tby_drkt", x: -600, y: -700, w: 20, h: 400 },
    { id: "wall_my8z5xsl_fwga", x: -580, y: -700, w: 260, h: 20 },
  ],
  crates: [],
  ribbons: [],
  blocks: [
    { id: "block_my8h43mp_l1qq", x: -1820, y: -1000, w: 20, h: 100 },
  ],
  doors: [
    { id: "door_my8h43mp_weuj", x: -2100, y: -620, w: 100, h: 20 },
    { id: "door_my8z6979_rdvl", x: -500, y: -320, w: 100, h: 20 },
  ],
  cliffs: [
    { id: "cliff_my8wjp60_r4u1", x: -3600, y: -2400, w: 7200, h: 900, level: 1 },
    { id: "cliff_my8wl5mt_ep3b", x: 2600, y: -1500, w: 1000, h: 3000, level: 1 },
    { id: "cliff_my8wrnv9_f4qq", x: -3600, y: -1500, w: 1000, h: 3000, level: 1 },
    { id: "cliff_my8wuky4_ty2q", x: -3600, y: 1500, w: 7200, h: 900, level: 1 },
    { id: "cliff_my8wyo8j_uxc7", x: -2600, y: -1500, w: 300, h: 100, level: 1 },
    { id: "cliff_my8x3dk3_5ktn", x: -1400, y: -1500, w: 500, h: 100, level: 1 },
    { id: "cliff_my8x3llx_ynac", x: -2600, y: -1400, w: 100, h: 100, level: 1 },
    { id: "cliff_my8x40hk_uvtl", x: -1200, y: -1400, w: 200, h: 100, level: 1 },
    { id: "cliff_my8x4rnc_a84j", x: -400, y: -1500, w: 200, h: 100, level: 1 },
    { id: "cliff_my8x4zwl_5qkh", x: 600, y: -1500, w: 700, h: 100, level: 1 },
    { id: "cliff_my8x5yyl_h8x8", x: 1000, y: -1400, w: 200, h: 100, level: 1 },
    { id: "cliff_my8x6a3j_d52h", x: 1900, y: -1500, w: 200, h: 100, level: 1 },
    { id: "cliff_my8x6mzf_oe11", x: -2600, y: -1100, w: 100, h: 300, level: 1 },
    { id: "cliff_my8x71lt_szle", x: -2600, y: -300, w: 100, h: 700, level: 1 },
    { id: "cliff_my8x7e6l_cjes", x: -2500, y: -100, w: 100, h: 400, level: 1 },
    { id: "cliff_my8xargk_3bjm", x: -2600, y: 900, w: 100, h: 200, level: 1 },
    { id: "cliff_my8xb5ag_3iw3", x: -2420, y: 1400, w: 100, h: 100, level: 1 },
    { id: "cliff_my8xboef_da40", x: -1900, y: 1400, w: 300, h: 100, level: 1 },
    { id: "cliff_my8xc3g8_lu4y", x: -1100, y: 1400, w: 900, h: 100, level: 1 },
    { id: "cliff_my8xcbr2_4vx5", x: -600, y: 1300, w: 300, h: 100, level: 1 },
    { id: "cliff_my8xcndd_fotn", x: 200, y: 1400, w: 400, h: 100, level: 1 },
    { id: "cliff_my8xd3fg_bnhb", x: 1000, y: 1400, w: 200, h: 100, level: 1 },
    { id: "cliff_my8xddmk_zowv", x: 2100, y: 1400, w: 500, h: 100, level: 1 },
    { id: "cliff_my8xdoff_odkb", x: 2200, y: 1300, w: 200, h: 100, level: 1 },
    { id: "cliff_my8xg7x2_zuc0", x: 2500, y: 700, w: 100, h: 300, level: 1 },
    { id: "cliff_my8xgpf6_gcv2", x: 2500, y: -500, w: 100, h: 800, level: 1 },
    { id: "cliff_my8xgzfy_uglp", x: 2400, y: -400, w: 100, h: 200, level: 1 },
    { id: "cliff_my8xhcs7_pxnd", x: 2500, y: -1500, w: 100, h: 300, level: 1 },
  ],
  ponds: [],
  fences: [],
  plates: [],
  lilyPiles: [],
  trees: [],
  darkZones: [],
};

function sanitizeLevelData(raw) {
  const num = (v, fallback = 0) => (typeof v === "number" && Number.isFinite(v) ? v : fallback);
  const posNum = (v, fallback = 20) => Math.max(20, num(v, fallback));
  const arr = (v) => (Array.isArray(v) ? v : []);
  const spawn = raw && raw.spawn && typeof raw.spawn === "object"
    ? { x: num(raw.spawn.x, 0), y: num(raw.spawn.y, 0) }
    : { x: DEFAULT_LEVEL.spawn.x, y: DEFAULT_LEVEL.spawn.y };

  return {
    spawn,
    boxes: arr(raw && raw.boxes).map((b, i) => ({
      id: typeof b.id === "string" && b.id ? b.id : `box_${i}_${Date.now()}`,
      x: num(b.x, 0),
      y: num(b.y, 0),
      itemId: ITEM_DETAILS[b.itemId] ? b.itemId : "scissors",
    })),
    notes: arr(raw && raw.notes).map((n, i) => ({
      id: typeof n.id === "string" && n.id ? n.id : `note_${i}_${Date.now()}`,
      x: num(n.x, 0),
      y: num(n.y, 0),
      title: typeof n.title === "string" && n.title ? n.title : "Note",
      text: typeof n.text === "string" ? n.text : "",
    })),
    walls: arr(raw && raw.walls).map((w, i) => ({
      id: typeof w.id === "string" && w.id ? w.id : `wall_${i}_${Date.now()}`,
      x: num(w.x, 0),
      y: num(w.y, 0),
      w: posNum(w.w, 40),
      h: posNum(w.h, 40),
    })),
    crates: arr(raw && raw.crates).map((c, i) => ({
      id: typeof c.id === "string" && c.id ? c.id : `crate_${i}_${Date.now()}`,
      x: num(c.x, 0),
      y: num(c.y, 0),
      w: posNum(c.w, 46),
      h: posNum(c.h, 46),
    })),
    ribbons: arr(raw && raw.ribbons).map((r, i) => ({
      id: typeof r.id === "string" && r.id ? r.id : `ribbon_${i}_${Date.now()}`,
      x: num(r.x, 0),
      y: num(r.y, 0),
      w: posNum(r.w, 40),
      h: posNum(r.h, 40),
    })),
    blocks: arr(raw && raw.blocks).map((b, i) => ({
      id: typeof b.id === "string" && b.id ? b.id : `block_${i}_${Date.now()}`,
      x: num(b.x, 0),
      y: num(b.y, 0),
      w: posNum(b.w, 40),
      h: posNum(b.h, 40),
    })),
    doors: arr(raw && raw.doors).map((d, i) => ({
      id: typeof d.id === "string" && d.id ? d.id : `door_${i}_${Date.now()}`,
      x: num(d.x, 0),
      y: num(d.y, 0),
      w: posNum(d.w, 40),
      h: posNum(d.h, 20),
      locked: Boolean(d.locked),
      sliding: Boolean(d.sliding),
    })),
    cliffs: arr(raw && raw.cliffs).map((c, i) => ({
      id: typeof c.id === "string" && c.id ? c.id : `cliff_${i}_${Date.now()}`,
      x: num(c.x, 0),
      y: num(c.y, 0),
      w: posNum(c.w, 60),
      h: posNum(c.h, 60),
      level: Math.max(1, Math.floor(num(c.level, 1))),
    })),
    ponds: arr(raw && raw.ponds).map((p, i) => ({
      id: typeof p.id === "string" && p.id ? p.id : `pond_${i}_${Date.now()}`,
      x: num(p.x, 0),
      y: num(p.y, 0),
      w: posNum(p.w, 120),
      h: posNum(p.h, 100),
    })),
    fences: arr(raw && raw.fences).map((f, i) => ({
      id: typeof f.id === "string" && f.id ? f.id : `fence_${i}_${Date.now()}`,
      x: num(f.x, 0),
      y: num(f.y, 0),
      w: posNum(f.w, 80),
      h: posNum(f.h, 20),
    })),
    plates: arr(raw && raw.plates).map((pl, i) => ({
      id: typeof pl.id === "string" && pl.id ? pl.id : `plate_${i}_${Date.now()}`,
      x: num(pl.x, 0),
      y: num(pl.y, 0),
      w: posNum(pl.w, 52),
      h: posNum(pl.h, 52),
    })),
    lilyPiles: arr(raw && raw.lilyPiles).map((lp, i) => ({
      id: typeof lp.id === "string" && lp.id ? lp.id : `lily_${i}_${Date.now()}`,
      x: num(lp.x, 0),
      y: num(lp.y, 0),
      count: Math.max(1, Math.floor(num(lp.count, 4))),
    })),
    trees: arr(raw && raw.trees).map((tr, i) => ({
      id: typeof tr.id === "string" && tr.id ? tr.id : `tree_${i}_${Date.now()}`,
      x: num(tr.x, 0),
      y: num(tr.y, 0),
    })),
    darkZones: arr(raw && raw.darkZones).map((dz, i) => ({
      id: typeof dz.id === "string" && dz.id ? dz.id : `dark_${i}_${Date.now()}`,
      x: num(dz.x, 0),
      y: num(dz.y, 0),
      w: posNum(dz.w, 120),
      h: posNum(dz.h, 120),
    })),
  };
}

function cloneLevelData(level) {
  return sanitizeLevelData(JSON.parse(JSON.stringify(level)));
}

function loadSavedLevel() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneLevelData(DEFAULT_LEVEL);
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === "object" &&
      Array.isArray(parsed.boxes) &&
      Array.isArray(parsed.notes) &&
      Array.isArray(parsed.walls) &&
      Array.isArray(parsed.crates) &&
      Array.isArray(parsed.ribbons) &&
      Array.isArray(parsed.blocks) &&
      parsed.spawn &&
      typeof parsed.spawn === "object"
    ) {
      return sanitizeLevelData(parsed);
    }
  } catch (err) {
    console.warn("Could not load saved level, using default.", err);
  }
  return cloneLevelData(DEFAULT_LEVEL);
}

function saveLevelData(level) {
  try {
    const clean = sanitizeLevelData(level);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
  } catch (err) {
    console.warn("Could not save level to localStorage.", err);
  }
}

// Loading screen (copied from 22nd Birthday brand)
window.addEventListener("load", () => {
  setTimeout(loaded, 2500);

  function loaded() {
    const load = document.getElementById("loader");
    load.style.left = "-100%";
    load.style.borderRight = "100px solid #D1193E";
    load.style.visibility = "hidden";
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const title = document.getElementById("titleContainer");
  const titleText = document.getElementById("titleText");
  const pauseButton = document.getElementById("pauseButton");
  const pauseOverlay = document.getElementById("pauseOverlay");
  const controlsOverlay = document.getElementById("controlsOverlay");
  const resumeButton = document.getElementById("resumeButton");
  const controlsButton = document.getElementById("controlsButton");
  const controlsBackButton = document.getElementById("controlsBackButton");
  const mainMenuButton = document.getElementById("mainMenuButton");
  const menuWrapper = document.getElementById("menuWrapper");
  const menu = document.getElementById("menuContainer");
  const playButton = document.getElementById("playButton");
  const gameContainer = document.getElementById("gameContainer");
  const canvas = document.getElementById("gameCanvas");
  const dialogContainer = document.getElementById("dialogContainer");
  const dialogTitle = document.getElementById("dialogTitle");
  const dialogText = document.getElementById("dialogText");
  const buttonIcons = document.querySelectorAll(".inventory-container .button-icon");

  const inventoryContainer = document.getElementById("inventoryContainer");
  const sceneButton = document.getElementById("sceneButton");
  const sceneButtonText = document.getElementById("sceneButtonText");
  const resetOverlay = document.getElementById("resetOverlay");
  const confirmResetBtn = document.getElementById("confirmResetBtn");
  const cancelResetBtn = document.getElementById("cancelResetBtn");
  const scenesOverlay = document.getElementById("scenesOverlay");
  const sceneList = document.getElementById("sceneList");
  const newSceneInput = document.getElementById("newSceneInput");
  const saveNewSceneBtn = document.getElementById("saveNewSceneBtn");
  const closeScenesBtn = document.getElementById("closeScenesBtn");
  const editorPanel = document.getElementById("editorPanel");
  const editorPalette = document.getElementById("editorPalette");
  const editorSelectBtn = document.getElementById("editorSelectBtn");
  const editorCopyBtn = document.getElementById("editorCopyBtn");
  const editorTestBtn = document.getElementById("editorTestBtn");
  const editorDeleteBtn = document.getElementById("editorDeleteBtn");
  const editorResetBtn = document.getElementById("editorResetBtn");
  const editorToolButtons = [
    ...editorPalette.querySelectorAll("[data-tool]"),
  ];

  const buttonItem = {
    scissors: document.getElementById("buttonScissors"),
    flashlight: document.getElementById("buttonFlashlight"),
    hammer: document.getElementById("buttonHammer"),
    key: document.getElementById("buttonKey"),
  };

  const collectedItems = new Set();
  let activeButton = null;
  let activeTool = null;
  let flashlightOn = false;
  let currentTotalBoxes = DEFAULT_LEVEL.boxes.length;
  let gameStarted = false;
  let gameController = null;
  const startInEditor = new URLSearchParams(window.location.search).get("editor") === "1";

  function updateMissionTitle(totalBoxes = currentTotalBoxes) {
    currentTotalBoxes = totalBoxes;
    if (totalBoxes > 0 && collectedItems.size >= totalBoxes) {
      titleText.textContent = "All gifts collected!";
    } else if (totalBoxes > 0) {
      titleText.textContent = `Find all ${totalBoxes} gifts! (${collectedItems.size}/${totalBoxes})`;
    } else {
      titleText.textContent = "Happy 23rd Birthday!";
    }
  }

  function hideAllModals() {
    pauseOverlay.classList.remove("show");
    pauseOverlay.setAttribute("aria-hidden", "true");
    controlsOverlay.classList.remove("show");
    controlsOverlay.setAttribute("aria-hidden", "true");
    if (resetOverlay) {
      resetOverlay.classList.remove("show");
      resetOverlay.setAttribute("aria-hidden", "true");
    }
    if (scenesOverlay) {
      scenesOverlay.classList.remove("show");
      scenesOverlay.setAttribute("aria-hidden", "true");
    }
  }

  const DIALOG_TIMEOUT_MS = 5000;
  let dialogTimeoutId = null;
  let dialogRemainingMs = 0;
  let dialogStartedAt = 0;

  function clearDialogTimer() {
    if (dialogTimeoutId !== null) {
      clearTimeout(dialogTimeoutId);
      dialogTimeoutId = null;
    }
    dialogRemainingMs = 0;
    dialogStartedAt = 0;
  }

  function startDialogTimer(ms) {
    if (dialogTimeoutId !== null) {
      clearTimeout(dialogTimeoutId);
    }
    dialogRemainingMs = ms;
    dialogStartedAt = performance.now();
    dialogTimeoutId = setTimeout(() => {
      dialogTimeoutId = null;
      dialogRemainingMs = 0;
      dialogStartedAt = 0;
      hideDialog();
    }, ms);
  }

  function showDialog(heading, body) {
    dialogTitle.textContent = heading;
    dialogText.textContent = body;
    dialogContainer.classList.add("show");
    dialogContainer.setAttribute("aria-hidden", "false");
    if (gameController && gameController.isPaused()) {
      if (dialogTimeoutId !== null) {
        clearTimeout(dialogTimeoutId);
        dialogTimeoutId = null;
      }
      dialogRemainingMs = DIALOG_TIMEOUT_MS;
      dialogStartedAt = 0;
    } else {
      startDialogTimer(DIALOG_TIMEOUT_MS);
    }
  }

  function hideDialog() {
    clearDialogTimer();
    dialogContainer.classList.remove("show");
    dialogContainer.setAttribute("aria-hidden", "true");
  }

  function isDialogOpen() {
    return dialogContainer.classList.contains("show");
  }

  function resetInventory(totalBoxes = currentTotalBoxes) {
    collectedItems.clear();
    activeTool = null;
    flashlightOn = false;
    if (activeButton) {
      activeButton.classList.remove("active");
      activeButton = null;
    }
    buttonIcons.forEach((btn) => btn.classList.remove("show", "active"));
    if (gameController && gameController.syncToolState) {
      gameController.syncToolState(null, false);
    }
    hideDialog();
    updateMissionTitle(totalBoxes);
  }

  // Exact original Birthday inventory toggle behavior + equips active tool
  buttonIcons.forEach((button) => {
    button.addEventListener("click", () => {
      const itemKey = button.id.replace("button", "").toLowerCase();
      if (!collectedItems.has(itemKey)) return;

      if (activeButton === button) {
        button.classList.remove("active");
        activeButton = null;
        activeTool = null;
        if (itemKey === "flashlight") flashlightOn = false;
        if (gameController && gameController.syncToolState) {
          gameController.syncToolState(activeTool, flashlightOn);
        }
        hideDialog();
        return;
      }

      if (activeButton) {
        activeButton.classList.remove("active");
      }

      button.classList.add("active");
      activeButton = button;
      activeTool = itemKey;
      // Turn off previous tool effects whenever active item changes
      flashlightOn = itemKey === "flashlight";
      if (gameController && gameController.syncToolState) {
        gameController.syncToolState(activeTool, flashlightOn);
      }

      const info = ITEM_DETAILS[itemKey];
      if (info) {
        showDialog(info.title, info.text);
      }
    });
  });

  function setPaused(paused) {
    if (!gameController) return;
    gameController.setPaused(paused);
    if (paused) {
      if (isDialogOpen() && dialogTimeoutId !== null) {
        const elapsed = performance.now() - dialogStartedAt;
        clearTimeout(dialogTimeoutId);
        dialogTimeoutId = null;
        dialogRemainingMs = Math.max(100, dialogRemainingMs - elapsed);
      }
      controlsOverlay.classList.remove("show");
      controlsOverlay.setAttribute("aria-hidden", "true");
      pauseOverlay.classList.add("show");
      pauseOverlay.setAttribute("aria-hidden", "false");
    } else {
      hideAllModals();
      if (isDialogOpen() && dialogTimeoutId === null && dialogRemainingMs > 0) {
        startDialogTimer(dialogRemainingMs);
      }
    }
  }

  playButton.addEventListener("click", () => {
    title.classList.add("show");
    pauseButton.classList.add("show");
    menu.classList.remove("show");
    menuWrapper.classList.add("hide");
    gameContainer.classList.add("show");

    setTimeout(() => {
      if (menuWrapper.classList.contains("hide")) {
        menuWrapper.style.display = "none";
      }
    }, 500);

    if (!gameStarted) {
      gameStarted = true;
      gameController = initGame(canvas, {
        editorUI: {
          panel: editorPanel,
          palette: editorPalette,
          inventory: inventoryContainer,
          titleEl: title,
          sceneBtn: sceneButton,
          sceneBtnText: sceneButtonText,
          resetOverlay,
          confirmResetBtn,
          cancelResetBtn,
          scenesOverlay,
          sceneList,
          newSceneInput,
          saveNewSceneBtn,
          closeScenesBtn,
          pauseBtn: pauseButton,
          selectBtn: editorSelectBtn,
          copyBtn: editorCopyBtn,
          testBtn: editorTestBtn,
          deleteBtn: editorDeleteBtn,
          resetBtn: editorResetBtn,
          toolButtons: editorToolButtons,
        },
        startInEditor,
        onTogglePause: () => {
          if (resetOverlay && resetOverlay.classList.contains("show")) {
            resetOverlay.classList.remove("show");
            resetOverlay.setAttribute("aria-hidden", "true");
            return;
          }
          if (scenesOverlay && scenesOverlay.classList.contains("show")) {
            scenesOverlay.classList.remove("show");
            scenesOverlay.setAttribute("aria-hidden", "true");
            return;
          }
          if (controlsOverlay.classList.contains("show")) {
            controlsOverlay.classList.remove("show");
            controlsOverlay.setAttribute("aria-hidden", "true");
            pauseOverlay.classList.add("show");
            pauseOverlay.setAttribute("aria-hidden", "false");
            return;
          }
          setPaused(!gameController.isPaused());
        },
        onCollectItem: (itemId, totalBoxes) => {
          if (itemId === "master") {
            const info = ITEM_DETAILS.master;
            if (info) showDialog(info.title, info.text);
            return;
          }
          if (!itemId || !buttonItem[itemId]) return;
          collectedItems.add(itemId);
          buttonItem[itemId].classList.add("show");
          // Auto-equip newly collected tool so it works right away
          if (activeButton) activeButton.classList.remove("active");
          activeButton = buttonItem[itemId];
          activeButton.classList.add("active");
          activeTool = itemId;
          // Turn off previous tool effects whenever picking up a different item
          flashlightOn = itemId === "flashlight";
          if (gameController && gameController.syncToolState) {
            gameController.syncToolState(activeTool, flashlightOn);
          }
          updateMissionTitle(totalBoxes);
          const info = ITEM_DETAILS[itemId];
          if (info) {
            showDialog(info.title, info.text);
          }
        },
        onToggleFlashlight: () => {
          if (!collectedItems.has("flashlight")) return;
          flashlightOn = !flashlightOn;
          if (gameController && gameController.syncToolState) {
            gameController.syncToolState(activeTool, flashlightOn);
          }
        },
        onShowDialog: (heading, body) => {
          showDialog(heading, body);
        },
        onResetInventory: (totalBoxes) => {
          resetInventory(totalBoxes);
        },
        onCloseDialogIfOpen: () => {
          if (isDialogOpen()) {
            hideDialog();
            return true;
          }
          return false;
        },
        isDialogOpen,
      });
    } else {
      gameController.reset();
      setPaused(false);
    }
  });

  pauseButton.addEventListener("click", () => {
    if (!gameController) return;
    setPaused(!gameController.isPaused());
  });

  resumeButton.addEventListener("click", () => {
    setPaused(false);
  });

  controlsButton.addEventListener("click", () => {
    pauseOverlay.classList.remove("show");
    pauseOverlay.setAttribute("aria-hidden", "true");
    controlsOverlay.classList.add("show");
    controlsOverlay.setAttribute("aria-hidden", "false");
  });

  controlsBackButton.addEventListener("click", () => {
    controlsOverlay.classList.remove("show");
    controlsOverlay.setAttribute("aria-hidden", "true");
    pauseOverlay.classList.add("show");
    pauseOverlay.setAttribute("aria-hidden", "false");
  });

  mainMenuButton.addEventListener("click", () => {
    if (gameController) {
      gameController.setEditorOpen(false);
      gameController.setPaused(true);
    }
    hideAllModals();
    hideDialog();
    if (activeButton) {
      activeButton.classList.remove("active");
      activeButton = null;
    }
    title.classList.remove("show");
    sceneButton.classList.remove("show");
    pauseButton.classList.remove("show");
    editorResetBtn.classList.remove("show");
    buttonIcons.forEach((btn) => btn.classList.remove("show", "active"));
    gameContainer.classList.remove("show");
    menuWrapper.style.display = "grid";
    void menuWrapper.offsetWidth;
    menuWrapper.classList.remove("hide");
    menu.classList.add("show");
  });
});

function initGame(canvas, callbacks) {
  const ctx = canvas.getContext("2d");
  const editorUI = callbacks.editorUI;

  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);

  const WALK_SPEED = 230;
  const RUN_SPEED = 390;
  const GRAVITY = 1550;
  const JUMP_VELOCITY = 540;
  const COYOTE_TIME = 0.12;
  const JUMP_BUFFER_TIME = 0.12;
  const PLAYER_RADIUS = 17;
  const BOX_INTERACT_DIST = 88;
  const COMPANION_INTERACT_DIST = 120;
  const CHEER_DURATION = 2.2;
  const GRID_SIZE = 20;
  const MAX_UNDO = 30;
  const CLIFF_HEIGHT = 76;

  // Multi-scene store persisted in localStorage
  function loadSceneStore() {
    try {
      const raw = localStorage.getItem(SCENES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.scenes) && parsed.scenes.length > 0) {
          const cleanScenes = parsed.scenes.map((s, idx) => ({
            id: typeof s.id === "string" && s.id ? s.id : `scene_${idx + 1}`,
            name: typeof s.name === "string" && s.name.trim() ? s.name.trim() : `Scene ${idx + 1}`,
            data: sanitizeLevelData(s.data),
          }));
          const activeId = cleanScenes.some((s) => s.id === parsed.activeSceneId)
            ? parsed.activeSceneId
            : cleanScenes[0].id;
          return { activeSceneId: activeId, scenes: cleanScenes };
        }
      }
    } catch (err) {
      console.warn("Could not load saved scenes.", err);
    }
    // Migrate existing single custom level into Scene 1
    return {
      activeSceneId: "scene_1",
      scenes: [{ id: "scene_1", name: "Scene 1", data: loadSavedLevel() }],
    };
  }

  function saveSceneStore() {
    try {
      localStorage.setItem(SCENES_STORAGE_KEY, JSON.stringify(sceneStore));
    } catch (err) {
      console.warn("Could not save scenes.", err);
    }
  }

  const sceneStore = loadSceneStore();
  function getActiveScene() {
    return sceneStore.scenes.find((s) => s.id === sceneStore.activeSceneId) || sceneStore.scenes[0];
  }

  let levelData = cloneLevelData(getActiveScene().data);
  let runtime = buildRuntime(levelData);
  const undoStack = [];
  const redoStack = [];

  function detectRooms(walls, blocks, doors) {
    const solids = [
      ...walls,
      ...blocks.filter((b) => !b.broken),
      ...doors,
    ];
    if (solids.length < 2) return [];

    const cell = GRID_SIZE;

    // 1. Cluster nearby solids into independent local building islands FIRST!
    // That way spread-out houses on a huge map never blow up a single global grid cap.
    const islandGap = cell * 2;
    const touches = (a, b) =>
      a.x - islandGap <= b.x + b.w &&
      b.x - islandGap <= a.x + a.w &&
      a.y - islandGap <= b.y + b.h &&
      b.y - islandGap <= a.y + a.h;

    const islands = [];
    const seenSolid = new Uint8Array(solids.length);
    for (let i = 0; i < solids.length; i++) {
      if (seenSolid[i]) continue;
      seenSolid[i] = 1;
      const group = [solids[i]];
      for (let h = 0; h < group.length; h++) {
        const cur = group[h];
        for (let j = 0; j < solids.length; j++) {
          if (seenSolid[j]) continue;
          if (touches(cur, solids[j])) {
            seenSolid[j] = 1;
            group.push(solids[j]);
          }
        }
      }
      if (group.length >= 2) islands.push(group);
    }

    const allBuildings = [];
    for (const island of islands) {
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const s of island) {
        if (s.x < minX) minX = s.x;
        if (s.y < minY) minY = s.y;
        if (s.x + s.w > maxX) maxX = s.x + s.w;
        if (s.y + s.h > maxY) maxY = s.y + s.h;
      }

      const gx0 = Math.floor(minX / cell) - 1;
      const gy0 = Math.floor(minY / cell) - 1;
      const cols = Math.ceil(maxX / cell) - gx0 + 2;
      const rows = Math.ceil(maxY / cell) - gy0 + 2;
      if (cols <= 2 || rows <= 2 || cols * rows > 120000) continue;

      const blocked = new Uint8Array(cols * rows);
      for (const s of island) {
        const c0 = Math.max(0, Math.floor(s.x / cell) - gx0);
        const r0 = Math.max(0, Math.floor(s.y / cell) - gy0);
        const c1 = Math.min(cols - 1, Math.ceil((s.x + s.w) / cell) - 1 - gx0);
        const r1 = Math.min(rows - 1, Math.ceil((s.y + s.h) / cell) - 1 - gy0);
        for (let r = r0; r <= r1; r++) {
          for (let c = c0; c <= c1; c++) {
            blocked[r * cols + c] = 1;
          }
        }
      }

      // Flood-fill outside air from the padded border of this local island
      const outside = new Uint8Array(cols * rows);
      const queue = [];
      const pushIfAir = (c, r) => {
        if (c < 0 || c >= cols || r < 0 || r >= rows) return;
        const idx = r * cols + c;
        if (blocked[idx] || outside[idx]) return;
        outside[idx] = 1;
        queue.push(idx);
      };
      for (let c = 0; c < cols; c++) {
        pushIfAir(c, 0);
        pushIfAir(c, rows - 1);
      }
      for (let r = 0; r < rows; r++) {
        pushIfAir(0, r);
        pushIfAir(cols - 1, r);
      }
      for (let head = 0; head < queue.length; head++) {
        const idx = queue[head];
        const c = idx % cols;
        const r = (idx - c) / cols;
        pushIfAir(c + 1, r);
        pushIfAir(c - 1, r);
        pushIfAir(c, r + 1);
        pushIfAir(c, r - 1);
      }

      // Group enclosed interior cells into distinct room components
      const visited = new Uint8Array(cols * rows);
      const rooms = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const start = r * cols + c;
          if (blocked[start] || outside[start] || visited[start]) continue;

          const comp = [];
          const q = [start];
          visited[start] = 1;
          let rMinX = Infinity, rMinY = Infinity, rMaxX = -Infinity, rMaxY = -Infinity;

          for (let h = 0; h < q.length; h++) {
            const idx = q[h];
            const cc = idx % cols;
            const rr = (idx - cc) / cols;
            const wx = (gx0 + cc) * cell;
            const wy = (gy0 + rr) * cell;
            comp.push({ x: wx, y: wy, w: cell, h: cell });
            if (wx < rMinX) rMinX = wx;
            if (wy < rMinY) rMinY = wy;
            if (wx + cell > rMaxX) rMaxX = wx + cell;
            if (wy + cell > rMaxY) rMaxY = wy + cell;

            const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
            for (const [dc, dr] of dirs) {
              const nc = cc + dc;
              const nr = rr + dr;
              if (nc < 0 || nc >= cols || nr < 0 || nr >= rows) continue;
              const nIdx = nr * cols + nc;
              if (!blocked[nIdx] && !outside[nIdx] && !visited[nIdx]) {
                visited[nIdx] = 1;
                q.push(nIdx);
              }
            }
          }

          // Ignore tiny 1-cell slivers; only roof real rooms (>= 4 cells)
          if (comp.length >= 4) {
            rooms.push({
              minX: rMinX,
              minY: rMinY,
              maxX: rMaxX,
              maxY: rMaxY,
              cells: comp,
              alpha: 1,
            });
          }
        }
      }

      if (rooms.length === 0) continue;

      // Merge adjacent rooms inside this island into one unified building
      let bMinX = Infinity, bMinY = Infinity, bMaxX = -Infinity, bMaxY = -Infinity;
      const allCells = [];
      const subRooms = [];
      for (const rm of rooms) {
        if (rm.minX < bMinX) bMinX = rm.minX;
        if (rm.minY < bMinY) bMinY = rm.minY;
        if (rm.maxX > bMaxX) bMaxX = rm.maxX;
        if (rm.maxY > bMaxY) bMaxY = rm.maxY;
        subRooms.push({ minX: rm.minX, minY: rm.minY, maxX: rm.maxX, maxY: rm.maxY });
        for (const c of rm.cells) allCells.push(c);
      }

      allBuildings.push({
        minX: bMinX,
        minY: bMinY,
        maxX: bMaxX,
        maxY: bMaxY,
        cells: allCells,
        subRooms,
        alpha: 1,
      });
    }

    return allBuildings;
  }

  function buildCliffCache(cliffs) {
    if (!cliffs || cliffs.length === 0) {
      return { borderRects: [], lightSpeckles: [], darkSpeckles: [], bounds: null };
    }
    const cell = GRID_SIZE;
    const borderW = 8;
    const topElev = CLIFF_HEIGHT;

    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const cl of cliffs) {
      if (cl.x < minX) minX = cl.x;
      if (cl.y - topElev < minY) minY = cl.y - topElev;
      if (cl.x + cl.w > maxX) maxX = cl.x + cl.w;
      if (cl.y + cl.h > maxY) maxY = cl.y + cl.h;
    }
    const bounds = { x: minX, y: minY, w: maxX - minX, h: maxY - minY };

    // Build covered-cell set ONCE on level build (never per frame!)
    const covered = new Set();
    for (const cl of cliffs) {
      const c0 = Math.floor(cl.x / cell);
      const r0 = Math.floor(cl.y / cell);
      const c1 = Math.ceil((cl.x + cl.w) / cell);
      const r1 = Math.ceil((cl.y + cl.h) / cell);
      for (let r = r0; r < r1; r++) {
        for (let c = c0; c < c1; c++) {
          covered.add(`${c},${r}`);
        }
      }
    }

    // Merge consecutive border rects to drastically cut path segments too!
    const borderRects = [];
    for (const key of covered) {
      const sep = key.indexOf(",");
      const c = Number(key.slice(0, sep));
      const r = Number(key.slice(sep + 1));
      const wx = c * cell;
      const wy = r * cell - topElev;
      if (!covered.has(`${c},${r - 1}`)) borderRects.push({ x: wx, y: wy, w: cell, h: borderW });
      if (!covered.has(`${c},${r + 1}`)) borderRects.push({ x: wx, y: wy + cell - borderW, w: cell, h: borderW });
      if (!covered.has(`${c - 1},${r}`)) borderRects.push({ x: wx, y: wy, w: borderW, h: cell });
      if (!covered.has(`${c + 1},${r}`)) borderRects.push({ x: wx + cell - borderW, y: wy, w: borderW, h: cell });
    }

    // Precompute world-space rock speckles ONCE per cliff (2 batched fills instead of 1000+!)
    const spacingX = 34;
    const rows = 2;
    const lightSpeckles = [];
    const darkSpeckles = [];
    for (const cl of cliffs) {
      const xStart = Math.floor(cl.x / spacingX) * spacingX;
      const xEnd = cl.x + cl.w + spacingX;
      const faceTop = cl.y + cl.h - topElev;
      for (let rIdx = 0; rIdx < rows; rIdx++) {
        for (let wx = xStart; wx <= xEnd; wx += spacingX) {
          const col = Math.round(wx / spacingX);
          const s1 = Math.sin(col * 12.9898 + rIdx * 78.233 + Math.round(cl.y + cl.h) * 0.19) * 43758.5453;
          const frac = s1 - Math.floor(s1);
          const s2 = Math.sin(col * 39.346 + rIdx * 11.135) * 24634.6345;
          const xJitter = (s2 - Math.floor(s2) - 0.5) * 10;
          const px = wx + xJitter + (rIdx % 2 === 1 ? spacingX * 0.5 : 0);
          const bandTop = faceTop + 12 + rIdx * (CLIFF_HEIGHT * 0.4);
          const py = bandTop + frac * (CLIFF_HEIGHT * 0.24);
          // Clamp strictly within the cliff rect horizontally so we don't need per-cliff ctx.clip()!
          if (px - 9 < cl.x || px + 9 > cl.x + cl.w) continue;
          const sp = { x: px - 9, y: py, w: 18, h: 9 };
          if ((col + rIdx) % 2 === 0) lightSpeckles.push(sp);
          else darkSpeckles.push(sp);
        }
      }
    }

    return { borderRects, lightSpeckles, darkSpeckles, bounds };
  }

  function buildPondCache(ponds) {
    if (!ponds || ponds.length === 0) {
      return { ripples: [], fillets: [] };
    }
    const ripples = [];
    const spacingX = 56;
    const spacingY = 44;
    for (const p of ponds) {
      const x0 = Math.floor((p.x + 18) / spacingX) * spacingX;
      const y0 = Math.floor((p.y + 16) / spacingY) * spacingY;
      for (let wy = y0; wy <= p.y + p.h - 16; wy += spacingY) {
        for (let wx = x0; wx <= p.x + p.w - 18; wx += spacingX) {
          const cx = Math.round(wx / spacingX);
          const cy = Math.round(wy / spacingY);
          const h1 = Math.sin(cx * 12.9898 + cy * 78.233) * 43758.5453;
          const f1 = h1 - Math.floor(h1);
          const h2 = Math.sin(cx * 41.123 + cy * 19.71) * 24634.6345;
          const f2 = h2 - Math.floor(h2);
          const sx = wx + (f1 - 0.5) * 24;
          const sy = wy + (f2 - 0.5) * 18;
          if (sx < p.x + 12 || sx > p.x + p.w - 12 || sy < p.y + 10 || sy > p.y + p.h - 10) continue;
          ripples.push({
            x: sx,
            y: sy,
            phase: f1 * Math.PI * 2,
            speed: 0.3 + f2 * 0.22,
            maxR: 13 + f1 * 12,
          });
        }
      }
    }

    // Detect inner concave (L-junction) corners so they render with a smooth reverse radius!
    const cell = GRID_SIZE;
    const covered = new Set();
    for (const p of ponds) {
      const c0 = Math.floor(p.x / cell);
      const r0 = Math.floor(p.y / cell);
      const c1 = Math.ceil((p.x + p.w) / cell);
      const r1 = Math.ceil((p.y + p.h) / cell);
      for (let r = r0; r < r1; r++) {
        for (let c = c0; c < c1; c++) {
          covered.add(`${c},${r}`);
        }
      }
    }
    const fillets = [];
    for (const p of ponds) {
      const c0 = Math.floor(p.x / cell) - 1;
      const r0 = Math.floor(p.y / cell) - 1;
      const c1 = Math.ceil((p.x + p.w) / cell) + 1;
      const r1 = Math.ceil((p.y + p.h) / cell) + 1;
      for (let r = r0; r <= r1; r++) {
        for (let c = c0; c <= c1; c++) {
          const key = `${c},${r}`;
          if (covered.has(key)) continue;
          const n = covered.has(`${c},${r - 1}`);
          const s = covered.has(`${c},${r + 1}`);
          const w = covered.has(`${c - 1},${r}`);
          const e = covered.has(`${c + 1},${r}`);
          const wx = c * cell;
          const wy = r * cell;
          // Push concave corner fillets (corner vertex x/y + outward arc center direction)
          if (n && w && !s && !e) fillets.push({ kind: "nw", x: wx, y: wy });
          if (n && e && !s && !w) fillets.push({ kind: "ne", x: wx + cell, y: wy });
          if (s && w && !n && !e) fillets.push({ kind: "sw", x: wx, y: wy + cell });
          if (s && e && !n && !w) fillets.push({ kind: "se", x: wx + cell, y: wy + cell });
        }
      }
    }

    return { ripples, fillets };
  }

  function buildRuntime(data) {
    const walls = data.walls.map((w) => ({ ...w }));
    const ribbons = data.ribbons.map((r) => ({ ...r, cut: false }));
    const blocks = data.blocks.map((b) => ({ ...b, broken: false }));
    const doors = (data.doors || []).map((d) => ({
      ...d,
      locked: Boolean(d.locked),
      sliding: Boolean(d.sliding),
      openAmt: 0,
    }));
    const cliffs = (data.cliffs || []).map((c) => ({ ...c }));
    const ponds = (data.ponds || []).map((p) => ({ ...p }));
    const fences = (data.fences || []).map((f) => ({ ...f }));
    const plates = (data.plates || []).map((pl) => ({ ...pl, pressed: false, pressAnim: 0 }));
    const lilyPiles = (data.lilyPiles || []).map((lp) => ({ ...lp, remaining: lp.count || 4, pop: 0 }));
    const trees = (data.trees || []).map((tr) => ({ ...tr }));
    const darkZones = (data.darkZones || []).map((dz) => ({ ...dz }));
    return {
      spawn: { x: data.spawn.x, y: data.spawn.y },
      boxes: data.boxes.map((b) => ({ ...b, opened: false, pop: 0 })),
      notes: data.notes.map((n) => ({ ...n, opened: false, pop: 0 })),
      walls,
      crates: data.crates.map((c) => ({ ...c })),
      ribbons,
      blocks,
      doors,
      cliffs,
      ponds,
      fences,
      plates,
      lilyPiles,
      trees,
      darkZones,
      placedLilies: [],
      cliffCache: buildCliffCache(cliffs),
      pondCache: buildPondCache(ponds),
      rooms: detectRooms(walls, blocks, doors),
      wallHeight: 28,
    };
  }

  function totalGiftBoxes() {
    return runtime.boxes.length;
  }

  function countLevelObjects() {
    return (
      levelData.boxes.length +
      levelData.notes.length +
      levelData.walls.length +
      levelData.crates.length +
      levelData.ribbons.length +
      levelData.blocks.length +
      levelData.doors.length +
      levelData.cliffs.length +
      levelData.ponds.length +
      levelData.fences.length +
      levelData.plates.length +
      levelData.lilyPiles.length +
      levelData.trees.length +
      levelData.darkZones.length
    );
  }

  const state = {
    x: levelData.spawn.x,
    y: levelData.spawn.y,
    z: 0,
    vz: 0,
    camX: levelData.spawn.x,
    camY: levelData.spawn.y,
    vx: 0,
    vy: 0,
    facingAngle: Math.PI / 2,
    isGrounded: true,
    coyoteTimer: 0,
    jumpBufferTimer: 0,
    walkCycle: 0,
    squashY: 1,
    dustTimer: 0,
    idleTime: 0,
    runTalkTimer: 0,
    cheerTimer: 0,
    cheerPhase: 0,
    activeTool: null,
    flashlightOn: false,
    swingTimer: 0,
    carryingLily: false,
  };

  // Boy companion (exact same rig & proportions, follows her around!)
  const companion = {
    x: levelData.spawn.x - 64,
    y: levelData.spawn.y + 22,
    z: 0,
    vz: 0,
    vx: 0,
    vy: 0,
    facingAngle: Math.PI / 2,
    isGrounded: true,
    walkCycle: 0,
    squashY: 1,
    sayText: "",
    sayTimer: 0,
    talkCooldown: 4.5,
    cheerTimer: 0,
    cheerPhase: 0,
    activeTool: null,
    flashlightOn: false,
    swingTimer: 0,
    carryingLily: false,
  };

  const dustPuffs = [];
  const hearts = [];
  let heartSpawnTimer = 0;
  let promptPhase = 0;
  let hintIndex = 0;
  const keys = new Set();
  let paused = false;

  // 2-second long-press gift pickup state
  const GIFT_HOLD_DURATION = 2.0;
  let giftHold = null; // { box, progress }

  // Active timing skill check state (hammer | scissors | key)
  let skillCheck = null;

  // Offscreen canvas for reference-style flashlight darkness + cone cutout
  const lightCanvas = document.createElement("canvas");
  const lightCtx = lightCanvas.getContext("2d");

  // Developer-only Level Editor state
  let editorOpen = false;
  let editorSubMode = "play"; // "play" | "edit" | "playtest"
  let editorTool = "select";
  let editorCamX = levelData.spawn.x;
  let editorCamY = levelData.spawn.y;
  let editorZoom = 1;
  let selectedRef = null; // { kind, id }
  let selectedRefs = []; // multi-select array of { kind, id }
  let dragAction = null; // pan | move | draw | marquee | resize
  let hoverHandleCursor = null;

  const RESIZABLE_KINDS = new Set(["wall", "block", "ribbon", "door", "crate", "cliff", "pond", "fence", "plate", "dark_zone"]);

  function getSelectionResizeBox() {
    if (selectedRefs.length === 0) return null;
    const resizable = selectedRefs.filter((r) => RESIZABLE_KINDS.has(r.kind));
    if (resizable.length === 0) return null;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const ref of resizable) {
      const obj = getRefObject(ref);
      if (!obj) continue;
      if (obj.x < minX) minX = obj.x;
      if (obj.y < minY) minY = obj.y;
      if (obj.x + obj.w > maxX) maxX = obj.x + obj.w;
      if (obj.y + obj.h > maxY) maxY = obj.y + obj.h;
    }
    if (minX === Infinity) return null;
    const pad = selectedRefs.length > 1 ? 8 : 3;
    return { x: minX - pad, y: minY - pad, w: maxX - minX + pad * 2, h: maxY - minY + pad * 2, rawMinX: minX, rawMinY: minY, rawW: maxX - minX, rawH: maxY - minY };
  }

  function getResizeHandles(box) {
    if (!box) return [];
    const mx = box.x + box.w / 2;
    const my = box.y + box.h / 2;
    return [
      { id: "nw", x: box.x, y: box.y, cursor: "nwse-resize" },
      { id: "n", x: mx, y: box.y, cursor: "ns-resize" },
      { id: "ne", x: box.x + box.w, y: box.y, cursor: "nesw-resize" },
      { id: "e", x: box.x + box.w, y: my, cursor: "ew-resize" },
      { id: "se", x: box.x + box.w, y: box.y + box.h, cursor: "nwse-resize" },
      { id: "s", x: mx, y: box.y + box.h, cursor: "ns-resize" },
      { id: "sw", x: box.x, y: box.y + box.h, cursor: "nesw-resize" },
      { id: "w", x: box.x, y: my, cursor: "ew-resize" },
    ];
  }

  function hitTestResizeHandle(wx, wy) {
    const box = getSelectionResizeBox();
    if (!box) return null;
    const hitR = 9 / activeZoom();
    for (const h of getResizeHandles(box)) {
      if (Math.abs(wx - h.x) <= hitR && Math.abs(wy - h.y) <= hitR) {
        return { handle: h, box };
      }
    }
    return null;
  }
  let cursorWorldX = 0;
  let cursorWorldY = 0;
  let cursorSnappedX = 0;
  let cursorSnappedY = 0;
  let cursorFreeMode = false;

  function isEditing() {
    return editorOpen && editorSubMode === "edit";
  }

  function activeCamX() {
    return isEditing() ? editorCamX : state.camX;
  }

  function activeCamY() {
    return isEditing() ? editorCamY : state.camY;
  }

  function activeZoom() {
    return isEditing() ? editorZoom : 1;
  }

  function screenToWorld(sx, sy) {
    const z = activeZoom();
    return {
      x: (sx - width / 2) / z + activeCamX(),
      y: (sy - height / 2) / z + activeCamY(),
    };
  }

  function snapVal(v, free = false) {
    return free ? Math.round(v) : Math.round(v / GRID_SIZE) * GRID_SIZE;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function companionSay(text, duration = 3.2, force = false) {
    if (!force && companion.sayTimer > 0.6) return;
    companion.sayText = text;
    companion.sayTimer = duration;
    companion.talkCooldown = 6.5 + Math.random() * 4.5;
  }

  function updateEditorCoordsUI() {
    // Coordinates intentionally hidden in simplified icon editor
  }

  function updateEditorToolbarUI() {
    if (!editorUI) return;
    editorUI.panel.classList.toggle("show", editorOpen);
    editorUI.panel.setAttribute("aria-hidden", String(!editorOpen));
    if (editorUI.inventory) {
      editorUI.inventory.style.display = editorOpen ? "none" : "flex";
    }
    const inEdit = editorOpen && editorSubMode === "edit";
    if (editorUI.palette) {
      editorUI.palette.classList.toggle("show", inEdit);
      editorUI.palette.setAttribute("aria-hidden", String(!inEdit));
    }
    if (editorUI.pauseBtn) {
      editorUI.pauseBtn.classList.toggle("show", !inEdit);
    }
    if (editorUI.resetBtn) {
      editorUI.resetBtn.classList.toggle("show", inEdit);
    }
    if (editorUI.titleEl) {
      editorUI.titleEl.classList.toggle("show", !inEdit);
    }
    if (editorUI.sceneBtn) {
      editorUI.sceneBtn.classList.toggle("show", inEdit);
      if (editorUI.sceneBtnText) {
        const active = getActiveScene();
        editorUI.sceneBtnText.textContent = active ? active.name : "Scene 1";
      }
    }
    if (editorUI.selectBtn) {
      editorUI.selectBtn.classList.toggle("active", editorTool === "select" && inEdit);
    }
    if (editorUI.deleteBtn) {
      editorUI.deleteBtn.classList.toggle("active", editorTool === "erase" && inEdit);
    }
    editorUI.testBtn.classList.toggle("active", editorSubMode === "playtest");
    editorUI.toolButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tool === editorTool);
    });
  }

  function isRefSelected(kind, id) {
    return selectedRefs.some((r) => r.kind === kind && r.id === id);
  }

  function clearSelection() {
    selectedRef = null;
    selectedRefs = [];
  }

  function syncPrimarySelection() {
    selectedRef = selectedRefs.length > 0 ? selectedRefs[0] : null;
  }

  function setSingleSelection(ref) {
    if (!ref) {
      clearSelection();
      return;
    }
    selectedRefs = [{ kind: ref.kind, id: ref.id }];
    selectedRef = selectedRefs[0];
  }

  function setEditorTool(tool) {
    editorTool = editorTool === tool && tool !== "select" ? "select" : tool;
    if (editorTool !== "select") {
      clearSelection();
    }
    updateEditorToolbarUI();
  }

  function pushUndo() {
    undoStack.push(cloneLevelData(levelData));
    if (undoStack.length > MAX_UNDO) {
      undoStack.shift();
    }
    redoStack.length = 0;
  }

  // Automatically merge any 2 touching/overlapping linear objects (walls, fences, ribbons)
  // that share the same axis & thickness into 1 single continuous object.
  function mergeAdjacentWalls(list, kind = "wall") {
    let changed = true;
    while (changed) {
      changed = false;
      for (let i = 0; i < list.length && !changed; i++) {
        for (let j = i + 1; j < list.length; j++) {
          const a = list[i];
          const b = list[j];
          const sameVert = a.x === b.x && a.w === b.w && a.y <= b.y + b.h && b.y <= a.y + a.h;
          const sameHoriz = a.y === b.y && a.h === b.h && a.x <= b.x + b.w && b.x <= a.x + a.w;
          if (sameVert || sameHoriz) {
            const minX = Math.min(a.x, b.x);
            const minY = Math.min(a.y, b.y);
            const maxX = Math.max(a.x + a.w, b.x + b.w);
            const maxY = Math.max(a.y + a.h, b.y + b.h);
            a.x = minX;
            a.y = minY;
            a.w = maxX - minX;
            a.h = maxY - minY;
            list.splice(j, 1);
            if (selectedRef && selectedRef.kind === kind && selectedRef.id === b.id) {
              selectedRef.id = a.id;
            }
            changed = true;
            break;
          }
        }
      }
    }
  }

  function commitLevelChange() {
    mergeAdjacentWalls(levelData.walls, "wall");
    mergeAdjacentWalls(levelData.fences, "fence");
    mergeAdjacentWalls(levelData.ribbons, "ribbon");
    const active = getActiveScene();
    if (active) {
      active.data = cloneLevelData(levelData);
      saveSceneStore();
    }
    saveLevelData(levelData);
    runtime = buildRuntime(levelData);
    if (callbacks.onResetInventory) {
      callbacks.onResetInventory(totalGiftBoxes());
    }
    updateEditorCoordsUI();
  }

  function resetActorsToSpawn() {
    state.x = levelData.spawn.x;
    state.y = levelData.spawn.y;
    state.z = 0;
    state.vz = 0;
    state.camX = levelData.spawn.x;
    state.camY = levelData.spawn.y;
    state.vx = 0;
    state.vy = 0;
    state.facingAngle = Math.PI / 2;
    state.isGrounded = true;
    state.coyoteTimer = 0;
    state.jumpBufferTimer = 0;
    state.walkCycle = 0;
    state.squashY = 1;
    state.dustTimer = 0;
    state.idleTime = 0;
    state.runTalkTimer = 0;
    state.cheerTimer = 0;
    state.cheerPhase = 0;
    companion.x = levelData.spawn.x - 64;
    companion.y = levelData.spawn.y + 22;
    companion.z = 0;
    companion.vz = 0;
    companion.vx = 0;
    companion.vy = 0;
    companion.facingAngle = Math.PI / 2;
    companion.isGrounded = true;
    companion.walkCycle = 0;
    companion.squashY = 1;
    companion.sayText = "";
    companion.sayTimer = 0;
    companion.talkCooldown = 4.5;
    companion.cheerTimer = 0;
    companion.cheerPhase = 0;
    heartSpawnTimer = 0;
    hintIndex = 0;
    state.carryingLily = false;
    dustPuffs.length = 0;
    hearts.length = 0;
  }

  function resetRuntimePlayState(showIntro = false) {
    runtime = buildRuntime(levelData);
    resetActorsToSpawn();
    if (callbacks.onResetInventory) {
      callbacks.onResetInventory(totalGiftBoxes());
    }
    keys.clear();
    if (showIntro) {
      companionSay(pick(COMPANION_LINES.intro), 3.6, true);
    }
  }

  function setEditorOpen(open) {
    editorOpen = Boolean(open);
    dragAction = null;
    selectedRef = null;
    keys.clear();
    if (editorOpen) {
      editorSubMode = "edit";
      editorCamX = state.camX;
      editorCamY = state.camY;
      editorZoom = 1;
      if (callbacks.onCloseDialogIfOpen) callbacks.onCloseDialogIfOpen();
    } else {
      editorSubMode = "play";
      editorZoom = 1;
      canvas.style.cursor = "default";
    }
    updateEditorToolbarUI();
  }

  function togglePlaytest() {
    if (!editorOpen) return;
    dragAction = null;
    selectedRef = null;
    keys.clear();
    if (editorSubMode === "edit") {
      editorSubMode = "playtest";
      editorZoom = 1;
      canvas.style.cursor = "default";
      resetRuntimePlayState(false);
    } else {
      editorSubMode = "edit";
      editorCamX = state.camX;
      editorCamY = state.camY;
      runtime = buildRuntime(levelData);
      if (callbacks.onCloseDialogIfOpen) callbacks.onCloseDialogIfOpen();
    }
    updateEditorToolbarUI();
  }

  function findDataArray(kind) {
    if (kind === "box") return levelData.boxes;
    if (kind === "note") return levelData.notes;
    if (kind === "wall") return levelData.walls;
    if (kind === "crate") return levelData.crates;
    if (kind === "ribbon") return levelData.ribbons;
    if (kind === "block") return levelData.blocks;
    if (kind === "door") return levelData.doors;
    if (kind === "cliff") return levelData.cliffs;
    if (kind === "pond") return levelData.ponds;
    if (kind === "fence") return levelData.fences;
    if (kind === "plate") return levelData.plates;
    if (kind === "lily_pile") return levelData.lilyPiles;
    if (kind === "tree") return levelData.trees;
    if (kind === "dark_zone") return levelData.darkZones;
    return null;
  }

  function getRefObject(ref) {
    if (!ref) return null;
    if (ref.kind === "spawn") return levelData.spawn;
    const list = findDataArray(ref.kind);
    return list ? list.find((item) => item.id === ref.id) || null : null;
  }

  function getSelectedObject() {
    return getRefObject(selectedRef);
  }

  function getObjectBounds(ref, obj) {
    if (!ref || !obj) return null;
    if (ref.kind === "box") return { x: obj.x - 26, y: obj.y - 26, w: 52, h: 48 };
    if (ref.kind === "note") return { x: obj.x - 22, y: obj.y - 14, w: 44, h: 32 };
    if (ref.kind === "lily_pile") return { x: obj.x - 26, y: obj.y - 22, w: 52, h: 44 };
    if (ref.kind === "tree") return { x: obj.x - 20, y: obj.y - 14, w: 40, h: 28 };
    if (ref.kind === "spawn") return { x: obj.x - 24, y: obj.y - 24, w: 48, h: 48 };
    return { x: obj.x, y: obj.y, w: obj.w, h: obj.h };
  }

  function findObjectsInRect(rx, ry, rw, rh) {
    const hits = [];
    const check = (kind, id, obj) => {
      const b = getObjectBounds({ kind, id }, obj);
      if (!b) return;
      if (b.x <= rx + rw && b.x + b.w >= rx && b.y <= ry + rh && b.y + b.h >= ry) {
        hits.push({ kind, id });
      }
    };
    for (const w of levelData.walls) check("wall", w.id, w);
    for (const b of levelData.blocks) check("block", b.id, b);
    for (const r of levelData.ribbons) check("ribbon", r.id, r);
    for (const d of levelData.doors) check("door", d.id, d);
    for (const cl of levelData.cliffs) check("cliff", cl.id, cl);
    for (const pd of levelData.ponds) check("pond", pd.id, pd);
    for (const f of levelData.fences) check("fence", f.id, f);
    for (const pl of levelData.plates) check("plate", pl.id, pl);
    for (const c of levelData.crates) check("crate", c.id, c);
    for (const bx of levelData.boxes) check("box", bx.id, bx);
    for (const n of levelData.notes) check("note", n.id, n);
    for (const lp of levelData.lilyPiles) check("lily_pile", lp.id, lp);
    for (const tr of levelData.trees) check("tree", tr.id, tr);
    for (const dz of levelData.darkZones) check("dark_zone", dz.id, dz);
    check("spawn", "spawn", levelData.spawn);
    return hits;
  }

  function hitTestEditorObject(wx, wy) {
    // Check boxes & notes first (point-centered)
    for (let i = levelData.boxes.length - 1; i >= 0; i--) {
      const b = levelData.boxes[i];
      if (wx >= b.x - 26 && wx <= b.x + 26 && wy >= b.y - 26 && wy <= b.y + 22) {
        return { kind: "box", id: b.id, obj: b };
      }
    }
    for (let i = levelData.notes.length - 1; i >= 0; i--) {
      const n = levelData.notes[i];
      if (wx >= n.x - 24 && wx <= n.x + 24 && wy >= n.y - 16 && wy <= n.y + 20) {
        return { kind: "note", id: n.id, obj: n };
      }
    }
    for (let i = levelData.lilyPiles.length - 1; i >= 0; i--) {
      const lp = levelData.lilyPiles[i];
      if (wx >= lp.x - 26 && wx <= lp.x + 26 && wy >= lp.y - 22 && wy <= lp.y + 22) {
        return { kind: "lily_pile", id: lp.id, obj: lp };
      }
    }
    for (let i = levelData.trees.length - 1; i >= 0; i--) {
      const tr = levelData.trees[i];
      if (wx >= tr.x - 22 && wx <= tr.x + 22 && wy >= tr.y - 16 && wy <= tr.y + 16) {
        return { kind: "tree", id: tr.id, obj: tr };
      }
    }
    for (let i = levelData.darkZones.length - 1; i >= 0; i--) {
      const dz = levelData.darkZones[i];
      if (wx >= dz.x && wx <= dz.x + dz.w && wy >= dz.y && wy <= dz.y + dz.h) {
        return { kind: "dark_zone", id: dz.id, obj: dz };
      }
    }
    // Check crates
    for (let i = levelData.crates.length - 1; i >= 0; i--) {
      const c = levelData.crates[i];
      if (wx >= c.x && wx <= c.x + c.w && wy >= c.y && wy <= c.y + c.h) {
        return { kind: "crate", id: c.id, obj: c };
      }
    }
    // Check ribbons & blocks
    for (let i = levelData.ribbons.length - 1; i >= 0; i--) {
      const r = levelData.ribbons[i];
      if (wx >= r.x && wx <= r.x + r.w && wy >= r.y && wy <= r.y + r.h) {
        return { kind: "ribbon", id: r.id, obj: r };
      }
    }
    for (let i = levelData.blocks.length - 1; i >= 0; i--) {
      const b = levelData.blocks[i];
      if (wx >= b.x && wx <= b.x + b.w && wy >= b.y && wy <= b.y + b.h) {
        return { kind: "block", id: b.id, obj: b };
      }
    }
    for (let i = levelData.doors.length - 1; i >= 0; i--) {
      const d = levelData.doors[i];
      if (wx >= d.x && wx <= d.x + d.w && wy >= d.y && wy <= d.y + d.h) {
        return { kind: "door", id: d.id, obj: d };
      }
    }
    // Check walls
    for (let i = levelData.walls.length - 1; i >= 0; i--) {
      const w = levelData.walls[i];
      if (wx >= w.x && wx <= w.x + w.w && wy >= w.y && wy <= w.y + w.h) {
        return { kind: "wall", id: w.id, obj: w };
      }
    }
    // Check elevated cliffs
    for (let i = levelData.cliffs.length - 1; i >= 0; i--) {
      const cl = levelData.cliffs[i];
      if (wx >= cl.x && wx <= cl.x + cl.w && wy >= cl.y && wy <= cl.y + cl.h) {
        return { kind: "cliff", id: cl.id, obj: cl };
      }
    }
    // Check ponds / lakes
    for (let i = levelData.ponds.length - 1; i >= 0; i--) {
      const pd = levelData.ponds[i];
      if (wx >= pd.x && wx <= pd.x + pd.w && wy >= pd.y && wy <= pd.y + pd.h) {
        return { kind: "pond", id: pd.id, obj: pd };
      }
    }
    // Check fences
    for (let i = levelData.fences.length - 1; i >= 0; i--) {
      const f = levelData.fences[i];
      if (wx >= f.x && wx <= f.x + f.w && wy >= f.y && wy <= f.y + f.h) {
        return { kind: "fence", id: f.id, obj: f };
      }
    }
    // Check pressure plates
    for (let i = levelData.plates.length - 1; i >= 0; i--) {
      const pl = levelData.plates[i];
      if (wx >= pl.x && wx <= pl.x + pl.w && wy >= pl.y && wy <= pl.y + pl.h) {
        return { kind: "plate", id: pl.id, obj: pl };
      }
    }
    // Spawn marker
    if (Math.hypot(wx - levelData.spawn.x, wy - levelData.spawn.y) <= 22) {
      return { kind: "spawn", id: "spawn", obj: levelData.spawn };
    }
    return null;
  }

  function deleteSelectedObjects() {
    const targets = selectedRefs.filter((r) => r.kind !== "spawn");
    if (targets.length === 0) return false;
    pushUndo();
    for (const ref of targets) {
      const list = findDataArray(ref.kind);
      if (!list) continue;
      const idx = list.findIndex((item) => item.id === ref.id);
      if (idx !== -1) list.splice(idx, 1);
    }
    clearSelection();
    commitLevelChange();
    return true;
  }

  function deleteEditorObject(ref) {
    if (!ref || ref.kind === "spawn") return false;
    const list = findDataArray(ref.kind);
    if (!list) return false;
    const idx = list.findIndex((item) => item.id === ref.id);
    if (idx === -1) return false;
    pushUndo();
    list.splice(idx, 1);
    selectedRefs = selectedRefs.filter((r) => !(r.kind === ref.kind && r.id === ref.id));
    syncPrimarySelection();
    commitLevelChange();
    return true;
  }

  function undoEditor() {
    if (undoStack.length === 0) return;
    redoStack.push(cloneLevelData(levelData));
    levelData = undoStack.pop();
    clearSelection();
    commitLevelChange();
    if (editorOpen) {
      resetActorsToSpawn();
    }
  }

  function redoEditor() {
    if (redoStack.length === 0) return;
    undoStack.push(cloneLevelData(levelData));
    levelData = redoStack.pop();
    clearSelection();
    commitLevelChange();
    if (editorOpen) {
      resetActorsToSpawn();
    }
  }

  function duplicateSelectedObjects() {
    const targets = selectedRefs.filter((r) => r.kind !== "spawn");
    if (targets.length === 0) return false;
    pushUndo();
    const offset = GRID_SIZE * 2;
    const newSelection = [];
    for (const ref of targets) {
      const src = getRefObject(ref);
      const list = findDataArray(ref.kind);
      if (!src || !list) continue;
      const clone = { ...src, id: generateId(ref.kind), x: src.x + offset, y: src.y + offset };
      list.push(clone);
      newSelection.push({ kind: ref.kind, id: clone.id });
    }
    selectedRefs = newSelection;
    syncPrimarySelection();
    commitLevelChange();
    return true;
  }

  function generateId(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  // Bind editor toolbar buttons
  if (editorUI) {
    editorUI.toolButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setEditorTool(btn.dataset.tool);
      });
    });

    if (editorUI.selectBtn) {
      editorUI.selectBtn.addEventListener("click", () => {
        setEditorTool("select");
      });
    }

    if (editorUI.copyBtn) {
      editorUI.copyBtn.addEventListener("click", () => {
        if (!isEditing()) return;
        duplicateSelectedObjects();
      });
    }

    editorUI.testBtn.addEventListener("click", () => {
      togglePlaytest();
    });

    if (editorUI.deleteBtn) {
      editorUI.deleteBtn.addEventListener("click", () => {
        if (!isEditing()) return;
        if (selectedRefs.some((r) => r.kind !== "spawn")) {
          deleteSelectedObjects();
          return;
        }
        setEditorTool("erase");
      });
    }

    // Reset Map confirmation modal (replaces window.confirm)
    const openResetModal = () => {
      if (!editorUI.resetOverlay) return;
      editorUI.resetOverlay.classList.add("show");
      editorUI.resetOverlay.setAttribute("aria-hidden", "false");
    };
    const closeResetModal = () => {
      if (!editorUI.resetOverlay) return;
      editorUI.resetOverlay.classList.remove("show");
      editorUI.resetOverlay.setAttribute("aria-hidden", "true");
    };

    if (editorUI.resetOverlay) {
      editorUI.resetOverlay.addEventListener("click", (e) => {
        if (e.target === editorUI.resetOverlay) closeResetModal();
      });
    }
    editorUI.resetBtn.addEventListener("click", openResetModal);
    if (editorUI.cancelResetBtn) {
      editorUI.cancelResetBtn.addEventListener("click", closeResetModal);
    }
    if (editorUI.confirmResetBtn) {
      editorUI.confirmResetBtn.addEventListener("click", () => {
        pushUndo();
        levelData = cloneLevelData(DEFAULT_LEVEL);
        const active = getActiveScene();
        if (active) {
          active.data = cloneLevelData(levelData);
          saveSceneStore();
        }
        saveLevelData(levelData);
        clearSelection();
        runtime = buildRuntime(levelData);
        resetActorsToSpawn();
        editorCamX = levelData.spawn.x;
        editorCamY = levelData.spawn.y;
        if (callbacks.onResetInventory) {
          callbacks.onResetInventory(totalGiftBoxes());
        }
        updateEditorCoordsUI();
        closeResetModal();
      });
    }

    // Scene Selector & Save New Scene Gallery Modal (with live mini map thumbnails)
    let addingNewScene = false;
    let renamingSceneId = null;

    const drawSceneThumbnail = (thumbCanvas, scData) => {
      const tw = 240;
      const th = 160;
      thumbCanvas.width = tw;
      thumbCanvas.height = th;
      const tctx = thumbCanvas.getContext("2d");
      tctx.fillStyle = "#F6D1D8";
      tctx.fillRect(0, 0, tw, th);

      let minX = scData.spawn.x - 100;
      let minY = scData.spawn.y - 80;
      let maxX = scData.spawn.x + 100;
      let maxY = scData.spawn.y + 80;
      const expand = (x, y, w = 0, h = 0) => {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x + w > maxX) maxX = x + w;
        if (y + h > maxY) maxY = y + h;
      };
      for (const w of scData.walls) expand(w.x, w.y, w.w, w.h);
      for (const cl of scData.cliffs || []) expand(cl.x, cl.y, cl.w, cl.h);
      for (const pd of scData.ponds || []) expand(pd.x, pd.y, pd.w, pd.h);
      for (const f of scData.fences || []) expand(f.x, f.y, f.w, f.h);
      for (const pl of scData.plates || []) expand(pl.x, pl.y, pl.w, pl.h);
      for (const b of scData.blocks) expand(b.x, b.y, b.w, b.h);
      for (const r of scData.ribbons) expand(r.x, r.y, r.w, r.h);
      for (const d of scData.doors || []) expand(d.x, d.y, d.w, d.h);
      for (const c of scData.crates) expand(c.x, c.y, c.w, c.h);
      for (const bx of scData.boxes) expand(bx.x - 24, bx.y - 24, 48, 48);
      for (const n of scData.notes) expand(n.x - 20, n.y - 16, 40, 32);
      for (const tr of scData.trees || []) expand(tr.x - 40, tr.y - 80, 80, 100);

      const pad = 40;
      const spanX = Math.max(120, maxX - minX + pad * 2);
      const spanY = Math.max(80, maxY - minY + pad * 2);
      const scale = Math.min(tw / spanX, th / spanY);
      const cx = (minX + maxX) / 2;
      const cy = (minY + maxY) / 2;
      const tx = (x) => (x - cx) * scale + tw / 2;
      const ty = (y) => (y - cy) * scale + th / 2;

      tctx.fillStyle = "#D9849A";
      for (const pd of scData.ponds || []) {
        tctx.beginPath();
        tctx.roundRect(tx(pd.x), ty(pd.y), Math.max(4, pd.w * scale), Math.max(4, pd.h * scale), 6);
        tctx.fill();
      }
      tctx.fillStyle = THEME.redDark;
      for (const f of scData.fences || []) {
        tctx.fillRect(tx(f.x), ty(f.y), Math.max(2, f.w * scale), Math.max(2, f.h * scale));
      }
      tctx.fillStyle = THEME.yellow;
      for (const pl of scData.plates || []) {
        tctx.fillRect(tx(pl.x), ty(pl.y), Math.max(3, pl.w * scale), Math.max(3, pl.h * scale));
      }
      tctx.fillStyle = "#A38B91";
      for (const cl of scData.cliffs || []) {
        tctx.fillRect(tx(cl.x), ty(cl.y), Math.max(2, cl.w * scale), Math.max(2, cl.h * scale));
      }
      tctx.fillStyle = "#FAE8EC";
      for (const w of scData.walls) {
        tctx.fillRect(tx(w.x), ty(w.y), Math.max(2, w.w * scale), Math.max(2, w.h * scale));
      }
      tctx.fillStyle = "#C7B0B5";
      for (const b of scData.blocks) {
        tctx.fillRect(tx(b.x), ty(b.y), Math.max(2, b.w * scale), Math.max(2, b.h * scale));
      }
      tctx.fillStyle = "#D1193E";
      for (const d of scData.doors || []) {
        tctx.fillRect(tx(d.x), ty(d.y), Math.max(3, d.w * scale), Math.max(3, d.h * scale));
      }
      tctx.fillStyle = "#B51435";
      for (const r of scData.ribbons) {
        tctx.fillRect(tx(r.x), ty(r.y), Math.max(2, r.w * scale), Math.max(2, r.h * scale));
      }
      tctx.fillStyle = "#FFC756";
      for (const c of scData.crates) {
        tctx.fillRect(tx(c.x), ty(c.y), Math.max(3, c.w * scale), Math.max(3, c.h * scale));
      }
      for (const bx of scData.boxes) {
        const px = tx(bx.x);
        const py = ty(bx.y);
        tctx.fillStyle = "#FFFFFF";
        tctx.fillRect(px - 4, py - 4, 8, 8);
        tctx.fillStyle = "#D1193E";
        tctx.fillRect(px - 1, py - 4, 2, 8);
      }
      tctx.fillStyle = THEME.pondWater;
      for (const tr of scData.trees || []) {
        tctx.beginPath();
        tctx.arc(tx(tr.x), ty(tr.y - 24), Math.max(4, 28 * scale), 0, Math.PI * 2);
        tctx.fill();
      }
      tctx.fillStyle = "#1E8E5A";
      tctx.beginPath();
      tctx.arc(tx(scData.spawn.x), ty(scData.spawn.y), 4, 0, Math.PI * 2);
      tctx.fill();
    };

    const renderSceneList = () => {
      if (!editorUI.sceneList) return;
      editorUI.sceneList.innerHTML = "";
      for (const sc of sceneStore.scenes) {
        const isCurrent = sc.id === sceneStore.activeSceneId;
        const card = document.createElement("div");
        card.className = "scene-card" + (isCurrent ? " active" : "");

        const thumb = document.createElement("canvas");
        thumb.className = "scene-thumb";
        drawSceneThumbnail(thumb, isCurrent ? levelData : sc.data);
        card.appendChild(thumb);

        const footer = document.createElement("div");
        footer.className = "scene-card-footer";
        if (renamingSceneId === sc.id) {
          const rInput = document.createElement("input");
          rInput.type = "text";
          rInput.className = "scene-rename-input";
          rInput.value = sc.name;
          rInput.maxLength = 28;
          let finished = false;
          const commitRename = () => {
            if (finished) return;
            finished = true;
            const nextName = rInput.value.trim();
            if (nextName) {
              sc.name = nextName;
              saveSceneStore();
            }
            renamingSceneId = null;
            updateEditorToolbarUI();
            renderSceneList();
          };
          rInput.addEventListener("click", (ev) => ev.stopPropagation());
          rInput.addEventListener("keydown", (ev) => {
            ev.stopPropagation();
            if (ev.key === "Enter") {
              ev.preventDefault();
              commitRename();
            } else if (ev.key === "Escape") {
              ev.preventDefault();
              finished = true;
              renamingSceneId = null;
              renderSceneList();
            }
          });
          rInput.addEventListener("blur", commitRename);
          footer.appendChild(rInput);
          setTimeout(() => {
            rInput.focus();
            rInput.select();
          }, 0);
        } else {
          const label = document.createElement("span");
          label.className = "scene-card-name";
          label.textContent = sc.name;
          label.addEventListener("dblclick", (ev) => {
            ev.stopPropagation();
            renamingSceneId = sc.id;
            renderSceneList();
          });
          footer.appendChild(label);

          const renameBtn = document.createElement("button");
          renameBtn.className = "scene-rename-btn";
          renameBtn.setAttribute("aria-label", `Rename ${sc.name}`);
          renameBtn.title = "Rename";
          renameBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="#D1193E" aria-hidden="true"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zm17.71-10.21a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>`;
          renameBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            renamingSceneId = sc.id;
            renderSceneList();
          });
          footer.appendChild(renameBtn);
        }
        card.appendChild(footer);

        card.addEventListener("click", () => {
          sceneStore.activeSceneId = sc.id;
          saveSceneStore();
          levelData = cloneLevelData(sc.data);
          saveLevelData(levelData);
          undoStack.length = 0;
          redoStack.length = 0;
          clearSelection();
          runtime = buildRuntime(levelData);
          resetActorsToSpawn();
          editorCamX = levelData.spawn.x;
          editorCamY = levelData.spawn.y;
          if (callbacks.onResetInventory) {
            callbacks.onResetInventory(totalGiftBoxes());
          }
          updateEditorToolbarUI();
          closeScenesModal();
        });

        if (sceneStore.scenes.length > 1) {
          const delBtn = document.createElement("button");
          delBtn.className = "scene-delete-btn";
          delBtn.setAttribute("aria-label", `Delete ${sc.name}`);
          delBtn.textContent = "×";
          delBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            const idx = sceneStore.scenes.findIndex((s) => s.id === sc.id);
            if (idx === -1) return;
            sceneStore.scenes.splice(idx, 1);
            if (sceneStore.activeSceneId === sc.id) {
              const next = sceneStore.scenes[Math.max(0, idx - 1)];
              sceneStore.activeSceneId = next.id;
              levelData = cloneLevelData(next.data);
              saveLevelData(levelData);
              clearSelection();
              runtime = buildRuntime(levelData);
              resetActorsToSpawn();
              editorCamX = levelData.spawn.x;
              editorCamY = levelData.spawn.y;
            }
            saveSceneStore();
            updateEditorToolbarUI();
            renderSceneList();
          });
          card.appendChild(delBtn);
        }

        editorUI.sceneList.appendChild(card);
      }

      // "+ New Scene" gallery card (expands inline into a name input + Save button)
      if (!addingNewScene) {
        const addCard = document.createElement("button");
        addCard.className = "scene-add-card";
        addCard.innerHTML = `<span class="scene-add-plus">+</span><span>New Scene</span>`;
        addCard.addEventListener("click", () => {
          addingNewScene = true;
          renderSceneList();
        });
        editorUI.sceneList.appendChild(addCard);
      } else {
        const form = document.createElement("div");
        form.className = "scene-add-form";
        const input = document.createElement("input");
        input.type = "text";
        input.className = "scene-input";
        input.placeholder = `Scene ${sceneStore.scenes.length + 1}`;
        input.maxLength = 28;
        const saveBtn = document.createElement("button");
        saveBtn.className = "scene-add-save-btn";
        saveBtn.textContent = "Create";

        const createScene = () => {
          const name = input.value.trim() || `Scene ${sceneStore.scenes.length + 1}`;
          const newScene = {
            id: generateId("scene"),
            name,
            data: cloneLevelData(DEFAULT_LEVEL),
          };
          sceneStore.scenes.push(newScene);
          sceneStore.activeSceneId = newScene.id;
          levelData = cloneLevelData(newScene.data);
          saveSceneStore();
          saveLevelData(levelData);
          undoStack.length = 0;
          redoStack.length = 0;
          clearSelection();
          runtime = buildRuntime(levelData);
          resetActorsToSpawn();
          editorCamX = levelData.spawn.x;
          editorCamY = levelData.spawn.y;
          if (callbacks.onResetInventory) {
            callbacks.onResetInventory(totalGiftBoxes());
          }
          addingNewScene = false;
          updateEditorToolbarUI();
          renderSceneList();
        };

        saveBtn.addEventListener("click", createScene);
        input.addEventListener("keydown", (e) => {
          e.stopPropagation();
          if (e.key === "Enter") {
            e.preventDefault();
            createScene();
          } else if (e.key === "Escape") {
            e.preventDefault();
            addingNewScene = false;
            renderSceneList();
          }
        });

        form.appendChild(input);
        form.appendChild(saveBtn);
        editorUI.sceneList.appendChild(form);
        setTimeout(() => input.focus(), 0);
      }
    };

    const openScenesModal = () => {
      if (!editorUI.scenesOverlay || !isEditing()) return;
      addingNewScene = false;
      renamingSceneId = null;
      renderSceneList();
      editorUI.scenesOverlay.classList.add("show");
      editorUI.scenesOverlay.setAttribute("aria-hidden", "false");
    };
    const closeScenesModal = () => {
      if (!editorUI.scenesOverlay) return;
      addingNewScene = false;
      renamingSceneId = null;
      editorUI.scenesOverlay.classList.remove("show");
      editorUI.scenesOverlay.setAttribute("aria-hidden", "true");
    };

    if (editorUI.sceneBtn) {
      editorUI.sceneBtn.addEventListener("click", openScenesModal);
    }
    if (editorUI.scenesOverlay) {
      editorUI.scenesOverlay.addEventListener("click", (e) => {
        if (e.target === editorUI.scenesOverlay) closeScenesModal();
      });
    }
  }

  // Initialize mission title & start intro
  if (callbacks.onResetInventory) {
    callbacks.onResetInventory(totalGiftBoxes());
  }
  if (callbacks.startInEditor) {
    setEditorOpen(true);
  } else {
    companionSay(pick(COMPANION_LINES.intro), 3.6, true);
  }

  function spawnDust(x, y, count = 1) {
    for (let i = 0; i < count; i++) {
      dustPuffs.push({
        x: x + (Math.random() - 0.5) * 18,
        y: y + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 28,
        vy: (Math.random() - 0.5) * 28,
        r: 5 + Math.random() * 5,
        life: 0,
        maxLife: 0.32 + Math.random() * 0.16,
      });
    }
  }

  function spawnHearts(x, y, count = 1) {
    for (let i = 0; i < count; i++) {
      hearts.push({
        x: x + (Math.random() - 0.5) * 28,
        y: y + (Math.random() - 0.5) * 12,
        vy: 55 + Math.random() * 45,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 3.5 + Math.random() * 2.5,
        swayAmp: 12 + Math.random() * 14,
        size: 7 + Math.random() * 6,
        color: "#D1193E",
        life: 0,
        maxLife: 1.25 + Math.random() * 0.65,
      });
    }
  }

  function drawHeart(x, y, size, color, alpha, tilt) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.45);
    ctx.bezierCurveTo(-size * 0.9, -size * 0.1, -size * 1.15, -size * 0.95, 0, -size * 0.35);
    ctx.bezierCurveTo(size * 1.15, -size * 0.95, size * 0.9, -size * 0.1, 0, size * 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function resolveCircleRect(cx, cy, r, rect) {
    const closestX = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
    const closestY = Math.max(rect.y, Math.min(cy, rect.y + rect.h));
    const dx = cx - closestX;
    const dy = cy - closestY;
    const distSq = dx * dx + dy * dy;
    if (distSq < r * r) {
      const dist = Math.sqrt(distSq);
      if (dist > 0.0001) {
        const push = r - dist;
        return { x: cx + (dx / dist) * push, y: cy + (dy / dist) * push, hit: true };
      }
      // Circle center is inside the rect: push out along the nearest face (never tunnel!)
      const dLeft = Math.abs(cx - rect.x);
      const dRight = Math.abs(rect.x + rect.w - cx);
      const dTop = Math.abs(cy - rect.y);
      const dBottom = Math.abs(rect.y + rect.h - cy);
      const minD = Math.min(dLeft, dRight, dTop, dBottom);
      if (minD === dLeft) return { x: rect.x - r, y: cy, hit: true };
      if (minD === dRight) return { x: rect.x + rect.w + r, y: cy, hit: true };
      if (minD === dTop) return { x: cx, y: rect.y - r, hit: true };
      return { x: cx, y: rect.y + rect.h + r, hit: true };
    }
    return { x: cx, y: cy, hit: false };
  }

  function rectDistToPlayer(rect) {
    const closestX = Math.max(rect.x, Math.min(state.x, rect.x + rect.w));
    const closestY = Math.max(rect.y, Math.min(state.y, rect.y + rect.h));
    return Math.hypot(state.x - closestX, state.y - closestY);
  }

  function findNearestRibbon() {
    let best = null;
    let bestDist = 68;
    for (const r of runtime.ribbons) {
      if (r.cut) continue;
      const d = rectDistToPlayer(r);
      if (d < bestDist) {
        bestDist = d;
        best = r;
      }
    }
    return best;
  }

  function findNearestBlock() {
    let best = null;
    let bestDist = 68;
    for (const b of runtime.blocks) {
      if (b.broken) continue;
      const d = rectDistToPlayer(b);
      if (d < bestDist) {
        bestDist = d;
        best = b;
      }
    }
    return best;
  }

  function spawnToolBurst(x, y, color, count = 12) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 60 + Math.random() * 120;
      dustPuffs.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        r: 4 + Math.random() * 5,
        color,
        life: 0,
        maxLife: 0.42 + Math.random() * 0.25,
      });
    }
  }

  function normalizeAngle(a) {
    let r = a % (Math.PI * 2);
    if (r < 0) r += Math.PI * 2;
    return r;
  }

  function angleInArc(angle, center, halfSpan) {
    const diff = Math.abs(shortestAngleDelta(center, angle));
    return diff <= halfSpan;
  }

  function openHammerCheck(block) {
    keys.clear();
    giftHold = null;
    // 2 separate semi-circle arcs (left & right). Dial oscillates up & down on active side,
    // jumping back and forth between halves after each successful hit!
    const gap = 0.2;
    const leftMin = Math.PI / 2 + gap;
    const leftMax = Math.PI * 1.5 - gap;
    const rightMin = -Math.PI / 2 + gap;
    const rightMax = Math.PI / 2 - gap;
    skillCheck = {
      type: "hammer",
      target: block,
      side: 0, // 0 = left semi-circle, 1 = right semi-circle
      t: 0.15, // normalized position [0..1] along active arc
      dir: 1,
      speed: 1.05, // normalized arc lengths per second
      hits: 0,
      needed: 3,
      leftArc: { min: leftMin, max: leftMax, markT: 0.35 + Math.random() * 0.3 },
      rightArc: { min: rightMin, max: rightMax, markT: 0.35 + Math.random() * 0.3 },
      markHalfT: 0.14,
      angle: leftMin + (leftMax - leftMin) * 0.15,
      flash: 0,
      bounce: 0,
      sparks: [],
      btnLabel: "Smash",
    };
  }

  function openScissorsCheck(ribbon) {
    keys.clear();
    giftHold = null;
    skillCheck = {
      type: "scissors",
      target: ribbon,
      angle: Math.PI / 2,
      dir: 1,
      speed: 2.35,
      hits: 0,
      needed: 3,
      targetAngle: -Math.PI / 2,
      targetHalf: 0.34,
      flash: 0,
      bounce: 0,
      sparks: [],
      btnLabel: "Cut",
    };
  }

  function findNearestLockedDoor() {
    let best = null;
    let bestDist = 74;
    for (const d of runtime.doors) {
      if (!d.locked) continue;
      const dist = rectDistToPlayer(d);
      if (dist < bestDist) {
        bestDist = dist;
        best = d;
      }
    }
    return best;
  }

  function openKeyCheck(door = null) {
    keys.clear();
    giftHold = null;
    // 3 concentric lock tumbler rings (outer -> middle -> inner)
    // Yellow dial stays fixed at the top (-PI/2); red marks rotate into alignment!
    skillCheck = {
      type: "key",
      target: door,
      activeRing: 0, // 0 = outer, 1 = middle, 2 = inner
      rings: [
        { radius: 96, markAngle: Math.PI * 0.55, markHalf: 0.36, dir: 1, speed: 1.45, locked: false },
        { radius: 74, markAngle: Math.PI * 1.15, markHalf: 0.38, dir: -1, speed: 1.85, locked: false },
        { radius: 52, markAngle: Math.PI * 0.25, markHalf: 0.42, dir: 1, speed: 2.25, locked: false },
      ],
      flash: 0,
      bounce: 0,
      sparks: [],
      btnLabel: "Open",
    };
  }

  function spawnSkillSparks(angle, radius, count = 14) {
    if (!skillCheck) return;
    const ox = Math.cos(angle) * radius;
    const oy = Math.sin(angle) * radius;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 70 + Math.random() * 140;
      skillCheck.sparks.push({
        x: ox,
        y: oy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        r: 3 + Math.random() * 3.5,
        color: i % 3 === 0 ? THEME.white : THEME.yellow,
        life: 0,
        maxLife: 0.35 + Math.random() * 0.2,
      });
    }
  }

  function closeSkillCheck(failed = false) {
    if (failed && skillCheck) {
      spawnToolBurst(state.x, state.y - 24, THEME.red, 10);
    }
    skillCheck = null;
  }

  function handleSkillCheckPress() {
    if (!skillCheck) return;
    if (skillCheck.type === "hammer") {
      const arc = skillCheck.side === 0 ? skillCheck.leftArc : skillCheck.rightArc;
      if (Math.abs(skillCheck.t - arc.markT) <= skillCheck.markHalfT + 0.035) {
        skillCheck.hits++;
        skillCheck.flash = 0.2;
        skillCheck.bounce = 1.0;
        spawnSkillSparks(skillCheck.angle, 88, 16);
        if (skillCheck.hits >= skillCheck.needed) {
          const block = skillCheck.target;
          block.broken = true;
          state.swingTimer = 0.24;
          spawnToolBurst(block.x + block.w / 2, block.y + block.h / 2, THEME.concrete, 20);
          closeSkillCheck(false);
        } else {
          // Jump to the opposite semi-circle and pick a fresh mark position!
          skillCheck.side = skillCheck.side === 0 ? 1 : 0;
          const nextArc = skillCheck.side === 0 ? skillCheck.leftArc : skillCheck.rightArc;
          nextArc.markT = 0.25 + Math.random() * 0.5;
          skillCheck.t = 0.08;
          skillCheck.dir = 1;
          skillCheck.speed += 0.22;
          skillCheck.angle = nextArc.min + (nextArc.max - nextArc.min) * skillCheck.t;
        }
      } else {
        closeSkillCheck(true);
      }
      return;
    }

    if (skillCheck.type === "scissors") {
      if (angleInArc(skillCheck.angle, skillCheck.targetAngle, skillCheck.targetHalf + 0.05)) {
        skillCheck.hits++;
        skillCheck.flash = 0.2;
        skillCheck.bounce = 1.0;
        spawnSkillSparks(skillCheck.angle, 88, 16);
        if (skillCheck.hits >= skillCheck.needed) {
          const ribbon = skillCheck.target;
          ribbon.cut = true;
          state.swingTimer = 0.22;
          spawnToolBurst(ribbon.x + ribbon.w / 2, ribbon.y + ribbon.h / 2, THEME.red, 18);
          closeSkillCheck(false);
        } else {
          // Keep rotating smoothly & speed up 2x faster on every snip check!
          skillCheck.speed += 1.3;
        }
      } else {
        closeSkillCheck(true);
      }
      return;
    }

    if (skillCheck.type === "key") {
      const ring = skillCheck.rings[skillCheck.activeRing];
      if (!ring) return;
      if (angleInArc(ring.markAngle, -Math.PI / 2, ring.markHalf + 0.06)) {
        // Freeze the ring EXACTLY where the user clicked it (no snap!), spark + bounce, move dial inward!
        ring.locked = true;
        skillCheck.flash = 0.18;
        skillCheck.bounce = 1.0;
        spawnSkillSparks(-Math.PI / 2, ring.radius, 14);
        skillCheck.activeRing++;
        if (skillCheck.activeRing >= skillCheck.rings.length) {
          const door = skillCheck.target;
          if (door && door.locked) {
            door.locked = false;
            spawnToolBurst(door.x + door.w / 2, door.y + door.h / 2, THEME.yellow, 22);
          } else {
            spawnToolBurst(state.x, state.y - 10, THEME.yellow, 20);
          }
          state.swingTimer = 0.25;
          closeSkillCheck(false);
        }
      } else {
        closeSkillCheck(true);
      }
    }
  }

  function useActiveTool() {
    if (state.activeTool === "scissors") {
      const ribbon = findNearestRibbon();
      if (ribbon) {
        openScissorsCheck(ribbon);
        return true;
      }
    }

    if (state.activeTool === "hammer") {
      const block = findNearestBlock();
      if (block) {
        openHammerCheck(block);
        return true;
      }
    }

    if (state.activeTool === "flashlight") {
      if (callbacks.onToggleFlashlight) {
        callbacks.onToggleFlashlight();
        return true;
      }
    }

    if (state.activeTool === "key") {
      const lockedDoor = findNearestLockedDoor();
      openKeyCheck(lockedDoor);
      return true;
    }

    return false;
  }

  function isPointInPond(px, py) {
    for (const p of runtime.ponds) {
      if (px >= p.x + 4 && px <= p.x + p.w - 4 && py >= p.y + 4 && py <= p.y + p.h - 4) {
        return true;
      }
    }
    return false;
  }

  function isPointOnLily(px, py) {
    for (const l of runtime.placedLilies) {
      // Seamless walkable ellipse sized to connect cleanly on the 44x36 lily grid!
      const nx = (px - l.x) / 28;
      const ny = (py - l.y) / 23;
      if (nx * nx + ny * ny <= 1) return true;
    }
    return false;
  }

  function getLilyPlacePoint() {
    const rawX = state.x + Math.cos(state.facingAngle) * 46;
    const rawY = state.y + Math.sin(state.facingAngle) * 42;
    // Snap cleanly to a uniform 44x36 stepping-stone grid so placed lily pads form a walkable bridge!
    const gx = 44;
    const gy = 36;
    return {
      x: Math.round(rawX / gx) * gx,
      y: Math.round(rawY / gy) * gy,
    };
  }

  function findNearestLilyPile() {
    let best = null;
    let bestDist = 78;
    for (const lp of runtime.lilyPiles) {
      if (lp.remaining <= 0) continue;
      const d = Math.hypot(lp.x - state.x, lp.y - state.y);
      if (d < bestDist) {
        bestDist = d;
        best = lp;
      }
    }
    return best;
  }

  function findClosestInteractTarget() {
    let best = null;
    let bestDist = Infinity;

    for (const box of runtime.boxes) {
      if (box.opened) continue;
      const d = Math.hypot(box.x - state.x, box.y - state.y);
      if (d <= BOX_INTERACT_DIST && d < bestDist) {
        bestDist = d;
        best = { type: "box", obj: box, dist: d };
      }
    }

    for (const note of runtime.notes) {
      const d = Math.hypot(note.x - state.x, note.y - state.y);
      if (d <= BOX_INTERACT_DIST && d < bestDist) {
        bestDist = d;
        best = { type: "note", obj: note, dist: d };
      }
    }

    const cdist = Math.hypot(companion.x - state.x, companion.y - state.y);
    if (cdist <= COMPANION_INTERACT_DIST && cdist < bestDist) {
      best = { type: "companion", obj: companion, dist: cdist };
    }

    return best;
  }

  function triggerLoveCheer() {
    const cdist = Math.hypot(state.x - companion.x, state.y - companion.y);
    if (cdist > COMPANION_INTERACT_DIST) return;
    if (callbacks.onCloseDialogIfOpen) callbacks.onCloseDialogIfOpen();
    companion.sayTimer = 0;
    companion.sayText = "";
    state.cheerTimer = CHEER_DURATION;
    companion.cheerTimer = CHEER_DURATION;
    state.facingAngle = Math.atan2(companion.y - state.y, companion.x - state.x);
    companion.facingAngle = Math.atan2(state.y - companion.y, state.x - companion.x);
    if (state.isGrounded) {
      state.vz = 360;
      state.isGrounded = false;
      state.squashY = 1.16;
    }
    spawnHearts((state.x + companion.x) / 2, (state.y + companion.y) / 2 - 44, 3);
    heartSpawnTimer = 0.45;
  }

  function triggerInteract() {
    if (callbacks.onCloseDialogIfOpen && callbacks.onCloseDialogIfOpen()) {
      return;
    }

    // If carrying a lily pad, pressing E places it ONLY inside a water area!
    if (state.carryingLily) {
      const spot = getLilyPlacePoint();
      if (isPointInPond(spot.x, spot.y)) {
        runtime.placedLilies.push({ x: spot.x, y: spot.y, r: 30, pop: 1 });
        state.carryingLily = false;
        spawnToolBurst(spot.x, spot.y, THEME.cream, 10);
      } else if (callbacks.onShowDialog) {
        callbacks.onShowDialog("Lily Pad", "Walk up to the pond edge to place this lily pad on the water.");
      }
      return;
    }

    // Pick up a lily pad from a nearby pile
    const nearPile = findNearestLilyPile();
    if (nearPile) {
      nearPile.remaining--;
      nearPile.pop = 1;
      state.carryingLily = true;
      spawnDust(nearPile.x, nearPile.y, 6);
      return;
    }

    // Check nearby ribbon barrier (Scissors)
    const nearRibbon = findNearestRibbon();
    if (nearRibbon) {
      if (state.activeTool === "scissors") {
        useActiveTool();
        return;
      }
      if (callbacks.onShowDialog) {
        callbacks.onShowDialog("Ribbon Barrier", "These ribbons are tied tight! Equip your Scissors to cut them.");
      }
      return;
    }

    // Check nearby cracked block (Hammer)
    const nearBlock = findNearestBlock();
    if (nearBlock) {
      if (state.activeTool === "hammer") {
        useActiveTool();
        return;
      }
      if (callbacks.onShowDialog) {
        callbacks.onShowDialog("Cracked Block", "This block looks fragile! Equip your Hammer to smash it.");
      }
      return;
    }

    // Check nearby locked yellow door (Golden Key)
    const nearLockedDoor = findNearestLockedDoor();
    if (nearLockedDoor) {
      if (state.activeTool === "key") {
        openKeyCheck(nearLockedDoor);
        return;
      }
      if (callbacks.onShowDialog) {
        callbacks.onShowDialog("Locked Door", "This door is locked tight! Equip your Golden Key to unlock it.");
      }
      return;
    }

    const target = findClosestInteractTarget();
    if (!target) return;

    if (target.type === "box") {
      const box = target.obj;
      if (box.itemId === "master") {
        // Master Gift uses the 2-second Hold E interaction!
        giftHold = { box, progress: 0 };
        return;
      }
      // Normal tool gifts pick up instantly on press E
      box.opened = true;
      box.pop = 1;
      spawnDust(box.x, box.y, 6);
      if (callbacks.onCollectItem) {
        callbacks.onCollectItem(box.itemId, totalGiftBoxes());
      }
      return;
    }

    if (target.type === "note") {
      const note = target.obj;
      note.opened = true;
      note.pop = 1;
      if (callbacks.onShowDialog) {
        callbacks.onShowDialog(note.title || "Note", note.text || "");
      }
      return;
    }

    if (target.type === "companion") {
      state.facingAngle = Math.atan2(companion.y - state.y, companion.x - state.x);
      companion.facingAngle = Math.atan2(state.y - companion.y, state.x - companion.x);
      companion.sayTimer = 0;
      companion.sayText = "";
      companion.talkCooldown = 6.5;
      const line = COMPANION_HINTS.lines[hintIndex % COMPANION_HINTS.lines.length];
      hintIndex++;
      if (callbacks.onShowDialog) {
        callbacks.onShowDialog(COMPANION_HINTS.title, line);
      }
    }
  }

  function shortestAngleDelta(from, to) {
    let diff = (to - from + Math.PI) % (Math.PI * 2);
    if (diff < 0) diff += Math.PI * 2;
    return diff - Math.PI;
  }

  // Editor keyboard shortcuts map
  const EDITOR_TOOL_KEYS = {
    Digit1: "select",
    Digit2: "wall",
    Digit3: "box_scissors",
    Digit4: "box_flashlight",
    Digit5: "box_hammer",
    Digit6: "box_key",
    Digit7: "crate",
    Digit8: "ribbon",
    Digit9: "block",
    Digit0: "note",
    KeyG: "spawn",
  };

  window.addEventListener("keydown", (e) => {
    const code = e.code;

    // Secret Developer Level Editor toggle: Ctrl+Shift+E (or Cmd+Shift+E)
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && code === "KeyE" && !e.repeat) {
      e.preventDefault();
      if (!paused) {
        setEditorOpen(!editorOpen);
      }
      return;
    }

    if (code === "Escape" || code === "KeyP") {
      e.preventDefault();
      if (skillCheck) {
        closeSkillCheck(false);
        return;
      }
      if (callbacks.onTogglePause) callbacks.onTogglePause();
      return;
    }
    if (paused) return;

    // Active timing skill check captures E / F / Space
    if (skillCheck && !isEditing()) {
      if ((code === "KeyE" || code === "KeyF" || code === "Space") && !e.repeat) {
        e.preventDefault();
        handleSkillCheckPress();
      }
      return;
    }

    // Editor-only shortcuts when editor panel is open
    if (editorOpen) {
      if (code === "KeyT" && !e.repeat) {
        e.preventDefault();
        togglePlaytest();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && code === "KeyZ" && !e.shiftKey && !e.repeat && isEditing()) {
        e.preventDefault();
        undoEditor();
        return;
      }
      if (
        (e.ctrlKey || e.metaKey) &&
        ((code === "KeyZ" && e.shiftKey) || code === "KeyY") &&
        !e.repeat &&
        isEditing()
      ) {
        e.preventDefault();
        redoEditor();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && code === "KeyD" && !e.repeat && isEditing()) {
        e.preventDefault();
        duplicateSelectedObjects();
        return;
      }
      if (isEditing()) {
        if (EDITOR_TOOL_KEYS[code] && !e.repeat) {
          e.preventDefault();
          setEditorTool(EDITOR_TOOL_KEYS[code]);
          return;
        }
        if ((code === "Delete" || code === "Backspace") && !e.repeat && selectedRefs.length > 0) {
          e.preventDefault();
          deleteSelectedObjects();
          return;
        }
        if (
          code === "Space" ||
          code === "ArrowUp" ||
          code === "ArrowDown" ||
          code === "ArrowLeft" ||
          code === "ArrowRight"
        ) {
          e.preventDefault();
        }
        keys.add(code);
        return;
      }
    }

    // Normal gameplay / playtest controls
    if (code === "KeyE") {
      e.preventDefault();
      keys.add(code);
      if (!e.repeat) {
        triggerInteract();
      }
      return;
    }
    if (code === "KeyF" && !e.repeat) {
      e.preventDefault();
      // If standing next to a matching obstacle, F uses the tool; otherwise secret cheer!
      const nearObstacle =
        (state.activeTool === "scissors" && findNearestRibbon()) ||
        (state.activeTool === "hammer" && findNearestBlock()) ||
        (state.activeTool === "key" && findNearestLockedDoor());
      if (nearObstacle) {
        useActiveTool();
        return;
      }
      const cdist = Math.hypot(state.x - companion.x, state.y - companion.y);
      if (cdist <= COMPANION_INTERACT_DIST) {
        triggerLoveCheer();
      } else {
        useActiveTool();
      }
      return;
    }
    if (
      code === "Space" ||
      code === "ArrowUp" ||
      code === "ArrowDown" ||
      code === "ArrowLeft" ||
      code === "ArrowRight"
    ) {
      e.preventDefault();
    }
    if (code === "Space" && !keys.has("Space")) {
      state.jumpBufferTimer = JUMP_BUFFER_TIME;
    }
    keys.add(code);
  });

  window.addEventListener("keyup", (e) => {
    keys.delete(e.code);
    if (e.code === "KeyE") {
      giftHold = null;
    }
  });

  window.addEventListener("blur", () => {
    keys.clear();
    dragAction = null;
  });

  // ========================================================================
  // EDITOR POINTER INTERACTIONS
  // ========================================================================
  canvas.addEventListener("contextmenu", (e) => {
    if (isEditing()) e.preventDefault();
  });

  canvas.addEventListener("pointerdown", (e) => {
    if (paused) return;
    if (skillCheck && !isEditing()) {
      handleSkillCheckPress();
      return;
    }
    if (!isEditing()) return;
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const worldPt = screenToWorld(sx, sy);
    const free = e.altKey;
    const wx = snapVal(worldPt.x, free);
    const wy = snapVal(worldPt.y, free);

    // Pan with right-click, middle-click, or Space + left-click
    if (e.button === 1 || e.button === 2 || (e.button === 0 && keys.has("Space"))) {
      dragAction = {
        type: "pan",
        button: e.button,
        startSX: sx,
        startSY: sy,
        startCamX: editorCamX,
        startCamY: editorCamY,
        moved: false,
      };
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
      return;
    }

    if (e.button !== 0) return;

    if (editorTool === "erase") {
      const hit = hitTestEditorObject(worldPt.x, worldPt.y);
      if (hit && hit.kind !== "spawn") {
        deleteEditorObject({ kind: hit.kind, id: hit.id });
      }
      return;
    }

    if (editorTool === "select") {
      // Check resize transform handles FIRST so corner/edge drags always resize cleanly!
      const handleHit = hitTestResizeHandle(worldPt.x, worldPt.y);
      if (handleHit) {
        const items = selectedRefs
          .filter((r) => RESIZABLE_KINDS.has(r.kind))
          .map((ref) => {
            const o = getRefObject(ref);
            return o ? { ref: { kind: ref.kind, id: ref.id }, x: o.x, y: o.y, w: o.w, h: o.h } : null;
          })
          .filter(Boolean);
        if (items.length > 0) {
          dragAction = {
            type: "resize",
            handleId: handleHit.handle.id,
            cursor: handleHit.handle.cursor,
            origBox: {
              x: handleHit.box.rawMinX,
              y: handleHit.box.rawMinY,
              w: Math.max(GRID_SIZE, handleHit.box.rawW),
              h: Math.max(GRID_SIZE, handleHit.box.rawH),
            },
            items,
            pushedUndo: false,
            moved: false,
          };
          canvas.setPointerCapture(e.pointerId);
          return;
        }
      }

      const hit = hitTestEditorObject(worldPt.x, worldPt.y);
      if (hit) {
        if (e.shiftKey) {
          if (isRefSelected(hit.kind, hit.id)) {
            selectedRefs = selectedRefs.filter((r) => !(r.kind === hit.kind && r.id === hit.id));
          } else {
            selectedRefs.push({ kind: hit.kind, id: hit.id });
          }
          syncPrimarySelection();
        } else if (!isRefSelected(hit.kind, hit.id)) {
          setSingleSelection({ kind: hit.kind, id: hit.id });
        }
        const items = selectedRefs
          .map((ref) => {
            const o = getRefObject(ref);
            return o ? { ref: { kind: ref.kind, id: ref.id }, origX: o.x, origY: o.y } : null;
          })
          .filter(Boolean);
        if (items.length > 0) {
          dragAction = {
            type: "move",
            items,
            startWX: worldPt.x,
            startWY: worldPt.y,
            pushedUndo: false,
            moved: false,
          };
          canvas.setPointerCapture(e.pointerId);
        }
      } else {
        if (!e.shiftKey) clearSelection();
        dragAction = {
          type: "marquee",
          startX: worldPt.x,
          startY: worldPt.y,
          currX: worldPt.x,
          currY: worldPt.y,
          additive: e.shiftKey,
        };
        canvas.setPointerCapture(e.pointerId);
      }
      return;
    }

    if (editorTool === "wall" || editorTool === "ribbon" || editorTool === "block" || editorTool === "door" || editorTool === "locked_door" || editorTool === "sliding_door" || editorTool === "cliff" || editorTool === "pond" || editorTool === "fence" || editorTool === "dark_zone") {
      dragAction = {
        type: "draw",
        tool: editorTool,
        startX: wx,
        startY: wy,
        currX: wx,
        currY: wy,
      };
      canvas.setPointerCapture(e.pointerId);
      return;
    }

    if (editorTool === "plate") {
      pushUndo();
      const pl = { id: generateId("plate"), x: snapVal(wx - 26, free), y: snapVal(wy - 26, free), w: 52, h: 52 };
      levelData.plates.push(pl);
      setSingleSelection({ kind: "plate", id: pl.id });
      commitLevelChange();
      return;
    }

    if (editorTool === "lily_pile") {
      pushUndo();
      const lp = { id: generateId("lily"), x: wx, y: wy, count: 4 };
      levelData.lilyPiles.push(lp);
      setSingleSelection({ kind: "lily_pile", id: lp.id });
      commitLevelChange();
      return;
    }

    if (editorTool === "tree") {
      pushUndo();
      const tr = { id: generateId("tree"), x: wx, y: wy };
      levelData.trees.push(tr);
      setSingleSelection({ kind: "tree", id: tr.id });
      commitLevelChange();
      return;
    }

    if (
      editorTool === "box_scissors" ||
      editorTool === "box_flashlight" ||
      editorTool === "box_hammer" ||
      editorTool === "box_key" ||
      editorTool === "box_master"
    ) {
      const itemId = editorTool.replace("box_", "");
      pushUndo();
      const existing = !e.shiftKey ? levelData.boxes.find((b) => b.itemId === itemId) : null;
      if (existing) {
        existing.x = wx;
        existing.y = wy;
        selectedRef = { kind: "box", id: existing.id };
      } else {
        const newBox = { id: generateId(`gift_${itemId}`), x: wx, y: wy, itemId };
        levelData.boxes.push(newBox);
        selectedRef = { kind: "box", id: newBox.id };
      }
      commitLevelChange();
      return;
    }

    if (editorTool === "crate") {
      pushUndo();
      const c = { id: generateId("crate"), x: wx - 23, y: wy - 23, w: 46, h: 46 };
      c.x = snapVal(c.x, free);
      c.y = snapVal(c.y, free);
      levelData.crates.push(c);
      selectedRef = { kind: "crate", id: c.id };
      commitLevelChange();
      return;
    }

    if (editorTool === "note") {
      const noteTitle = window.prompt("Note title:", "Little Note");
      if (noteTitle === null) return;
      const noteText = window.prompt("Note message:", "Write a sweet message here!");
      if (noteText === null) return;
      pushUndo();
      const n = {
        id: generateId("note"),
        x: wx,
        y: wy,
        title: noteTitle.trim() || "Note",
        text: noteText.trim(),
      };
      levelData.notes.push(n);
      selectedRef = { kind: "note", id: n.id };
      commitLevelChange();
      return;
    }

    if (editorTool === "spawn") {
      pushUndo();
      levelData.spawn.x = wx;
      levelData.spawn.y = wy;
      selectedRef = { kind: "spawn", id: "spawn" };
      commitLevelChange();
      resetActorsToSpawn();
    }
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!isEditing()) return;
    const rect = canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const worldPt = screenToWorld(sx, sy);
    cursorFreeMode = e.altKey;
    cursorWorldX = worldPt.x;
    cursorWorldY = worldPt.y;
    cursorSnappedX = snapVal(worldPt.x, cursorFreeMode);
    cursorSnappedY = snapVal(worldPt.y, cursorFreeMode);
    updateEditorCoordsUI();

    if (!dragAction) {
      if (editorTool === "select") {
        const hHit = hitTestResizeHandle(worldPt.x, worldPt.y);
        hoverHandleCursor = hHit ? hHit.handle.cursor : null;
      } else {
        hoverHandleCursor = null;
      }
      return;
    }

    if (dragAction.type === "resize") {
      if (!dragAction.moved) {
        dragAction.moved = true;
        if (!dragAction.pushedUndo) {
          pushUndo();
          dragAction.pushedUndo = true;
        }
      }
      const ob = dragAction.origBox;
      let left = ob.x;
      let top = ob.y;
      let right = ob.x + ob.w;
      let bottom = ob.y + ob.h;
      const sxw = snapVal(worldPt.x, e.altKey);
      const syw = snapVal(worldPt.y, e.altKey);
      const h = dragAction.handleId;
      const minSize = GRID_SIZE;

      if (h.includes("w")) left = Math.min(right - minSize, sxw);
      if (h.includes("e")) right = Math.max(left + minSize, sxw);
      if (h.includes("n")) top = Math.min(bottom - minSize, syw);
      if (h.includes("s")) bottom = Math.max(top + minSize, syw);

      const newW = Math.max(minSize, right - left);
      const newH = Math.max(minSize, bottom - top);

      if (dragAction.items.length === 1) {
        const item = dragAction.items[0];
        const obj = getRefObject(item.ref);
        if (obj) {
          obj.x = left;
          obj.y = top;
          obj.w = newW;
          obj.h = newH;
        }
      } else {
        const scaleX = newW / ob.w;
        const scaleY = newH / ob.h;
        for (const item of dragAction.items) {
          const obj = getRefObject(item.ref);
          if (!obj) continue;
          const nx = left + (item.x - ob.x) * scaleX;
          const ny = top + (item.y - ob.y) * scaleY;
          const nw = Math.max(minSize, item.w * scaleX);
          const nh = Math.max(minSize, item.h * scaleY);
          obj.x = snapVal(nx, e.altKey);
          obj.y = snapVal(ny, e.altKey);
          obj.w = Math.max(minSize, snapVal(nw, e.altKey));
          obj.h = Math.max(minSize, snapVal(nh, e.altKey));
        }
      }
      runtime = buildRuntime(levelData);
      return;
    }

    if (dragAction.type === "pan") {
      const dx = sx - dragAction.startSX;
      const dy = sy - dragAction.startSY;
      if (Math.hypot(dx, dy) > 4) dragAction.moved = true;
      editorCamX = dragAction.startCamX - dx / editorZoom;
      editorCamY = dragAction.startCamY - dy / editorZoom;
      return;
    }

    if (dragAction.type === "move") {
      const rawDX = worldPt.x - dragAction.startWX;
      const rawDY = worldPt.y - dragAction.startWY;
      if (!dragAction.moved && Math.hypot(rawDX, rawDY) > 2) {
        dragAction.moved = true;
        if (!dragAction.pushedUndo) {
          pushUndo();
          dragAction.pushedUndo = true;
        }
      }
      if (dragAction.moved) {
        const dx = snapVal(rawDX, e.altKey);
        const dy = snapVal(rawDY, e.altKey);
        let movedSpawn = false;
        for (const item of dragAction.items) {
          const obj = getRefObject(item.ref);
          if (!obj) continue;
          obj.x = item.origX + dx;
          obj.y = item.origY + dy;
          if (item.ref.kind === "spawn") movedSpawn = true;
        }
        runtime = buildRuntime(levelData);
        if (movedSpawn) {
          resetActorsToSpawn();
        }
      }
      return;
    }

    if (dragAction.type === "marquee") {
      dragAction.currX = worldPt.x;
      dragAction.currY = worldPt.y;
      return;
    }

    if (dragAction.type === "draw") {
      dragAction.currX = cursorSnappedX;
      dragAction.currY = cursorSnappedY;
    }
  });

  function finishPointerDrag(e) {
    if (!dragAction) return;
    const action = dragAction;
    dragAction = null;
    if (e.pointerId !== undefined && canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    canvas.style.cursor = isEditing() ? (editorTool === "select" ? "default" : "crosshair") : "default";

    if (action.type === "pan") {
      // Quick right-click (no drag) deletes object under cursor
      if (action.button === 2 && !action.moved && isEditing()) {
        const rect = canvas.getBoundingClientRect();
        const worldPt = screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
        const hit = hitTestEditorObject(worldPt.x, worldPt.y);
        if (hit && hit.kind !== "spawn") {
          deleteEditorObject({ kind: hit.kind, id: hit.id });
        }
      }
      return;
    }

    if ((action.type === "move" || action.type === "resize") && action.moved) {
      commitLevelChange();
      return;
    }

    if (action.type === "marquee") {
      const rx = Math.min(action.startX, action.currX);
      const ry = Math.min(action.startY, action.currY);
      const rw = Math.abs(action.currX - action.startX);
      const rh = Math.abs(action.currY - action.startY);
      if (rw > 4 || rh > 4) {
        const found = findObjectsInRect(rx, ry, rw, rh);
        if (action.additive) {
          for (const f of found) {
            if (!isRefSelected(f.kind, f.id)) selectedRefs.push(f);
          }
        } else {
          selectedRefs = found;
        }
        syncPrimarySelection();
      }
      return;
    }

    if (action.type === "draw") {
      const rx = Math.min(action.startX, action.currX);
      const ry = Math.min(action.startY, action.currY);
      const rw = Math.max(GRID_SIZE, Math.abs(action.currX - action.startX));
      const rh = Math.max(GRID_SIZE, Math.abs(action.currY - action.startY));
      pushUndo();
      const item = {
        id: generateId(action.tool),
        x: rx,
        y: ry,
        w: rw,
        h: rh,
      };
      if (action.tool === "locked_door") {
        item.locked = true;
        levelData.doors.push(item);
        setSingleSelection({ kind: "door", id: item.id });
      } else if (action.tool === "sliding_door") {
        item.sliding = true;
        levelData.doors.push(item);
        setSingleSelection({ kind: "door", id: item.id });
      } else {
        const list = findDataArray(action.tool);
        if (list) list.push(item);
        selectedRef = { kind: action.tool, id: item.id };
      }
      commitLevelChange();
    }
  }

  canvas.addEventListener("pointerup", finishPointerDrag);
  canvas.addEventListener("pointercancel", finishPointerDrag);

  canvas.addEventListener(
    "wheel",
    (e) => {
      if (!isEditing()) return;
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.1 : 0.1;
      editorZoom = Math.min(1.8, Math.max(0.4, Number((editorZoom + delta).toFixed(2))));
    },
    { passive: false }
  );

  // ========================================================================
  // FLAT, OUTLINE-FREE DRAWING HELPERS
  // ========================================================================
  function drawRoundedTrapezoid(x, y, topW, botW, h, r) {
    const xtl = x - topW / 2;
    const xtr = x + topW / 2;
    const xbl = x - botW / 2;
    const xbr = x + botW / 2;
    const yt = y - h / 2;
    const yb = y + h / 2;
    ctx.beginPath();
    ctx.moveTo(xtl + r, yt);
    ctx.lineTo(xtr - r, yt);
    ctx.quadraticCurveTo(xtr, yt, xtr, yt + r);
    ctx.lineTo(xbr, yb - r);
    ctx.quadraticCurveTo(xbr, yb, xbr - r, yb);
    ctx.lineTo(xbl + r, yb);
    ctx.quadraticCurveTo(xbl, yb, xbl, yb - r);
    ctx.lineTo(xtl, yt + r);
    ctx.quadraticCurveTo(xtl, yt, xtl + r, yt);
    ctx.closePath();
  }

  function drawCircle(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawRedRibbon(x, y, scale = 1, tilt = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.scale(scale, scale);

    ctx.fillStyle = "#B81435";
    ctx.beginPath();
    ctx.ellipse(-4.5, 6.5, 3.2, 6.5, 0.35, 0, Math.PI * 2);
    ctx.ellipse(4.5, 6.5, 3.2, 6.5, -0.35, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#D1193E";
    ctx.beginPath();
    ctx.ellipse(-9, 0, 8.8, 5.8, -0.22, 0, Math.PI * 2);
    ctx.ellipse(9, 0, 8.8, 5.8, 0.22, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#A81130";
    ctx.beginPath();
    ctx.arc(0, 0, 4.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawConnectedArm(shoulderX, shoulderY, angle, len, thickness, handRadius, color, handColor) {
    ctx.save();
    ctx.translate(shoulderX, shoulderY);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(-thickness / 2, -thickness * 0.45, thickness, len + thickness * 0.45, thickness / 2);
    ctx.fill();
    ctx.fillStyle = handColor;
    ctx.beginPath();
    ctx.arc(0, len, handRadius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawConnectedLeg(hipX, hipY, angle, len, w, color) {
    ctx.save();
    ctx.translate(hipX, hipY);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(-w / 2, -w * 0.4, w, len + w * 0.4, w / 2);
    ctx.fill();
    ctx.restore();
  }

  function drawChibi(actor, palette) {
    const sx = actor.x;
    const sy = actor.y;

    const speed = Math.hypot(actor.vx, actor.vy);
    const speedRatio = Math.min(speed / RUN_SPEED, 1);
    const isMoving = speed > 10;
    const stride = isMoving ? Math.sin(actor.walkCycle) : 0;
    const bob =
      actor.isGrounded && isMoving
        ? Math.abs(Math.sin(actor.walkCycle)) * (4 + speedRatio * 5.5)
        : actor.isGrounded
          ? Math.sin(actor.walkCycle) * 1.3
          : 0;

    const fx = Math.cos(actor.facingAngle);
    const fy = Math.sin(actor.facingAngle);
    let view = "down";
    if (Math.abs(fx) > Math.abs(fy) * 0.95) {
      view = fx >= 0 ? "right" : "left";
    } else {
      view = fy >= 0 ? "down" : "up";
    }

    const heightScale = Math.max(0.45, 1 - actor.z * 0.0042);
    ctx.save();
    ctx.translate(sx, sy + 22);
    ctx.fillStyle = `rgba(122, 24, 46, ${0.22 * heightScale})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, 24 * heightScale, 9 * heightScale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const liftY = actor.z * 0.65 + bob;
    const squashXZ = 1 / Math.sqrt(actor.squashY);
    const bodyScale = 1 + actor.z * 0.0014;

    const jumping = !actor.isGrounded;
    const cheering = actor.cheerTimer > 0;
    const armsUp = jumping || cheering || actor.carryingLily;
    const cheerWave = cheering ? Math.sin(actor.cheerPhase) * 0.32 : 0;
    const toolSwing =
      palette === GIRL_PALETTE && state.swingTimer > 0
        ? Math.sin(state.swingTimer * 26) * 0.65
        : 0;

    ctx.save();
    ctx.translate(sx, sy - liftY);
    if (cheering) {
      ctx.rotate(Math.sin(actor.cheerPhase * 0.5) * 0.07);
    }
    ctx.scale(squashXZ * bodyScale, actor.squashY * bodyScale);

    const legPhase = actor.isGrounded ? stride * (0.28 + speedRatio * 0.24) : 0;
    const legBob = actor.isGrounded ? stride * (3.5 + speedRatio * 3.5) : 0;
    const armPhase = actor.isGrounded ? stride * (0.22 + speedRatio * 0.25) : 0;

    if (view === "down" || view === "up") {
      const isBack = view === "up";
      const leftLegY = 8 + (jumping ? -3 : legBob * 0.55);
      const rightLegY = 8 + (jumping ? -2 : -legBob * 0.55);
      drawConnectedLeg(-7.5, leftLegY, jumping ? 0.14 : legPhase * 0.25, 14, 12, palette.leg);
      drawConnectedLeg(7.5, rightLegY, jumping ? -0.14 : -legPhase * 0.25, 14, 12, palette.leg);

      const lArmAngle = armsUp ? 2.6 + cheerWave : 0.24 + armPhase * 0.35;
      const rArmAngle = armsUp ? -2.6 + cheerWave : -0.24 + armPhase * 0.35 + toolSwing;
      drawConnectedArm(-12.5, -7, lArmAngle, 15, 10, 5.8, palette.sleeve, palette.skin);
      drawConnectedArm(12.5, -7, rArmAngle, 15, 10, 5.8, palette.sleeve, palette.skin);

      ctx.fillStyle = palette.body;
      drawRoundedTrapezoid(0, -1, 26, 33, 25, 9.5);
      ctx.fill();
      ctx.fillStyle = palette.sleeve;
      ctx.beginPath();
      ctx.ellipse(0, 8.5, 13.5, 4.5, 0, 0, Math.PI);
      ctx.fill();

      const headY = -25;
      if (palette.shortHair) {
        if (isBack) {
          drawCircle(0, headY, 23.5, palette.skin);
          ctx.fillStyle = palette.hair;
          ctx.beginPath();
          ctx.arc(0, headY - 1, 24.2, Math.PI * 0.78, Math.PI * 2.22);
          ctx.quadraticCurveTo(10, headY + 11, 0, headY + 8);
          ctx.quadraticCurveTo(-10, headY + 11, -18.5, headY + 14);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = palette.hairShade;
          ctx.beginPath();
          ctx.arc(0, headY + 1, 22, 0.35, Math.PI - 0.35);
          ctx.quadraticCurveTo(0, headY + 12, -19.5, headY + 8.5);
          ctx.closePath();
          ctx.fill();
        } else {
          drawCircle(0, headY, 23.5, palette.skin);
          ctx.fillStyle = palette.hair;
          ctx.beginPath();
          ctx.arc(0, headY - 2, 24.2, Math.PI * 0.94, Math.PI * 2.06);
          ctx.quadraticCurveTo(19, headY - 2, 13, headY - 8);
          ctx.quadraticCurveTo(3, headY - 1, -4, headY - 9);
          ctx.quadraticCurveTo(-13, headY - 2, -23.5, headY + 2);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = palette.hairShade;
          ctx.beginPath();
          ctx.arc(0, headY - 2, 24.2, Math.PI * 1.15, Math.PI * 1.48);
          ctx.quadraticCurveTo(-6, headY - 17, -19, headY - 12);
          ctx.closePath();
          ctx.fill();
        }
      } else if (isBack) {
        drawCircle(0, headY, 24, palette.hair);
        ctx.fillStyle = palette.hairShade;
        ctx.beginPath();
        ctx.arc(0, headY + 2, 22, 0.25, Math.PI - 0.25);
        ctx.fill();
        if (palette.ribbon) drawRedRibbon(0, headY - 8, 1.05, 0);
      } else {
        drawCircle(0, headY, 24.5, palette.hair);
        ctx.fillStyle = palette.skin;
        ctx.beginPath();
        ctx.ellipse(0, headY + 4, 17, 15, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = palette.hair;
        ctx.beginPath();
        ctx.ellipse(-6, headY - 8, 12, 7.5, -0.25, 0, Math.PI * 2);
        ctx.ellipse(6, headY - 8, 12, 7.5, 0.25, 0, Math.PI * 2);
        ctx.fill();
        if (palette.ribbon) drawRedRibbon(10, headY - 21, 0.92, 0.3);
      }
    } else {
      const facingDir = view === "right" ? 1 : -1;
      ctx.scale(facingDir, 1);

      drawConnectedLeg(-2, 8 + (jumping ? -3 : 0), jumping ? 0.45 : legPhase, 14, 11.5, palette.legBack);
      drawConnectedLeg(2, 8 + (jumping ? -4 : 0), jumping ? -0.45 : -legPhase, 14, 11.5, palette.leg);

      const bArmAngle = armsUp ? -2.45 + cheerWave : armPhase * 1.1;
      drawConnectedArm(2, -7, bArmAngle, 15, 9.5, 5.5, palette.bodyBack, palette.skinBack);

      ctx.fillStyle = palette.body;
      drawRoundedTrapezoid(0, -1, 19, 26, 25, 8.5);
      ctx.fill();

      const fArmAngle = armsUp ? -2.65 - cheerWave : -armPhase * 1.1 - toolSwing;
      if (!armsUp) {
        drawConnectedArm(0, -7, fArmAngle, 15, 10, 5.8, palette.sleeve, palette.skin);
      }

      const headY = -25;
      if (palette.shortHair) {
        drawCircle(0, headY, 23.5, palette.skin);
        ctx.fillStyle = palette.hair;
        ctx.beginPath();
        ctx.arc(-1.5, headY - 2, 24.2, Math.PI * 0.65, Math.PI * 2.02);
        ctx.quadraticCurveTo(18, headY - 3, 12, headY - 9);
        ctx.quadraticCurveTo(3, headY - 3, -5, headY - 6);
        ctx.quadraticCurveTo(-13, headY + 4, -12, headY + 19);
        ctx.closePath();
        ctx.fill();
      } else {
        drawCircle(-2, headY, 24, palette.hair);
        ctx.fillStyle = palette.skin;
        ctx.beginPath();
        ctx.ellipse(9, headY + 4, 13, 14.5, 0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = palette.hair;
        ctx.beginPath();
        ctx.ellipse(4, headY - 8, 12, 7.5, -0.35, 0, Math.PI * 2);
        ctx.fill();
        if (palette.ribbon) drawRedRibbon(-10, headY - 19, 0.95, -0.42);
      }

      if (armsUp) {
        drawConnectedArm(0, -7, fArmAngle, 15, 10, 5.8, palette.sleeve, palette.skin);
      }
    }

    ctx.restore();
  }

  function drawGiftBox(box) {
    const isMaster = box.itemId === "master";
    const scale = (isMaster ? 1.24 : 1) + box.pop * 0.16;
    ctx.fillStyle = "rgba(122, 24, 46, 0.18)";
    ctx.beginPath();
    ctx.ellipse(box.x, box.y + (isMaster ? 22 : 18), isMaster ? 32 : 26, isMaster ? 11 : 9, 0, 0, Math.PI * 2);
    ctx.fill();

    if (isMaster && !box.opened) {
      const pulse = 0.25 + 0.15 * Math.sin(promptPhase * 4);
      ctx.save();
      ctx.fillStyle = THEME.yellow;
      ctx.globalAlpha = pulse;
      ctx.beginPath();
      ctx.arc(box.x, box.y, 40, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(box.x, box.y);
    ctx.scale(scale, scale);

    if (!box.opened) {
      // Single solid darker-white body (no monochrome transition)
      ctx.fillStyle = isMaster ? THEME.white : THEME.giftBody;
      ctx.beginPath();
      ctx.roundRect(-22, -10, 44, 28, 6);
      ctx.fill();

      // Ribbon stripe on body
      ctx.fillStyle = isMaster ? THEME.yellow : THEME.red;
      ctx.fillRect(-5, -10, 10, 28);

      // Lid
      ctx.fillStyle = isMaster ? THEME.red : THEME.white;
      ctx.beginPath();
      ctx.roundRect(-25, -20, 50, 13, 5);
      ctx.fill();

      // Ribbon stripe on lid
      ctx.fillStyle = isMaster ? THEME.yellow : THEME.red;
      ctx.fillRect(-5, -20, 10, 13);

      drawRedRibbon(0, -22, 0.9, 0);
    } else {
      ctx.fillStyle = "#EAE6E8";
      ctx.beginPath();
      ctx.roundRect(-22, -8, 44, 26, 6);
      ctx.fill();

      ctx.fillStyle = "#D4CED1";
      ctx.beginPath();
      ctx.roundRect(-18, -8, 36, 10, 3);
      ctx.fill();

      ctx.fillStyle = "#D1193E";
      ctx.fillRect(-5, 0, 10, 18);

      ctx.save();
      ctx.translate(-14, -18);
      ctx.rotate(-0.42);
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.roundRect(-22, -6, 44, 12, 5);
      ctx.fill();
      ctx.fillStyle = "#D1193E";
      ctx.fillRect(-5, -6, 10, 12);
      ctx.restore();
    }

    ctx.restore();

    if (isEditing()) {
      ctx.save();
      ctx.fillStyle = "rgba(43, 22, 31, 0.85)";
      ctx.font = "700 12px 'Patrick Hand', cursive";
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(box.itemId, box.x, box.y - 34);
      ctx.restore();
    }
  }

  function drawNoteBox(note) {
    const scale = 1 + note.pop * 0.14;
    ctx.fillStyle = "rgba(122, 24, 46, 0.18)";
    ctx.beginPath();
    ctx.ellipse(note.x, note.y + 18, 16, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(note.x, note.y);
    ctx.scale(scale, scale);

    // Signpost wooden/brand-red pole
    ctx.fillStyle = THEME.redDark;
    ctx.beginPath();
    ctx.roundRect(-4.5, -4, 9, 24, 3);
    ctx.fill();

    // Signboard outer frame
    ctx.fillStyle = THEME.red;
    ctx.beginPath();
    ctx.roundRect(-22, -26, 44, 26, 6);
    ctx.fill();

    // Inner cream message board
    ctx.fillStyle = note.opened ? THEME.wallFront : THEME.cream;
    ctx.beginPath();
    ctx.roundRect(-18.5, -22.5, 37, 19, 3.5);
    ctx.fill();

    // Minimal sign text lines
    ctx.fillStyle = THEME.ink;
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.roundRect(-13, -17.5, 18, 2.8, 1.4);
    ctx.roundRect(-13, -11.5, 26, 2.8, 1.4);
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.restore();

    if (isEditing()) {
      ctx.save();
      ctx.fillStyle = "rgba(43, 22, 31, 0.85)";
      ctx.font = "700 12px 'Patrick Hand', cursive";
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText("sign", note.x, note.y - 30);
      ctx.restore();
    }
  }

  function drawPromptE(wx, wy) {
    const py = wy + Math.sin(promptPhase * 5) * 3;
    ctx.save();
    ctx.fillStyle = "#D1193E";
    ctx.beginPath();
    ctx.roundRect(wx - 15, py - 15, 30, 30, 8);
    ctx.fill();
    ctx.fillStyle = "#FAE8EC";
    ctx.beginPath();
    ctx.roundRect(wx - 12, py - 12, 24, 24, 6);
    ctx.fill();
    ctx.fillStyle = "#D1193E";
    ctx.font = "700 16px 'Patrick Hand', cursive";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("E", wx, py + 1);
    ctx.restore();
  }

  function drawSpeechBubble(actor, text) {
    if (!text) return;
    const sx = actor.x;
    const sy = actor.y;

    ctx.save();
    ctx.font = "600 15px 'Patrick Hand', cursive";
    const padX = 12;
    const textW = ctx.measureText(text).width;
    const bw = Math.min(260, textW + padX * 2);
    const bh = 30;
    const bx = sx - bw / 2;
    const by = sy - 80 - actor.z * 0.65;

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 10);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(sx - 6, by + bh);
    ctx.lineTo(sx + 6, by + bh);
    ctx.lineTo(sx, by + bh + 7);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#7A1E32";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, sx, by + bh / 2 + 1);
    ctx.restore();
  }

  function drawEditorOverlay() {
    const camX = editorCamX;
    const camY = editorCamY;
    const z = editorZoom;
    const halfW = width / (2 * z);
    const halfH = height / (2 * z);

    const minX = Math.floor((camX - halfW) / GRID_SIZE) * GRID_SIZE;
    const maxX = Math.ceil((camX + halfW) / GRID_SIZE) * GRID_SIZE;
    const minY = Math.floor((camY - halfH) / GRID_SIZE) * GRID_SIZE;
    const maxY = Math.ceil((camY + halfH) / GRID_SIZE) * GRID_SIZE;

    // Clip editor grid strictly to the outer cliff bounds when cliffs exist (void outside!)
    const mapBounds = runtime.cliffCache && runtime.cliffCache.bounds;
    ctx.save();
    if (mapBounds) {
      ctx.beginPath();
      ctx.rect(mapBounds.x, mapBounds.y, mapBounds.w, mapBounds.h);
      ctx.clip();
    }

    // 20px minor grid
    ctx.strokeStyle = "rgba(122, 30, 50, 0.08)";
    ctx.lineWidth = 1 / z;
    ctx.beginPath();
    for (let x = minX; x <= maxX; x += GRID_SIZE) {
      ctx.moveTo(x, minY);
      ctx.lineTo(x, maxY);
    }
    for (let y = minY; y <= maxY; y += GRID_SIZE) {
      ctx.moveTo(minX, y);
      ctx.lineTo(maxX, y);
    }
    ctx.stroke();

    // 100px major grid
    const majMinX = Math.floor((camX - halfW) / 100) * 100;
    const majMaxX = Math.ceil((camX + halfW) / 100) * 100;
    const majMinY = Math.floor((camY - halfH) / 100) * 100;
    const majMaxY = Math.ceil((camY + halfH) / 100) * 100;
    ctx.strokeStyle = "rgba(122, 30, 50, 0.16)";
    ctx.lineWidth = 1.2 / z;
    ctx.beginPath();
    for (let x = majMinX; x <= majMaxX; x += 100) {
      ctx.moveTo(x, minY);
      ctx.lineTo(x, maxY);
    }
    for (let y = majMinY; y <= majMaxY; y += 100) {
      ctx.moveTo(minX, y);
      ctx.lineTo(maxX, y);
    }
    ctx.stroke();

    // World origin axes
    ctx.strokeStyle = "rgba(209, 25, 62, 0.35)";
    ctx.lineWidth = 1.6 / z;
    ctx.beginPath();
    ctx.moveTo(minX, 0);
    ctx.lineTo(maxX, 0);
    ctx.moveTo(0, minY);
    ctx.lineTo(0, maxY);
    ctx.stroke();
    ctx.restore();

    // Dashed green SPAWN marker
    ctx.save();
    ctx.strokeStyle = "#1E8E5A";
    ctx.lineWidth = 2.5 / z;
    ctx.setLineDash([6 / z, 5 / z]);
    ctx.beginPath();
    ctx.arc(levelData.spawn.x, levelData.spawn.y, 24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#1E8E5A";
    ctx.font = `700 ${Math.round(12 / Math.min(z, 1))}px 'Patrick Hand', cursive`;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText("SPAWN", levelData.spawn.x, levelData.spawn.y + 28);
    ctx.restore();

    // Selected object(s) highlight + group bounding box
    if (selectedRefs.length > 0) {
      ctx.save();
      ctx.strokeStyle = "#FFC756";
      ctx.lineWidth = 3 / z;
      ctx.setLineDash([6 / z, 4 / z]);
      let gMinX = Infinity, gMinY = Infinity, gMaxX = -Infinity, gMaxY = -Infinity;
      for (const ref of selectedRefs) {
        const obj = getRefObject(ref);
        if (!obj) continue;
        const b = getObjectBounds(ref, obj);
        if (!b) continue;
        if (b.x < gMinX) gMinX = b.x;
        if (b.y < gMinY) gMinY = b.y;
        if (b.x + b.w > gMaxX) gMaxX = b.x + b.w;
        if (b.y + b.h > gMaxY) gMaxY = b.y + b.h;

        if (ref.kind === "spawn") {
          ctx.beginPath();
          ctx.arc(obj.x, obj.y, 28, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.strokeRect(b.x - 3, b.y - 3, b.w + 6, b.h + 6);
        }
      }
      if (selectedRefs.length > 1 && gMinX < Infinity) {
        ctx.fillStyle = "rgba(255, 199, 86, 0.08)";
        ctx.lineWidth = 2 / z;
        ctx.setLineDash([8 / z, 6 / z]);
        ctx.fillRect(gMinX - 8, gMinY - 8, gMaxX - gMinX + 16, gMaxY - gMinY + 16);
        ctx.strokeRect(gMinX - 8, gMinY - 8, gMaxX - gMinX + 16, gMaxY - gMinY + 16);
      }

      // 8 flat brand-matched transform resize handles for any resizable selection
      const rBox = getSelectionResizeBox();
      if (rBox && editorTool === "select") {
        const hs = 9 / z;
        ctx.setLineDash([]);
        ctx.lineWidth = 2.2 / z;
        ctx.strokeStyle = "#D1193E";
        ctx.fillStyle = "#FFFFFF";
        for (const h of getResizeHandles(rBox)) {
          ctx.fillRect(h.x - hs / 2, h.y - hs / 2, hs, hs);
          ctx.strokeRect(h.x - hs / 2, h.y - hs / 2, hs, hs);
        }
      }
      ctx.restore();
    }

    // Active marquee box-select rectangle
    if (dragAction && dragAction.type === "marquee") {
      const rx = Math.min(dragAction.startX, dragAction.currX);
      const ry = Math.min(dragAction.startY, dragAction.currY);
      const rw = Math.abs(dragAction.currX - dragAction.startX);
      const rh = Math.abs(dragAction.currY - dragAction.startY);
      ctx.save();
      ctx.fillStyle = "rgba(255, 199, 86, 0.16)";
      ctx.strokeStyle = "#FFC756";
      ctx.lineWidth = 2.5 / z;
      ctx.setLineDash([6 / z, 4 / z]);
      ctx.fillRect(rx, ry, rw, rh);
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.restore();
    }

    // Active drag-draw preview rectangle
    if (dragAction && dragAction.type === "draw") {
      const rx = Math.min(dragAction.startX, dragAction.currX);
      const ry = Math.min(dragAction.startY, dragAction.currY);
      const rw = Math.max(GRID_SIZE, Math.abs(dragAction.currX - dragAction.startX));
      const rh = Math.max(GRID_SIZE, Math.abs(dragAction.currY - dragAction.startY));
      ctx.save();
      ctx.fillStyle = "rgba(209, 25, 62, 0.2)";
      ctx.strokeStyle = "#FFC756";
      ctx.lineWidth = 2.5 / z;
      ctx.setLineDash([6 / z, 4 / z]);
      ctx.fillRect(rx, ry, rw, rh);
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.restore();
    }
  }

  const GIRL_PALETTE = {
    body: THEME.red,
    sleeve: THEME.redDark,
    bodyBack: THEME.redDeep,
    hair: THEME.hair,
    hairShade: THEME.hairShade,
    skin: THEME.skin,
    skinBack: THEME.skinBack,
    leg: THEME.skin,
    legBack: THEME.skinBack,
    ribbon: true,
  };

  const BOY_PALETTE = {
    body: THEME.yellow,
    sleeve: THEME.yellowDark,
    bodyBack: THEME.yellowDeep,
    hair: THEME.hair,
    hairShade: THEME.hairShade,
    skin: THEME.skin,
    skinBack: THEME.skinBack,
    leg: THEME.skin,
    legBack: THEME.skinBack,
    ribbon: false,
    shortHair: true,
  };

  let lastTime = performance.now();

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (!paused) {
      if (isEditing()) {
        // Editor camera pan with WASD / Arrow keys
        let px =
          (keys.has("KeyD") || keys.has("ArrowRight") ? 1 : 0) -
          (keys.has("KeyA") || keys.has("ArrowLeft") ? 1 : 0);
        let py =
          (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0) -
          (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0);
        if (px !== 0 || py !== 0) {
          const boost = keys.has("ShiftLeft") || keys.has("ShiftRight") ? 1.8 : 1;
          const panSpeed = (520 * boost) / editorZoom;
          editorCamX += px * panSpeed * dt;
          editorCamY += py * panSpeed * dt;
        }
        canvas.style.cursor = dragAction && dragAction.type === "pan"
          ? "grabbing"
          : dragAction && dragAction.type === "resize"
            ? dragAction.cursor
            : hoverHandleCursor
              ? hoverHandleCursor
              : editorTool === "select"
                ? "default"
                : "crosshair";
      } else if (skillCheck) {
        promptPhase += dt;
        if (skillCheck.flash > 0) skillCheck.flash = Math.max(0, skillCheck.flash - dt);
        if (skillCheck.bounce > 0) skillCheck.bounce = Math.max(0, skillCheck.bounce - dt * 5.2);
        if (skillCheck.sparks && skillCheck.sparks.length > 0) {
          for (let i = skillCheck.sparks.length - 1; i >= 0; i--) {
            const sp = skillCheck.sparks[i];
            sp.life += dt;
            if (sp.life >= sp.maxLife) {
              skillCheck.sparks.splice(i, 1);
              continue;
            }
            sp.x += sp.vx * dt;
            sp.y += sp.vy * dt;
            sp.vx *= 0.92;
            sp.vy *= 0.92;
          }
        }

        if (skillCheck.type === "hammer") {
          const arc = skillCheck.side === 0 ? skillCheck.leftArc : skillCheck.rightArc;
          skillCheck.t += skillCheck.dir * skillCheck.speed * dt;
          if (skillCheck.t >= 1) {
            skillCheck.t = 1;
            skillCheck.dir = -1;
          } else if (skillCheck.t <= 0) {
            skillCheck.t = 0;
            skillCheck.dir = 1;
          }
          skillCheck.angle = arc.min + (arc.max - arc.min) * skillCheck.t;
        } else if (skillCheck.type === "scissors") {
          skillCheck.angle += skillCheck.dir * skillCheck.speed * dt;
        } else if (skillCheck.type === "key") {
          // Spin ALL 3 unlocked rings simultaneously for extra focus challenge!
          for (const ring of skillCheck.rings) {
            if (!ring.locked) {
              ring.markAngle += ring.dir * ring.speed * dt;
            }
          }
        }
      } else {
        promptPhase += dt;
        if (state.swingTimer > 0) state.swingTimer = Math.max(0, state.swingTimer - dt);

        // Update 2-second long-press ONLY for the Master Gift!
        const dialogOpenForHold = callbacks.isDialogOpen ? callbacks.isDialogOpen() : false;
        const holdTarget = !dialogOpenForHold ? findClosestInteractTarget() : null;
        if (
          keys.has("KeyE") &&
          holdTarget &&
          holdTarget.type === "box" &&
          holdTarget.obj.itemId === "master" &&
          !holdTarget.obj.opened
        ) {
          if (!giftHold || giftHold.box !== holdTarget.obj) {
            giftHold = { box: holdTarget.obj, progress: 0 };
          }
          giftHold.progress += dt / GIFT_HOLD_DURATION;
          if (giftHold.progress >= 1) {
            const box = giftHold.box;
            giftHold = null;
            box.opened = true;
            box.pop = 1;
            spawnDust(box.x, box.y, 10);
            spawnToolBurst(box.x, box.y - 58, THEME.yellow, 18);
            spawnToolBurst(box.x, box.y - 10, THEME.yellow, 14);
            if (callbacks.onCollectItem) {
              callbacks.onCollectItem(box.itemId, totalGiftBoxes());
            }
          }
        } else {
          giftHold = null;
        }

        if (state.cheerTimer > 0) {
          state.cheerTimer = Math.max(0, state.cheerTimer - dt);
          state.cheerPhase += dt * 16;
        }
        if (companion.cheerTimer > 0) {
          companion.cheerTimer = Math.max(0, companion.cheerTimer - dt);
          companion.cheerPhase += dt * 16;
        }

        let ix =
          (keys.has("KeyD") || keys.has("ArrowRight") ? 1 : 0) -
          (keys.has("KeyA") || keys.has("ArrowLeft") ? 1 : 0);
        let iy =
          (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0) -
          (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0);

        const isMoving = ix !== 0 || iy !== 0;
        const isRunning = isMoving && (keys.has("ShiftLeft") || keys.has("ShiftRight"));

        if (isMoving) {
          const len = Math.hypot(ix, iy);
          ix /= len;
          iy /= len;
          const targetAngle = Math.atan2(iy, ix);
          const diff = shortestAngleDelta(state.facingAngle, targetAngle);
          state.facingAngle += diff * (1 - Math.exp(-14 * dt));
        }

        const targetSpeed = isMoving ? (isRunning ? RUN_SPEED : WALK_SPEED) : 0;
        const accel = 1 - Math.exp(-14 * dt);
        state.vx += (ix * targetSpeed - state.vx) * accel;
        state.vy += (iy * targetSpeed - state.vy) * accel;

        // Pressure plates: ACTIVE only while player, companion, or a crate is on top!
        // When ALL pressure plates are held down simultaneously, SLIDING doors slide open from one side.
        let allPlatesPressed = false;
        if (runtime.plates.length > 0) {
          allPlatesPressed = true;
          for (const pl of runtime.plates) {
            const wasPressed = pl.pressed;
            const insideRect = (ax, ay) =>
              ax >= pl.x + 2 && ax <= pl.x + pl.w - 2 && ay >= pl.y + 2 && ay <= pl.y + pl.h - 2;
            const occupied =
              insideRect(state.x, state.y + 10) ||
              insideRect(companion.x, companion.y + 10) ||
              runtime.crates.some((c) => insideRect(c.x + c.w / 2, c.y + c.h / 2));
            pl.pressed = occupied;
            if (occupied && !wasPressed) {
              spawnToolBurst(pl.x + pl.w / 2, pl.y + pl.h / 2, THEME.yellow, 8);
            }
            const targetAnim = pl.pressed ? 1 : 0;
            pl.pressAnim += (targetAnim - pl.pressAnim) * (1 - Math.exp(-12 * dt));
            if (!pl.pressed) allPlatesPressed = false;
          }
        }

        // Door animation:
        // - Locked (yellow) doors: stay shut until unlocked by the Golden Key skill check
        // - Sliding (wall-colored) doors: slide open from ONE side while ALL pressure plates are pressed
        // - Normal (red) doors: auto-open when player or companion walks near
        for (const d of runtime.doors) {
          if (d.locked) {
            d.openAmt = 0;
            continue;
          }
          if (d.sliding) {
            const actorInside =
              state.x > d.x - 16 && state.x < d.x + d.w + 16 && state.y > d.y - 16 && state.y < d.y + d.h + 16;
            const targetOpen = allPlatesPressed || (d.openAmt > 0.5 && actorInside) ? 1 : 0;
            d.openAmt += (targetOpen - d.openAmt) * (1 - Math.exp(-7 * dt));
            continue;
          }
          const cx = d.x + d.w / 2;
          const cy = d.y + d.h / 2;
          const distP = Math.hypot(state.x - cx, state.y - cy);
          const distC = Math.hypot(companion.x - cx, companion.y - cy);
          const openDist = Math.max(d.w, d.h) * 0.65 + 48;
          const targetOpen = Math.min(distP, distC) < openDist ? 1 : 0;
          d.openAmt += (targetOpen - d.openAmt) * (1 - Math.exp(-10 * dt));
        }

        // Solid obstacle list (ponds checked per-step so players can step ONLY onto lily pads!)
        const treeColliders = runtime.trees.map((tr) => ({
          x: tr.x - 16,
          y: tr.y - 10,
          w: 32,
          h: 22,
        }));
        const solidObstacles = [
          ...runtime.walls,
          ...runtime.cliffs,
          ...runtime.fences,
          ...treeColliders,
          ...runtime.ribbons.filter((r) => !r.cut),
          ...runtime.blocks.filter((b) => !b.broken),
          ...runtime.doors.filter((d) => d.openAmt < 0.45),
        ];

        const isBlockedByWater = (tx, ty) => {
          // Check only her center foot point so she can walk right up to the shoreline
          // and step smoothly onto grid-snapped lily pads with zero edge snagging!
          const footX = tx;
          const footY = ty + 10;
          if (!isPointInPond(footX, footY)) return false;
          return !isPointOnLily(footX, footY);
        };

        // Sub-stepped movement prevents tunneling through thin walls/cliffs when sprinting!
        const totalDX = state.vx * dt;
        const totalDY = state.vy * dt;
        const moveDist = Math.hypot(totalDX, totalDY);
        const subSteps = Math.max(1, Math.ceil(moveDist / 6));
        const stepDX = totalDX / subSteps;
        const stepDY = totalDY / subSteps;
        const stepDT = dt / subSteps;

        for (let step = 0; step < subSteps; step++) {
          const prevX = state.x;
          const prevY = state.y;

          // Step X and Y with strict water-vs-lilypad safety check
          const nextX = prevX + stepDX;
          const nextY = prevY + stepDY;
          if (!isBlockedByWater(nextX, prevY)) state.x = nextX;
          if (!isBlockedByWater(state.x, nextY)) state.y = nextY;

          // Non-inverted capped pushable crates
          for (const crate of runtime.crates) {
            const res = resolveCircleRect(state.x, state.y, PLAYER_RADIUS, crate);
            if (res.hit) {
              const pushX = state.x - res.x;
              const pushY = state.y - res.y;
              const pushLen = Math.hypot(pushX, pushY);
              const maxStep = 140 * stepDT;
              const scale = pushLen > maxStep && pushLen > 0 ? maxStep / pushLen : 1;
              const moveX = pushX * scale;
              const moveY = pushY * scale;

              const overlapsSolid = (tx, ty) => {
                for (const w of solidObstacles) {
                  if (tx < w.x + w.w && tx + crate.w > w.x && ty < w.y + w.h && ty + crate.h > w.y) {
                    return true;
                  }
                }
                for (const other of runtime.crates) {
                  if (other === crate) continue;
                  if (tx < other.x + other.w && tx + crate.w > other.x && ty < other.y + other.h && ty + crate.h > other.y) {
                    return true;
                  }
                }
                return false;
              };

              if (!overlapsSolid(crate.x + moveX, crate.y)) crate.x += moveX;
              if (!overlapsSolid(crate.x, crate.y + moveY)) crate.y += moveY;

              const finalRes = resolveCircleRect(state.x, state.y, PLAYER_RADIUS, crate);
              state.x = finalRes.x;
              state.y = finalRes.y;
            }
          }

          // Solid collisions with walls, elevated cliffs, uncut ribbons, and unbroken blocks
          for (const rect of solidObstacles) {
            const res = resolveCircleRect(state.x, state.y, PLAYER_RADIUS, rect);
            state.x = res.x;
            state.y = res.y;
          }
        }

        // Soft radial collision with gift boxes and notes
        for (const obj of [...runtime.boxes, ...runtime.notes]) {
          const dx = state.x - obj.x;
          const dy = state.y - obj.y;
          const dist = Math.hypot(dx, dy);
          const minSep = 36;
          if (dist > 0 && dist < minSep) {
            const push = (minSep - dist) / dist;
            state.x += dx * push;
            state.y += dy * push;
          }
          if (obj.pop > 0) obj.pop = Math.max(0, obj.pop - dt * 4);
        }

        const currentSpeed = Math.hypot(state.vx, state.vy);
        if (state.isGrounded && currentSpeed > 10) {
          state.walkCycle += (isRunning ? 14 : 9) * dt;
          if (isRunning) {
            state.dustTimer -= dt;
            if (state.dustTimer <= 0) {
              spawnDust(state.x, state.y + 16, 1);
              state.dustTimer = 0.09;
            }
          }
        } else if (state.isGrounded) {
          state.walkCycle += 2.2 * dt;
        }

        // Jump with coyote time & jump buffer
        if (state.isGrounded) state.coyoteTimer = COYOTE_TIME;
        else state.coyoteTimer = Math.max(0, state.coyoteTimer - dt);
        if (state.jumpBufferTimer > 0) state.jumpBufferTimer = Math.max(0, state.jumpBufferTimer - dt);

        if (state.jumpBufferTimer > 0 && state.coyoteTimer > 0) {
          state.vz = JUMP_VELOCITY;
          state.isGrounded = false;
          state.coyoteTimer = 0;
          state.jumpBufferTimer = 0;
          state.squashY = 1.18;
          spawnDust(state.x, state.y + 16, 4);
          if (companion.talkCooldown <= 0 && Math.random() < 0.35) {
            companionSay(pick(COMPANION_LINES.jumping), 2.1);
          }
        }

        if (state.cheerTimer > 0.15 && state.isGrounded) {
          state.vz = 340;
          state.isGrounded = false;
          state.squashY = 1.15;
          spawnDust(state.x, state.y + 16, 2);
        }

        if (!state.isGrounded) {
          state.vz -= GRAVITY * dt;
          state.z += state.vz * dt;
          if (state.z <= 0) {
            state.z = 0;
            if (state.vz < -120) {
              state.squashY = 0.82;
              spawnDust(state.x, state.y + 16, 5);
            }
            state.vz = 0;
            state.isGrounded = true;
          }
        }
        state.squashY += (1 - state.squashY) * (1 - Math.exp(-14 * dt));

        // Companion smoothly follows her around
        const cdx = state.x - companion.x;
        const cdy = state.y - companion.y;
        const cdist = Math.hypot(cdx, cdy);
        if (cdist > 72) {
          const followSpeed = Math.min(RUN_SPEED * 0.92, (cdist - 56) * 4.2);
          companion.vx = (cdx / cdist) * followSpeed;
          companion.vy = (cdy / cdist) * followSpeed;
          companion.x += companion.vx * dt;
          companion.y += companion.vy * dt;
          const cAngle = Math.atan2(cdy, cdx);
          companion.facingAngle += shortestAngleDelta(companion.facingAngle, cAngle) * (1 - Math.exp(-10 * dt));
          companion.walkCycle += (followSpeed > 240 ? 13 : 8.5) * dt;
        } else {
          companion.vx *= 0.8;
          companion.vy *= 0.8;
          companion.walkCycle += 2.2 * dt;
        }

        // Companion collides with walls, cliffs, ponds, fences, ribbons, blocks, and crates just like the player
        for (const rect of [...solidObstacles, ...runtime.ponds, ...runtime.crates]) {
          const res = resolveCircleRect(companion.x, companion.y, PLAYER_RADIUS, rect);
          companion.x = res.x;
          companion.y = res.y;
        }
        for (const obj of [...runtime.boxes, ...runtime.notes]) {
          const dx = companion.x - obj.x;
          const dy = companion.y - obj.y;
          const dist = Math.hypot(dx, dy);
          const minSep = 36;
          if (dist > 0 && dist < minSep) {
            const push = (minSep - dist) / dist;
            companion.x += dx * push;
            companion.y += dy * push;
          }
        }

        // Companion mimics jumps slightly delayed & hops staggered during cheers
        if (!companion.isGrounded) {
          companion.vz -= GRAVITY * dt;
          companion.z += companion.vz * dt;
          if (companion.z <= 0) {
            companion.z = 0;
            if (companion.vz < -120) companion.squashY = 0.82;
            companion.vz = 0;
            companion.isGrounded = true;
          }
        } else if (companion.cheerTimer > 0.15 && companion.cheerTimer < CHEER_DURATION - 0.1) {
          companion.vz = 340;
          companion.isGrounded = false;
          companion.squashY = 1.15;
          spawnDust(companion.x, companion.y + 16, 2);
        } else if (!state.isGrounded && state.z > 24 && Math.random() < 0.08) {
          companion.vz = JUMP_VELOCITY * 0.88;
          companion.isGrounded = false;
          companion.squashY = 1.15;
        }
        companion.squashY += (1 - companion.squashY) * (1 - Math.exp(-14 * dt));

        // Continuous floating hearts while cheering (fewer, all red)
        if (state.cheerTimer > 0 || companion.cheerTimer > 0) {
          heartSpawnTimer -= dt;
          if (heartSpawnTimer <= 0) {
            heartSpawnTimer = 0.45;
            spawnHearts(
              (state.x + companion.x) / 2 + (Math.random() - 0.5) * 36,
              Math.min(state.y, companion.y) - 48,
              1
            );
          }
        }

        // Auto-close hint/box dialog if far from everything
        if (callbacks.isDialogOpen && callbacks.isDialogOpen()) {
          const target = findClosestInteractTarget();
          const nearAnything = target && target.dist <= 180;
          if (!nearAnything && cdist > 180 && !document.querySelector(".inventory-container .button-icon.active")) {
            callbacks.onCloseDialogIfOpen();
          }
        }

        for (let i = hearts.length - 1; i >= 0; i--) {
          const h = hearts[i];
          h.life += dt;
          if (h.life >= h.maxLife) {
            hearts.splice(i, 1);
            continue;
          }
          h.y -= h.vy * dt;
        }

        // Companion idle / running commentary
        if (companion.sayTimer > 0) companion.sayTimer = Math.max(0, companion.sayTimer - dt);
        if (companion.talkCooldown > 0) companion.talkCooldown = Math.max(0, companion.talkCooldown - dt);

        if (state.cheerTimer > 0 || companion.cheerTimer > 0) {
          state.idleTime = 0;
        } else if (!isMoving) {
          state.idleTime += dt;
          state.runTalkTimer = 0;
          if (state.idleTime > 5 && companion.talkCooldown <= 0) {
            companionSay(pick(COMPANION_LINES.idle), 3.0);
            state.idleTime = 0;
          }
        } else {
          state.idleTime = 0;
          if (isRunning) {
            state.runTalkTimer += dt;
            if (state.runTalkTimer > 1.8 && companion.talkCooldown <= 0) {
              companionSay(pick(COMPANION_LINES.running), 2.5);
              state.runTalkTimer = 0;
            }
          }
        }

        for (let i = dustPuffs.length - 1; i >= 0; i--) {
          const p = dustPuffs[i];
          p.life += dt;
          if (p.life >= p.maxLife) {
            dustPuffs.splice(i, 1);
            continue;
          }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
        }

        const camSmooth = 1 - Math.exp(-8 * dt);
        state.camX += (state.x - state.camX) * camSmooth;
        state.camY += (state.y - state.camY) * camSmooth;

        // Smoothly fade EACH connected building roof & lower ALL its walls together
        const roofMargin = 72;
        const fadeStep = 1 - Math.exp(-8 * dt);
        for (const room of runtime.rooms) {
          let nearOrInside = false;
          const parts = room.subRooms && room.subRooms.length > 0 ? room.subRooms : [room];
          for (const part of parts) {
            if (
              state.x >= part.minX - roofMargin &&
              state.x <= part.maxX + roofMargin &&
              state.y >= part.minY - roofMargin &&
              state.y <= part.maxY + roofMargin
            ) {
              nearOrInside = true;
              break;
            }
          }
          const targetAlpha = nearOrInside ? 0 : 1;
          room.alpha += (targetAlpha - room.alpha) * fadeStep;
        }
      }
    }

    // Outer void backdrop beyond the cliff border (only inside cliffBounds is playable map!)
    const mapBounds = runtime.cliffCache && runtime.cliffCache.bounds;
    ctx.fillStyle = mapBounds ? THEME.bgVoid : THEME.bg;
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(activeZoom(), activeZoom());
    ctx.translate(-activeCamX(), -activeCamY());

    // Playable blush ground clipped cleanly to the outer edge of the cliffs
    if (mapBounds) {
      ctx.fillStyle = THEME.bg;
      ctx.fillRect(mapBounds.x, mapBounds.y, mapBounds.w, mapBounds.h);
    }

    // Brand-matched 2.5D wall, cement block, and elevated cliff colors (from :root CSS variables)
    const BASE_WALL_HEIGHT = 28;
    const TALL_WALL_HEIGHT = 64;
    const WALL_TOP_COLOR = THEME.cream;
    const WALL_FRONT_COLOR = THEME.wallFront;
    const BLOCK_TOP_COLOR = THEME.concrete;
    const BLOCK_FRONT_COLOR = THEME.concreteDark;
    const CEMENT_SPECK_LIGHT = "rgba(250, 232, 236, 0.35)";
    const CEMENT_SPECK_DARK = "rgba(102, 74, 82, 0.25)";

    // Compute visible world viewport bounds for fast off-screen culling
    const curZoom = activeZoom();
    const curCamX = activeCamX();
    const curCamY = activeCamY();
    const viewPad = 140;
    const viewMinX = curCamX - width / (2 * curZoom) - viewPad;
    const viewMaxX = curCamX + width / (2 * curZoom) + viewPad;
    const viewMinY = curCamY - height / (2 * curZoom) - viewPad;
    const viewMaxY = curCamY + height / (2 * curZoom) + viewPad;
    const isRectVisible = (x, y, w, h) =>
      x + w >= viewMinX && x <= viewMaxX && y + h >= viewMinY && y <= viewMaxY;

    // Elevated ground / cliff plateaus (cached & culled for locked 60+ FPS on low-end devices!)
    const drawCliffsPass = (targetActor = null) => {
      if (runtime.cliffs.length === 0) return;
      const topElev = CLIFF_HEIGHT;
      const cache = runtime.cliffCache;

      const actorOverlapsInFront = (cl, actor) =>
        cl.y + cl.h > actor.y + 22 &&
        cl.y - topElev < actor.y + 24 &&
        cl.x < actor.x + 36 &&
        cl.x + cl.w > actor.x - 36;

      let frontCliffs = null;
      if (targetActor) {
        if (isEditing()) return;
        frontCliffs = runtime.cliffs.filter((cl) => actorOverlapsInFront(cl, targetActor));
        if (frontCliffs.length === 0) return;
        ctx.save();
        ctx.beginPath();
        for (const cl of frontCliffs) {
          ctx.rect(cl.x, cl.y - topElev, cl.w, cl.h + topElev);
        }
        ctx.clip("nonzero");
      }

      // Always draw the full merged cliff union inside the foreground clip region
      // so adjacent cliff tops always cleanly cover internal rock faces (zero z-fighting!)
      const drawListCliffs = runtime.cliffs;

      if (!targetActor) {
        // Soft cast shadow at the base of visible cliffs (single unified pass)
        ctx.fillStyle = "rgba(122, 24, 46, 0.14)";
        ctx.beginPath();
        for (const cl of drawListCliffs) {
          if (!isRectVisible(cl.x, cl.y + cl.h - 2, cl.w, 12)) continue;
          ctx.rect(cl.x, cl.y + cl.h - 2, cl.w, 12);
        }
        ctx.fill("nonzero");
      }

      // Lower lighter-concrete cliff face
      ctx.fillStyle = BLOCK_FRONT_COLOR;
      ctx.beginPath();
      for (const cl of drawListCliffs) {
        if (!isRectVisible(cl.x, cl.y + cl.h - topElev, cl.w, CLIFF_HEIGHT)) continue;
        ctx.rect(cl.x, cl.y + cl.h - topElev, cl.w, CLIFF_HEIGHT);
      }
      ctx.fill("nonzero");

      // Mid concrete-toned cliff band
      ctx.fillStyle = "#B8A0A6";
      ctx.beginPath();
      for (const cl of drawListCliffs) {
        if (!isRectVisible(cl.x, cl.y + cl.h - topElev, cl.w, CLIFF_HEIGHT * 0.55)) continue;
        ctx.rect(cl.x, cl.y + cl.h - topElev, cl.w, CLIFF_HEIGHT * 0.55);
      }
      ctx.fill("nonzero");

      // Precomputed world-space rock speckles drawn in ONLY 2 batched fill calls!
      if (cache.lightSpeckles.length > 0) {
        ctx.fillStyle = "rgba(250, 232, 236, 0.28)";
        ctx.beginPath();
        for (const sp of cache.lightSpeckles) {
          if (!isRectVisible(sp.x, sp.y, sp.w, sp.h)) continue;
          ctx.rect(sp.x, sp.y, sp.w, sp.h);
        }
        ctx.fill();
      }
      if (cache.darkSpeckles.length > 0) {
        ctx.fillStyle = "rgba(102, 74, 82, 0.18)";
        ctx.beginPath();
        for (const sp of cache.darkSpeckles) {
          if (!isRectVisible(sp.x, sp.y, sp.w, sp.h)) continue;
          ctx.rect(sp.x, sp.y, sp.w, sp.h);
        }
        ctx.fill();
      }

      // Seamless merged flat elevated ground top surface (matches background ground color)
      ctx.fillStyle = "#F6D1D8";
      ctx.beginPath();
      for (const cl of drawListCliffs) {
        if (!isRectVisible(cl.x, cl.y - topElev, cl.w, cl.h)) continue;
        ctx.rect(cl.x, cl.y - topElev, cl.w, cl.h);
      }
      ctx.fill("nonzero");

      // Precomputed INNER-only perimeter border (ZERO per-frame Set/string allocation!)
      if (cache.borderRects.length > 0) {
        ctx.fillStyle = BLOCK_TOP_COLOR;
        ctx.beginPath();
        for (const br of cache.borderRects) {
          if (!isRectVisible(br.x, br.y, br.w, br.h)) continue;
          ctx.rect(br.x, br.y, br.w, br.h);
        }
        ctx.fill("nonzero");
      }

      if (targetActor) ctx.restore();
    };

    // Animated rounded-corner brand-colored ponds / lakes (smooth outer + reverse inner radius!)
    if (runtime.ponds.length > 0) {
      const pCache = runtime.pondCache;

      const tracePondFillets = (pad, radius) => {
        const R = Math.max(4, radius);
        for (const f of pCache.fillets) {
          if (!isRectVisible(f.x - R - pad, f.y - R - pad, (R + pad) * 2, (R + pad) * 2)) continue;
          // Shift fillet inward/outward cleanly per concentric layer
          if (f.kind === "nw") {
            const vx = f.x + pad;
            const vy = f.y + pad;
            ctx.moveTo(vx, vy);
            ctx.lineTo(vx + R, vy);
            ctx.arc(vx + R, vy + R, R, -Math.PI / 2, Math.PI, true);
            ctx.closePath();
          } else if (f.kind === "ne") {
            const vx = f.x - pad;
            const vy = f.y + pad;
            ctx.moveTo(vx, vy);
            ctx.lineTo(vx - R, vy);
            ctx.arc(vx - R, vy + R, R, -Math.PI / 2, 0, false);
            ctx.closePath();
          } else if (f.kind === "sw") {
            const vx = f.x + pad;
            const vy = f.y - pad;
            ctx.moveTo(vx, vy);
            ctx.lineTo(vx + R, vy);
            ctx.arc(vx + R, vy - R, R, Math.PI / 2, Math.PI, false);
            ctx.closePath();
          } else if (f.kind === "se") {
            const vx = f.x - pad;
            const vy = f.y - pad;
            ctx.moveTo(vx, vy);
            ctx.lineTo(vx - R, vy);
            ctx.arc(vx - R, vy - R, R, Math.PI / 2, 0, true);
            ctx.closePath();
          }
        }
      };

      const tracePonds = (pad, radius) => {
        ctx.beginPath();
        for (const p of runtime.ponds) {
          if (!isRectVisible(p.x - pad, p.y - pad, p.w + pad * 2, p.h + pad * 2)) continue;
          const pw = p.w + pad * 2;
          const ph = p.h + pad * 2;
          const r = Math.min(radius, pw * 0.48, ph * 0.48);
          ctx.roundRect(p.x - pad, p.y - pad, pw, ph, r);
        }
        tracePondFillets(pad, 24);
      };

      // Layer 1: soft lighter blush shore bank rim
      tracePonds(8, 36);
      ctx.fillStyle = THEME.pondBank;
      ctx.fill("nonzero");

      // Layer 2: shallow rosy water edge
      tracePonds(1, 30);
      ctx.fillStyle = THEME.pondShallow;
      ctx.fill("nonzero");

      // Layer 3: lighter serene dusty-rose lake water body
      tracePonds(-5, 24);
      ctx.fillStyle = THEME.pondWater;
      ctx.fill("nonzero");

      // Animated expanding cream ripples ONLY (clipped inside the water body)
      ctx.save();
      tracePonds(-7, 22);
      ctx.clip("nonzero");

      const t = promptPhase;
      ctx.strokeStyle = "rgba(250, 232, 236, 0.55)";
      ctx.lineWidth = 2;
      for (const rp of pCache.ripples) {
        if (!isRectVisible(rp.x - rp.maxR, rp.y - rp.maxR, rp.maxR * 2, rp.maxR * 2)) continue;
        const cycle = (t * rp.speed + rp.phase) % 1;
        const rx = 3 + cycle * rp.maxR;
        const ry = rx * 0.56;
        ctx.globalAlpha = (1 - cycle) * 0.65;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    }

    // Thin flat floor-tile pressure plates (subtle tile that changes color when stepped on!)
    if (runtime.plates.length > 0) {
      for (const pl of runtime.plates) {
        if (!isRectVisible(pl.x - 4, pl.y - 4, pl.w + 8, pl.h + 8)) continue;
        // Thin flat outer rim
        ctx.fillStyle = pl.pressed ? THEME.yellowDark : THEME.concrete;
        ctx.beginPath();
        ctx.roundRect(pl.x, pl.y, pl.w, pl.h, 6);
        ctx.fill();

        // Flush inner tile face (cream/blush idle -> bright glowing yellow when occupied!)
        ctx.fillStyle = pl.pressed ? THEME.yellow : THEME.cream;
        ctx.beginPath();
        ctx.roundRect(pl.x + 4, pl.y + 4, pl.w - 8, pl.h - 8, 4);
        ctx.fill();

        // Subtle inner cross/diamond inlay so it reads clearly as a pressure tile
        ctx.fillStyle = pl.pressed ? THEME.white : THEME.wallFront;
        ctx.globalAlpha = 0.45;
        ctx.beginPath();
        ctx.roundRect(pl.x + pl.w * 0.3, pl.y + pl.h * 0.3, pl.w * 0.4, pl.h * 0.4, 3);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    // Placed lily pads floating smoothly on the pond (walkable!)
    const drawLilyPad = (lx, ly, scale = 1, alpha = 1) => {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.scale(scale, scale);
      ctx.globalAlpha = alpha;
      // Soft water shadow underneath pad
      ctx.fillStyle = "rgba(122, 24, 46, 0.14)";
      ctx.beginPath();
      ctx.ellipse(0, 4, 28, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      // Cream notched pad
      ctx.fillStyle = THEME.cream;
      ctx.strokeStyle = THEME.concrete;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, 27, 21, 0, 0.25, Math.PI * 2 - 0.25);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Tiny brand-red lotus blossom + yellow center
      ctx.fillStyle = THEME.red;
      ctx.beginPath();
      ctx.arc(-6, -5, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = THEME.yellow;
      ctx.beginPath();
      ctx.arc(-6, -5, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    if (runtime.placedLilies.length > 0) {
      for (const l of runtime.placedLilies) {
        if (l.pop > 0) l.pop = Math.max(0, l.pop - 0.08);
        const bob = Math.sin(promptPhase * 2.4 + l.x * 0.05) * 1.8;
        drawLilyPad(l.x, l.y + bob, 1 + l.pop * 0.18, 1);
      }
    }

    // Translucent placement preview when carrying a lily pad near the pond
    if (!isEditing() && state.carryingLily) {
      const spot = getLilyPlacePoint();
      if (isPointInPond(spot.x, spot.y)) {
        drawLilyPad(spot.x, spot.y, 0.96, 0.55);
      }
    }

    // Base cliff pass (behind entities so north cliffs behind characters stay perfect)
    drawCliffsPass(null);

    // Compute each wall/block's own height from the closed room(s) it borders
    const getWallHeight = (rect) => {
      if (isEditing() || runtime.rooms.length === 0) return BASE_WALL_HEIGHT;
      let maxRoomAlpha = 0;
      let touchesRoom = false;
      const pad = 28;
      for (const room of runtime.rooms) {
        if (
          rect.x + rect.w >= room.minX - pad &&
          rect.x <= room.maxX + pad &&
          rect.y + rect.h >= room.minY - pad &&
          rect.y <= room.maxY + pad
        ) {
          touchesRoom = true;
          if (room.alpha > maxRoomAlpha) maxRoomAlpha = room.alpha;
        }
      }
      if (!touchesRoom) return BASE_WALL_HEIGHT;
      return BASE_WALL_HEIGHT + maxRoomAlpha * (TALL_WALL_HEIGHT - BASE_WALL_HEIGHT);
    };

    const intactBlocks = runtime.blocks
      .filter((b) => !b.broken)
      .map((b) => ({ ...b, isBlock: true, wh: getWallHeight(b) }));
    const allWallRects = [
      ...runtime.walls.map((w) => ({ ...w, isBlock: false, wh: getWallHeight(w) })),
      ...intactBlocks,
    ].sort((a, b) => a.y + a.h - (b.y + b.h));

    // Deterministic cement speckle helper (stays completely still, never flickers)
    const drawCementSpeckles = (x, y, w, h, seed) => {
      const count = Math.max(4, Math.min(28, Math.floor((w * h) / 380)));
      for (let i = 0; i < count; i++) {
        const s1 = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453;
        const s2 = Math.sin(seed * 45.164 + i * 19.19) * 24634.6345;
        const rx = s1 - Math.floor(s1);
        const ry = s2 - Math.floor(s2);
        const px = x + 4 + rx * Math.max(1, w - 8);
        const py = y + 3 + ry * Math.max(1, h - 6);
        const r = 1.4 + (i % 3) * 0.7;
        ctx.fillStyle = i % 2 === 0 ? CEMENT_SPECK_DARK : CEMENT_SPECK_LIGHT;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    // Render a batch of walls/blocks back-to-front by base Y (y + h)
    // Merging each pass into a single Path with nonzero fill ensures connected
    // walls (vertical + horizontal) blend as 1 seamless solid object with ZERO
    // overlapping corner seams or double-alpha artifacts!
    const drawMergedWallBatch = (rects) => {
      if (rects.length === 0) return;

      // Soft Fade effect ONLY when the specific wall is tall (> 34px); short walls stay crisp & solid
      let fadeBatch = false;
      if (!isEditing()) {
        for (const w of rects) {
          if (
            w.wh > 34 &&
            w.y + w.h > state.y + 16 &&
            state.x + 22 > w.x &&
            state.x - 22 < w.x + w.w &&
            state.y - 36 < w.y + w.h &&
            state.y + 18 > w.y - w.wh
          ) {
            fadeBatch = true;
            break;
          }
        }
      }

      ctx.save();
      if (fadeBatch) ctx.globalAlpha = 0.42;

      // Draw back-to-front in same-type runs using each wall's own height (w.wh)
      // Each run uses a single combined path fill so overlapping corners never double-blend!
      let i = 0;
      while (i < rects.length) {
        const isBlockRun = rects[i].isBlock;
        let j = i + 1;
        while (
          j < rects.length &&
          rects[j].isBlock === isBlockRun &&
          rects[j].y + rects[j].h === rects[i].y + rects[i].h
        ) {
          j++;
        }

        if (!isBlockRun) {
          ctx.fillStyle = WALL_FRONT_COLOR;
          ctx.beginPath();
          for (let k = i; k < j; k++) {
            const w = rects[k];
            ctx.rect(w.x, w.y + w.h - w.wh, w.w, w.wh);
          }
          ctx.fill("nonzero");

          ctx.fillStyle = WALL_TOP_COLOR;
          ctx.beginPath();
          for (let k = i; k < j; k++) {
            const w = rects[k];
            ctx.rect(w.x, w.y - w.wh, w.w, w.h);
          }
          ctx.fill("nonzero");
        } else {
          ctx.fillStyle = BLOCK_FRONT_COLOR;
          ctx.beginPath();
          for (let k = i; k < j; k++) {
            const b = rects[k];
            ctx.rect(b.x, b.y + b.h - b.wh, b.w, b.wh);
          }
          ctx.fill("nonzero");
          for (let k = i; k < j; k++) {
            const b = rects[k];
            const seed = b.x * 0.13 + b.y * 0.37 + b.w * 0.07;
            drawCementSpeckles(b.x, b.y + b.h - b.wh, b.w, b.wh, seed + 7.1);
          }

          ctx.fillStyle = BLOCK_TOP_COLOR;
          ctx.beginPath();
          for (let k = i; k < j; k++) {
            const b = rects[k];
            ctx.rect(b.x, b.y - b.wh, b.w, b.h);
          }
          ctx.fill("nonzero");
          for (let k = i; k < j; k++) {
            const b = rects[k];
            const seed = b.x * 0.13 + b.y * 0.37 + b.w * 0.07;
            drawCementSpeckles(b.x, b.y - b.wh, b.w, b.h, seed);
          }
        }

        i = j;
      }

      ctx.restore();
    };

    const drawRibbonBarrier = (r) => {
      const horizontal = r.w >= r.h;
      const sway = Math.sin(promptPhase * 3.2 + r.x * 0.02 + r.y * 0.02) * 3.5;

      // Detect if either end is beside a wall or unbroken concrete block so we can
      // tie the ribbon straight to the wall instead of drawing a pole!
      const isNearWall = (px, py) => {
        const pad = 16;
        for (const w of runtime.walls) {
          if (px >= w.x - pad && px <= w.x + w.w + pad && py >= w.y - pad && py <= w.y + w.h + pad) {
            return true;
          }
        }
        for (const b of runtime.blocks) {
          if (b.broken) continue;
          if (px >= b.x - pad && px <= b.x + b.w + pad && py >= b.y - pad && py <= b.y + b.h + pad) {
            return true;
          }
        }
        return false;
      };

      const rawX1 = horizontal ? r.x : r.x + r.w / 2;
      const rawY1 = horizontal ? r.y + r.h / 2 : r.y;
      const rawX2 = horizontal ? r.x + r.w : r.x + r.w / 2;
      const rawY2 = horizontal ? r.y + r.h / 2 : r.y + r.h;

      const wallEnd1 = isNearWall(rawX1, rawY1);
      const wallEnd2 = isNearWall(rawX2, rawY2);

      const x1 = horizontal ? (wallEnd1 ? r.x : r.x + 8) : r.x + r.w / 2;
      const y1 = horizontal ? r.y + r.h / 2 : (wallEnd1 ? r.y : r.y + 8);
      const x2 = horizontal ? (wallEnd2 ? r.x + r.w : r.x + r.w - 8) : r.x + r.w / 2;
      const y2 = horizontal ? r.y + r.h / 2 : (wallEnd2 ? r.y + r.h : r.y + r.h - 8);

      const midX = (x1 + x2) / 2;
      const midY = (y1 + y2) / 2;

      // Soft floating shadow underneath the ribbon rope
      ctx.save();
      ctx.strokeStyle = "rgba(209, 25, 62, 0.14)";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x1, y1 + 10);
      ctx.quadraticCurveTo(midX, midY + 12 + sway * 0.4, x2, y2 + 10);
      ctx.stroke();

      // Floating red silk string/rope
      const liftY = -12;
      ctx.strokeStyle = "#B51435";
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.moveTo(x1, y1 + liftY + 2);
      ctx.quadraticCurveTo(midX, midY + liftY + 7 + sway, x2, y2 + liftY + 2);
      ctx.stroke();

      ctx.strokeStyle = "#D1193E";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(x1, y1 + liftY);
      ctx.quadraticCurveTo(midX, midY + liftY + 5 + sway, x2, y2 + liftY);
      ctx.stroke();

      // Subtle glossy highlight along the floating silk string
      ctx.strokeStyle = "#FAE8EC";
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x1, y1 + liftY - 1);
      ctx.quadraticCurveTo(midX, midY + liftY + 4 + sway, x2, y2 + liftY - 1);
      ctx.stroke();
      ctx.restore();

      // Two brand-matched stanchion posts ONLY for ends not attached to a wall
      const drawPost = (px, py) => {
        ctx.fillStyle = "rgba(209, 25, 62, 0.16)";
        ctx.beginPath();
        ctx.ellipse(px, py + 6, 8, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = WALL_FRONT_COLOR;
        ctx.beginPath();
        ctx.roundRect(px - 4.5, py - 22, 9, 28, 4);
        ctx.fill();
        ctx.fillStyle = "#FFC756";
        ctx.beginPath();
        ctx.arc(px, py - 23, 5.5, 0, Math.PI * 2);
        ctx.fill();
      };
      if (!wallEnd1) drawPost(x1, y1);
      if (!wallEnd2) drawPost(x2, y2);

      // Floating red bow tied at the center of the swaying string
      drawRedRibbon(midX, midY + liftY + 3 + sway * 0.55, 0.9, sway * 0.03);
    };

    // Subtle dust & tool burst puffs
    for (const p of dustPuffs) {
      const t = p.life / p.maxLife;
      ctx.save();
      ctx.globalAlpha = Math.max(0, (1 - t) * (p.color ? 0.9 : 0.65));
      ctx.fillStyle = p.color || "#FFFFFF";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (0.65 + t * 0.65), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Unified seamless flashlight glow (circle + cone merged, soft gradient edges, drawn UNDER characters!)
    if (!isEditing() && state.flashlightOn) {
      const cw = canvas.width;
      const ch = canvas.height;
      if (lightCanvas.width !== cw || lightCanvas.height !== ch) {
        lightCanvas.width = cw;
        lightCanvas.height = ch;
      }

      const z = activeZoom();
      const px = ((state.x - activeCamX()) * z + width / 2) * dpr;
      const py = ((state.y - 8 - activeCamY()) * z + height / 2) * dpr;
      const haloR = 54 * z * dpr;
      const coneLen = 300 * z * dpr;
      const halfSpread = 0.36;
      const angle = state.facingAngle;

      lightCtx.setTransform(1, 0, 0, 1, 0, 0);
      lightCtx.clearRect(0, 0, cw, ch);

      // Soft blur gives the cone's side edges the exact same gradient transition as the circle
      lightCtx.filter = `blur(${Math.max(4, Math.round(16 * z * dpr))}px)`;
      lightCtx.fillStyle = "#FFF4CC";
      lightCtx.beginPath();
      // Single merged path: personal circle + overlapping cone triangle (no seam!)
      lightCtx.arc(px, py, haloR, 0, Math.PI * 2);
      lightCtx.moveTo(px, py);
      lightCtx.arc(px, py, coneLen, angle - halfSpread, angle + halfSpread);
      lightCtx.closePath();
      lightCtx.fill();
      lightCtx.filter = "none";

      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 0.55;
      ctx.drawImage(lightCanvas, 0, 0);
      ctx.restore();
    }

    const drawDoor = (d) => {
      const dh = getWallHeight(d);
      const horizontal = d.w >= d.h;
      const open = d.locked ? 0 : Math.max(0, Math.min(1, d.openAmt || 0));

      // Wall-colored Sliding Door: slides open cleanly from ONE side (controlled by pressure plates!)
      if (d.sliding) {
        ctx.save();
        if (horizontal) {
          const panelW = Math.max(0, d.w * (1 - open));
          if (panelW > 0.5) {
            ctx.fillStyle = WALL_FRONT_COLOR;
            ctx.fillRect(d.x + d.w - panelW, d.y + d.h - dh, panelW, dh);
            ctx.fillStyle = WALL_TOP_COLOR;
            ctx.fillRect(d.x + d.w - panelW, d.y - dh, panelW, d.h);
            // Subtle vertical seam line so player notices it can slide!
            ctx.fillStyle = "rgba(122, 24, 46, 0.2)";
            ctx.fillRect(d.x + d.w - panelW, d.y + d.h - dh, 2.5, dh);
          }
        } else {
          const panelH = Math.max(0, d.h * (1 - open));
          if (panelH > 0.5) {
            ctx.fillStyle = WALL_FRONT_COLOR;
            ctx.fillRect(d.x, d.y + d.h - dh, d.w, dh);
            ctx.fillStyle = WALL_TOP_COLOR;
            ctx.fillRect(d.x, d.y + d.h - panelH - dh, d.w, panelH);
          }
        }
        ctx.restore();
        return;
      }

      const panelColor = d.locked ? THEME.yellow : THEME.red;
      const frameColor = d.locked ? THEME.yellowDeep : THEME.redDark;

      ctx.save();
      if (horizontal) {
        const frameW = Math.min(7, Math.max(4, d.w * 0.14));
        const innerW = Math.max(2, d.w - frameW * 2);
        const halfW = innerW / 2;
        const slide = open * Math.max(0, halfW - 2);
        const panelW = Math.max(0, halfW - slide);

        // Soft doorway floor shadow when open
        if (open > 0.05) {
          ctx.fillStyle = "rgba(122, 24, 46, 0.12)";
          ctx.fillRect(d.x + frameW, d.y + 2, innerW, d.h - 2);
        }

        // Left & right sliding double-door panels
        if (panelW > 0.5) {
          // Left panel
          ctx.fillStyle = panelColor;
          ctx.fillRect(d.x + frameW, d.y + d.h - dh, panelW, dh);
          ctx.fillRect(d.x + frameW, d.y - dh, panelW, d.h);
          // Right panel
          ctx.fillRect(d.x + d.w - frameW - panelW, d.y + d.h - dh, panelW, dh);
          ctx.fillRect(d.x + d.w - frameW - panelW, d.y - dh, panelW, d.h);

          // Knobs or keyhole near the meeting center
          if (panelW > 7) {
            if (d.locked) {
              ctx.fillStyle = THEME.ink;
              const kx = d.x + d.w / 2;
              const ky = d.y + d.h - dh * 0.52;
              ctx.beginPath();
              ctx.arc(kx, ky, 3.6, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillRect(kx - 1.5, ky + 1, 3, 6);
            } else {
              ctx.fillStyle = THEME.yellow;
              const knobY = d.y + d.h - dh * 0.48;
              ctx.beginPath();
              ctx.arc(d.x + frameW + panelW - 5, knobY, 2.8, 0, Math.PI * 2);
              ctx.arc(d.x + d.w - frameW - panelW + 5, knobY, 2.8, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        // Center seam line when mostly closed
        if (open < 0.12 && !d.locked) {
          ctx.fillStyle = frameColor;
          ctx.fillRect(d.x + d.w / 2 - 1, d.y + d.h - dh, 2, dh);
        }

        // Side frame posts (always visible)
        ctx.fillStyle = frameColor;
        ctx.fillRect(d.x, d.y + d.h - dh, frameW, dh);
        ctx.fillRect(d.x + d.w - frameW, d.y + d.h - dh, frameW, dh);
        ctx.fillStyle = panelColor;
        ctx.fillRect(d.x, d.y - dh, frameW, d.h);
        ctx.fillRect(d.x + d.w - frameW, d.y - dh, frameW, d.h);
      } else {
        const frameH = Math.min(7, Math.max(4, d.h * 0.14));
        const innerH = Math.max(2, d.h - frameH * 2);
        const halfH = innerH / 2;
        const slide = open * Math.max(0, halfH - 2);
        const panelH = Math.max(0, halfH - slide);

        if (open > 0.05) {
          ctx.fillStyle = "rgba(122, 24, 46, 0.12)";
          ctx.fillRect(d.x + 2, d.y + frameH, d.w - 2, innerH);
        }

        if (panelH > 0.5) {
          // Top panel
          ctx.fillStyle = frameColor;
          ctx.fillRect(d.x, d.y + frameH + panelH - dh, d.w, dh);
          ctx.fillStyle = panelColor;
          ctx.fillRect(d.x, d.y + frameH - dh, d.w, panelH);
          // Bottom panel
          ctx.fillStyle = frameColor;
          ctx.fillRect(d.x, d.y + d.h - frameH - dh, d.w, dh);
          ctx.fillStyle = panelColor;
          ctx.fillRect(d.x, d.y + d.h - frameH - panelH - dh, d.w, panelH);
        }

        // Top & bottom frame posts
        ctx.fillStyle = frameColor;
        ctx.fillRect(d.x, d.y + frameH - dh, d.w, dh);
        ctx.fillRect(d.x, d.y + d.h - dh, d.w, dh);
        ctx.fillStyle = panelColor;
        ctx.fillRect(d.x, d.y - dh, d.w, frameH);
        ctx.fillRect(d.x, d.y + d.h - frameH - dh, d.w, frameH);
      }
      ctx.restore();
    };

    // Draw ALL wall/block ground shadows in one single unified path BEFORE depth-sorted entities
    // so corners between horizontal & vertical walls NEVER overlap into darker squares!
    if (allWallRects.length > 0) {
      ctx.fillStyle = "rgba(209, 25, 62, 0.12)";
      ctx.beginPath();
      for (const w of allWallRects) {
        ctx.rect(w.x, w.y + w.h - 2, w.w, 8);
      }
      ctx.fill("nonzero");
    }

    const drawFence = (f) => {
      const horizontal = f.w >= f.h;
      const postSpacing = 44;

      // Detect solid anchor (wall / cliff / block / door) vs another fence corner
      const isTouchingSolid = (px, py) => {
        const pad = 16;
        const checkList = (arr) => {
          for (const o of arr) {
            if (o === f) continue;
            if (px >= o.x - pad && px <= o.x + o.w + pad && py >= o.y - pad && py <= o.y + o.h + pad) {
              return true;
            }
          }
          return false;
        };
        return (
          checkList(runtime.walls) ||
          checkList(runtime.cliffs) ||
          checkList(runtime.blocks.filter((b) => !b.broken)) ||
          checkList(runtime.doors)
        );
      };

      const isTouchingFence = (px, py) => {
        const pad = 16;
        for (const o of runtime.fences) {
          if (o === f) continue;
          if (px >= o.x - pad && px <= o.x + o.w + pad && py >= o.y - pad && py <= o.y + o.h + pad) {
            return true;
          }
        }
        return false;
      };

      // Ribbon pole material: THEME.wallFront posts + THEME.yellow finials!
      const drawPost = (px, py) => {
        ctx.fillStyle = "rgba(209, 25, 62, 0.16)";
        ctx.beginPath();
        ctx.ellipse(px, py + 6, 8, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = WALL_FRONT_COLOR;
        ctx.beginPath();
        ctx.roundRect(px - 4.5, py - 22, 9, 28, 4);
        ctx.fill();
        ctx.fillStyle = THEME.yellow;
        ctx.beginPath();
        ctx.arc(px, py - 23, 5.5, 0, Math.PI * 2);
        ctx.fill();
      };

      if (horizontal) {
        const cy = f.y + f.h / 2;
        const solidL = isTouchingSolid(f.x, cy);
        const solidR = isTouchingSolid(f.x + f.w, cy);
        const fenceL = isTouchingFence(f.x, cy);
        const fenceR = isTouchingFence(f.x + f.w, cy);
        // Center pole right on a perpendicular 20px fence junction when touching a fence!
        const x1 = solidL ? f.x : fenceL ? f.x + 10 : f.x + 6;
        const x2 = solidR ? f.x + f.w : fenceR ? f.x + f.w - 10 : f.x + f.w - 6;
        const len = Math.max(8, x2 - x1);

        // Double horizontal rails
        ctx.fillStyle = WALL_FRONT_COLOR;
        ctx.beginPath();
        ctx.roundRect(x1, cy - 17, len, 6.5, 2.5);
        ctx.roundRect(x1, cy - 7, len, 6.5, 2.5);
        ctx.fill();

        ctx.fillStyle = THEME.cream;
        ctx.beginPath();
        ctx.roundRect(x1, cy - 19, len, 5, 2);
        ctx.roundRect(x1, cy - 9, len, 5, 2);
        ctx.fill();

        const count = Math.max(2, Math.round(len / postSpacing) + 1);
        for (let i = 0; i < count; i++) {
          // Skip end post ONLY when touching a solid wall/cliff/door; horizontal fence owns the single corner pole!
          if (i === 0 && solidL && !fenceL) continue;
          if (i === count - 1 && solidR && !fenceR) continue;
          const px = x1 + (i / (count - 1)) * len;
          drawPost(px, cy);
        }
      } else {
        const cx = f.x + f.w / 2;
        const solidT = isTouchingSolid(cx, f.y);
        const solidB = isTouchingSolid(cx, f.y + f.h);
        const fenceT = isTouchingFence(cx, f.y);
        const fenceB = isTouchingFence(cx, f.y + f.h);
        // Stop vertical rails cleanly right at the horizontal fence's pole (never poke above it!)
        const y1 = solidT ? f.y : fenceT ? f.y + 4 : f.y + 6;
        const y2 = solidB ? f.y + f.h : fenceB ? f.y + f.h - 4 : f.y + f.h - 6;
        const len = Math.max(8, y2 - y1);
        const count = Math.max(2, Math.round(len / postSpacing) + 1);

        // Interleave back-to-front so each rail sits ON TOP of the pole behind it!
        for (let i = 0; i < count; i++) {
          const py = y1 + (i / (count - 1)) * len;
          const skipPost =
            (i === 0 && (solidT || fenceT)) ||
            (i === count - 1 && (solidB || fenceB));

          if (!skipPost) {
            drawPost(cx, py);
          }

          if (i < count - 1) {
            const nextPy = y1 + ((i + 1) / (count - 1)) * len;
            // Keep each vertical rail starting cleanly below the upper pole's yellow cap!
            const segTop = i === 0 && fenceT ? py - 6 : py - 12;
            const segEnd = nextPy - 18;
            const segH = Math.max(4, segEnd - segTop);
            ctx.fillStyle = WALL_FRONT_COLOR;
            ctx.beginPath();
            ctx.roundRect(cx - 3.5, segTop + 2, 7, segH, 2.5);
            ctx.fill();

            ctx.fillStyle = THEME.cream;
            ctx.beginPath();
            ctx.roundRect(cx - 2.5, segTop, 5, segH, 2);
            ctx.fill();
          }
        }
      }
    };

    // Depth-sort ribbons, fences, doors, boxes, notes, crates, player, and companion by base Y,
    // flushing merged wall/block batches in the exact right Y order so walls COVER what's behind them!
    const drawList = [];
    for (const r of runtime.ribbons) {
      if (!r.cut) drawList.push({ y: r.y + r.h, type: "ribbon", obj: r });
    }
    for (const f of runtime.fences) {
      if (isRectVisible(f.x - 10, f.y - 30, f.w + 20, f.h + 40)) {
        // Sort fences slightly behind doors/gates on the same row so gates sit cleanly on top!
        drawList.push({ y: f.y + f.h - 2, type: "fence", obj: f });
      }
    }
    for (const d of runtime.doors) {
      const isOpening = (d.openAmt || 0) > 0.12;
      const isVertical = d.h > d.w;
      // Keep opening doors (and side/vertical doors) behind characters so players
      // never clip under a door post or panel when walking through!
      const sortY = isOpening ? -100000 : isVertical ? d.y + 1 : d.y + d.h;
      drawList.push({ y: sortY, type: "door", obj: d });
    }
    for (const lp of runtime.lilyPiles) {
      if (lp.pop > 0) lp.pop = Math.max(0, lp.pop - 0.08);
      drawList.push({ y: lp.y + 12, type: "lily_pile", obj: lp });
    }
    for (const tr of runtime.trees) {
      if (isRectVisible(tr.x - 64, tr.y - 130, 128, 150)) {
        drawList.push({ y: tr.y + 12, type: "tree", obj: tr });
      }
    }
    for (const b of runtime.boxes) drawList.push({ y: b.y + 12, type: "box", obj: b });
    for (const n of runtime.notes) drawList.push({ y: n.y + 10, type: "note", obj: n });
    for (const c of runtime.crates) drawList.push({ y: c.y + c.h, type: "crate", obj: c });
    drawList.push({ y: state.y + 16, type: "player" });
    drawList.push({ y: companion.y + 16, type: "companion" });
    drawList.sort((a, b) => a.y - b.y);

    let wallIdx = 0;
    const flushWallsUpTo = (maxY) => {
      const batch = [];
      while (wallIdx < allWallRects.length && allWallRects[wallIdx].y + allWallRects[wallIdx].h <= maxY) {
        batch.push(allWallRects[wallIdx]);
        wallIdx++;
      }
      if (batch.length > 0) drawMergedWallBatch(batch);
    };

    for (const entry of drawList) {
      flushWallsUpTo(entry.y);
      if (entry.type === "ribbon") {
        drawRibbonBarrier(entry.obj);
      } else if (entry.type === "fence") {
        drawFence(entry.obj);
      } else if (entry.type === "door") {
        drawDoor(entry.obj);
      } else if (entry.type === "box") {
        drawGiftBox(entry.obj);
      } else if (entry.type === "note") {
        drawNoteBox(entry.obj);
      } else if (entry.type === "crate") {
        const cr = entry.obj;
        ctx.fillStyle = "rgba(209, 25, 62, 0.14)";
        ctx.beginPath();
        ctx.roundRect(cr.x + 2, cr.y + 8, cr.w, cr.h, 8);
        ctx.fill();
        ctx.fillStyle = "#FFC756";
        ctx.beginPath();
        ctx.roundRect(cr.x, cr.y, cr.w, cr.h, 8);
        ctx.fill();
        ctx.fillStyle = "#FAE8EC";
        ctx.globalAlpha = 0.45;
        ctx.beginPath();
        ctx.roundRect(cr.x + 6, cr.y + 6, cr.w - 12, cr.h - 16, 4);
        ctx.fill();
        ctx.globalAlpha = 1;
      } else if (entry.type === "lily_pile") {
        const lp = entry.obj;
        const shown = Math.max(0, lp.remaining);
        if (shown > 0) {
          for (let s = 0; s < Math.min(4, shown); s++) {
            drawLilyPad(lp.x, lp.y + 8 - s * 6, 0.92 + lp.pop * 0.12, 1);
          }
        } else {
          // Subtle empty pile outline on the ground
          ctx.save();
          ctx.strokeStyle = THEME.concrete;
          ctx.lineWidth = 2;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.ellipse(lp.x, lp.y + 6, 22, 15, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
        if (isEditing()) {
          ctx.save();
          ctx.fillStyle = "rgba(43, 22, 31, 0.85)";
          ctx.font = "700 12px 'Patrick Hand', cursive";
          ctx.textAlign = "center";
          ctx.textBaseline = "bottom";
          ctx.fillText(`lily x${shown}`, lp.x, lp.y - 30);
          ctx.restore();
        }
      } else if (entry.type === "tree") {
        const tr = entry.obj;
        const sway = Math.sin(promptPhase * 1.4 + tr.x * 0.03) * 2.5;
        const tx = tr.x;
        const ty = tr.y;

        // Subtle flat ground shadow
        ctx.fillStyle = "rgba(122, 24, 46, 0.14)";
        ctx.beginPath();
        ctx.ellipse(tx, ty + 14, 72, 20, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.globalAlpha = 1;
        // Scale the entire storybook tree bigger & taller around its trunk base (no fade behind!)
        ctx.translate(tx, ty);
        ctx.scale(1.65, 1.85);

        const fillPuff = (x, y, r) => {
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        };

        // 1. Back lower foliage cloud (solid individual circles — zero triangle cutouts!)
        ctx.fillStyle = THEME.concrete;
        const backPuffs = [
          [-48, -74, 24],
          [-28, -64, 22],
          [26, -66, 24],
          [44, -68, 22],
          [52, -84, 20],
          [-42, -108, 20],
          [-18, -120, 22],
          [4, -124, 22],
          [26, -118, 22],
          [44, -104, 20],
        ];
        for (const [bx, by, br] of backPuffs) {
          fillPuff(bx + sway * 0.7, by, br);
        }

        // 2. Solid 100% opaque branching trunk (Y-split into 3 limbs reaching right into the canopy)
        ctx.fillStyle = THEME.concreteDark;
        ctx.beginPath();
        ctx.roundRect(-10, -56, 20, 66, 6);
        ctx.fill();
        ctx.lineCap = "round";
        ctx.strokeStyle = THEME.concreteDark;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(-2, -42);
        ctx.lineTo(-34 + sway * 0.35, -76);
        ctx.stroke();
        ctx.lineWidth = 11;
        ctx.beginPath();
        ctx.moveTo(0, -44);
        ctx.lineTo(-4 + sway * 0.45, -88);
        ctx.stroke();
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(2, -44);
        ctx.lineTo(38 + sway * 0.35, -78);
        ctx.stroke();

        // 3. Bigger front puffy white/cream foliage crown (covers back cloud cleanly, zero triangle mask!)
        ctx.fillStyle = THEME.cream;
        const frontPuffs = [
          [-50, -90, 27],
          [-34, -108, 26],
          [-14, -122, 29],
          [8, -122, 28],
          [28, -114, 28],
          [46, -98, 26],
          [50, -86, 24],
          [-30, -84, 26],
          [-2, -94, 34],
          [26, -84, 27],
          [-18, -102, 28],
          [18, -100, 28],
        ];
        for (const [fx, fy, fr] of frontPuffs) {
          fillPuff(fx + sway, fy, fr);
        }

        // 4. Tiny paired flat leaf accents
        const drawLeafPair = (lx, ly, sc = 1) => {
          ctx.fillStyle = THEME.concrete;
          ctx.save();
          ctx.translate(lx + sway, ly);
          ctx.scale(sc, sc);
          ctx.beginPath();
          ctx.ellipse(-5, 0, 6.5, 3.2, -0.55, 0, Math.PI * 2);
          ctx.ellipse(5, 0, 6.5, 3.2, 0.55, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        };
        drawLeafPair(-22, -106, 0.92);
        drawLeafPair(22, -98, 0.86);
        drawLeafPair(-40, -86, 0.78);
        drawLeafPair(2, -118, 0.8);
        drawLeafPair(36, -86, 0.74);

        ctx.restore();
      } else if (entry.type === "player") {
        drawChibi(state, GIRL_PALETTE);
        if (state.carryingLily) {
          const speed = Math.hypot(state.vx, state.vy);
          const speedRatio = Math.min(speed / RUN_SPEED, 1);
          const isMoving = speed > 10;
          const bob =
            state.isGrounded && isMoving
              ? Math.abs(Math.sin(state.walkCycle)) * (4 + speedRatio * 5.5)
              : state.isGrounded
                ? Math.sin(state.walkCycle) * 1.3
                : 0;
          drawLilyPad(state.x, state.y - 54 - bob - state.z * 0.65, 0.78, 1);
        }
        drawCliffsPass(state);
      } else {
        drawChibi(companion, BOY_PALETTE);
        drawCliffsPass(companion);
      }
    }

    // Flush any remaining walls that sit in front of everything
    flushWallsUpTo(Infinity);

    // Dark Room zones drawn BELOW roofs & feathered at the edges so they blend smoothly into rooms!
    if (runtime.darkZones.length > 0 && !isEditing()) {
      const cw = canvas.width;
      const ch = canvas.height;
      if (lightCanvas.width !== cw || lightCanvas.height !== ch) {
        lightCanvas.width = cw;
        lightCanvas.height = ch;
      }
      const z = activeZoom();
      const camX = activeCamX();
      const camY = activeCamY();

      lightCtx.setTransform(1, 0, 0, 1, 0, 0);
      lightCtx.clearRect(0, 0, cw, ch);
      lightCtx.globalCompositeOperation = "source-over";
      // Soft feathered edge transition around all 4 sides of each dark zone!
      lightCtx.filter = `blur(${Math.max(6, Math.round(14 * z * dpr))}px)`;
      lightCtx.fillStyle = "rgba(26, 16, 22, 0.96)";
      lightCtx.beginPath();
      for (const dz of runtime.darkZones) {
        const sx = ((dz.x - camX) * z + width / 2) * dpr;
        const sy = ((dz.y - camY) * z + height / 2) * dpr;
        lightCtx.rect(sx, sy, dz.w * z * dpr, dz.h * z * dpr);
      }
      lightCtx.fill("nonzero");

      // Punch soft light hole out of darkness (small dim aura always, big beam when Flashlight is ON!)
      const px = ((state.x - camX) * z + width / 2) * dpr;
      const py = ((state.y - 8 - camY) * z + height / 2) * dpr;
      lightCtx.globalCompositeOperation = "destination-out";
      lightCtx.filter = `blur(${Math.max(4, Math.round(16 * z * dpr))}px)`;
      lightCtx.fillStyle = "#FFFFFF";
      lightCtx.beginPath();
      if (state.flashlightOn) {
        const haloR = 72 * z * dpr;
        const coneLen = 320 * z * dpr;
        const halfSpread = 0.38;
        const angle = state.facingAngle;
        lightCtx.arc(px, py, haloR, 0, Math.PI * 2);
        lightCtx.moveTo(px, py);
        lightCtx.arc(px, py, coneLen, angle - halfSpread, angle + halfSpread);
      } else {
        lightCtx.arc(px, py, 28 * z * dpr, 0, Math.PI * 2);
      }
      lightCtx.closePath();
      lightCtx.fill();
      lightCtx.filter = "none";
      lightCtx.globalCompositeOperation = "source-over";

      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(lightCanvas, 0, 0);
      ctx.restore();

      // Re-draw ONLY perimeter walls, concrete blocks, and doors lying along a dark zone's edge ON TOP
      // (interior walls, blocks, and doors that merely touch an edge stay hidden under the darkness!)
      const edgeOuter = 36;
      const edgeInner = 28;
      const edgeSpanPad = 24;
      const isOnDarkEdge = (r) => {
        const cx = r.x + r.w / 2;
        const cy = r.y + r.h / 2;
        for (const dz of runtime.darkZones) {
          const overlapsY = r.y < dz.y + dz.h + edgeSpanPad && r.y + r.h > dz.y - edgeSpanPad;
          const overlapsX = r.x < dz.x + dz.w + edgeSpanPad && r.x + r.w > dz.x - edgeSpanPad;
          const onLeft = overlapsY && r.x >= dz.x - edgeOuter && r.x + r.w <= dz.x + edgeInner;
          const onRight = overlapsY && r.x >= dz.x + dz.w - edgeInner && r.x + r.w <= dz.x + dz.w + edgeOuter;
          const onTop = overlapsX && r.y >= dz.y - edgeOuter && r.y + r.h <= dz.y + edgeInner;
          const onBottom = overlapsX && r.y >= dz.y + dz.h - edgeInner && r.y + r.h <= dz.y + dz.h + edgeOuter;
          if (!onLeft && !onRight && !onTop && !onBottom) continue;
          // Ignore items sitting along an internal seam completely inside another dark zone
          const hiddenInOther = runtime.darkZones.some(
            (other) =>
              other !== dz &&
              cx > other.x + 12 &&
              cx < other.x + other.w - 12 &&
              cy > other.y + 12 &&
              cy < other.y + other.h - 12
          );
          if (!hiddenInOther) return true;
        }
        return false;
      };
      const outerDarkWalls = allWallRects.filter(isOnDarkEdge);
      if (outerDarkWalls.length > 0) {
        drawMergedWallBatch(outerDarkWalls);
      }
      const outerDarkDoors = runtime.doors.filter(isOnDarkEdge);
      for (const d of outerDarkDoors) {
        drawDoor(d);
      }
    }

    // Orientation-aware intersecting cross-gable roofs (matching RPG / sketch style):
    // - Shared building alpha keeps all connected wings fading & lowering together
    // - Tall wings (width < height): front-facing A-frame gable roof (drawn FIRST)
    // - Wide wings (width >= height): sideways gable roof (drawn SECOND)
    // - Where a wide wing meets a tall gable wing, its ridge extends onto the gable
    //   slope forming a crisp interlocking chevron/valley junction (no flat seam!).
    if (!isEditing() && runtime.rooms.length > 0) {
      for (const room of runtime.rooms) {
        if (room.alpha <= 0.01) continue;
        const rWallH = BASE_WALL_HEIGHT + room.alpha * (TALL_WALL_HEIGHT - BASE_WALL_HEIGHT);
        const outerPadX = 28;
        const outerPadTop = 26;
        const outerPadBottom = 20;
        const sharedPad = 10;
        const touchGap = GRID_SIZE * 2;

        const rawParts = (room.subRooms && room.subRooms.length > 0 ? room.subRooms : [room]).slice();
        const isWide = (p) => p.maxX - p.minX >= p.maxY - p.minY;
        const overlapsY = (a, b) => a.minY < b.maxY && b.minY < a.maxY;
        const overlapsX = (a, b) => a.minX < b.maxX && b.minX < a.maxX;

        // Detect which tall front-facing wings project forward from a wide wing above them
        const getLayer = (p) => {
          if (isWide(p)) return 1; // wide sideways wings sit in the middle layer
          for (const other of rawParts) {
            if (other === p || !isWide(other)) continue;
            if (overlapsX(p, other) && other.maxY <= p.minY + 2 && p.minY - other.maxY <= touchGap) {
              return 2; // front-extending gable draws ON TOP of the wide wing above it!
            }
          }
          return 0; // side/main tall gables draw first so wide chevron valleys interlock onto them
        };

        const parts = rawParts.sort((a, b) => {
          const la = getLayer(a);
          const lb = getLayer(b);
          if (la !== lb) return la - lb;
          return a.maxY - b.maxY;
        });

        ctx.save();
        ctx.globalAlpha = room.alpha;

        for (const part of parts) {
          const wide = isWide(part);
          let touchesTop = false;
          let touchesBottom = false;
          let leftTallNeighbor = null;
          let rightTallNeighbor = null;
          let topWideNeighbor = null;
          const leftCutRanges = [];
          const rightCutRanges = [];

          for (const other of parts) {
            if (other === part) continue;
            const otherWide = isWide(other);

            if (overlapsY(part, other)) {
              const touchingLeft = other.maxX <= part.minX + 2 && part.minX - other.maxX <= touchGap;
              const touchingRight = other.minX >= part.maxX - 2 && other.minX - part.maxX <= touchGap;

              if (touchingLeft) {
                if (wide && !otherWide) {
                  leftTallNeighbor = other;
                } else if (!wide && !otherWide) {
                  leftCutRanges.push([
                    other.minY - rWallH - outerPadTop,
                    other.maxY - rWallH + outerPadBottom - 6,
                  ]);
                } else if (wide && otherWide) {
                  leftCutRanges.push([
                    other.minY - rWallH - outerPadTop,
                    other.maxY - rWallH + outerPadBottom - 6,
                  ]);
                }
              }

              if (touchingRight) {
                if (wide && !otherWide) {
                  rightTallNeighbor = other;
                } else if (!wide && !otherWide) {
                  rightCutRanges.push([
                    other.minY - rWallH - outerPadTop,
                    other.maxY - rWallH + outerPadBottom - 6,
                  ]);
                } else if (wide && otherWide) {
                  rightCutRanges.push([
                    other.minY - rWallH - outerPadTop,
                    other.maxY - rWallH + outerPadBottom - 6,
                  ]);
                }
              }
            }

            if (overlapsX(part, other)) {
              if (other.maxY <= part.minY + 2 && part.minY - other.maxY <= touchGap) {
                touchesTop = true;
                if (!wide && otherWide) topWideNeighbor = other;
              }
              if (other.minY >= part.maxY - 2 && other.minY - part.maxY <= touchGap) touchesBottom = true;
            }
          }

          const hasLeftCut = leftCutRanges.length > 0;
          const hasRightCut = rightCutRanges.length > 0;
          const padT = touchesTop ? sharedPad : outerPadTop;
          // Wide wings always keep outerPadBottom so the front wall's cream top never peeks out
          const padB = !wide && touchesBottom ? sharedPad : outerPadBottom;
          const rx = part.minX - outerPadX;
          const ry = part.minY - rWallH - padT;
          const rw = part.maxX - part.minX + outerPadX * 2;
          const rh = part.maxY - part.minY + padT + padB;

          ctx.save();
          if (hasLeftCut || hasRightCut) {
            const clipTop = ry - 80;
            const clipBot = ry + rh + 60;
            const clipL = rx - 10;
            const clipR = rx + rw + 10;
            ctx.beginPath();
            ctx.rect(clipL, clipTop, clipR - clipL, clipBot - clipTop);
            const trimW = outerPadX - sharedPad + 10;
            for (const [cy0, cy1] of leftCutRanges) {
              ctx.rect(clipL, cy0, trimW, Math.max(0, cy1 - cy0));
            }
            for (const [cy0, cy1] of rightCutRanges) {
              ctx.rect(part.maxX + sharedPad, cy0, trimW, Math.max(0, cy1 - cy0));
            }
            ctx.clip("evenodd");
          }

          if (wide) {
            // Wide / horizontal wing: sideways gable roof with interlocking chevron valleys
            // where it meets a tall front-facing gable wing!
            const ridgeY = ry + rh * 0.38;
            const frontEaveY = ry + rh;

            let leftJoinX = rx;
            let leftRidgeTipX = rx;
            let rightJoinX = rx + rw;
            let rightRidgeTipX = rx + rw;

            if (leftTallNeighbor) {
              const vMidX = (leftTallNeighbor.minX + leftTallNeighbor.maxX) / 2;
              const vRightEaveX = leftTallNeighbor.maxX + outerPadX;
              const vHalfW = vRightEaveX - vMidX;
              leftJoinX = leftTallNeighbor.maxX + sharedPad;
              leftRidgeTipX = vMidX + Math.min(18, vHalfW * 0.22);
            }
            if (rightTallNeighbor) {
              const vMidX = (rightTallNeighbor.minX + rightTallNeighbor.maxX) / 2;
              const vLeftEaveX = rightTallNeighbor.minX - outerPadX;
              const vHalfW = vMidX - vLeftEaveX;
              rightJoinX = rightTallNeighbor.minX - sharedPad;
              rightRidgeTipX = vMidX - Math.min(18, vHalfW * 0.22);
            }

            // Back slope (darker shade, chevron ends where intersecting a gable slope)
            ctx.fillStyle = "#B51435";
            ctx.beginPath();
            ctx.moveTo(leftJoinX, ry);
            ctx.lineTo(rightJoinX, ry);
            ctx.lineTo(rightRidgeTipX, ridgeY);
            ctx.lineTo(leftRidgeTipX, ridgeY);
            ctx.closePath();
            ctx.fill();

            // Front slope (bright brand red, chevron ends where intersecting a gable slope)
            ctx.fillStyle = "#D1193E";
            ctx.beginPath();
            ctx.moveTo(leftRidgeTipX, ridgeY);
            ctx.lineTo(rightRidgeTipX, ridgeY);
            ctx.lineTo(rightJoinX, frontEaveY);
            ctx.lineTo(leftJoinX, frontEaveY);
            ctx.closePath();
            ctx.fill();

            // Crisp front eave lip along the horizontal bottom edge
            ctx.fillStyle = "#B51435";
            ctx.fillRect(leftJoinX, frontEaveY - 7, rightJoinX - leftJoinX, 7);

            // Raised center ridge highlight pointing into the intersecting gable valley
            ctx.fillStyle = "rgba(250, 232, 236, 0.3)";
            ctx.fillRect(leftRidgeTipX, ridgeY - 3, rightRidgeTipX - leftRidgeTipX, 6);
          } else {
            // Tall / vertical wing: front-facing A-frame gable roof (perfectly centered ridge)
            const midX = (part.minX + part.maxX) / 2;
            const peakH = Math.min(54, Math.max(26, rw * 0.28));
            const frontEaveY = part.maxY - rWallH + (touchesBottom ? sharedPad : 14);
            const frontPeakY = frontEaveY - peakH;
            let backEaveY = part.minY - rWallH - padT;
            let backPeakY = backEaveY - peakH;
            if (topWideNeighbor) {
              const wRy = topWideNeighbor.minY - rWallH - outerPadTop;
              const wRh = topWideNeighbor.maxY - topWideNeighbor.minY + outerPadTop + outerPadBottom;
              const wideRidgeY = wRy + wRh * 0.38;
              const wideFrontEaveY = wRy + wRh;
              backPeakY = wideRidgeY + 2;
              backEaveY = wideFrontEaveY;
            }

            // Triangular gable front wall underneath the inverted-V peak
            ctx.fillStyle = WALL_FRONT_COLOR;
            ctx.beginPath();
            ctx.moveTo(part.minX - 20, frontEaveY + 10);
            ctx.lineTo(part.minX - 20, frontEaveY - 4);
            ctx.lineTo(midX, frontPeakY + 2);
            ctx.lineTo(part.maxX + 20, frontEaveY - 4);
            ctx.lineTo(part.maxX + 20, frontEaveY + 10);
            ctx.closePath();
            ctx.fill();

            // Left roof slope (bright brand red)
            ctx.fillStyle = "#D1193E";
            ctx.beginPath();
            ctx.moveTo(rx, backEaveY);
            ctx.lineTo(midX, backPeakY);
            ctx.lineTo(midX, frontPeakY);
            ctx.lineTo(rx, frontEaveY);
            ctx.closePath();
            ctx.fill();

            // Right roof slope (darker brand red for pitched depth)
            ctx.fillStyle = "#B51435";
            ctx.beginPath();
            ctx.moveTo(midX, backPeakY);
            ctx.lineTo(rx + rw, backEaveY);
            ctx.lineTo(rx + rw, frontEaveY);
            ctx.lineTo(midX, frontPeakY);
            ctx.closePath();
            ctx.fill();

            // Crisp front inverted-V eave lip
            ctx.strokeStyle = "#B51435";
            ctx.lineWidth = 7;
            ctx.lineCap = hasLeftCut || hasRightCut ? "butt" : "round";
            ctx.lineJoin = "round";
            ctx.beginPath();
            ctx.moveTo(rx, frontEaveY);
            ctx.lineTo(midX, frontPeakY);
            ctx.lineTo(rx + rw, frontEaveY);
            ctx.stroke();

            // Raised vertical center ridge highlight
            ctx.fillStyle = "rgba(250, 232, 236, 0.3)";
            ctx.fillRect(midX - 2.5, backPeakY, 5, frontPeakY - backPeakY);
          }

          ctx.restore();
        }

        ctx.restore();
      }
    }

    // Dark Room zone preview (Edit Mode only — Play Mode renders below roofs & outer walls above!)
    if (runtime.darkZones.length > 0 && isEditing()) {
      ctx.save();
      for (const dz of runtime.darkZones) {
        if (!isRectVisible(dz.x, dz.y, dz.w, dz.h)) continue;
        ctx.fillStyle = "rgba(35, 28, 32, 0.34)";
        ctx.fillRect(dz.x, dz.y, dz.w, dz.h);
        ctx.strokeStyle = THEME.yellow;
        ctx.lineWidth = 2.5 / curZoom;
        ctx.setLineDash([8 / curZoom, 6 / curZoom]);
        ctx.strokeRect(dz.x, dz.y, dz.w, dz.h);
        ctx.setLineDash([]);
        ctx.fillStyle = THEME.yellow;
        ctx.font = `700 ${Math.round(14 / Math.min(curZoom, 1))}px 'Patrick Hand', cursive`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("dark", dz.x + dz.w / 2, dz.y + dz.h / 2);
      }
      ctx.restore();
    }

    // Floating hearts from hidden F love interaction
    for (const h of hearts) {
      const progress = h.life / h.maxLife;
      const swayX = Math.sin(h.swayPhase + h.life * h.swaySpeed) * h.swayAmp;
      const scalePop = progress < 0.15 ? progress / 0.15 : 1;
      const alpha = progress > 0.7 ? Math.max(0, 1 - (progress - 0.7) / 0.3) : 1;
      const tilt = Math.sin(h.swayPhase + h.life * h.swaySpeed) * 0.18;
      drawHeart(h.x + swayX, h.y, h.size * scalePop, h.color, alpha, tilt);
    }

    // Single closest [E] prompt (never shows F!)
    if (!isEditing()) {
      const dialogOpen = callbacks.isDialogOpen ? callbacks.isDialogOpen() : false;
      if (!dialogOpen && state.cheerTimer <= 0 && companion.cheerTimer <= 0) {
        const nearRibbon = findNearestRibbon();
        const nearBlock = findNearestBlock();
        const nearLocked = findNearestLockedDoor();
        const nearPile = !state.carryingLily ? findNearestLilyPile() : null;
        const target = findClosestInteractTarget();
        if (state.carryingLily) {
          const spot = getLilyPlacePoint();
          if (isPointInPond(spot.x, spot.y)) {
            drawPromptE(spot.x, spot.y - 30);
          }
        } else if (nearPile) {
          drawPromptE(nearPile.x, nearPile.y - 42);
        } else if (nearRibbon) {
          drawPromptE(nearRibbon.x + nearRibbon.w / 2, nearRibbon.y - 18);
        } else if (nearBlock) {
          drawPromptE(nearBlock.x + nearBlock.w / 2, nearBlock.y - 18);
        } else if (nearLocked) {
          drawPromptE(nearLocked.x + nearLocked.w / 2, nearLocked.y - 26);
        } else if (target) {
          if (target.type === "box") {
            if (target.obj.itemId === "master") {
              // Master Gift shows "Hold E" pill filling smoothly LEFT-TO-RIGHT in yellow!
              const bx = target.obj.x;
              const by = target.obj.y - 60;
              const p = giftHold && giftHold.box === target.obj ? Math.min(1, giftHold.progress) : 0;
              const py = by + Math.sin(promptPhase * 5) * 3;
              const pw = 66;
              const ph = 30;
              ctx.save();
              ctx.fillStyle = THEME.red;
              ctx.beginPath();
              ctx.roundRect(bx - pw / 2, py - ph / 2, pw, ph, 8);
              ctx.fill();
              ctx.fillStyle = THEME.cream;
              ctx.beginPath();
              ctx.roundRect(bx - pw / 2 + 3, py - ph / 2 + 3, pw - 6, ph - 6, 6);
              ctx.fill();
              if (p > 0) {
                ctx.save();
                ctx.beginPath();
                ctx.roundRect(bx - pw / 2 + 3, py - ph / 2 + 3, pw - 6, ph - 6, 6);
                ctx.clip();
                ctx.fillStyle = THEME.yellow;
                ctx.fillRect(bx - pw / 2 + 3, py - ph / 2 + 3, (pw - 6) * p, ph - 6);
                ctx.restore();
              }
              ctx.fillStyle = p > 0.55 ? THEME.ink : THEME.red;
              ctx.font = "700 15px 'Patrick Hand', cursive";
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillText("Hold E", bx, py + 1);
              ctx.restore();
            } else {
              drawPromptE(target.obj.x, target.obj.y - 50);
            }
          } else if (target.type === "note") {
            drawPromptE(target.obj.x, target.obj.y - 38);
          } else if (target.type === "companion" && companion.sayTimer <= 0) {
            drawPromptE(companion.x, companion.y - 70 - companion.z * 0.65);
          }
        }
      }
    }

    // Companion floating speech bubble
    if (!isEditing() && companion.sayTimer > 0 && companion.sayText) {
      drawSpeechBubble(companion, companion.sayText);
    }

    // Developer grid/selection/preview overlays only in edit mode
    if (isEditing()) {
      drawEditorOverlay();
    }

    ctx.restore();

    // Screen-space timing skill check overlay (NO modal card — dark dim backdrop + floating wheel + action button!)
    if (skillCheck && !isEditing()) {
      ctx.save();
      ctx.fillStyle = "rgba(35, 28, 32, 0.58)";
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const wheelY = height / 2 - 20;
      const bounceScale = 1 + Math.sin((skillCheck.bounce || 0) * Math.PI) * 0.13;

      ctx.save();
      ctx.translate(cx, wheelY);
      ctx.scale(bounceScale, bounceScale);
      ctx.translate(-cx, -wheelY);

      if (skillCheck.type === "hammer") {
        const radius = 88;
        const drawHalfArc = (arcObj, isActive) => {
          // White semi-circle track
          ctx.strokeStyle = THEME.white;
          ctx.lineWidth = 22;
          ctx.lineCap = "butt";
          ctx.beginPath();
          ctx.arc(cx, wheelY, radius, arcObj.min, arcObj.max);
          ctx.stroke();

          // Red target mark on this semi-circle
          const span = arcObj.max - arcObj.min;
          const mStart = arcObj.min + span * Math.max(0, arcObj.markT - skillCheck.markHalfT);
          const mEnd = arcObj.min + span * Math.min(1, arcObj.markT + skillCheck.markHalfT);
          ctx.strokeStyle = isActive && skillCheck.flash > 0 ? THEME.redDark : THEME.red;
          ctx.globalAlpha = isActive ? 1 : 0.45;
          ctx.beginPath();
          ctx.arc(cx, wheelY, radius, mStart, mEnd);
          ctx.stroke();
          ctx.globalAlpha = 1;
        };

        drawHalfArc(skillCheck.leftArc, skillCheck.side === 0);
        drawHalfArc(skillCheck.rightArc, skillCheck.side === 1);

        // Yellow oscillating dial on the active semi-circle
        const nx = cx + Math.cos(skillCheck.angle) * radius;
        const ny = wheelY + Math.sin(skillCheck.angle) * radius;
        ctx.save();
        ctx.translate(nx, ny);
        ctx.rotate(skillCheck.angle + Math.PI / 2);
        ctx.fillStyle = THEME.yellow;
        ctx.strokeStyle = THEME.ink;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(-6, -18, 12, 36, 4);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // 3 center hit counter pips
        for (let i = 0; i < skillCheck.needed; i++) {
          const px = cx + (i - 1) * 26;
          ctx.fillStyle = i < skillCheck.hits ? THEME.yellow : THEME.cream;
          ctx.strokeStyle = THEME.red;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(px, wheelY, 8.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      } else if (skillCheck.type === "scissors") {
        const radius = 88;
        // White track ring
        ctx.strokeStyle = THEME.white;
        ctx.lineWidth = 22;
        ctx.beginPath();
        ctx.arc(cx, wheelY, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Red target sweet-spot zone (flashes secondary dark red on hit, no bright blink!)
        ctx.strokeStyle = skillCheck.flash > 0 ? THEME.redDark : THEME.red;
        ctx.lineWidth = 22;
        ctx.lineCap = "butt";
        ctx.beginPath();
        ctx.arc(
          cx,
          wheelY,
          radius,
          skillCheck.targetAngle - skillCheck.targetHalf,
          skillCheck.targetAngle + skillCheck.targetHalf
        );
        ctx.stroke();

        // Yellow moving indicator dial
        const nx = cx + Math.cos(skillCheck.angle) * radius;
        const ny = wheelY + Math.sin(skillCheck.angle) * radius;
        ctx.save();
        ctx.translate(nx, ny);
        ctx.rotate(skillCheck.angle + Math.PI / 2);
        ctx.fillStyle = THEME.yellow;
        ctx.strokeStyle = THEME.ink;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(-6, -18, 12, 36, 4);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // 3 center hit counter pips (Hammer & Scissors)
        for (let i = 0; i < skillCheck.needed; i++) {
          const px = cx + (i - 1) * 26;
          ctx.fillStyle = i < skillCheck.hits ? THEME.yellow : THEME.cream;
          ctx.strokeStyle = THEME.red;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(px, wheelY, 8.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      } else if (skillCheck.type === "key") {
        // 3 concentric white tumbler rings with rotating red marks
        const ringW = 18;
        for (let i = 0; i < skillCheck.rings.length; i++) {
          const ring = skillCheck.rings[i];
          ctx.strokeStyle = THEME.white;
          ctx.lineWidth = ringW;
          ctx.lineCap = "butt";
          ctx.beginPath();
          ctx.arc(cx, wheelY, ring.radius, 0, Math.PI * 2);
          ctx.stroke();

          // Red target mark rotating on this ring (darkens subtly once locked!)
          ctx.strokeStyle = ring.locked ? THEME.redDark : THEME.red;
          ctx.lineWidth = ringW;
          ctx.beginPath();
          ctx.arc(
            cx,
            wheelY,
            ring.radius,
            ring.markAngle - ring.markHalf,
            ring.markAngle + ring.markHalf
          );
          ctx.stroke();
        }

        // Fixed yellow dial bar sitting at the top (-PI/2) of the currently active ring!
        const activeR = skillCheck.rings[Math.min(skillCheck.activeRing, skillCheck.rings.length - 1)].radius;
        const dx = cx;
        const dy = wheelY - activeR;
        ctx.save();
        ctx.translate(dx, dy);
        ctx.fillStyle = THEME.yellow;
        ctx.strokeStyle = THEME.ink;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(-6, -15, 12, 30, 4);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Hit sparks bursting from the dial marker!
      if (skillCheck.sparks && skillCheck.sparks.length > 0) {
        for (const sp of skillCheck.sparks) {
          const t = sp.life / sp.maxLife;
          ctx.save();
          ctx.globalAlpha = Math.max(0, 1 - t);
          ctx.fillStyle = sp.color;
          ctx.beginPath();
          ctx.arc(cx + sp.x, wheelY + sp.y, sp.r * (1 - t * 0.5), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      ctx.restore();

      // Single flat action button underneath: "Cut" / "Smash" / "Open"
      const btnW = 148;
      const btnH = 44;
      const bx = cx - btnW / 2;
      const by = wheelY + 124;
      ctx.fillStyle = THEME.red;
      ctx.beginPath();
      ctx.roundRect(bx, by, btnW, btnH, 10);
      ctx.fill();
      ctx.fillStyle = THEME.cream;
      ctx.font = "700 22px 'Patrick Hand', cursive";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(skillCheck.btnLabel || "Go", cx, by + btnH / 2 + 1);

      ctx.restore();
    }
  }

  requestAnimationFrame(frame);

  return {
    isPaused: () => paused,
    setPaused: (value) => {
      paused = Boolean(value);
      if (paused) keys.clear();
    },
    setEditorOpen,
    syncToolState: (tool, lightOn) => {
      state.activeTool = tool;
      state.flashlightOn = Boolean(lightOn);
    },
    reset: () => {
      resetRuntimePlayState(true);
    },
  };
}
