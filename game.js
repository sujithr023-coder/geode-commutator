class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.width = canvas.width;
    this.height = canvas.height;

    this.controls = new Controls(canvas);
    this.ui = new UI();

    this.mode = "MENU"; // MENU, PLAYING, PAUSED, LEVEL_COMPLETE, GAME_COMPLETE
    this.levelIndex = 0;
    this.elapsed = 0;
    this.lastTime = 0;

    this.level = null;
    this.player = null;
    this.loadLevel(0);

    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }

  loadLevel(index) {
    this.levelIndex = index;
    this.level = createLevelState(index);
    this.player = new Player(this.level.spawn.x, this.level.spawn.y);
  }

  update(dt) {
    if (this.mode === "MENU") {
      if (this.controls.wasPressed("Space") || this.controls.wasPressed("Enter")) {
        this.elapsed = 0;
        this.loadLevel(0);
        this.mode = "PLAYING";
      }
      return;
    }

    if (this.mode === "LEVEL_COMPLETE") {
      if (this.controls.wasPressed("Space") || this.controls.wasPressed("Enter")) {
        this.loadLevel(this.levelIndex + 1);
        this.mode = "PLAYING";
      }
      return;
    }

    if (this.mode === "GAME_COMPLETE") {
      if (this.controls.wasPressed("Space") || this.controls.wasPressed("Enter")) {
        this.elapsed = 0;
        this.loadLevel(0);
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
      for (const cm of this.level.commutators) {
        const dist = Math.hypot(this.player.x - cm.x, this.player.y - cm.y);
        if (dist <= 95) {
          cm.toggle();
        }
      }
    }

    this.player.update(dt, this.controls, { width: this.width, height: this.height });

    const rotorPolarity = this.level.commutators.length > 0 ? this.level.commutators[0].polarity : 1;

    for (const cm of this.level.commutators) {
      cm.update(dt);
    }

    for (const crystal of this.level.crystals) {
      crystal.update(dt);
      if (!crystal.collected && crystal.polarity === this.player.polarity) {
        const dist = Math.hypot(this.player.x - crystal.x, this.player.y - crystal.y);
        if (dist < this.player.radius + crystal.radius) {
          crystal.collected = true;
        }
      }
    }

    for (const rotor of this.level.rotors) {
      rotor.update(dt, rotorPolarity);
      if (this.player.invulnTimer <= 0 && rotor.hitsCircle(this.player.x, this.player.y, this.player.radius)) {
        this.player.reset();
      }
    }

    const allCollected = this.level.crystals.every((c) => c.collected);
    if (allCollected) {
      if (this.levelIndex + 1 < LEVELS.length) {
        this.mode = "LEVEL_COMPLETE";
      } else {
        this.mode = "GAME_COMPLETE";
      }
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

  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    this.renderGrid(ctx);

    const rotorPolarity = this.level.commutators.length > 0 ? this.level.commutators[0].polarity : 1;

    for (const cm of this.level.commutators) {
      cm.render(ctx);
    }
    for (const crystal of this.level.crystals) {
      crystal.render(ctx);
    }
    for (const rotor of this.level.rotors) {
      rotor.render(ctx, rotorPolarity);
    }

    this.player.render(ctx);

    const collected = this.level.crystals.filter((c) => c.collected).length;
    this.ui.renderHUD(ctx, {
      levelName: this.level.name,
      collected,
      total: this.level.crystals.length,
      polarity: this.player.polarity,
      elapsed: this.elapsed,
      width: this.width,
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
      this.ui.renderOverlay(
        ctx,
        this.width,
        this.height,
        "SECTOR HARMONIZED",
        `Completed ${this.level.name}`,
        "Press SPACE or ENTER for next sector"
      );
    } else if (this.mode === "GAME_COMPLETE") {
      this.ui.renderOverlay(
        ctx,
        this.width,
        this.height,
        "ALL GEODES COMMUTATED",
        `Total Time: ${this.elapsed.toFixed(1)}s`,
        "Press SPACE or ENTER to play again"
      );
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
