const LEVELS = [
  {
    name: "01 // CRYSTAL AWAKENING",
    moveBudget: 12,
    spawn: { x: 110, y: 300 },
    crystals: [
      { x: 280, y: 220, polarity: 1 },
      { x: 480, y: 460, polarity: -1 },
      { x: 740, y: 260, polarity: 1 },
    ],
    rotors: [
      { x: 480, y: 320, length: 140, speed: 1.0, thickness: 11, angle: 0 },
    ],
    commutators: [
      { x: 480, y: 140 },
    ],
  },
  {
    name: "02 // RESONANCE COLLAPSE",
    theme: "crimson_violet",
    moveBudget: 13,
    spawn: { x: 95, y: 300 },
    crystals: [
      { x: 250, y: 150, polarity: 1, motion: { ampY: 45, speed: 0.7 } },
      { x: 250, y: 450, polarity: -1, motion: { ampY: 45, speed: 0.7 } },
      { x: 480, y: 300, polarity: 1, motion: { ampX: 55, speed: 0.8 } },
      { x: 700, y: 140, polarity: -1, motion: { ampX: 40, speed: 0.9 } },
      { x: 700, y: 460, polarity: 1, motion: { ampX: 40, speed: 0.9 } },
      { x: 850, y: 300, polarity: -1 },
    ],
    rotors: [
      { x: 350, y: 300, length: 155, speed: 1.9, thickness: 12, angle: 0 },
      { x: 590, y: 210, length: 135, speed: -2.1, thickness: 12, angle: 0.8 },
      { x: 590, y: 390, length: 135, speed: 2.3, thickness: 12, angle: 2.1 },
    ],
    commutators: [
      { x: 480, y: 115 },
      { x: 480, y: 485 },
      { x: 740, y: 300 },
    ],
    shards: [
      { x: 480, y: 200, ampX: 0, ampY: 95, speed: 1.4 },
      { x: 740, y: 210, ampX: 0, ampY: 95, speed: 1.6 },
    ],
  },
  {
    name: "03 // Geode Core",
    moveBudget: 14,
    spawn: { x: 90, y: 300 },
    crystals: [
      { x: 240, y: 120, polarity: -1 },
      { x: 240, y: 480, polarity: 1 },
      { x: 480, y: 160, polarity: 1 },
      { x: 480, y: 440, polarity: -1 },
      { x: 740, y: 120, polarity: 1 },
      { x: 740, y: 480, polarity: -1 },
      { x: 860, y: 300, polarity: -1 },
    ],
    rotors: [
      { x: 340, y: 220, length: 130, speed: 2.1, thickness: 12, angle: 0.4 },
      { x: 340, y: 380, length: 130, speed: -2.1, thickness: 12, angle: 1.9 },
      { x: 620, y: 300, length: 190, speed: 1.7, thickness: 12, angle: 0 },
    ],
    commutators: [
      { x: 480, y: 300 },
    ],
  },
];

function createLevelState(index) {
  const def = LEVELS[index];
  return {
    name: def.name,
    theme: def.theme || "default",
    moveBudget: def.moveBudget || 10,
    spawn: { ...def.spawn },
    crystals: def.crystals.map((c) => new Crystal(c.x, c.y, c.polarity, 14, c.motion || null)),
    rotors: def.rotors.map((r) => new Rotor(r.x, r.y, r.length, r.speed, r.thickness, r.angle)),
    commutators: (def.commutators || []).map((cm) => new Commutator(cm.x, cm.y, 28, def.commutators.length > 1 ? 8 : 6)),
    shards: (def.shards || []).map((s) => new ResonantShard(s.x, s.y, s.ampX, s.ampY, s.speed)),
  };
}
