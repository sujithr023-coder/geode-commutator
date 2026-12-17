class Commutator {
  constructor(x, y, radius = 28, facetCount = 6) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.facetCount = facetCount; // 6 for Level 1, 8 for Level 2+
    this.polarity = 1; // 1 = Node A (+ Cyan), -1 = Node B (- Amber)
    this.enabled = true; // ON / OFF contact state
    this.cooldown = 0;
    this.ringAngle = 0;
    this.flowPhase = 0;
    this.brushPos = -1; // Smoothly interpolated (-1 = left +, +1 = right -)
    this.flipFeedback = null; // { valid: boolean, timer: number }
  }

  toggle() {
    if (!this.enabled || this.cooldown > 0) {
      this.flipFeedback = { valid: false, timer: 0.3 };
      return false;
    }
    this.polarity *= -1;
    this.cooldown = 0.2;
    this.flipFeedback = { valid: true, timer: 0.3 };
    return true;
  }

  togglePower() {
    if (this.cooldown > 0) return false;
    this.enabled = !this.enabled;
    this.cooldown = 0.2;
    return true;
  }

  hitsPoint(px, py) {
    return Math.hypot(px - this.x, py - this.y) <= this.radius + 16;
  }

  update(dt) {
    if (this.cooldown > 0) {
      this.cooldown = Math.max(0, this.cooldown - dt);
    }
    const targetBrush = this.polarity > 0 ? -1 : 1;
    this.brushPos += (targetBrush - this.brushPos) * Math.min(1, dt * 16);

    if (this.flipFeedback) {
      this.flipFeedback.timer -= dt;
      if (this.flipFeedback.timer <= 0) this.flipFeedback = null;
    }

    if (this.enabled) {
      this.ringAngle += dt * 2.4 * this.polarity;
      this.flowPhase += dt * 6;
    }
  }

  render(ctx) {
    const activeColor = !this.enabled
      ? "#64748b"
      : this.polarity > 0
      ? "#42d6ff"
      : "#ffb84d";

    const nodeOffset = this.radius + 10;
    const nodeAX = -nodeOffset;
    const nodeBX = nodeOffset;

    ctx.save();
    ctx.translate(this.x, this.y);

    // Current flow connections from center to active node
    if (this.enabled) {
      const targetX = this.polarity > 0 ? nodeAX : nodeBX;
      ctx.save();
      ctx.strokeStyle = activeColor;
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 6]);
      ctx.lineDashOffset = -this.flowPhase * 10;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(targetX, 0);
      ctx.stroke();
      ctx.restore();
    }

    // Two electrical contact nodes (Left = +, Right = -)
    const nodes = [
      { x: nodeAX, pol: 1, label: "+" },
      { x: nodeBX, pol: -1, label: "-" },
    ];
    for (const n of nodes) {
      const isActive = this.enabled && this.polarity === n.pol;
      const nodeColor = n.pol > 0 ? "#42d6ff" : "#ffb84d";
      ctx.beginPath();
      ctx.arc(n.x, 0, 7, 0, Math.PI * 2);
      ctx.fillStyle = isActive ? nodeColor : "#162033";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = isActive ? "#ffffff" : "#475569";
      ctx.stroke();
    }

    // Brush contact indicator arms (dual opposing brushes on 8-facet arrays)
    const brushX = this.brushPos * (this.radius - 2);
    ctx.beginPath();
    ctx.arc(brushX, 0, 5, 0, Math.PI * 2);
    ctx.fillStyle = this.enabled ? "#ffffff" : "#475569";
    ctx.fill();

    if (this.facetCount >= 8) {
      ctx.beginPath();
      ctx.arc(-brushX, 0, 4, 0, Math.PI * 2);
      ctx.fillStyle = this.enabled ? activeColor : "#334155";
      ctx.fill();
    }

    // Valid / Invalid flip feedback ring
    if (this.flipFeedback) {
      const alpha = this.flipFeedback.timer / 0.3;
      ctx.beginPath();
      ctx.arc(0, 0, this.radius + 8, 0, Math.PI * 2);
      ctx.strokeStyle = this.flipFeedback.valid ? activeColor : "#ef4444";
      ctx.globalAlpha = alpha;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // Rotating quartz facets at center (6 or 8 facets)
    ctx.save();
    ctx.rotate(this.ringAngle);
    const facetR = this.radius * 0.62;
    ctx.beginPath();
    for (let i = 0; i < this.facetCount; i++) {
      const a = (i * Math.PI * 2) / this.facetCount;
      const px = Math.cos(a) * facetR;
      const py = Math.sin(a) * facetR;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = this.enabled ? "rgba(22, 32, 51, 0.9)" : "rgba(15, 20, 32, 0.9)";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = activeColor;
    ctx.stroke();
    ctx.restore();

    // ON/OFF contact state label
    ctx.fillStyle = this.enabled ? activeColor : "#94a3b8";
    ctx.font = "700 10px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(this.enabled ? "ON" : "OFF", 0, this.radius + 14);

    ctx.restore();
  }
}
