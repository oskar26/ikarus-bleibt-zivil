/**
 * Erzeugt die Social-Preview-Bilder (og:image, 1200×630) für jede Seite –
 * eigenes Design und eigene Farben pro Seite, in der Bildsprache der Website
 * (flache Flächen, fette Versalien, Punkte als Detail).
 *
 * Aufruf:  node scripts/generate-og.mjs
 * Ausgabe: public/og/*.png
 */
import { createCanvas, loadImage, GlobalFonts } from "@napi-rs/canvas";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "og");
mkdirSync(outDir, { recursive: true });

GlobalFonts.registerFromPath(join(root, "public/fonts/open-sauce-sans-latin-900-normal.woff2"), "OpenSauceBlack");
GlobalFonts.registerFromPath(join(root, "public/fonts/open-sauce-sans-latin-700-normal.woff2"), "OpenSauceBold");
GlobalFonts.registerFromPath(join(root, "public/fonts/open-sauce-sans-latin-700-italic.woff2"), "OpenSauceBoldItalic");
GlobalFonts.registerFromPath(join(root, "public/fonts/open-sauce-sans-latin-500-normal.woff2"), "OpenSauceMedium");

const W = 1200;
const H = 630;

/** Waagerechte Punkte-Reihe (wie das Punkt-Detail der Startseite). */
function dotRow(ctx, x, y, count, r = 14, gap = 38, color = "#000") {
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    ctx.beginPath();
    ctx.arc(x + i * gap, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Halbton-Fleck: Punkte, die nach außen kleiner werden – unser Markenzeichen. */
function halftoneBlob(ctx, cx, cy, radius, color) {
  ctx.fillStyle = color;
  const pitch = 26;
  for (let y = cy - radius; y <= cy + radius; y += pitch) {
    for (let x = cx - radius; x <= cx + radius; x += pitch) {
      const d = Math.hypot(x - cx, y - cy) / radius;
      if (d > 1) continue;
      const r = Math.max(0.8, (1 - d * d) * 12);
      ctx.beginPath();
      ctx.arc(x + ((Math.round(y / pitch) % 2) * pitch) / 2, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

/** Mehrzeiliger Blocksatz mit fester Zeilenhöhe. */
function lines(ctx, items, x, y, lineHeight) {
  items.forEach(([text, font, color]) => {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    y += lineHeight;
  });
  return y;
}

function save(name, canvas) {
  writeFileSync(join(outDir, name), canvas.toBuffer("image/png"));
  console.log("og/" + name);
}

/* -------------------------------------------------------------------------- */
/* Startseite – Königsblau, Wortmarke, Ikarus-Figur                            */
/* -------------------------------------------------------------------------- */
async function start() {
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#1d52c8";
  ctx.fillRect(0, 0, W, H);
  halftoneBlob(ctx, 1120, -40, 320, "rgba(241,236,226,0.16)");

  lines(
    ctx,
    [
      ["IKARUS", "900 118px OpenSauceBlack", "#f1ece2"],
      ["BLEIBT", "900 118px OpenSauceBlack", "#f1ece2"],
      ["ZIVIL", "900 118px OpenSauceBlack", "#f1ece2"],
    ],
    84,
    232,
    122,
  );
  ctx.font = "700 33px OpenSauceBold";
  ctx.fillStyle = "#f1ece2";
  ctx.fillText("Gegen Wehrpflicht.", 88, 516);
  ctx.fillText("Für eine Schule ohne Bundeswehr.", 88, 562);

  const ikarus = await loadImage(join(root, "public/img/IkarusWehrpflicht-inv.png"));
  const ih = 540;
  const iw = (ih / ikarus.height) * ikarus.width;
  ctx.drawImage(ikarus, W - iw - 70, H - ih - 10, iw, ih);
  save("start.png", canvas);
}

/* -------------------------------------------------------------------------- */
/* Themen – Creme, Blau, die Punkte-Reihen als Detail                          */
/* -------------------------------------------------------------------------- */
async function themen() {
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#f1ece2";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#1d52c8";
  ctx.beginPath();
  ctx.arc(1240, 640, 380, 0, Math.PI * 2);
  ctx.fill();
  halftoneBlob(ctx, 120, 80, 220, "rgba(29,82,200,0.14)");

  ctx.font = "900 148px OpenSauceBlack";
  ctx.fillStyle = "#1d52c8";
  ctx.fillText("THEMEN", 84, 210);

  const rows = [
    ["01", "Stoppt die Wehrpflicht"],
    ["02", "Bundeswehr raus aus Schulen"],
    ["03", "Bildung statt Militarisierung"],
  ];
  let y = 330;
  for (const [no, text] of rows) {
    ctx.font = "900 46px OpenSauceBlack";
    ctx.fillStyle = "#1d52c8";
    ctx.fillText(no, 92, y);
    ctx.font = "700 42px OpenSauceBold";
    ctx.fillStyle = "#0c1d45";
    ctx.fillText(text, 250, y);
    y += 92;
  }
  ctx.font = "700 26px OpenSauceBold";
  ctx.fillStyle = "#1d52c8";
  ctx.fillText("und fünf weitere Punkte, die dazugehören", 84, 580);
  save("themen.png", canvas);
}

/* -------------------------------------------------------------------------- */
/* Schulstreik – offizielles Orange, Megafon-Logo                              */
/* -------------------------------------------------------------------------- */
async function schulstreik() {
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ede5d6";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#db4a2b";
  ctx.fillRect(0, 0, W, 26);

  lines(
    ctx,
    [
      ["SCHUL", "900 128px OpenSauceBlack", "#db4a2b"],
      ["STREIK", "900 128px OpenSauceBlack", "#db4a2b"],
    ],
    84,
    240,
    132,
  );
  ctx.font = "700 54px OpenSauceBold";
  ctx.fillStyle = "#db4a2b";
  ctx.fillText("GEGEN WEHRPFLICHT", 88, 480);
  ctx.font = "500 30px OpenSauceMedium";
  ctx.fillStyle = "#6a1e0f";
  ctx.fillText("Köln · schulstreikgegenwehrpflicht.com", 88, 552);

  const logo = await loadImage(join(root, "public/img/logos/schulstreik.png"));
  // Nur das Megafon oben – der Schriftzug steht bereits groß daneben.
  const cropH = logo.height * 0.52;
  const lh = 470;
  const lw = (lh / cropH) * logo.width;
  ctx.drawImage(logo, 0, 0, logo.width, cropH, W - lw - 70, (H - lh) / 2 - 8, lw, lh);
  save("schulstreik.png", canvas);
}

/* -------------------------------------------------------------------------- */
/* Bundeswehrfreie Schulen – Dunkelgrün, Camouflage-Band                       */
/* -------------------------------------------------------------------------- */
async function bundeswehrfrei() {
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#2f4b2c";
  ctx.fillRect(0, 0, W, H);

  const camo = await loadImage(join(root, "public/img/camo.png"));
  ctx.globalAlpha = 0.16;
  const ch = 190;
  const cw = (ch / camo.height) * camo.width;
  for (let x = -30; x < W; x += cw) ctx.drawImage(camo, x, H - ch, cw, ch);
  ctx.globalAlpha = 1;

  ctx.font = "700 30px OpenSauceBold";
  ctx.fillStyle = "#b8cfae";
  ctx.fillText("LANGZEITZIEL · PETITION", 84, 120);
  lines(
    ctx,
    [
      ["SCHULE", "900 122px OpenSauceBlack", "#f1ece2"],
      ["BLEIBT ZIVIL", "900 122px OpenSauceBlack", "#f1ece2"],
    ],
    84,
    268,
    126,
  );
  ctx.font = "700 36px OpenSauceBold";
  ctx.fillStyle = "#f1ece2";
  ctx.fillText("Bundeswehrfreie Schulen – ohne Werbung, ohne Uniform.", 88, 470);
  dotRow(ctx, 96, 530, 3, 12, 32, "#b8cfae");
  save("bundeswehrfreie-schulen.png", canvas);
}

/* -------------------------------------------------------------------------- */
/* Petition – Dunkelgrün, Fortschritt als Motiv                                */
/* -------------------------------------------------------------------------- */
async function petition() {
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#223820";
  ctx.fillRect(0, 0, W, H);
  halftoneBlob(ctx, 1140, 80, 300, "rgba(241,236,226,0.12)");

  ctx.font = "700 30px OpenSauceBold";
  ctx.fillStyle = "#b8cfae";
  ctx.fillText("PETITION · AN DIE SCHULKONFERENZ", 84, 130);
  lines(
    ctx,
    [
      ["UNSERE SCHULE", "900 108px OpenSauceBlack", "#f1ece2"],
      ["BLEIBT ZIVIL", "900 108px OpenSauceBlack", "#f1ece2"],
    ],
    84,
    268,
    112,
  );
  ctx.font = "700 38px OpenSauceBold";
  ctx.fillStyle = "#f1ece2";
  ctx.fillText("Jetzt unterschreiben – jede Stimme zählt.", 88, 460);

  // Fortschrittsbalken-Motiv
  const bx = 88;
  const by = 512;
  const bw = 640;
  const bh = 30;
  ctx.strokeStyle = "#f1ece2";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(bx, by, bw, bh, 15);
  ctx.stroke();
  ctx.fillStyle = "#f1ece2";
  ctx.beginPath();
  ctx.roundRect(bx + 4, by + 4, (bw - 8) * 0.42, bh - 8, 11);
  ctx.fill();
  save("petition-bundeswehrfreies-fwg.png", canvas);
}

await start();
await themen();
await schulstreik();
await bundeswehrfrei();
await petition();
