const canvas = document.getElementById("floorplan");
const ctx = canvas.getContext("2d");
const textures = {};

const textureSources = {
   floor1: "./textures/floor1.png",
   floor2: "./textures/floor2.png",
 };

const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 3000;
const PRJW = 6;
const PRJH = 15;

function toPixel(meter) {
  return meter * 200;
}

function toMeter(pixel) {
  return pixel / 200;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();

    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));

    img.src = src;
  });
}

async function loadTextures() {
  const entries = Object.entries(textureSources);

  for (const [name, src] of entries) {
    textures[name] = await loadImage(src);
  }
}

function clearCanvas() {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
}

function drawFloor(x, y, w, h, textureName) {
  const texture = textures[textureName];

  if (!texture) {
    console.warn(`Texture "${textureName}" not found.`);
    return;
  }

  if (!texture.complete) {
    console.warn(`Texture "${textureName}" is not loaded yet.`);
    return;
  }

  ctx.save();

  // Clip drawing to the floor rectangle
  ctx.beginPath();
  ctx.rect(toPixel(x), toPixel(y), toPixel(w), toPixel(h));
  ctx.clip();

  // Create tiled pattern
  const pattern = ctx.createPattern(texture, "repeat");
  ctx.fillStyle = pattern;
  ctx.fillRect(toPixel(x), toPixel(y), toPixel(w), toPixel(h));

  ctx.restore();
}

function drawColumn(centerX, centerY) {
  const size = 0.3;
  const halfSize = size / 2;

  const x = centerX - halfSize;
  const y = centerY - halfSize;

  ctx.fillStyle = "#333";
  ctx.fillRect(toPixel(x), toPixel(y), toPixel(size), toPixel(size));

  ctx.strokeStyle = "#000";
  ctx.lineWidth = 4;
  ctx.strokeRect(toPixel(x), toPixel(y), toPixel(size), toPixel(size));
}

function drawBackground() {
  ctx.fillStyle = "#f4efe6";
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
}

function drawWall(x, y, w, h) {
  ctx.fillStyle = "#333";
  ctx.fillRect(toPixel(x), toPixel(y), toPixel(w), toPixel(h));

  ctx.strokeStyle = "#000";
  ctx.lineWidth = 2;
  ctx.strokeRect(toPixel(x), toPixel(y), toPixel(w), toPixel(h));
}

function drawxWallx(x1, y1, x2, y2, thickness = 18) {
  // Shadow
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.28)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 7;

  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineWidth = thickness;
  ctx.strokeStyle = "#111";
  ctx.lineCap = "square";
  ctx.stroke();
  ctx.restore();

  // Main wall
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineWidth = thickness;
  ctx.strokeStyle = "#111";
  ctx.lineCap = "square";
  ctx.stroke();
}

function drawRoomLabel(text, x, y) {
  ctx.save();
  ctx.font = "bold 28px Arial";
  ctx.fillStyle = "#222";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
  ctx.restore();
}

function drawDoor(x, y, radius, startAngle, endAngle) {
  ctx.save();

  ctx.beginPath();
  ctx.arc(x, y, radius, startAngle, endAngle);
  ctx.strokeStyle = "#333";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(endAngle) * radius, y + Math.sin(endAngle) * radius);
  ctx.stroke();

  ctx.restore();
}

function drawExampleFloorPlan() {
  drawFloor(0, 0, 6, 3, "floor1");
  drawFloor(0, 3, 1.5, 2.5, "floor2");

  drawWall(0, 0, 6, 0.2);
  drawWall(0, 0, 0.2, 3);
  drawWall(PRJW - 0.2, 0, 0.2, 3);
  // Outer walls
  // drawWall(100, 100, 1100, 100);
  // drawWall(1100, 100, 1100, 900);
  // drawWall(1100, 900, 100, 900);
  // drawWall(100, 900, 100, 100);

  // // Inner walls
  // drawWall(100, 450, 1100, 450);
  // drawWall(600, 100, 600, 900);

  // // Labels
  // drawRoomLabel("ROOM A", 350, 275);
  // drawRoomLabel("ROOM B", 850, 275);
  // drawRoomLabel("ROOM C", 350, 675);
  // drawRoomLabel("ROOM D", 850, 675);

  // // Example door swing
  // drawDoor(600, 450, 90, 0, Math.PI / 2);

  drawColumn(0.15, 0.15);
  drawColumn(3, 0.15);
  drawColumn(PRJW - 0.15, 0.15);
  drawColumn(0.15, 3);
  drawColumn(3, 3);
  drawColumn(PRJW - 0.15, 3);
}

function render() {
  clearCanvas();
  drawBackground();

  // Draw your floor plan here
  drawExampleFloorPlan();
}

async function main() {
  await loadTextures();
  render();
}

main();
