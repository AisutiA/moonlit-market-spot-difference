// Mouse and keyboard input. The cursor lives in panel coordinates and is
// mirrored on both pictures, so keyboard play works exactly like clicking.
import { PANEL_H, PANEL_W } from './scenes.js';
import { PANELS, layoutButtons } from './hud.js';

export function createCursor() {
  return { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, visible: false, lens: false };
}

export function panelAt(viewX, viewY) {
  for (let i = 0; i < PANELS.length; i++) {
    const p = PANELS[i];
    if (viewX >= p.x && viewX <= p.x + PANEL_W && viewY >= p.y && viewY <= p.y + PANEL_H) {
      return { panel: i, x: viewX - p.x, y: viewY - p.y };
    }
  }
  return null;
}

export function buttonAt(game, viewX, viewY) {
  const buttons = layoutButtons(game);
  // Overlay button first: it sits above the panels.
  const ordered = [...buttons].sort((a, b) => (b.id === 'overlay-next') - (a.id === 'overlay-next'));
  for (const b of ordered) {
    if (viewX >= b.x && viewX <= b.x + b.w && viewY >= b.y && viewY <= b.y + b.h) return b.id;
  }
  return null;
}

export function attachInput(canvas, game, cursor, actions, toView) {
  canvas.addEventListener('pointermove', (event) => {
    const v = toView(event);
    const hit = panelAt(v.x, v.y);
    if (hit) {
      cursor.panel = hit.panel;
      cursor.x = hit.x;
      cursor.y = hit.y;
      cursor.visible = true;
    }
  });
  canvas.addEventListener('pointerdown', (event) => {
    const v = toView(event);
    const button = buttonAt(game, v.x, v.y);
    if (button) {
      actions.button(button);
      return;
    }
    const hit = panelAt(v.x, v.y);
    if (hit) {
      cursor.panel = hit.panel;
      cursor.x = hit.x;
      cursor.y = hit.y;
      cursor.visible = true;
      actions.guess(hit.x, hit.y);
    }
  });
  window.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 3 : 15;
    const move = (dx, dy) => {
      cursor.visible = true;
      cursor.x = Math.min(PANEL_W - 6, Math.max(6, cursor.x + dx));
      cursor.y = Math.min(PANEL_H - 6, Math.max(6, cursor.y + dy));
      event.preventDefault();
    };
    switch (event.key) {
      case 'ArrowLeft': move(-step, 0); break;
      case 'ArrowRight': move(step, 0); break;
      case 'ArrowUp': move(0, -step); break;
      case 'ArrowDown': move(0, step); break;
      case 'Enter':
      case ' ':
        cursor.visible = true;
        actions.guess(cursor.x, cursor.y);
        event.preventDefault();
        break;
      case 'Tab':
        cursor.panel = 1 - cursor.panel;
        cursor.visible = true;
        event.preventDefault();
        break;
      case 'h': case 'H': actions.button('hint'); break;
      case 'm': case 'M': actions.button('lens'); break;
      case 'r': case 'R': actions.button('restart'); break;
      case 'n': case 'N': actions.button('next'); break;
      case 's': case 'S': actions.button('sound'); break;
      case '1': actions.button('scene-0'); break;
      case '2': actions.button('scene-1'); break;
      case '3': actions.button('scene-2'); break;
      default: break;
    }
  });
}
