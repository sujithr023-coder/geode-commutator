class Player {
  constructor(x, y) {
    this.spawnX = x;
    this.spawnY = y;
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.radius = 14;
    this.speed = 920;
    this.damping = 0.86;
    this.polarity = 1; // 1 = cyan (+), -1 = amber (-)
    this.pulseTimer = 0;
    this.invulnTimer = 0;
  }

  reset(x = this.spawnX, y = this.spawnY) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.invulnTimer = 0.75;
  }

  triggerPulse() {
    this.polarity *= -1;
    this.pulseTimer = 0.35;
  }

  update(dt, controls, bounds) {
    const move = controls.getMoveVector();
    this.vx += move.x * this.speed * dt;
    this.vy += move.y * this.speed * dt;

    const frameDamping = Math.pow(this.damping, dt * 60);
    this.vx *= frameDamping;
    this.vy *= frameDamping;

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    // Keep inside arena bounds
    const pad = this.radius + 8;
    if (this.x < pad) {
      this.x = pad;
      this.vx = 0;
    } else if (this.x > bounds.width - pad) {
      this.x = bounds.width - pad;
      this.vx = 0;
    }

    if (this.y < pad) {
      this.y = pad;
      this.vy = 0;
    } else if (this.y > bounds.height - pad) {
      this.y = bounds.height - pad;
      this.vy = 0;
    }

    if (this.pulseTimer > 0) {
      this.pulseTimer = Math.max(0, this.pulseTimer - dt);
    }
    if (this.invulnTimer > 0) {
      this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    }
  }

  render(ctx) {
    const color = this.polarity > 0 ? "#42d6ff" : "#ffb84d";

    ctx.save();
    ctx.translate(this.x, this.y);

    // Commutation pulse ring
    if (this.pulseTimer > 0) {
      const progress = 1 - this.pulseTimer / 0.35;
      const ringRadius = this.radius + progress * 65;
      ctx.beginPath();
      ctx.arc(0, 0, ringRadius, 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.globalAlpha = 1 - progress;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    if (this.invulnTimer > 0 && Math.floor(this.invulnTimer * 16) % 2 === 0) {
      ctx.globalAlpha = 0.45;
    }

    // Probe body
    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#182235";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = color;
    ctx.stroke();

    // Inner polarity core
    ctx.beginPath();
    ctx.arc(0, 0, this.radius * 0.42, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();

    ctx.restore();
  }
}
