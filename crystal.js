class Crystal {
  constructor(x, y, polarity = 1, radius = 14, motion = null) {
    this.baseX = x;
    this.baseY = y;
    this.x = x;
    this.y = y;
    this.polarity = polarity; // 1 = cyan (+), -1 = amber (-)
    this.radius = radius;
    this.motion = motion; // { ampX, ampY, speed }
    this.collected = false;
    this.pulseTime = Math.random() * Math.PI * 2;
  }

  update(dt) {
    this.pulseTime += dt * 3.5;
    if (this.motion && !this.collected) {
      const t = this.pulseTime * (this.motion.speed || 0.6);
      this.x = this.baseX + Math.sin(t) * (this.motion.ampX || 0);
      this.y = this.baseY + Math.cos(t) * (this.motion.ampY || 0);
    }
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

class ResonantShard {
  constructor(x, y, ampX = 0, ampY = 90, speed = 1.4, radius = 13) {
    this.baseX = x;
    this.baseY = y;
    this.x = x;
    this.y = y;
    this.ampX = ampX;
    this.ampY = ampY;
    this.speed = speed;
    this.radius = radius;
    this.time = Math.random() * Math.PI * 2;
    this.angle = 0;
    this.interfering = false;
  }

  update(dt) {
    this.time += dt * this.speed;
    this.angle += dt * 3.2;
    this.x = this.baseX + Math.sin(this.time) * this.ampX;
    this.y = this.baseY + Math.cos(this.time) * this.ampY;
  }

  hitsCircle(cx, cy, cr) {
    return Math.hypot(cx - this.x, cy - this.y) < cr + this.radius;
  }

  render(ctx) {
    ctx.save();

    // Dashed hazard path indicator
    ctx.strokeStyle = "rgba(244, 63, 94, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.moveTo(this.baseX - this.ampX, this.baseY - this.ampY);
    ctx.lineTo(this.baseX + this.ampX, this.baseY + this.ampY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.translate(this.x, this.y);

    // Warning ring when interfering
    if (this.interfering) {
      ctx.beginPath();
      ctx.arc(0, 0, this.radius + 10, 0, Math.PI * 2);
      ctx.strokeStyle = "#f43f5e";
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    // Animated jagged shard
    ctx.rotate(this.angle);
    ctx.beginPath();
    ctx.moveTo(0, -this.radius);
    ctx.lineTo(this.radius * 0.65, -this.radius * 0.2);
    ctx.lineTo(this.radius * 0.4, this.radius);
    ctx.lineTo(-this.radius * 0.65, this.radius * 0.2);
    ctx.closePath();
    ctx.fillStyle = "#f43f5e";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#ffe4e6";
    ctx.stroke();

    ctx.restore();
  }
}
