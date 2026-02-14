import { WORLD_HEIGHT, WORLD_WIDTH } from "./main";

export default class Particle {
  mass = 2;
  prev_x = 0;
  prev_y = 0;
  _x = 0;
  _y = 0;
  color = "white";
  radius = 1;
  isFixed = false;
  constructor(x: number, y: number) {
    this.prev_x = x;
    this.prev_y = y;
    this.x = x;
    this.y = y;
  }

  set x(val: number) {
    if (this.isFixed) return;
    this._x = val;
  }

  get x() {
    return this._x;
  }

  set y(val: number) {
    if (this.isFixed) return;
    this._y = val;
  }

  get y() {
    return this._y;
  }

  update(dt: number) {
    const friction = 0.99;
    const force = { x: 0, y: 100 };
    const acc = { x: force.x / 10, y: force.y / 10 };
    const vel = {
      x: (this.x - this.prev_x) / dt + acc.x * dt,
      y: (this.y - this.prev_y) / dt + acc.y * dt,
    };
    const oldPos = { x: this.x, y: this.y };
    const pos = {
      x: this.x + (this.x - this.prev_x) * friction + acc.x * dt * dt,
      y: this.y + (this.y - this.prev_y) * friction + acc.y * dt * dt,
    };
    this.x = pos.x;
    this.y = pos.y;
    this.prev_x = oldPos.x;
    this.prev_y = oldPos.y;

    // keep inside
    if (this.x + this.radius > WORLD_WIDTH) this.x = WORLD_WIDTH - this.radius;
    else if (this.x - this.radius < 0) this.x = this.radius;
    if (this.y + this.radius > WORLD_HEIGHT)
      this.y = WORLD_HEIGHT - this.radius;
    else if (this.y - this.radius < 0) this.y = this.radius;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
    ctx.fill();
  }
}
