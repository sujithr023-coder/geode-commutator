class Commutator {
  constructor(x, y, radius = 22) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.polarity = 1; // 1 or -1
    this.cooldown = 0;
    this.ringAngle = 0;
  }

  toggle() {
    if (this.cooldown > 0) return false;
    this.polarity *= -1;
    this.cooldown = 0.25;
    return true;
  }

  update(dt) {
    if (this.cooldown > 0) {
      this.cooldown = Math.max(0, this.cooldown - dt);
    }
    this.ringAngle += dt * 2.2 * this.polarity;
  }

  render(ctx) {
    const color = this.polarity > 0 ? "#42d6ff" : "#ffb84d";

    ctx.save();
    ctx.translate(this.x, this.y);

    // Rotating outer commutator ring
    ctx.rotate(this.ringAngle);
    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 0.75);
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, this.radius, Math.PI, Math.PI * 1.75);
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.stroke();

    // Inner core
    ctx.beginPath();
    ctx.arc(0, 0, this.radius * 0.45, 0, Math.PI * 2);
    ctx.fillStyle = "#162033";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

    ctx.restore();
  }
}
