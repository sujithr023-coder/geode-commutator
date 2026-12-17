class GeodeEnvironment {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.time = 0;

    this.particles = Array.from({ length: 55 }, () => this._createParticle(true));
    this.wallClusters = this._buildWallClusters();
    this.backdropCanvas = this._buildStaticBackdrop();
  }

  _createParticle(randomY = false) {
    const palette = ["#42d6ff", "#8a6bff", "#c45cff", "#3b82f6"];
    return {
      x: Math.random() * this.width,
      y: randomY ? Math.random() * this.height : this.height + 10,
      vx: (Math.random() - 0.5) * 14,
      vy: -8 - Math.random() * 18,
      size: 1.2 + Math.random() * 2.6,
      alpha: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
    };
  }

  _buildWallClusters() {
    const clusters = [];
    const specs = [
      { x: 32, y: 80, angle: 0.35, scale: 1.15, color: "#7c3aed" },
      { x: 24, y: 240, angle: 0.1, scale: 0.9, color: "#2563eb" },
      { x: 30, y: 450, angle: -0.25, scale: 1.2, color: "#06b6d4" },
      { x: 928, y: 110, angle: Math.PI - 0.3, scale: 1.1, color: "#a855f7" },
      { x: 936, y: 310, angle: Math.PI + 0.1, scale: 0.95, color: "#38bdf8" },
      { x: 924, y: 490, angle: Math.PI + 0.35, scale: 1.25, color: "#8b5cf6" },
      { x: 180, y: 22, angle: Math.PI / 2 + 0.15, scale: 0.95, color: "#3b82f6" },
      { x: 480, y: 18, angle: Math.PI / 2, scale: 1.05, color: "#a855f7" },
      { x: 770, y: 24, angle: Math.PI / 2 - 0.2, scale: 0.9, color: "#22d3ee" },
      { x: 210, y: 582, angle: -Math.PI / 2 - 0.15, scale: 1.0, color: "#06b6d4" },
      { x: 520, y: 584, angle: -Math.PI / 2 + 0.1, scale: 1.1, color: "#7c3aed" },
      { x: 790, y: 580, angle: -Math.PI / 2 + 0.2, scale: 0.95, color: "#3b82f6" },
    ];
    for (const s of specs) {
      clusters.push({
        ...s,
        phase: Math.random() * Math.PI * 2,
      });
    }
    return clusters;
  }

  _buildStaticBackdrop() {
    const off = document.createElement("canvas");
    off.width = this.width;
    off.height = this.height;
    const ctx = off.getContext("2d");

    // Deep underground cave gradient
    const bg = ctx.createRadialGradient(
      this.width * 0.5,
      this.height * 0.5,
      60,
      this.width * 0.5,
      this.height * 0.5,
      this.width * 0.68
    );
    bg.addColorStop(0, "#121733");
    bg.addColorStop(0.55, "#0b0e20");
    bg.addColorStop(1, "#05060f");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, this.width, this.height);

    // Reflective mineral floor facets
    const facets = [
      { pts: [[120, 120], [280, 95], [340, 210], [180, 250]], c1: "rgba(66, 214, 255, 0.04)", c2: "rgba(138, 107, 255, 0.01)" },
      { pts: [[560, 110], [760, 140], [710, 270], [520, 230]], c1: "rgba(168, 85, 247, 0.05)", c2: "rgba(59, 130, 246, 0.01)" },
      { pts: [[200, 350], [410, 320], [460, 470], [250, 500]], c1: "rgba(56, 189, 248, 0.045)", c2: "rgba(124, 58, 237, 0.01)" },
      { pts: [[540, 340], [790, 360], [820, 510], [580, 490]], c1: "rgba(139, 92, 246, 0.045)", c2: "rgba(34, 211, 238, 0.01)" },
    ];

    for (const f of facets) {
      const grad = ctx.createLinearGradient(f.pts[0][0], f.pts[0][1], f.pts[2][0], f.pts[2][1]);
      grad.addColorStop(0, f.c1);
      grad.addColorStop(1, f.c2);
      ctx.beginPath();
      ctx.moveTo(f.pts[0][0], f.pts[0][1]);
      for (let i = 1; i < f.pts.length; i++) {
        ctx.lineTo(f.pts[i][0], f.pts[i][1]);
      }
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = "rgba(148, 163, 255, 0.06)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Subtle hexagonal/crystalline floor grid
    ctx.strokeStyle = "rgba(76, 110, 180, 0.1)";
    ctx.lineWidth = 1;
    const step = 48;
    for (let x = step; x < this.width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, this.height);
      ctx.stroke();
    }
    for (let y = step; y < this.height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
      ctx.stroke();
    }

    // Dark geode cavern rock border
    ctx.strokeStyle = "#191c36";
    ctx.lineWidth = 18;
    ctx.strokeRect(0, 0, this.width, this.height);

    // Quartz formations along the walls
    for (const cl of this.wallClusters) {
      this._drawQuartzCluster(ctx, cl.x, cl.y, cl.angle, cl.scale, cl.color);
    }

    return off;
  }

  _drawQuartzCluster(ctx, x, y, angle, scale, baseColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    const shards = [
      { ox: 0, oy: -12, len: 34, w: 9, rot: -0.22 },
      { ox: 0, oy: 0, len: 46, w: 12, rot: 0.04 },
      { ox: 0, oy: 12, len: 30, w: 8, rot: 0.28 },
    ];

    for (const s of shards) {
      ctx.save();
      ctx.translate(s.ox, s.oy);
      ctx.rotate(s.rot);

      const grad = ctx.createLinearGradient(0, 0, s.len, 0);
      grad.addColorStop(0, "rgba(18, 22, 48, 0.95)");
      grad.addColorStop(0.55, baseColor);
      grad.addColorStop(1, "#e0f7ff");

      ctx.beginPath();
      ctx.moveTo(0, -s.w * 0.5);
      ctx.lineTo(s.len * 0.72, -s.w * 0.38);
      ctx.lineTo(s.len, 0);
      ctx.lineTo(s.len * 0.72, s.w * 0.38);
      ctx.lineTo(0, s.w * 0.5);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.globalAlpha = 0.85;
      ctx.fill();

      ctx.strokeStyle = "rgba(224, 247, 255, 0.45)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  update(dt) {
    this.time += dt;
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.x += (p.vx + Math.sin(this.time * 1.5 + p.phase) * 8) * dt;
      p.y += p.vy * dt;

      if (p.y < -10 || p.x < -15 || p.x > this.width + 15) {
        this.particles[i] = this._createParticle(false);
      }
    }
  }

  renderBackground(ctx) {
    ctx.drawImage(this.backdropCanvas, 0, 0);
  }

  renderAtmosphere(ctx, player, crystals, commutators) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    // Glowing wall crystal blooms
    for (const cl of this.wallClusters) {
      const pulse = 0.75 + Math.sin(this.time * 1.8 + cl.phase) * 0.25;
      const r = 68 * cl.scale;
      const grad = ctx.createRadialGradient(cl.x, cl.y, 4, cl.x, cl.y, r);
      grad.addColorStop(0, cl.color);
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.globalAlpha = 0.16 * pulse;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cl.x, cl.y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Dynamic entity light blooms
    if (player) {
      const pColor = player.polarity > 0 ? "rgba(66, 214, 255, 0.22)" : "rgba(255, 184, 77, 0.22)";
      const pGrad = ctx.createRadialGradient(player.x, player.y, 4, player.x, player.y, 85);
      pGrad.addColorStop(0, pColor);
      pGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.arc(player.x, player.y, 85, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const c of crystals) {
      if (c.collected) continue;
      const cColor = c.polarity > 0 ? "rgba(66, 214, 255, 0.16)" : "rgba(255, 184, 77, 0.16)";
      const cGrad = ctx.createRadialGradient(c.x, c.y, 2, c.x, c.y, 48);
      cGrad.addColorStop(0, cColor);
      cGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = cGrad;
      ctx.beginPath();
      ctx.arc(c.x, c.y, 48, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const cm of commutators) {
      const cmColor = cm.polarity > 0 ? "rgba(56, 189, 248, 0.18)" : "rgba(168, 85, 247, 0.2)";
      const cmGrad = ctx.createRadialGradient(cm.x, cm.y, 4, cm.x, cm.y, 70);
      cmGrad.addColorStop(0, cmColor);
      cmGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = cmGrad;
      ctx.beginPath();
      ctx.arc(cm.x, cm.y, 70, 0, Math.PI * 2);
      ctx.fill();
    }

    // Animated floating particles
    for (const p of this.particles) {
      ctx.globalAlpha = p.alpha * (0.7 + 0.3 * Math.sin(this.time * 2.5 + p.phase));
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}

class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.width = canvas.width;
    this.height = canvas.height;

    this.controls = new Controls(canvas);
    this.ui = new UI();
    this.environment = new GeodeEnvironment(this.width, this.height);

    this.mode = "MENU"; // MENU, LEVEL_SELECT, INSTRUCTIONS, PLAYING, PAUSED, LEVEL_COMPLETE, GAME_COMPLETE
    this.soundEnabled = true;
    this.audioCtx = null;
    this.levelIndex = 0;
    this.elapsed = 0;
    this.lastTime = 0;

    this.level = null;
    this.player = null;
    this.sparks = [];
    this.dcPhase = 0;
    this.matchFeedback = null; // { text, color, x, y, timer }
    this.mismatchCooldown = 0;
    this.interruptionTimer = 14;
    this.rotorSoundTimer = 0;
    this.transitionAlpha = 1;
    this.loadLevel(0);

    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }

  spawnSparks(x, y, color, count = 10) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * 110;
      this.sparks.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        life: 0.25 + Math.random() * 0.2,
        maxLife: 0.45,
        color,
      });
    }
  }

  loadLevel(index) {
    this.levelIndex = index;
    this.level = createLevelState(index);
    this.movesRemaining = this.level.moveBudget;
    this.interruptionTimer = 14;
    this.transitionAlpha = 1;
    this.player = new Player(this.level.spawn.x, this.level.spawn.y);
  }

  playTone(freq, duration = 0.08, type = "sine", volume = 0.08) {
    if (!this.soundEnabled) return;
    try {
      if (!this.audioCtx) {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(volume, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + duration);
    } catch {
      // Ignore audio errors if blocked by browser autoplay policy
    }
  }

  playMatchSound() {
    this.playTone(740, 0.09, "sine", 0.09);
    setTimeout(() => this.playTone(988, 0.14, "sine", 0.09), 65);
  }

  playWarningSound() {
    this.playTone(190, 0.12, "sawtooth", 0.06);
  }

  playLevelCompleteSound() {
    this.playTone(523, 0.1, "triangle", 0.09);
    setTimeout(() => this.playTone(659, 0.1, "triangle", 0.09), 90);
    setTimeout(() => this.playTone(784, 0.22, "triangle", 0.1), 180);
  }

  update(dt) {
    this.environment.update(dt);
    if (this.transitionAlpha > 0) {
      this.transitionAlpha = Math.max(0, this.transitionAlpha - dt * 2.5);
    }

    if (this.controls.wasPressed("KeyM")) {
      this.soundEnabled = !this.soundEnabled;
    }

    if (this.mode === "MENU") {
      const buttons = this.ui.getMenuButtons(this.width, this.height, this.soundEnabled);
      const hovered = this.ui.hitTest(buttons, this.controls.pointer);
      this.canvas.style.cursor = hovered ? "pointer" : "default";

      if (this.controls.pointer.clicked && hovered) {
        this.playTone(520, 0.07);
        if (hovered.id === "start") {
          this.elapsed = 0;
          this.loadLevel(0);
          this.mode = "PLAYING";
        } else if (hovered.id === "levels") {
          this.mode = "LEVEL_SELECT";
        } else if (hovered.id === "instructions") {
          this.mode = "INSTRUCTIONS";
        } else if (hovered.id === "sound") {
          this.soundEnabled = !this.soundEnabled;
        }
        return;
      }

      if (this.controls.wasPressed("Space") || this.controls.wasPressed("Enter")) {
        this.elapsed = 0;
        this.loadLevel(0);
        this.mode = "PLAYING";
      }
      return;
    }

    if (this.mode === "LEVEL_SELECT") {
      const buttons = this.ui.getLevelButtons(this.width, this.height, LEVELS);
      const hovered = this.ui.hitTest(buttons, this.controls.pointer);
      this.canvas.style.cursor = hovered ? "pointer" : "default";

      if (this.controls.pointer.clicked && hovered) {
        this.playTone(520, 0.07);
        if (hovered.id === "back") {
          this.mode = "MENU";
        } else if (typeof hovered.levelIndex === "number") {
          this.elapsed = 0;
          this.loadLevel(hovered.levelIndex);
          this.mode = "PLAYING";
        }
      }
      return;
    }

    if (this.mode === "INSTRUCTIONS") {
      const buttons = this.ui.getBackButton(this.width, this.height);
      const hovered = this.ui.hitTest(buttons, this.controls.pointer);
      this.canvas.style.cursor = hovered ? "pointer" : "default";

      if ((this.controls.pointer.clicked && hovered) || this.controls.wasPressed("Escape")) {
        this.playTone(440, 0.07);
        this.mode = "MENU";
      }
      return;
    }

    this.canvas.style.cursor = "default";

    if (this.mode === "LEVEL_COMPLETE" || this.mode === "GAME_COMPLETE" || this.mode === "GAME_OVER") {
      const buttons = this.ui.getEndScreenButtons(this.width, this.height, this.mode);
      const hovered = this.ui.hitTest(buttons, this.controls.pointer);
      this.canvas.style.cursor = hovered ? "pointer" : "default";

      if (this.controls.pointer.clicked && hovered) {
        this.playTone(520, 0.07);
        if (hovered.id === "next") {
          this.loadLevel(this.levelIndex + 1);
          this.mode = "PLAYING";
        } else if (hovered.id === "restart") {
          if (this.mode === "GAME_COMPLETE") {
            this.elapsed = 0;
            this.loadLevel(0);
          } else {
            this.loadLevel(this.levelIndex);
          }
          this.mode = "PLAYING";
        } else if (hovered.id === "menu") {
          this.mode = "MENU";
        }
        return;
      }

      if (this.controls.wasPressed("Space") || this.controls.wasPressed("Enter")) {
        if (this.mode === "LEVEL_COMPLETE") {
          this.loadLevel(this.levelIndex + 1);
        } else if (this.mode === "GAME_COMPLETE") {
          this.elapsed = 0;
          this.loadLevel(0);
        } else {
          this.loadLevel(this.levelIndex);
        }
        this.mode = "PLAYING";
      }
      return;
    }

    if (this.controls.wasPressed("KeyP")) {
      this.mode = this.mode === "PLAYING" ? "PAUSED" : "PLAYING";
      return;
    }

    if (this.mode !== "PLAYING") return;

    if (this.controls.wasPressed("KeyR")) {
      this.loadLevel(this.levelIndex);
      return;
    }

    this.elapsed += dt;

    if (this.controls.wasPressed("Space")) {
      this.player.triggerPulse();
      this.movesRemaining = Math.max(0, this.movesRemaining - 1);
      for (const cm of this.level.commutators) {
        const dist = Math.hypot(this.player.x - cm.x, this.player.y - cm.y);
        if (dist <= 95) {
          if (cm.toggle()) {
            this.spawnSparks(cm.x, cm.y, cm.polarity > 0 ? "#42d6ff" : "#ffb84d", 10);
            this.playTone(cm.polarity > 0 ? 580 : 420, 0.08);
          } else {
            this.spawnSparks(cm.x, cm.y, "#ef4444", 6);
            this.playTone(180, 0.1);
          }
        }
      }
    }

    if (this.controls.wasPressed("KeyE")) {
      for (const cm of this.level.commutators) {
        const dist = Math.hypot(this.player.x - cm.x, this.player.y - cm.y);
        if (dist <= 95) {
          cm.togglePower();
          this.playTone(cm.enabled ? 620 : 300, 0.08);
        }
      }
    }

    if (this.controls.pointer.clicked) {
      for (const cm of this.level.commutators) {
        if (cm.hitsPoint(this.controls.pointer.x, this.controls.pointer.y)) {
          this.movesRemaining = Math.max(0, this.movesRemaining - 1);
          if (cm.toggle()) {
            this.spawnSparks(cm.x, cm.y, cm.polarity > 0 ? "#42d6ff" : "#ffb84d", 10);
            this.playTone(cm.polarity > 0 ? 580 : 420, 0.08);
          } else {
            this.spawnSparks(cm.x, cm.y, "#ef4444", 6);
            this.playTone(180, 0.1);
          }
        }
      }
    }

    this.player.update(dt, this.controls, { width: this.width, height: this.height });

    const activeCm = this.level.commutators.find((c) => c.enabled);
    const rotorPolarity = activeCm ? activeCm.polarity : 0;
    if (activeCm) {
      this.dcPhase += dt * 1.4 * activeCm.polarity;
      this.rotorSoundTimer -= dt;
      if (this.rotorSoundTimer <= 0 && this.level.rotors.length > 0) {
        this.rotorSoundTimer = 0.55;
        this.playTone(110, 0.04, "triangle", 0.02);
      }
      this.interruptionTimer -= dt;
      if (this.interruptionTimer <= 0) {
        this.interruptionTimer = 14;
        activeCm.enabled = false;
        this.spawnSparks(activeCm.x, activeCm.y, "#f87171", 12);
        this.playTone(220, 0.14);
        this.matchFeedback = {
          text: "CURRENT INTERRUPTED — PRESS E NEAR COMMUTATOR",
          color: "#f87171",
          x: this.width / 2,
          y: 105,
          timer: 2.2,
        };
      }
    }

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.life -= dt;
      if (s.life <= 0) this.sparks.splice(i, 1);
    }

    const avgRotorSpeed =
      this.level.rotors.length > 0
        ? this.level.rotors.reduce((sum, r) => sum + Math.abs(r.baseSpeed), 0) / this.level.rotors.length
        : 1.6;

    for (const cm of this.level.commutators) {
      cm.update(dt * (avgRotorSpeed / 1.6));
    }

    if (this.mismatchCooldown > 0) {
      this.mismatchCooldown = Math.max(0, this.mismatchCooldown - dt);
    }
    if (this.matchFeedback) {
      this.matchFeedback.timer -= dt;
      this.matchFeedback.y -= 18 * dt;
      if (this.matchFeedback.timer <= 0) this.matchFeedback = null;
    }

    for (const crystal of this.level.crystals) {
      crystal.update(dt);
      if (!crystal.collected) {
        const dist = Math.hypot(this.player.x - crystal.x, this.player.y - crystal.y);
        if (dist < this.player.radius + crystal.radius) {
          const brushMatch = Boolean(activeCm) && activeCm.polarity === crystal.polarity;
          const quartzMatch = this.player.polarity === crystal.polarity;
          const rotorSync =
            Boolean(activeCm) &&
            this.level.rotors.every(
              (r) => r.currentSpeed !== 0 && Math.sign(r.currentSpeed) === Math.sign(r.baseSpeed * activeCm.polarity)
            );
          const dcConnected = Boolean(activeCm);

          if (brushMatch && quartzMatch && rotorSync && dcConnected) {
            crystal.collected = true;
            this.movesRemaining += 1; // Exact match refunds one move
            this.spawnSparks(crystal.x, crystal.y, crystal.polarity > 0 ? "#42d6ff" : "#ffb84d", 14);
            this.playMatchSound();
            this.matchFeedback = {
              text: "EXACT MATCH +1 MOVE",
              color: "#34d399",
              x: crystal.x,
              y: crystal.y - 20,
              timer: 1.0,
            };
          } else if (this.mismatchCooldown <= 0) {
            this.mismatchCooldown = 0.65;
            this.spawnSparks(crystal.x, crystal.y, "#ef4444", 8);
            this.playWarningSound();
            this.matchFeedback = {
              text: "MISMATCH — NO REFUND",
              color: "#f87171",
              x: crystal.x,
              y: crystal.y - 20,
              timer: 0.9,
            };
          }
        }
      }
    }

    for (const rotor of this.level.rotors) {
      rotor.update(dt, rotorPolarity);
      if (this.player.invulnTimer <= 0 && rotor.hitsCircle(this.player.x, this.player.y, this.player.radius)) {
        this.player.reset();
      }
    }

    for (const shard of this.level.shards) {
      shard.update(dt);
      shard.interfering = false;
      for (const cm of this.level.commutators) {
        if (shard.hitsCircle(cm.x, cm.y, cm.radius)) {
          shard.interfering = true;
          if (cm.enabled) {
            cm.enabled = false;
            this.spawnSparks(cm.x, cm.y, "#f43f5e", 10);
            this.playTone(210, 0.12);
            this.matchFeedback = {
              text: "SHARD INTERFERENCE — CONNECTION INTERRUPTED",
              color: "#f43f5e",
              x: cm.x,
              y: cm.y - 36,
              timer: 1.4,
            };
          }
        }
      }
      if (this.player.invulnTimer <= 0 && shard.hitsCircle(this.player.x, this.player.y, this.player.radius)) {
        this.player.reset();
      }
    }

    const allCollected = this.level.crystals.every((c) => c.collected);
    const rotorSyncedNow =
      Boolean(activeCm) &&
      this.level.rotors.every(
        (r) => r.currentSpeed !== 0 && Math.sign(r.currentSpeed) === Math.sign(r.baseSpeed * activeCm.polarity)
      );

    if (allCollected && Boolean(activeCm) && rotorSyncedNow) {
      this.playLevelCompleteSound();
      if (this.levelIndex + 1 < LEVELS.length) {
        this.mode = "LEVEL_COMPLETE";
      } else {
        this.mode = "GAME_COMPLETE";
      }
    } else if (this.movesRemaining <= 0) {
      this.playWarningSound();
      this.mode = "GAME_OVER";
    }
  }

  renderGrid(ctx) {
    ctx.save();
    ctx.strokeStyle = "rgba(42, 57, 80, 0.28)";
    ctx.lineWidth = 1;
    const step = 40;
    for (let x = step; x < this.width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, this.height);
      ctx.stroke();
    }
    for (let y = step; y < this.height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  renderDCPathways(ctx, activeCm) {
    if (this.level.commutators.length === 0) return;
    const source = activeCm || this.level.commutators[0];
    const connected = Boolean(activeCm);
    const color = !connected ? "rgba(100, 116, 139, 0.35)" : source.polarity > 0 ? "rgba(66, 214, 255, 0.38)" : "rgba(255, 184, 77, 0.38)";
    const particleColor = source.polarity > 0 ? "#42d6ff" : "#ffb84d";

    ctx.save();
    // Inter-commutator bus lines for multi-commutator arrays
    if (this.level.commutators.length > 1) {
      ctx.beginPath();
      for (let i = 0; i < this.level.commutators.length; i++) {
        const cm = this.level.commutators[i];
        if (i === 0) ctx.moveTo(cm.x, cm.y);
        else ctx.lineTo(cm.x, cm.y);
      }
      ctx.strokeStyle = connected ? "rgba(168, 85, 247, 0.45)" : "rgba(100, 116, 139, 0.28)";
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    for (const crystal of this.level.crystals) {
      if (crystal.collected) continue;
      ctx.beginPath();
      ctx.moveTo(source.x, source.y);
      ctx.lineTo(crystal.x, crystal.y);
      ctx.strokeStyle = color;
      ctx.lineWidth = connected ? 2 : 1.2;
      if (!connected) ctx.setLineDash([5, 7]);
      else ctx.setLineDash([]);
      ctx.stroke();

      // Animated current particles along pathway
      if (connected) {
        for (let k = 0; k < 2; k++) {
          const t = ((this.dcPhase + k * 0.5) % 1 + 1) % 1;
          const px = source.x + (crystal.x - source.x) * t;
          const py = source.y + (crystal.y - source.y) * t;
          ctx.beginPath();
          ctx.arc(px, py, 2.8, 0, Math.PI * 2);
          ctx.fillStyle = particleColor;
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    this.environment.renderBackground(ctx);
    if (this.level && this.level.theme === "crimson_violet") {
      ctx.save();
      ctx.fillStyle = "rgba(88, 28, 135, 0.16)";
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.restore();
    }

    if (this.mode === "MENU") {
      this.environment.renderAtmosphere(ctx, null, [], []);
      this.ui.renderMainMenu(ctx, this.width, this.height, this.controls.pointer, this.soundEnabled, this.environment.time);
      return;
    }

    if (this.mode === "LEVEL_SELECT") {
      this.environment.renderAtmosphere(ctx, null, [], []);
      this.ui.renderLevelSelect(ctx, this.width, this.height, this.controls.pointer, LEVELS);
      return;
    }

    if (this.mode === "INSTRUCTIONS") {
      this.environment.renderAtmosphere(ctx, null, [], []);
      this.ui.renderInstructions(ctx, this.width, this.height, this.controls.pointer);
      return;
    }

    const activeCm = this.level.commutators.find((c) => c.enabled);
    const rotorPolarity = activeCm ? activeCm.polarity : 0;

    this.renderDCPathways(ctx, activeCm);

    for (const cm of this.level.commutators) {
      cm.render(ctx);
    }
    for (const crystal of this.level.crystals) {
      crystal.render(ctx);
    }
    for (const rotor of this.level.rotors) {
      rotor.render(ctx, rotorPolarity);
    }
    for (const shard of this.level.shards) {
      shard.render(ctx);
    }

    // Electrical feedback sparks
    for (const s of this.sparks) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, s.life / s.maxLife);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    this.player.render(ctx);

    if (this.matchFeedback) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, this.matchFeedback.timer * 1.5);
      ctx.font = "700 13px 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = this.matchFeedback.color;
      ctx.fillText(this.matchFeedback.text, this.matchFeedback.x, this.matchFeedback.y);
      ctx.restore();
    }

    this.environment.renderAtmosphere(ctx, this.player, this.level.crystals, this.level.commutators);

    const collected = this.level.crystals.filter((c) => c.collected).length;
    const dcConnected = Boolean(activeCm);
    const voltage = dcConnected ? 12.0 * activeCm.polarity : 0.0;
    const current = dcConnected ? 1.2 + collected * 0.4 : 0.0;
    const brushPolarity = activeCm ? activeCm.polarity : 1;
    const rotorSynced =
      dcConnected &&
      this.level.rotors.every(
        (r) => r.currentSpeed !== 0 && Math.sign(r.currentSpeed) === Math.sign(r.baseSpeed * activeCm.polarity)
      );
    const shardInterfering = this.level.shards.some((s) => s.interfering);
    const hazardWarning = shardInterfering
      ? "SHARD INTERFERENCE DETECTED"
      : !dcConnected
      ? "DC DISCONNECTED — RESTORE CONTACT"
      : null;

    this.ui.renderHUD(ctx, {
      levelName: this.level.name,
      collected,
      total: this.level.crystals.length,
      polarity: this.player.polarity,
      elapsed: this.elapsed,
      width: this.width,
      dcConnected,
      voltage,
      current,
      movesRemaining: this.movesRemaining,
      rotorSynced,
      brushPolarity,
      hazardWarning,
    });

    if (this.mode === "MENU") {
      this.ui.renderOverlay(
        ctx,
        this.width,
        this.height,
        "G0779: GEODE COMMUTATOR",
        "WASD / Arrows to move  •  SPACE to flip polarity & toggle commutators",
        "Press SPACE or ENTER to start"
      );
    } else if (this.mode === "PAUSED") {
      this.ui.renderOverlay(
        ctx,
        this.width,
        this.height,
        "PAUSED",
        "Press P to resume  •  R to restart level",
        "G0779: Geode Commutator"
      );
    } else if (this.mode === "LEVEL_COMPLETE") {
      this.ui.renderEndScreen(
        ctx,
        this.width,
        this.height,
        this.controls.pointer,
        "SECTOR HARMONIZED",
        `Completed ${this.level.name}`,
        "LEVEL_COMPLETE"
      );
    } else if (this.mode === "GAME_OVER") {
      this.ui.renderEndScreen(
        ctx,
        this.width,
        this.height,
        this.controls.pointer,
        "OUT OF MOVES",
        `Move budget depleted in ${this.level.name}`,
        "GAME_OVER"
      );
    } else if (this.mode === "GAME_COMPLETE") {
      this.ui.renderEndScreen(
        ctx,
        this.width,
        this.height,
        this.controls.pointer,
        "ALL GEODES COMMUTATED",
        `Total Time: ${this.elapsed.toFixed(1)}s`,
        "GAME_COMPLETE"
      );
    }

    if (this.transitionAlpha > 0) {
      ctx.save();
      ctx.fillStyle = `rgba(5, 6, 15, ${this.transitionAlpha})`;
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.restore();
    }
  }

  _loop(timestamp) {
    const dt = Math.min(0.05, (timestamp - this.lastTime) / 1000 || 0);
    this.lastTime = timestamp;

    this.update(dt);
    this.render();
    this.controls.endFrame();

    requestAnimationFrame(this._loop);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("gameCanvas");
  new Game(canvas);
});
