
const canvas = document.getElementById("floorplan");
const ctx = canvas.getContext("2d");

const CANVAS_WIDTH = 1200;
const CANVAS_HEIGHT = 3000;

function clearCanvas() {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
}

function drawColumn(centerX, centerY) {

}

function drawBackground() {
  ctx.fillStyle = "#f4efe6";
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
}

function drawWall(x1, y1, x2, y2, thickness = 18) {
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
  ctx.lineTo(
    x + Math.cos(endAngle) * radius,
    y + Math.sin(endAngle) * radius
  );
  ctx.stroke();

  ctx.restore();
}

function drawExampleFloorPlan() {
  // Outer walls
  drawWall(100, 100, 1100, 100);
  drawWall(1100, 100, 1100, 900);
  drawWall(1100, 900, 100, 900);
  drawWall(100, 900, 100, 100);

  // Inner walls
  drawWall(100, 450, 1100, 450);
  drawWall(600, 100, 600, 900);

  // Labels
  drawRoomLabel("ROOM A", 350, 275);
  drawRoomLabel("ROOM B", 850, 275);
  drawRoomLabel("ROOM C", 350, 675);
  drawRoomLabel("ROOM D", 850, 675);

  // Example door swing
  drawDoor(600, 450, 90, 0, Math.PI / 2);
}

function render() {
  clearCanvas();
  drawBackground();

  // Draw your floor plan here
  drawExampleFloorPlan();
}

render();
