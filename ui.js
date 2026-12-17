class UI {
  getMenuButtons(width, height, soundEnabled) {
    const bw = 260;
    const bh = 46;
    const bx = width / 2 - bw / 2;
    const startY = height / 2 - 42;
    const gap = 58;

    return [
      { id: "start", label: "Start Game", x: bx, y: startY, w: bw, h: bh },
      { id: "levels", label: "Level Selection", x: bx, y: startY + gap, w: bw, h: bh },
      { id: "instructions", label: "Instructions", x: bx, y: startY + gap * 2, w: bw, h: bh },
      {
        id: "sound",
        label: `Sound: ${soundEnabled ? "ON" : "OFF"}`,
        x: bx,
        y: startY + gap * 3,
        w: bw,
        h: bh,
      },
    ];
  }

  getLevelButtons(width, height, levels) {
    const bw = 320;
    const bh = 48;
    const bx = width / 2 - bw / 2;
    const startY = height / 2 - 80;
    const gap = 62;

    const buttons = levels.map((lvl, idx) => ({
      id: `level_${idx}`,
      levelIndex: idx,
      label: lvl.name,
      x: bx,
      y: startY + idx * gap,
      w: bw,
      h: bh,
    }));

    buttons.push({
      id: "back",
      label: "Back to Menu",
      x: width / 2 - 110,
      y: startY + levels.length * gap + 12,
      w: 220,
      h: 44,
    });
    return buttons;
  }

  getBackButton(width, height) {
    return [{ id: "back", label: "Back to Menu", x: width / 2 - 110, y: height / 2 + 135, w: 220, h: 44 }];
  }

  hitTest(buttons, pointer) {
    for (const btn of buttons) {
      if (
        pointer.x >= btn.x &&
        pointer.x <= btn.x + btn.w &&
        pointer.y >= btn.y &&
        pointer.y <= btn.y + btn.h
      ) {
        return btn;
      }
    }
    return null;
  }

  _drawButton(ctx, btn, hovered) {
    ctx.save();
    const grad = ctx.createLinearGradient(btn.x, btn.y, btn.x + btn.w, btn.y + btn.h);
    if (hovered) {
      grad.addColorStop(0, "rgba(66, 214, 255, 0.28)");
      grad.addColorStop(1, "rgba(138, 107, 255, 0.28)");
    } else {
      grad.addColorStop(0, "rgba(18, 25, 48, 0.85)");
      grad.addColorStop(1, "rgba(28, 22, 56, 0.85)");
    }

    ctx.fillStyle = grad;
    ctx.strokeStyle = hovered ? "#42d6ff" : "#3a4f7a";
    ctx.lineWidth = hovered ? 2.2 : 1.5;

    ctx.beginPath();
    ctx.roundRect(btn.x, btn.y, btn.w, btn.h, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = hovered ? "#ffffff" : "#d9e4f5";
    ctx.font = "600 17px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(btn.label, btn.x + btn.w / 2, btn.y + btn.h / 2);
    ctx.restore();
  }

  renderMainMenu(ctx, width, height, pointer, soundEnabled, time) {
    ctx.save();
    ctx.fillStyle = "rgba(6, 9, 18, 0.48)";
    ctx.fillRect(0, 0, width, height);

    // Title glow
    const pulse = 0.85 + Math.sin(time * 2.2) * 0.15;
    ctx.textAlign = "center";
    ctx.shadowColor = "rgba(66, 214, 255, 0.55)";
    ctx.shadowBlur = 18 * pulse;
    ctx.fillStyle = "#42d6ff";
    ctx.font = "800 46px 'Segoe UI', sans-serif";
    ctx.fillText("GEODE COMMUTATOR", width / 2, height / 2 - 145);

    ctx.shadowBlur = 0;
    ctx.fillStyle = "#a78bfa";
    ctx.font = "600 14px 'Segoe UI', sans-serif";
    ctx.fillText("G0779 // CRYSTALLINE HARMONICS", width / 2, height / 2 - 104);

    const buttons = this.getMenuButtons(width, height, soundEnabled);
    const hovered = this.hitTest(buttons, pointer);
    for (const btn of buttons) {
      this._drawButton(ctx, btn, hovered && hovered.id === btn.id);
    }
    ctx.restore();
  }

  renderLevelSelect(ctx, width, height, pointer, levels) {
    ctx.save();
    ctx.fillStyle = "rgba(6, 9, 18, 0.62)";
    ctx.fillRect(0, 0, width, height);

    ctx.textAlign = "center";
    ctx.fillStyle = "#42d6ff";
    ctx.font = "700 32px 'Segoe UI', sans-serif";
    ctx.fillText("SELECT SECTOR", width / 2, height / 2 - 145);

    const buttons = this.getLevelButtons(width, height, levels);
    const hovered = this.hitTest(buttons, pointer);
    for (const btn of buttons) {
      this._drawButton(ctx, btn, hovered && hovered.id === btn.id);
    }
    ctx.restore();
  }

  renderInstructions(ctx, width, height, pointer) {
    ctx.save();
    ctx.fillStyle = "rgba(6, 9, 18, 0.68)";
    ctx.fillRect(0, 0, width, height);

    ctx.textAlign = "center";
    ctx.fillStyle = "#42d6ff";
    ctx.font = "700 32px 'Segoe UI', sans-serif";
    ctx.fillText("INSTRUCTIONS", width / 2, height / 2 - 150);

    const lines = [
      "• Move Probe: WASD or Arrow Keys",
      "• Commutation Pulse: SPACE (flips polarity: + Cyan / - Amber)",
      "• Collect Crystals: Match your probe's polarity to each crystal",
      "• Commutators: Pulse near a commutator ring to reverse rotor spin",
      "• Avoid Rotors: Hitting a spinning stator resets your probe",
      "• Pause: P   •   Restart Sector: R",
    ];

    ctx.textAlign = "left";
    ctx.fillStyle = "#d9e4f5";
    ctx.font = "400 17px 'Segoe UI', sans-serif";
    const startX = width / 2 - 260;
    let y = height / 2 - 80;
    for (const line of lines) {
      ctx.fillText(line, startX, y);
      y += 34;
    }

    const buttons = this.getBackButton(width, height);
    const hovered = this.hitTest(buttons, pointer);
    for (const btn of buttons) {
      this._drawButton(ctx, btn, hovered && hovered.id === btn.id);
    }
    ctx.restore();
  }

  renderHUD(ctx, state) {
    const { levelName, collected, total, polarity, elapsed, width, dcConnected, voltage, current, movesRemaining } = state;

    ctx.save();
    ctx.fillStyle = "rgba(10, 14, 22, 0.78)";
    ctx.fillRect(14, 12, width - 28, 42);
    ctx.strokeStyle = dcConnected ? "#26354d" : "#7f1d1d";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(14, 12, width - 28, 42);

    ctx.font = "600 14px 'Segoe UI', sans-serif";
    ctx.fillStyle = "#d9e4f5";
    ctx.textBaseline = "middle";
    ctx.fillText(levelName, 24, 33);

    ctx.fillText(`Crystals: ${collected}/${total}`, 215, 33);

    ctx.fillStyle = movesRemaining <= 3 ? "#f87171" : "#e2e8f0";
    ctx.fillText(`Moves: ${movesRemaining}`, 335, 33);

    const polLabel = polarity > 0 ? "+ CYAN" : "- AMBER";
    ctx.fillStyle = polarity > 0 ? "#42d6ff" : "#ffb84d";
    ctx.fillText(polLabel, 430, 33);

    // Voltage & Current HUD indicators
    ctx.fillStyle = dcConnected ? "#38bdf8" : "#94a3b8";
    ctx.fillText(`V: ${voltage.toFixed(1)}V`, 515, 33);
    ctx.fillText(`I: ${current.toFixed(1)}A`, 605, 33);

    ctx.fillStyle = dcConnected ? "#34d399" : "#f87171";
    ctx.fillText(dcConnected ? "DC: ON" : "DC: OFF", 690, 33);

    ctx.fillStyle = "#9fb2cc";
    ctx.fillText(`${elapsed.toFixed(1)}s`, width - 68, 33);

    // Clear objective indicator
    ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
    ctx.fillRect(14, 58, 410, 24);
    ctx.fillStyle = "#a78bfa";
    ctx.font = "600 12px 'Segoe UI', sans-serif";
    ctx.fillText(`OBJECTIVE: Synchronize ${total} crystals & maintain DC flow`, 24, 70);
    ctx.restore();
  }

  renderOverlay(ctx, width, height, title, subtitle, promptText) {
    ctx.save();
    ctx.fillStyle = "rgba(7, 10, 16, 0.78)";
    ctx.fillRect(0, 0, width, height);

    ctx.textAlign = "center";
    ctx.fillStyle = "#42d6ff";
    ctx.font = "700 40px 'Segoe UI', sans-serif";
    ctx.fillText(title, width / 2, height / 2 - 44);

    ctx.fillStyle = "#d9e4f5";
    ctx.font = "400 18px 'Segoe UI', sans-serif";
    ctx.fillText(subtitle, width / 2, height / 2 + 4);

    ctx.fillStyle = "#ffb84d";
    ctx.font = "600 16px 'Segoe UI', sans-serif";
    ctx.fillText(promptText, width / 2, height / 2 + 54);
    ctx.restore();
  }
}
