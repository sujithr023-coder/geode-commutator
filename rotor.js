class Rotor {
  constructor(x, y, length = 110, speed = 1.6, thickness = 10, angle = 0) {
    this.x = x;
    this.y = y;
    this.length = length;
    this.baseSpeed = speed;
    this.thickness = thickness;
    this.angle = angle;
    this.currentSpeed = 0;
  }

  update(dt, polarity = 1) {
    this.currentSpeed = this.baseSpeed * polarity;
    this.angle += this.currentSpeed * dt;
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
    const active = polarity !== 0;
    const accent = !active ? "#475569" : polarity > 0 ? "#ff5c7a" : "#b86bff";
    const syncColor = !active ? "#64748b" : polarity > 0 ? "#42d6ff" : "#ffb84d";

    ctx.save();

    // Rotor arm
    ctx.lineCap = "round";
    ctx.lineWidth = this.thickness;
    ctx.strokeStyle = accent;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Rotating mechanical gear teeth & quartz-facet hub
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);

    const gearR = this.thickness * 1.15;
    ctx.fillStyle = "#1b2436";
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, gearR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Synchronized quartz facet inside hub
    const qR = gearR * 0.55;
    ctx.beginPath();
    ctx.moveTo(0, -qR);
    ctx.lineTo(qR * 0.85, 0);
    ctx.lineTo(0, qR);
    ctx.lineTo(-qR * 0.85, 0);
    ctx.closePath();
    ctx.fillStyle = syncColor;
    ctx.fill();

    // Rotor state indicator LED
    ctx.beginPath();
    ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = active ? "#ffffff" : "#334155";
    ctx.fill();

    ctx.restore();
  }
}
