import type Particle from "./particle";

export default class Stick {
  p1: Particle;
  p2: Particle;
  len: number;
  stiffness: number;
  constructor(p1: Particle, p2: Particle, len: number, stiffness = 1) {
    this.p1 = p1;
    this.p2 = p2;
    this.len = len;
    this.stiffness = stiffness;
  }

  applyConstrain() {
    const maxLen = this.len * (2 - this.stiffness);
    const minLen = this.len * this.stiffness;
    const dx = this.p1.x - this.p2.x;
    const dy = this.p1.y - this.p2.y;
    const curLen = Math.sqrt(dx * dx + dy * dy);
    let diff = 0;
    if (curLen > maxLen) diff = curLen - maxLen;
    else if (curLen < minLen) diff = curLen - minLen;
    else return;
    const dispVec = [(diff * dx) / curLen, (diff * dy) / curLen];
    let p1Factor = this.p2.mass / (this.p1.mass + this.p2.mass);
    let p2Factor = 1 - p1Factor;
    if (this.p1.isFixed) {
      p1Factor = 0;
      p2Factor = 1;
    } else if (this.p2.isFixed) {
      p1Factor = 1;
      p2Factor = 0;
    }
    this.p1.x -= dispVec[0] * p1Factor;
    this.p1.y -= dispVec[1] * p1Factor;
    this.p2.x += dispVec[0] * p2Factor;
    this.p2.y += dispVec[1] * p2Factor;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.strokeStyle = "white";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(this.p1.x, this.p1.y);
    ctx.lineTo(this.p2.x, this.p2.y);
    ctx.stroke();
  }
}
