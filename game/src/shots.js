// Screenshot presets (?shot=1..4): real game states mid-hunt, used to take
// the entry screenshots. Normal play without the parameter starts fresh.
import { sceneOf } from './game-state.js';

const PRESETS = {
  1: {
    scene: 0,
    found: ['lantern', 'sign', 'cat-scarf', 'fruit'],
    score: 475, combo: 3, timeLeft: 134, elapsed: 16,
    message: "Found: an orange hid among the apples! Combo x3 (+150)",
    cursor: { panel: 0, x: 438, y: 250 },
  },
  2: {
    scene: 1,
    found: ['sun', 'lamp', 'portholes', 'buoy', 'barrel'],
    score: 650, combo: 2, timeLeft: 151, elapsed: 29,
    message: "Found: the barrel's lid changed colour! (+125)",
    cursor: { panel: 1, x: 336, y: 148 },
  },
  3: {
    scene: 2,
    found: ['moon-star', 'owl-bow', 'kite', 'tent-flag', 'mushroom', 'teapot'],
    score: 825, combo: 4, timeLeft: 167, elapsed: 43, hintsLeft: 2,
    hintId: 'telescope',
    message: 'Hint: look inside the pulsing ring…',
    cursor: { panel: 0, x: 146, y: 428 },
  },
  4: {
    scene: 2,
    found: ['moon-star', 'kite', 'tent-flag', 'telescope', 'mushroom', 'blanket', 'flowers'],
    score: 975, combo: 2, timeLeft: 142, elapsed: 68,
    message: 'Magnifier on — hunt the small print of the forest.',
    cursor: { panel: 1, x: 128, y: 150 },
    lens: true,
  },
};

export function applyShotPreset(game, cursor, shot) {
  const preset = PRESETS[shot];
  if (!preset) return false;
  game.sceneIndex = preset.scene;
  game.phase = 'playing';
  game.found = new Set(preset.found);
  game.elapsed = preset.elapsed;
  game.foundAt = new Map(preset.found.map((id, i) => [id, preset.elapsed - (preset.found.length - i) * 4]));
  game.score = preset.score;
  game.combo = preset.combo;
  game.lastFindAt = preset.elapsed - 2;
  game.timeLeft = preset.timeLeft;
  game.hintsLeft = preset.hintsLeft ?? 3;
  game.message = preset.message;
  game.messageAt = preset.elapsed;
  if (preset.hintId) {
    const diff = sceneOf(game).diffs.find((d) => d.id === preset.hintId);
    game.hint = { diff, startedAt: preset.elapsed - 0.6 };
  }
  Object.assign(cursor, preset.cursor, { visible: true, lens: Boolean(preset.lens) });
  return true;
}
