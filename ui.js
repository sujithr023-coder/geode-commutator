class UI {
  renderHUD(ctx, state) {
    const { levelName, collected, total, polarity, elapsed, width } = state;

    ctx.save();
    ctx.fillStyle = "rgba(10, 14, 22, 0.72)";
    ctx.fillRect(14, 12, width - 28, 40);
    ctx.strokeStyle = "#26354d";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(14, 12, width - 28, 40);

    ctx.font = "600 15px 'Segoe UI', sans-serif";
    ctx.fillStyle = "#d9e4f5";
    ctx.textBaseline = "middle";
    ctx.fillText(levelName, 28, 32);

    ctx.fillText(`Crystals: ${collected}/${total}`, 290, 32);

    const polLabel = polarity > 0 ? "POLARITY: + CYAN" : "POLARITY: - AMBER";
    ctx.fillStyle = polarity > 0 ? "#42d6ff" : "#ffb84d";
    ctx.fillText(polLabel, 470, 32);

    ctx.fillStyle = "#9fb2cc";
    ctx.fillText(`Time: ${elapsed.toFixed(1)}s`, width - 130, 32);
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
