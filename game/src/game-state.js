// Game state and rules: timer, score, combos, hints, win and lose.
import { SCENES } from './scenes.js';

export function createGame() {
  return {
    sceneIndex: 0,
    phase: 'playing', // 'playing' | 'won' | 'lost'
    found: new Set(),
    foundAt: new Map(), // diff id -> seconds when found (marker pop)
    mistakes: [],
    hintsLeft: 3,
    hint: null, // { diff, startedAt }
    score: 0,
    combo: 0,
    lastFindAt: -99,
    timeLeft: SCENES[0].seconds,
    elapsed: 0,
    message: '',
    messageAt: -99,
    particles: [],
    shakeAt: -99,
    totalScore: 0,
    stars: 0,
  };
}

export function sceneOf(game) {
  return SCENES[game.sceneIndex];
}

export function remainingCount(game) {
  return sceneOf(game).diffs.length - game.found.size;
}

export function startScene(game, index, keepTotal = true) {
  game.sceneIndex = index;
  game.phase = 'playing';
  game.found = new Set();
  game.foundAt = new Map();
  game.mistakes = [];
  game.hintsLeft = 3;
  game.hint = null;
  game.score = 0;
  game.combo = 0;
  game.lastFindAt = -99;
  game.timeLeft = SCENES[index].seconds;
  game.elapsed = 0;
  game.particles = [];
  game.message = `${SCENES[index].name}: find ${SCENES[index].diffs.length} differences!`;
  game.messageAt = 0;
  if (!keepTotal) game.totalScore = 0;
}

// Try a guess at panel coordinates. Returns 'found' | 'wrong' | 'already'.
export function guessAt(game, x, y) {
  if (game.phase !== 'playing') return 'wrong';
  const diffs = sceneOf(game).diffs;
  let nearest = null;
  let nearestDist = Infinity;
  for (const diff of diffs) {
    const d = Math.hypot(x - diff.x, y - diff.y);
    if (d < nearestDist) { nearestDist = d; nearest = diff; }
  }
  if (nearest && nearestDist <= nearest.r) {
    if (game.found.has(nearest.id)) {
      game.message = 'Already found that one.';
      game.messageAt = game.elapsed;
      return 'already';
    }
    game.found.add(nearest.id);
    game.foundAt.set(nearest.id, game.elapsed);
    game.combo = game.elapsed - game.lastFindAt <= 9 ? game.combo + 1 : 1;
    game.lastFindAt = game.elapsed;
    const points = 100 + (game.combo - 1) * 25;
    game.score += points;
    game.message = game.combo > 1
      ? `Found: ${nearest.label}! Combo x${game.combo} (+${points})`
      : `Found: ${nearest.label}! (+${points})`;
    game.messageAt = game.elapsed;
    if (game.hint && game.hint.diff.id === nearest.id) game.hint = null;
    spawnSparkles(game, nearest.x, nearest.y);
    if (remainingCount(game) === 0) winScene(game);
    return 'found';
  }
  game.mistakes.push({ x, y, at: game.elapsed });
  game.combo = 0;
  game.score = Math.max(0, game.score - 25);
  game.timeLeft = Math.max(0, game.timeLeft - 5);
  game.shakeAt = game.elapsed;
  game.message = 'Not a difference — minus 5 seconds.';
  game.messageAt = game.elapsed;
  if (game.timeLeft <= 0) loseScene(game);
  return 'wrong';
}

export function useHint(game) {
  if (game.phase !== 'playing' || game.hintsLeft <= 0) return null;
  const unfound = sceneOf(game).diffs.filter((d) => !game.found.has(d.id));
  if (unfound.length === 0) return null;
  const diff = unfound[Math.floor(Math.random() * unfound.length)];
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - 50);
  game.hint = { diff, startedAt: game.elapsed };
  game.message = 'Hint: look inside the pulsing ring…';
  game.messageAt = game.elapsed;
  return diff;
}

export function tickGame(game, dt) {
  if (game.phase !== 'playing') return;
  game.elapsed += dt;
  game.timeLeft -= dt;
  if (game.hint && game.elapsed - game.hint.startedAt > 3) game.hint = null;
  game.mistakes = game.mistakes.filter((m) => game.elapsed - m.at < 1.4);
  game.particles = game.particles.filter((p) => game.elapsed - p.born < 0.9);
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    loseScene(game);
  }
}

function winScene(game) {
  game.phase = 'won';
  const timeBonus = Math.round(game.timeLeft) * 2;
  game.score += timeBonus;
  game.totalScore += game.score;
  const clean = game.mistakes.length === 0 && game.hintsLeft === 3;
  game.stars = clean ? 3 : game.mistakes.length <= 3 ? 2 : 1;
  game.message = `Scene complete! Time bonus +${timeBonus}.`;
  game.messageAt = game.elapsed;
}

function loseScene(game) {
  if (game.phase !== 'playing') return;
  game.phase = 'lost';
  game.message = 'Time up! The dashed rings show what hid from you.';
  game.messageAt = game.elapsed;
}

function spawnSparkles(game, x, y) {
  const colors = ['#ffd166', '#7fe0c3', '#f28bb4', '#ffffff', '#5ec8e8'];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + Math.random() * 0.4;
    const speed = 40 + Math.random() * 90;
    game.particles.push({
      x, y,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed - 34,
      born: game.elapsed,
      color: colors[i % colors.length],
      size: 2.4 + Math.random() * 3.4,
    });
  }
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
