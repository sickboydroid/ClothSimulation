import Particle from "./particle";
import Stick from "./stick";

export const canvas = document.querySelector("#canvas") as HTMLCanvasElement;
export const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;
export const WORLD_WIDTH = window.innerWidth;
export const WORLD_HEIGHT = window.innerHeight;
const particleGap = 8;
const rows = Math.min(60, Math.floor((0.9 * WORLD_HEIGHT) / particleGap));
const cols = Math.min(60, Math.floor((0.9 * WORLD_WIDTH) / particleGap));
let lastTime = 0;
let particles: Particle[][];
const sticks: Stick[] = [];

const frameRateInfo = {
  lastUpdateTime: 0,
  frameCountSinceUpdate: 0,
  lastFrameRate: 10,
};

const mouse = {
  isDragging: false,
  startX: 0,
  startY: 0,
  particle: null as Particle | null,
};

initializeParticles();
initCanvas();

function initCanvas() {
  canvas.width = WORLD_WIDTH;
  canvas.height = WORLD_HEIGHT;
  canvas.addEventListener("mousedown", (event) => {
    mouse.isDragging = true;
    mouse.startX = event.x;
    mouse.startY = event.y;
    let dist = Infinity;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const dx = particles[r][c].x - mouse.startX;
        const dy = particles[r][c].y - mouse.startY;
        const curDist = dx * dx + dy * dy;
        if (curDist < dist && !particles[r][c].isFixed) {
          mouse.particle = particles[r][c];
          dist = curDist;
        }
      }
    }
    mouse.particle!.isFixed = true;
    console.log(dist);
  });

  canvas.addEventListener("mousemove", (event) => {
    if (mouse.particle && mouse.isDragging) {
      mouse.particle._x = event.x;
      mouse.particle._y = event.y;
    }
  });

  canvas.addEventListener("mouseup", (event) => {
    mouse.isDragging = false;
    mouse.particle!.isFixed = false;
    mouse.particle = null;
  });

  requestAnimationFrame(draw);
}

/******************Drawing Logic**********************/
function initializeParticles() {
  particles = new Array(rows).fill(0).map((e) => new Array(cols));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      particles[r][c] = new Particle(0, 0);
      if (r == 0) {
        particles[r][c].x = particleGap * c + 0.05 * WORLD_WIDTH;
        particles[r][c].y = 0.05 * WORLD_HEIGHT;
        particles[r][c].isFixed = true;
      }
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (r + 1 < rows)
        sticks.push(
          new Stick(particles[r][c], particles[r + 1][c], particleGap),
        );
      if (c + 1 < cols)
        sticks.push(
          new Stick(particles[r][c], particles[r][c + 1], particleGap),
        );
    }
  }
}

function draw(curTime: number) {
  ctx.fillStyle = "rgba(40,40,40,1)";
  ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
  if (lastTime == 0) lastTime = curTime;
  if (curTime - frameRateInfo.lastUpdateTime >= 1000) {
    frameRateInfo.lastFrameRate = frameRateInfo.frameCountSinceUpdate;
    frameRateInfo.frameCountSinceUpdate = 0;
    frameRateInfo.lastUpdateTime = curTime;
  }
  frameRateInfo.frameCountSinceUpdate++;
  const dt = Math.min(curTime - lastTime, 50) / 1000;
  lastTime = curTime;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      particles[r][c].update(60 / 1000); // fixed dt for verlet integration is important
    }
  }
  for (let i = 0; i < 3; i++) {
    for (const stick of sticks) stick.applyConstrain();
  }
  for (const stick of sticks) stick.draw(ctx);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      particles[r][c].draw(ctx);
    }
  }
  ctx.fillStyle = "white";
  ctx.font = "15px Arial";
  ctx.fillText(`Frame Rate: ${frameRateInfo.lastFrameRate}`, 20, 20);

  requestAnimationFrame(draw);
}
