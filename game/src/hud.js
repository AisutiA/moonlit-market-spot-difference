// Whole-frame rendering: header HUD with the remaining counter, the two
// picture panels with markers, and the footer with message and buttons.
import { PANEL_H, PANEL_W, SCENES } from './scenes.js';
import { formatClock, remainingCount, sceneOf } from './game-state.js';
import { circle, roundRect, seededRandom, sparkle, star, text } from './draw-primitives.js';
import { isMuted } from './audio.js';

export const VIEW_W = 1280;
export const VIEW_H = 800;
export const PANELS = [
  { x: 32, y: 126 },
  { x: 652, y: 126 },
];

export function layoutButtons(game) {
  const y = 692;
  const buttons = [
    { id: 'hint', x: 32, y, w: 168, h: 52, label: `Hint  (H)  x${game.hintsLeft}` },
    { id: 'lens', x: 212, y, w: 168, h: 52, label: 'Magnifier  (M)' },
    { id: 'restart', x: 392, y, w: 168, h: 52, label: 'Restart  (R)' },
    { id: 'next', x: 572, y, w: 196, h: 52, label: game.sceneIndex < 2 ? 'Next scene  (N)' : 'Back to scene 1  (N)' },
    { id: 'sound', x: 780, y, w: 150, h: 52, label: isMuted() ? 'Sound off  (S)' : 'Sound on  (S)' },
  ];
  SCENES.forEach((scene, i) => {
    buttons.push({
      id: `scene-${i}`,
      x: 954 + i * 102,
      y,
      w: 94,
      h: 52,
      label: `${i + 1}`,
      sub: scene.name.split(' ')[0],
      active: i === game.sceneIndex,
    });
  });
  if (game.phase !== 'playing') {
    buttons.push({ id: 'overlay-next', x: 520, y: 452, w: 240, h: 56, label: game.phase === 'won' && game.sceneIndex < 2 ? 'Next scene' : 'Play again' });
  }
  return buttons;
}

function pill(ctx, x, y, w, h, fill) {
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

function drawHeader(ctx, game) {
  text(ctx, 'Moonlit Market', 36, 40, 40, '#fff3d6', 'left', 800);
  text(ctx, 'S P O T   T H E   D I F F E R E N C E', 38, 76, 17, '#c9b8ff', 'left', 700);
  const scene = sceneOf(game);
  text(ctx, `Scene ${game.sceneIndex + 1} of 3 — ${scene.name}`, 640, 34, 24, '#ffffff', 'center', 800);
  text(ctx, scene.tagline, 640, 64, 16.5, '#b8c7e8', 'center', 600);

  // The remaining counter: the biggest number on screen.
  const left = remainingCount(game);
  pill(ctx, 452, 70, 376, 38, left === 0 ? '#2e9e6b' : '#e4574f');
  text(ctx, left === 0 ? 'ALL FOUND!' : `${left} DIFFERENCE${left === 1 ? '' : 'S'} LEFT`,
    640, 90, 24, '#ffffff', 'center', 900);
  // Progress pips
  const total = scene.diffs.length;
  const pipW = 26;
  const startX = 640 - ((total - 1) * pipW) / 2;
  scene.diffs.forEach((diff, i) => {
    const found = game.found.has(diff.id);
    circle(ctx, startX + i * pipW, 117, 6, found ? '#7fe0c3' : 'rgba(255,255,255,0.22)');
    if (found) {
      ctx.strokeStyle = '#173a2e';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(startX + i * pipW - 3.4, 117);
      ctx.lineTo(startX + i * pipW - 0.8, 120);
      ctx.lineTo(startX + i * pipW + 3.8, 113.6);
      ctx.stroke();
    }
  });

  // Timer, found and score pills, top right.
  const urgent = game.timeLeft <= 30 && game.phase === 'playing';
  pill(ctx, 884, 18, 168, 46, urgent ? '#c93b3b' : '#2b2a55');
  text(ctx, formatClock(game.timeLeft), 968, 42, 30, '#ffffff', 'center', 900);
  text(ctx, 'TIME LEFT', 968, 76, 12.5, '#9fb2d8', 'center', 700);
  pill(ctx, 1064, 18, 184, 46, '#2b2a55');
  text(ctx, `Score ${game.score}`, 1156, 42, 25, '#ffd166', 'center', 900);
  text(ctx, `FOUND ${game.found.size} OF ${total}`, 1156, 76, 12.5, '#9fb2d8', 'center', 700);
  // Timer bar
  const frac = Math.max(0, game.timeLeft / scene.seconds);
  roundRect(ctx, 884, 86, 364, 10, 5);
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fill();
  if (frac > 0) {
    roundRect(ctx, 884, 86, 364 * frac, 10, 5);
    ctx.fillStyle = urgent ? '#ff6b5e' : '#7fe0c3';
    ctx.fill();
  }
  if (game.combo > 1 && game.phase === 'playing') {
    text(ctx, `COMBO x${game.combo}`, 436, 90, 19, '#ffd166', 'right', 900);
  }
}

function drawMarker(ctx, x, y, r, pop) {
  const scale = 1 + 0.45 * Math.max(0, 1 - pop * 2.4);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(20,60,40,0.75)';
  ctx.lineWidth = 9;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#37e08b';
  ctx.lineWidth = 5.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, r - 6, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Check badge
  circle(ctx, r * 0.72, -r * 0.72, 13, '#37e08b');
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(r * 0.72 - 6, -r * 0.72);
  ctx.lineTo(r * 0.72 - 1.6, -r * 0.72 + 4.6);
  ctx.lineTo(r * 0.72 + 6.4, -r * 0.72 - 5);
  ctx.stroke();
  ctx.restore();
}

function drawPanel(ctx, game, panelIndex, sceneCanvas, cursor, shakeX) {
  const panel = PANELS[panelIndex];
  const x = panel.x + shakeX;
  const y = panel.y;
  // Frame shadow and border
  roundRect(ctx, x - 5, y - 5, PANEL_W + 10, PANEL_H + 10, 18);
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fill();
  ctx.save();
  roundRect(ctx, x, y, PANEL_W, PANEL_H, 14);
  ctx.clip();
  ctx.drawImage(sceneCanvas, x, y);
  const scene = sceneOf(game);
  // Panel label tag, under the markers so a find near the corner stays clear.
  pill(ctx, x + 14, y + 12, panelIndex === 0 ? 118 : 132, 30, 'rgba(20,16,43,0.72)');
  text(ctx, panelIndex === 0 ? 'ORIGINAL' : 'SPOT IT HERE', x + (panelIndex === 0 ? 73 : 80), y + 28, 15, '#ffe9a8', 'center', 800);
  // Hint pulse on both panels
  if (game.hint) {
    const t = game.elapsed - game.hint.startedAt;
    const pulse = 58 - Math.min(t, 1) * 14 + Math.sin(t * 9) * 5;
    for (const [rad, alpha] of [[pulse, 0.95], [pulse + 16, 0.4]]) {
      ctx.beginPath();
      ctx.arc(x + game.hint.diff.x, y + game.hint.diff.y, rad, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255,209,102,${alpha})`;
      ctx.lineWidth = 5;
      ctx.setLineDash([14, 10]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  // Found markers on both panels
  for (const diff of scene.diffs) {
    if (game.found.has(diff.id)) {
      drawMarker(ctx, x + diff.x, y + diff.y, Math.min(diff.r * 0.84, 38),
        game.elapsed - (game.foundAt.get(diff.id) ?? 0));
    } else if (game.phase === 'lost') {
      ctx.beginPath();
      ctx.arc(x + diff.x, y + diff.y, Math.min(diff.r * 0.84, 38), 0, Math.PI * 2);
      ctx.strokeStyle = '#ffb84e';
      ctx.lineWidth = 4.5;
      ctx.setLineDash([10, 8]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }
  // Mistake X marks
  for (const m of game.mistakes) {
    const age = game.elapsed - m.at;
    ctx.globalAlpha = Math.max(0, 1 - age / 1.4);
    ctx.strokeStyle = '#ff5e57';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    const r = 15;
    ctx.beginPath();
    ctx.moveTo(x + m.x - r, y + m.y - r);
    ctx.lineTo(x + m.x + r, y + m.y + r);
    ctx.moveTo(x + m.x + r, y + m.y - r);
    ctx.lineTo(x + m.x - r, y + m.y + r);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // Sparkle particles
  for (const p of game.particles) {
    const age = game.elapsed - p.born;
    const px = x + p.x + p.vx * age;
    const py = y + p.y + p.vy * age + 130 * age * age;
    ctx.globalAlpha = Math.max(0, 1 - age / 0.9);
    sparkle(ctx, px, py, p.size * 2.2, p.color);
    ctx.globalAlpha = 1;
  }
  // Mirrored cursor ring: hovering one picture shows the same spot on both.
  if (cursor.visible && game.phase === 'playing') {
    const cx = x + cursor.x;
    const cy = y + cursor.y;
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.strokeStyle = panelIndex === cursor.panel ? '#ffffff' : 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(20,16,43,0.55)';
    ctx.lineWidth = 6.5;
    ctx.globalCompositeOperation = 'destination-over';
    ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';
    circle(ctx, cx, cy, 3.4, '#ffffff');
    for (const [dx, dy] of [[0, -32], [0, 32], [-32, 0], [32, 0]]) {
      ctx.strokeStyle = 'rgba(255,255,255,0.9)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx + dx * 0.82, cy + dy * 0.82);
      ctx.lineTo(cx + dx, cy + dy);
      ctx.stroke();
    }
  }
  ctx.restore();
  roundRect(ctx, x, y, PANEL_W, PANEL_H, 14);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 2.5;
  ctx.stroke();
}

function drawMagnifier(ctx, sceneCanvases, cursor) {
  if (!cursor.lens || !cursor.visible) return;
  const panel = PANELS[cursor.panel];
  const cx = panel.x + cursor.x;
  const cy = panel.y + cursor.y;
  const R = 92;
  const zoom = 2.1;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = '#14102b';
  ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  ctx.drawImage(
    sceneCanvases[cursor.panel],
    cursor.x - R / zoom, cursor.y - R / zoom, (R * 2) / zoom, (R * 2) / zoom,
    cx - R, cy - R, R * 2, R * 2,
  );
  ctx.restore();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, R + 5, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(20,16,43,0.7)';
  ctx.lineWidth = 3;
  ctx.stroke();
  // Handle
  ctx.strokeStyle = '#8a5f3a';
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + R * 0.72, cy + R * 0.72);
  ctx.lineTo(cx + R * 0.72 + 44, cy + R * 0.72 + 44);
  ctx.stroke();
  circle(ctx, cx, cy, 3.6, '#ffffff');
}

function drawFooter(ctx, game, cursor) {
  // Message banner
  const fresh = game.elapsed - game.messageAt < 4.5;
  roundRect(ctx, 32, 612, 1216, 62, 16);
  ctx.fillStyle = fresh ? '#2e7d5b' : '#2b2a55';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.25)';
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, game.message || 'Click a difference in either picture.',
    640, 644, 25, '#ffffff', 'center', 800);
  // Buttons
  for (const b of layoutButtons(game)) {
    if (b.id === 'overlay-next') continue;
    const active = b.active || (b.id === 'lens' && cursor.lens) ||
      (b.id === 'hint' && game.hintsLeft > 0 && game.phase === 'playing');
    roundRect(ctx, b.x, b.y, b.w, b.h, 14);
    ctx.fillStyle = b.active ? '#e4574f' : active ? '#3d3a75' : '#26244d';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 2;
    ctx.stroke();
    if (b.sub) {
      text(ctx, b.label, b.x + b.w / 2, b.y + 17, 20, '#ffffff', 'center', 900);
      text(ctx, b.sub, b.x + b.w / 2, b.y + 38, 13.5, '#c9d4f2', 'center', 700);
    } else {
      text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 18.5, '#ffffff', 'center', 800);
    }
  }
  text(ctx, 'Mouse: click either picture  •  Keyboard: arrow keys move the ring, Enter marks it  •  The ring mirrors on both pictures',
    640, 770, 16, '#8fa3cc', 'center', 600);
}

function drawOverlay(ctx, game) {
  if (game.phase === 'playing') return;
  ctx.fillStyle = 'rgba(16,12,38,0.62)';
  ctx.fillRect(0, 118, VIEW_W, 488);
  roundRect(ctx, 390, 196, 500, 330, 24);
  ctx.fillStyle = '#241f4d';
  ctx.fill();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  if (game.phase === 'won') {
    text(ctx, 'Scene Complete!', 640, 248, 42, '#ffe9a8', 'center', 900);
    for (let i = 0; i < 3; i++) {
      star(ctx, 576 + i * 64, 306, 27, i < game.stars ? '#ffd166' : 'rgba(255,255,255,0.22)');
    }
    text(ctx, `Found all ${sceneOf(game).diffs.length} with ${formatClock(game.timeLeft)} to spare`,
      640, 356, 21, '#ffffff', 'center', 700);
    text(ctx, `Scene score ${game.score}   •   Total ${game.totalScore}`,
      640, 392, 22, '#7fe0c3', 'center', 800);
  } else {
    text(ctx, "Time's Up!", 640, 252, 42, '#ffb3ab', 'center', 900);
    text(ctx, `You found ${game.found.size} of ${sceneOf(game).diffs.length} differences.`,
      640, 310, 23, '#ffffff', 'center', 700);
    text(ctx, 'The dashed amber rings reveal the rest.',
      640, 348, 20, '#c9d4f2', 'center', 600);
    text(ctx, `Scene score ${game.score}`, 640, 392, 22, '#7fe0c3', 'center', 800);
  }
  const b = layoutButtons(game).find((btn) => btn.id === 'overlay-next');
  roundRect(ctx, b.x, b.y, b.w, b.h, 16);
  ctx.fillStyle = '#e4574f';
  ctx.fill();
  text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 23, '#ffffff', 'center', 900);
}

export function drawFrame(ctx, game, sceneCanvases, cursor) {
  const bg = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  bg.addColorStop(0, '#1d1945');
  bg.addColorStop(0.55, '#241f4d');
  bg.addColorStop(1, '#171233');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const rand = seededRandom(2026);
  for (let i = 0; i < 70; i++) {
    ctx.globalAlpha = 0.12 + rand() * 0.4;
    circle(ctx, rand() * VIEW_W, rand() * VIEW_H, 1 + rand() * 1.8, '#ffffff');
  }
  ctx.globalAlpha = 1;
  drawHeader(ctx, game);
  const shakeAge = game.elapsed - game.shakeAt;
  const shakeX = shakeAge < 0.4 ? Math.sin(shakeAge * 55) * 7 * (1 - shakeAge / 0.4) : 0;
  drawPanel(ctx, game, 0, sceneCanvases[0], cursor, shakeX);
  drawPanel(ctx, game, 1, sceneCanvases[1], cursor, shakeX);
  drawMagnifier(ctx, sceneCanvases, cursor);
  drawFooter(ctx, game, cursor);
  drawOverlay(ctx, game);
}
