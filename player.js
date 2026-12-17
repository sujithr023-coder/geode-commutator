class Player {
  constructor(x, y) {
    this.spawnX = x;
    this.spawnY = y;
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.radius = 16;
    this.speed = 920;
    this.damping = 0.86;
    this.polarity = 1; // 1 = cyan (+), -1 = amber (-)

    // Animation state
    this.animTime = 0;
    this.moveFactor = 0; // 0 = idle, 1 = moving
    this.facing = 1; // 1 = right, -1 = left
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
    this.pulseTimer = 0.38;
  }

  update(dt, controls, bounds) {
    this.animTime += dt;

    const move = controls.getMoveVector();
    this.vx += move.x * this.speed * dt;
    this.vy += move.y * this.speed * dt;

    const frameDamping = Math.pow(this.damping, dt * 60);
    this.vx *= frameDamping;
    this.vy *= frameDamping;

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    if (Math.abs(move.x) > 0.05) {
      this.facing = move.x > 0 ? 1 : -1;
    }

    const speedMag = Math.hypot(this.vx, this.vy);
    this.moveFactor = Math.min(1, speedMag / 160);

    // Arena bounds collision
    const pad = this.radius + 10;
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
    const isMoving = this.moveFactor > 0.12;
    const isInteracting = this.pulseTimer > 0;

    // Idle breathing vs. movement stride bob
    const idleBob = Math.sin(this.animTime * 3.2) * 1.6;
    const walkBob = Math.abs(Math.sin(this.animTime * 11)) * 2.5 * this.moveFactor;
    const bobY = isMoving ? -walkBob : idleBob;
    const stride = isMoving ? Math.sin(this.animTime * 11) * 5 * this.moveFactor : 0;
    const tilt = (this.vx / 260) * 0.12;

    ctx.save();
    ctx.translate(this.x, this.y);

    // Interaction commutation pulse ring
    if (isInteracting) {
      const progress = 1 - this.pulseTimer / 0.38;
      const ringRadius = this.radius + progress * 68;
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

    // Ground shadow
    ctx.beginPath();
    ctx.ellipse(0, 15, 11, 4, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
    ctx.fill();

    // Character body transform
    ctx.translate(0, bobY);
    ctx.rotate(tilt);
    ctx.scale(this.facing, 1);

    // Legs (animated stride when moving)
    ctx.strokeStyle = "#2b3954";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-4, 6);
    ctx.lineTo(-4 - stride, 14);
    ctx.moveTo(4, 6);
    ctx.lineTo(4 + stride, 14);
    ctx.stroke();

    // Backpack commutator rig
    ctx.fillStyle = "#1f2a40";
    ctx.strokeStyle = "#4b618a";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(-11, -7, 6, 13, 2);
    ctx.fill();
    ctx.stroke();

    // Engineer suit torso
    ctx.fillStyle = "#283652";
    ctx.strokeStyle = "#6c84b0";
    ctx.beginPath();
    ctx.roundRect(-7, -7, 14, 15, 4);
    ctx.fill();
    ctx.stroke();

    // Helmet & glowing visor
    ctx.fillStyle = "#d9e4f5";
    ctx.beginPath();
    ctx.arc(0, -11, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isInteracting ? "#ffffff" : color;
    ctx.beginPath();
    ctx.roundRect(0, -13, 6.5, 4.5, 2);
    ctx.fill();

    // Held quartz-facet commutator
    const quartzX = isInteracting ? 14 : 11;
    const quartzY = isInteracting ? -4 : 0;
    ctx.save();
    ctx.translate(quartzX, quartzY);
    ctx.rotate(this.animTime * (isInteracting ? 8 : 2));
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(4.5, 0);
    ctx.lineTo(0, 6);
    ctx.lineTo(-4.5, 0);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }
}
