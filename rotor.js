class Rotor {
  constructor(x, y, length = 110, speed = 1.6, thickness = 10, angle = 0) {
    this.x = x;
    this.y = y;
    this.length = length;
    this.baseSpeed = speed;
    this.thickness = thickness;
    this.angle = angle;
  }

  update(dt, polarity = 1) {
    this.angle += this.baseSpeed * polarity * dt;
  }

  getEndpoints() {
    const half = this.length / 2;
    const cos = Math.cos(this.angle);
    const sin = Math.sin(this.angle);
    return {
      x1: this.x - cos * half,
      y1: this.y - sin * half,
      x2: this.x + cos * half,
      y2: this.y + sin * half,
    };
  }

  hitsCircle(cx, cy, cr) {
    const { x1, y1, x2, y2 } = this.getEndpoints();
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    let t = 0;
    if (lenSq > 0) {
      t = Math.max(0, Math.min(1, ((cx - x1) * dx + (cy - y1) * dy) / lenSq));
    }
    const closestX = x1 + t * dx;
    const closestY = y1 + t * dy;
    const dist = Math.hypot(cx - closestX, cy - closestY);
    return dist < cr + this.thickness / 2;
  }

  render(ctx, polarity = 1) {
    const { x1, y1, x2, y2 } = this.getEndpoints();
    const accent = polarity > 0 ? "#ff5c7a" : "#b86bff";

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineWidth = this.thickness;
    ctx.strokeStyle = accent;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Center hub
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.thickness * 0.8, 0, Math.PI * 2);
    ctx.fillStyle = "#1b2436";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#d9e4f5";
    ctx.stroke();
    ctx.restore();
  }
}
