const LEVELS = [
  {
    name: "01 // Harmonic Intake",
    moveBudget: 10,
    spawn: { x: 110, y: 300 },
    crystals: [
      { x: 300, y: 180, polarity: 1 },
      { x: 300, y: 420, polarity: -1 },
      { x: 660, y: 180, polarity: -1 },
      { x: 660, y: 420, polarity: 1 },
      { x: 830, y: 300, polarity: 1 },
    ],
    rotors: [
      { x: 480, y: 300, length: 170, speed: 1.4, thickness: 12, angle: 0 },
    ],
    commutators: [
      { x: 480, y: 120 },
    ],
  },
  {
    name: "02 // Twin Stators",
    moveBudget: 12,
    spawn: { x: 95, y: 300 },
    crystals: [
      { x: 250, y: 140, polarity: 1 },
      { x: 250, y: 460, polarity: -1 },
      { x: 480, y: 300, polarity: 1 },
      { x: 720, y: 140, polarity: -1 },
      { x: 720, y: 460, polarity: 1 },
    ],
    rotors: [
      { x: 360, y: 300, length: 150, speed: 1.8, thickness: 12, angle: 0 },
      { x: 600, y: 300, length: 150, speed: -1.8, thickness: 12, angle: Math.PI / 2 },
    ],
    commutators: [
      { x: 480, y: 110 },
      { x: 480, y: 490 },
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
    moveBudget: def.moveBudget || 10,
    spawn: { ...def.spawn },
    crystals: def.crystals.map((c) => new Crystal(c.x, c.y, c.polarity)),
    rotors: def.rotors.map((r) => new Rotor(r.x, r.y, r.length, r.speed, r.thickness, r.angle)),
    commutators: def.commutators.map((cm) => new Commutator(cm.x, cm.y)),
  };
}
