// Moonlit Market — Spot the Difference. Boot, scene rendering to offscreen
// canvases, the animation loop, and wiring input to the game rules.
import { PANEL_H, PANEL_W, SCENES } from './scenes.js';
import {
  createGame, guessAt, sceneOf, startScene, tickGame, useHint,
} from './game-state.js';
import { VIEW_H, VIEW_W, drawFrame } from './hud.js';
import { attachInput, createCursor } from './input.js';
import { applyShotPreset } from './shots.js';
import {
  playFound, playHint, playLose, playWin, playWrong, toggleMute,
} from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const game = createGame();
const cursor = createCursor();

const params = new URLSearchParams(window.location.search);
const shotMode = applyShotPreset(game, cursor, params.get('shot'));
if (!shotMode) startScene(game, 0, false);

// Each picture is painted once per scene into an offscreen canvas; markers,
// particles and the cursor are drawn over it every frame.
let sceneCanvases = [];
function renderScenePictures() {
  const scene = sceneOf(game);
  sceneCanvases = [0, 1].map((variant) => {
    const off = document.createElement('canvas');
    off.width = PANEL_W;
    off.height = PANEL_H;
    scene.draw(off.getContext('2d'), PANEL_W, PANEL_H, variant);
    return off;
  });
}
renderScenePictures();

let viewScale = 1;
let viewOffsetX = 0;
let viewOffsetY = 0;
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  viewScale = Math.min(canvas.width / VIEW_W, canvas.height / VIEW_H);
  viewOffsetX = (canvas.width - VIEW_W * viewScale) / 2;
  viewOffsetY = (canvas.height - VIEW_H * viewScale) / 2;
}
window.addEventListener('resize', resize);
resize();

function toView(event) {
  const rect = canvas.getBoundingClientRect();
  const px = (event.clientX - rect.left) * (canvas.width / rect.width);
  const py = (event.clientY - rect.top) * (canvas.height / rect.height);
  return { x: (px - viewOffsetX) / viewScale, y: (py - viewOffsetY) / viewScale };
}

function announce() {
  status.textContent = game.message;
}

const actions = {
  guess(x, y) {
    const wasPhase = game.phase;
    const result = guessAt(game, x, y);
    if (result === 'found') playFound(game.combo);
    if (result === 'wrong') playWrong();
    if (wasPhase === 'playing' && game.phase === 'won') playWin();
    if (wasPhase === 'playing' && game.phase === 'lost') playLose();
    announce();
  },
  button(id) {
    if (id === 'hint') {
      if (useHint(game)) playHint();
    } else if (id === 'lens') {
      cursor.lens = !cursor.lens;
      cursor.visible = true;
      game.message = cursor.lens
        ? 'Magnifier on — move over a picture to zoom in.'
        : 'Magnifier off.';
      game.messageAt = game.elapsed;
    } else if (id === 'restart') {
      startScene(game, game.sceneIndex);
      renderScenePictures();
    } else if (id === 'next' || id === 'overlay-next') {
      if (game.phase === 'won' && game.sceneIndex < SCENES.length - 1) {
        startScene(game, game.sceneIndex + 1);
      } else if (id === 'overlay-next') {
        startScene(game, game.sceneIndex);
      } else {
        startScene(game, (game.sceneIndex + 1) % SCENES.length);
      }
      renderScenePictures();
    } else if (id === 'sound') {
      game.message = toggleMute() ? 'Sound off.' : 'Sound on.';
      game.messageAt = game.elapsed;
    } else if (id.startsWith('scene-')) {
      startScene(game, Number(id.slice('scene-'.length)));
      renderScenePictures();
    }
    announce();
  },
};
attachInput(canvas, game, cursor, actions, toView);
announce();

let lastTime = performance.now();
function frame(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;
  if (!shotMode) {
    const wasPhase = game.phase;
    tickGame(game, dt);
    if (wasPhase === 'playing' && game.phase === 'lost') {
      playLose();
      announce();
    }
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#14102b';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(viewScale, 0, 0, viewScale, viewOffsetX, viewOffsetY);
  drawFrame(ctx, game, sceneCanvases, cursor);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
