/**
 * Canvas artwork for each layer of the exploded-website hero object.
 * Drawn at runtime (no image files), in brand colours, with the localized layer label.
 */
export type LayerKey = "design" | "content" | "code" | "seo" | "hosting";

export const TEXTURE_WIDTH = 1024;
export const TEXTURE_HEIGHT = 640;

const BLUE = "#2a3d97";
const NEUTRAL = "#dfe2ee";
const GREEN = "#329d48";
const WHITE = "#ffffff";
const DISPLAY = "Unbounded, 'PingFang SC', 'Microsoft YaHei', sans-serif";
const BODY = "'Ubuntu Sans', 'PingFang SC', 'Microsoft YaHei', sans-serif";

type Ctx = CanvasRenderingContext2D;

function box(ctx: Ctx, x: number, y: number, w: number, h: number, r: number, fill: string) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

function lines(ctx: Ctx, x: number, y: number, widths: number[], height: number, gap: number, fill: string) {
  widths.forEach((w, i) => box(ctx, x, y + i * (height + gap), w, height, height / 2, fill));
}

function tag(ctx: Ctx, index: number, label: string, dark: boolean) {
  ctx.font = `700 30px ${DISPLAY}`;
  const text = `0${index + 1}  ${label}`;
  const w = ctx.measureText(text).width + 48;
  box(ctx, 32, TEXTURE_HEIGHT - 84, w, 56, 28, dark ? WHITE : BLUE);
  ctx.fillStyle = dark ? BLUE : WHITE;
  ctx.textBaseline = "middle";
  ctx.fillText(text, 56, TEXTURE_HEIGHT - 55);
}

function design(ctx: Ctx) {
  box(ctx, 0, 0, TEXTURE_WIDTH, TEXTURE_HEIGHT, 40, WHITE);
  box(ctx, 0, 0, TEXTURE_WIDTH, 64, 0, "#eef0f7");
  ["#e52d1f", "#f2b632", GREEN].forEach((c, i) => box(ctx, 28 + i * 30, 24, 16, 16, 8, c));
  box(ctx, 360, 16, 300, 32, 16, WHITE);
  // nav
  box(ctx, 48, 96, 120, 32, 8, BLUE);
  lines(ctx, 560, 106, [70], 12, 0, NEUTRAL);
  lines(ctx, 650, 106, [70], 12, 0, NEUTRAL);
  lines(ctx, 740, 106, [70], 12, 0, NEUTRAL);
  box(ctx, 840, 92, 136, 40, 20, BLUE);
  // hero
  lines(ctx, 48, 180, [420, 340], 40, 16, BLUE);
  lines(ctx, 48, 300, [400, 360, 300], 14, 12, "#b9bfd6");
  box(ctx, 48, 380, 180, 52, 26, BLUE);
  box(ctx, 560, 168, 416, 270, 24, NEUTRAL);
  ctx.beginPath();
  ctx.arc(768, 303, 84, 0, Math.PI * 2);
  ctx.fillStyle = BLUE;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(768, 303, 42, 0, Math.PI * 2);
  ctx.fillStyle = NEUTRAL;
  ctx.fill();
  // cards
  [0, 1, 2].forEach((i) => box(ctx, 520 + i * 156, 470, 140, 90, 16, "#eef0f7"));
}

function content(ctx: Ctx) {
  box(ctx, 0, 0, TEXTURE_WIDTH, TEXTURE_HEIGHT, 40, "#eef0f7");
  ctx.fillStyle = BLUE;
  ctx.font = `700 150px ${DISPLAY}`;
  ctx.textBaseline = "alphabetic";
  ctx.fillText("Aa", 48, 200);
  box(ctx, 320, 80, 170, 52, 26, WHITE);
  ctx.font = `700 26px ${BODY}`;
  ctx.fillStyle = BLUE;
  ctx.textBaseline = "middle";
  ctx.fillText("EN · 中文", 345, 107);
  lines(ctx, 48, 250, [440, 400, 430, 380, 410, 260], 14, 14, "#9aa1bd");
  [0, 1].forEach((i) => {
    const x = 560 + i * 220;
    box(ctx, x, 80, 200, 220, 20, WHITE);
    ctx.beginPath();
    ctx.moveTo(x + 24, 270);
    ctx.lineTo(x + 90, 170);
    ctx.lineTo(x + 140, 240);
    ctx.lineTo(x + 165, 210);
    ctx.lineTo(x + 180, 270);
    ctx.closePath();
    ctx.fillStyle = NEUTRAL;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + 150, 130, 18, 0, Math.PI * 2);
    ctx.fillStyle = "#f2b632";
    ctx.fill();
  });
  lines(ctx, 560, 340, [420, 380, 400], 14, 14, "#9aa1bd");
}

function code(ctx: Ctx) {
  box(ctx, 0, 0, TEXTURE_WIDTH, TEXTURE_HEIGHT, 40, "#1b2559");
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.font = `700 260px ${DISPLAY}`;
  ctx.textBaseline = "alphabetic";
  ctx.fillText("</>", 500, 420);
  const palette = ["#8fa2ff", GREEN, "#f2b632", "#c7cdea", "#8fa2ff", "#c7cdea"];
  const rows = [
    [0, 140, 220], [1, 60, 300], [1, 120, 180, 90], [2, 260], [1, 90, 140, 200], [0, 100],
    [1, 180, 120], [2, 220, 80], [1, 300], [0, 120],
  ];
  ctx.font = `500 22px ${BODY}`;
  rows.forEach(([indent, ...widths], row) => {
    const y = 56 + row * 44;
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.textBaseline = "middle";
    ctx.fillText(String(row + 1).padStart(2, " "), 36, y + 7);
    let x = 96 + indent * 40;
    widths.forEach((w, i) => {
      box(ctx, x, y, w, 14, 7, palette[(row + i) % palette.length]);
      x += w + 16;
    });
  });
}

function seo(ctx: Ctx) {
  box(ctx, 0, 0, TEXTURE_WIDTH, TEXTURE_HEIGHT, 40, WHITE);
  box(ctx, 48, 40, 560, 64, 32, "#eef0f7");
  ctx.strokeStyle = BLUE;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(90, 70, 14, 0, Math.PI * 2);
  ctx.moveTo(100, 80);
  ctx.lineTo(112, 92);
  ctx.stroke();
  lines(ctx, 130, 66, [220], 12, 0, "#b9bfd6");
  [0, 1, 2].forEach((i) => {
    const y = 150 + i * 120;
    if (i === 0) {
      box(ctx, 36, y - 16, 590, 108, 18, "#eaf6ec");
      box(ctx, 540, y, 64, 36, 18, GREEN);
      ctx.fillStyle = WHITE;
      ctx.font = `700 22px ${DISPLAY}`;
      ctx.textBaseline = "middle";
      ctx.fillText("#1", 554, y + 18);
    }
    lines(ctx, 56, y, [i === 0 ? 300 : 360], 18, 0, BLUE);
    lines(ctx, 56, y + 30, [200], 10, 0, GREEN);
    lines(ctx, 56, y + 52, [440, 380], 10, 10, "#b9bfd6");
  });
  // rising chart
  const heights = [80, 120, 150, 210, 260, 330];
  heights.forEach((h, i) => box(ctx, 680 + i * 52, 470 - h, 36, h, 8, i === heights.length - 1 ? GREEN : NEUTRAL));
  ctx.strokeStyle = GREEN;
  ctx.lineWidth = 6;
  ctx.beginPath();
  heights.forEach((h, i) => (i === 0 ? ctx.moveTo(698, 450 - h) : ctx.lineTo(698 + i * 52, 450 - h)));
  ctx.stroke();
}

function hosting(ctx: Ctx) {
  box(ctx, 0, 0, TEXTURE_WIDTH, TEXTURE_HEIGHT, 40, BLUE);
  // cloud
  ctx.fillStyle = "rgba(255,255,255,0.95)";
  ctx.beginPath();
  ctx.arc(250, 220, 90, 0, Math.PI * 2);
  ctx.arc(360, 180, 110, 0, Math.PI * 2);
  ctx.arc(470, 230, 80, 0, Math.PI * 2);
  ctx.fill();
  box(ctx, 160, 220, 400, 90, 45, "rgba(255,255,255,0.95)");
  // shield with check
  ctx.beginPath();
  ctx.moveTo(780, 90);
  ctx.lineTo(900, 130);
  ctx.lineTo(900, 250);
  ctx.quadraticCurveTo(900, 330, 780, 380);
  ctx.quadraticCurveTo(660, 330, 660, 250);
  ctx.lineTo(660, 130);
  ctx.closePath();
  ctx.fillStyle = WHITE;
  ctx.fill();
  ctx.strokeStyle = GREEN;
  ctx.lineWidth = 18;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(730, 235);
  ctx.lineTo(770, 275);
  ctx.lineTo(840, 195);
  ctx.stroke();
  ctx.fillStyle = WHITE;
  ctx.font = `700 30px ${DISPLAY}`;
  ctx.textBaseline = "middle";
  ctx.fillText("SSL", 750, 420);
  // servers
  [0, 1, 2].forEach((i) => {
    const y = 380 + i * 52;
    box(ctx, 160, y, 400, 40, 10, "rgba(255,255,255,0.15)");
    box(ctx, 180, y + 14, 12, 12, 6, GREEN);
    lines(ctx, 220, y + 14, [160], 12, 0, "rgba(255,255,255,0.4)");
  });
}

const painters: Record<LayerKey, (ctx: Ctx) => void> = { design, content, code, seo, hosting };

export function drawLayer(key: LayerKey, index: number, label: string): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = TEXTURE_WIDTH;
  canvas.height = TEXTURE_HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(0, 0, TEXTURE_WIDTH, TEXTURE_HEIGHT, 40);
  ctx.clip();
  painters[key](ctx);
  ctx.restore();
  tag(ctx, index, label, key === "code" || key === "hosting");
  return canvas;
}
