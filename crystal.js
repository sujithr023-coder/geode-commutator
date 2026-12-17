class Crystal {
  constructor(x, y, polarity = 1, radius = 14) {
    this.x = x;
    this.y = y;
    this.polarity = polarity; // 1 = cyan (+), -1 = amber (-)
    this.radius = radius;
    this.collected = false;
    this.pulseTime = Math.random() * Math.PI * 2;
  }

  update(dt) {
    this.pulseTime += dt * 3.5;
  }

  render(ctx) {
    if (this.collected) return;

    const pulse = 1 + Math.sin(this.pulseTime) * 0.12;
    const r = this.radius * pulse;
    const color = this.polarity > 0 ? "#42d6ff" : "#ffb84d";
    const glow = this.polarity > 0 ? "rgba(66, 214, 255, 0.25)" : "rgba(255, 184, 77, 0.25)";

    ctx.save();
    ctx.translate(this.x, this.y);

    // Outer glow
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.6, 0, Math.PI * 2);
    ctx.fillStyle = glow;
    ctx.fill();

    // Diamond crystal body
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r * 0.85, 0);
    ctx.lineTo(0, r);
    ctx.lineTo(-r * 0.85, 0);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

    ctx.restore();
  }
}
