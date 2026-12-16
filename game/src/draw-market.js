// Scene 1: Moonlit Market. variant 0 is the left picture, variant 1 the
// right picture; the eight differences are the branches marked DIFF.
import {
  bunting, cat, circle, crate, ellipse, flower, hedgehog, lantern, line,
  roundRect, seededRandom, sparkle, star, starField,
} from './draw-primitives.js';

export const MARKET_DIFFS = [
  { id: 'smoke', x: 372, y: 158, r: 40, label: 'a chimney smoke puff vanished' },
  { id: 'lantern', x: 148, y: 120, r: 40, label: 'the big lantern gained a gold band' },
  { id: 'sign', x: 298, y: 158, r: 40, label: 'the hanging sign changed its symbol' },
  { id: 'cat-scarf', x: 118, y: 210, r: 44, label: "the cat's scarf changed colour" },
  { id: 'window', x: 438, y: 250, r: 36, label: 'a window went dark' },
  { id: 'price-tag', x: 214, y: 322, r: 36, label: 'a price tag appeared on the awning' },
  { id: 'fruit', x: 96, y: 402, r: 46, label: 'an orange hid among the apples' },
  { id: 'pip-scarf', x: 298, y: 404, r: 54, label: "Pip's scarf changed colour" },
];

function skyAndMoon(ctx, w, variant) {
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, '#191d4d');
  sky.addColorStop(0.55, '#46306e');
  sky.addColorStop(1, '#c65d73');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, 340);
  starField(ctx, w, 230, 1234, 90);
  // Crescent moon, the same in both pictures.
  const glow = ctx.createRadialGradient(502, 66, 10, 502, 66, 86);
  glow.addColorStop(0, 'rgba(255,240,200,0.65)');
  glow.addColorStop(1, 'rgba(255,240,200,0)');
  circle(ctx, 502, 66, 86, glow);
  circle(ctx, 502, 66, 34, '#ffeec2');
  circle(ctx, 490, 56, 6, '#f2d492');
  circle(ctx, 514, 78, 4.5, '#f2d492');
  circle(ctx, 524, 54, 30, '#2c2760');
  sparkle(ctx, 448, 42, 7, '#fff3c9');
  sparkle(ctx, 556, 118, 5.5, '#fff3c9');
}

function rooftops(ctx, w, variant) {
  ctx.fillStyle = '#2e2456';
  const roofs = [
    [0, 238, 120, 110], [96, 214, 130, 134], [210, 244, 110, 104],
    [306, 222, 120, 126], [410, 240, 110, 108], [500, 218, 96, 130],
  ];
  for (const [x, y, rw, rh] of roofs) {
    ctx.fillRect(x, y, rw, rh);
    ctx.beginPath();
    ctx.moveTo(x - 8, y + 4);
    ctx.lineTo(x + rw / 2, y - 30);
    ctx.lineTo(x + rw + 8, y + 4);
    ctx.closePath();
    ctx.fillStyle = '#241b47';
    ctx.fill();
    ctx.fillStyle = '#2e2456';
  }
  // Clock tower rising behind the stalls, between the rooftops.
  ctx.fillStyle = '#352a63';
  ctx.fillRect(282, 176, 34, 96);
  ctx.beginPath();
  ctx.moveTo(276, 178);
  ctx.lineTo(299, 140);
  ctx.lineTo(322, 178);
  ctx.closePath();
  ctx.fillStyle = '#241b47';
  ctx.fill();
  circle(ctx, 299, 202, 13, '#ffe9a8');
  ctx.beginPath();
  ctx.arc(299, 202, 13, 0, Math.PI * 2);
  ctx.strokeStyle = '#8a6a4d';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  line(ctx, 299, 202, 299, 193, '#5d4030', 2.6);
  line(ctx, 299, 202, 306, 206, '#5d4030', 2.6);
  roundRect(ctx, 292, 232, 14, 22, 6);
  ctx.fillStyle = '#ffd98a';
  ctx.fill();
  // Chimneys and smoke. DIFF smoke: the middle chimney loses its top puff.
  for (const x of [64, 352, 540]) {
    ctx.fillStyle = '#241b47';
    ctx.fillRect(x, 188, 16, 34);
    ctx.globalAlpha = 0.5;
    circle(ctx, x + 8, 176, 8, '#cfc4e8');
    circle(ctx, x + 16, 162, 11, '#cfc4e8');
    if (!(x === 352 && variant === 1)) circle(ctx, x + 27, 146, 14, '#cfc4e8');
    ctx.globalAlpha = 1;
  }
  // Windows: warm lit squares, one of them a difference.
  const rand = seededRandom(77);
  for (let i = 0; i < 26; i++) {
    const x = 18 + rand() * (w - 48);
    const y = 238 + rand() * 82;
    if (Math.abs(x - 438) < 34 && Math.abs(y - 250) < 34) continue;
    ctx.fillStyle = rand() > 0.35 ? '#ffd98a' : '#453a75';
    ctx.globalAlpha = 0.85;
    roundRect(ctx, x, y, 13, 17, 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  // DIFF window: lit on the left, dark on the right.
  roundRect(ctx, 430, 240, 17, 21, 3);
  ctx.fillStyle = variant === 0 ? '#ffe3a1' : '#39306b';
  ctx.fill();
  ctx.strokeStyle = '#1e1742';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  line(ctx, 438.5, 240, 438.5, 261, '#1e1742', 2);
}

function stringsAndSign(ctx, variant) {
  // Two sagging wires with small lanterns.
  for (const [x1, y1, x2, y2] of [[-6, 58, 298, 108], [298, 108, 602, 58]]) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 34, x2, y2);
    ctx.strokeStyle = 'rgba(24,18,48,0.9)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }
  lantern(ctx, 58, 96, 17, '#f2b04e');
  // DIFF lantern: the big red lantern gains a gold band on the right.
  lantern(ctx, 148, 120, 23, '#e4574f');
  if (variant === 1) {
    roundRect(ctx, 130, 116, 36, 8, 4);
    ctx.fillStyle = '#ffd166';
    ctx.fill();
    star(ctx, 148, 120, 5.5, '#b97e3a');
  }
  lantern(ctx, 238, 118, 16, '#b678d8');
  lantern(ctx, 362, 118, 16, '#f28bb4');
  lantern(ctx, 452, 120, 19, '#f2b04e');
  // Hanging market sign.
  line(ctx, 298, 108, 298, 128, '#241b47', 3);
  roundRect(ctx, 264, 128, 68, 60, 10);
  ctx.fillStyle = '#5a3a63';
  ctx.fill();
  ctx.strokeStyle = '#e8b34b';
  ctx.lineWidth = 3;
  ctx.stroke();
  // DIFF sign: a star on the left, a crescent on the right.
  if (variant === 0) {
    star(ctx, 298, 158, 19, '#ffd166');
  } else {
    circle(ctx, 298, 158, 17, '#ffd166');
    circle(ctx, 309, 150, 14, '#5a3a63');
  }
}

function stallInterior(ctx, x, style) {
  const w = 230;
  // Warm back wall so the stall interior reads as a lit little shop.
  const back = ctx.createLinearGradient(0, 300, 0, 356);
  back.addColorStop(0, style === 'spice' ? '#6b3a52' : '#5d4468');
  back.addColorStop(1, '#4a2c44');
  ctx.fillStyle = back;
  ctx.fillRect(x + 12, 300, w - 24, 56);
  // Back shelf with a second row of small goods.
  line(ctx, x + 18, 326, x + w - 18, 326, '#8a5f3a', 5);
  const cols = style === 'spice'
    ? ['#f2b04e', '#e4574f', '#7fc96b', '#b678d8', '#2fb3a6', '#f28bb4', '#ffd166', '#e8875a']
    : ['#e0a458', '#f6ead2', '#d96f45', '#ffd166', '#e0a458', '#f28bb4', '#f6ead2', '#c98f3d'];
  cols.forEach((c, i) => {
    const gx = x + 30 + i * 24;
    if (style === 'spice') {
      roundRect(ctx, gx, 306, 15, 20, 4);
      ctx.fillStyle = c;
      ctx.fill();
      roundRect(ctx, gx + 2, 301, 11, 6, 2);
      ctx.fillStyle = '#8a6a4d';
      ctx.fill();
    } else {
      ellipse(ctx, gx + 7, 318, 11, 8, c);
      ctx.strokeStyle = 'rgba(122,79,39,0.6)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(gx + 7, 315, 5, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    }
  });
  if (style === 'spice') {
    // Hanging herb bundles and garlic strings at the stall corners.
    for (const hx of [x + 26, x + w - 26]) {
      line(ctx, hx, 304, hx, 318, '#5f7d3a', 2.4);
      for (let i = 0; i < 4; i++) {
        ellipse(ctx, hx + (i % 2 ? 6 : -6), 324 + i * 7, 7, 5, i % 2 ? '#7fc96b' : '#5f9e4d', i % 2 ? 0.6 : -0.6);
      }
    }
    for (let i = 0; i < 3; i++) circle(ctx, x + w - 48, 314 + i * 11, 5.5, '#f6ead2');
  } else {
    // Hanging pretzels and a cake dome for the bakery stall.
    for (const hx of [x + 34, x + 62, x + w - 40]) {
      line(ctx, hx, 304, hx, 314, '#8a6a4d', 2.2);
      ctx.beginPath();
      ctx.arc(hx, 324, 9, 0, Math.PI * 2);
      ctx.strokeStyle = '#c98f3d';
      ctx.lineWidth = 5;
      ctx.stroke();
      circle(ctx, hx - 3, 320, 1.6, '#fff6e3');
      circle(ctx, hx + 4, 327, 1.6, '#fff6e3');
    }
    ellipse(ctx, x + w - 78, 344, 24, 6, '#d9c49a');
    ctx.beginPath();
    ctx.arc(x + w - 78, 344, 21, Math.PI, 0);
    ctx.fillStyle = 'rgba(190,230,242,0.45)';
    ctx.fill();
    ellipse(ctx, x + w - 78, 338, 13, 8, '#f28bb4');
    circle(ctx, x + w - 78, 329, 4, '#d63c3c');
  }
}

function stall(ctx, x, awningA, awningB, goods, style) {
  const w = 230;
  stallInterior(ctx, x, style);
  // Posts and counter
  ctx.fillStyle = '#6b4630';
  ctx.fillRect(x + 8, 292, 10, 118);
  ctx.fillRect(x + w - 18, 292, 10, 118);
  roundRect(ctx, x, 356, w, 62, 6);
  ctx.fillStyle = '#7c5233';
  ctx.fill();
  ctx.strokeStyle = '#5d3c24';
  ctx.lineWidth = 3;
  ctx.stroke();
  line(ctx, x + 6, 378, x + w - 6, 378, '#5d3c24', 2.4);
  line(ctx, x + 6, 398, x + w - 6, 398, '#5d3c24', 2.4);
  // Counter-front pattern: diamonds for spices, stripes for the bakery.
  if (style === 'spice') {
    for (let i = 0; i < 6; i++) {
      const dx = x + 28 + i * 36;
      ctx.beginPath();
      ctx.moveTo(dx, 382);
      ctx.lineTo(dx + 11, 394);
      ctx.lineTo(dx, 406);
      ctx.lineTo(dx - 11, 394);
      ctx.closePath();
      ctx.fillStyle = i % 2 ? '#e8b34b' : '#2fb3a6';
      ctx.globalAlpha = 0.8;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  } else {
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = i % 2 ? 'rgba(255,241,214,0.5)' : 'rgba(183,120,216,0.55)';
      ctx.fillRect(x + 14 + i * 24, 382, 12, 30);
    }
  }
  // Little hanging sign on each counter.
  roundRect(ctx, x + w / 2 - 34, 360, 68, 20, 6);
  ctx.fillStyle = '#5a3a63';
  ctx.fill();
  ctx.strokeStyle = '#e8b34b';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  if (style === 'spice') star(ctx, x + w / 2, 370, 7, '#ffd166');
  else {
    ellipse(ctx, x + w / 2, 371, 11, 6.5, '#e0a458');
    ctx.strokeStyle = '#b97e3a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x + w / 2, 368, 5, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  }
  // Counter top and goods
  roundRect(ctx, x - 6, 346, w + 12, 14, 5);
  ctx.fillStyle = '#96683f';
  ctx.fill();
  goods(ctx);
  // Striped scalloped awning
  for (let i = 0; i < 8; i++) {
    const sx = x - 8 + i * ((w + 16) / 8);
    ctx.fillStyle = i % 2 === 0 ? awningA : awningB;
    ctx.beginPath();
    ctx.moveTo(sx, 268);
    ctx.lineTo(sx + (w + 16) / 8, 268);
    ctx.lineTo(sx + (w + 16) / 8, 304);
    ctx.arc(sx + (w + 16) / 16, 304, (w + 16) / 16, 0, Math.PI);
    ctx.lineTo(sx, 304);
    ctx.closePath();
    ctx.fill();
  }
  roundRect(ctx, x - 10, 260, w + 20, 12, 6);
  ctx.fillStyle = '#5d3c24';
  ctx.fill();
}

function jarsAndBottles(x) {
  return (ctx) => {
    const cols = ['#e4574f', '#f2b04e', '#2fb3a6', '#b678d8', '#f28bb4', '#7fc96b'];
    for (let i = 0; i < 6; i++) {
      const jx = x + 22 + i * 34;
      roundRect(ctx, jx, 316, 22, 32, 6);
      ctx.fillStyle = cols[i];
      ctx.fill();
      ctx.globalAlpha = 0.35;
      roundRect(ctx, jx + 4, 320, 6, 24, 3);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.globalAlpha = 1;
      roundRect(ctx, jx + 3, 308, 16, 9, 3);
      ctx.fillStyle = '#8a6a4d';
      ctx.fill();
    }
  };
}

function breadAndCheese(x) {
  return (ctx) => {
    for (let i = 0; i < 4; i++) {
      ellipse(ctx, x + 38 + i * 46, 336, 21, 13, '#e0a458');
      ctx.strokeStyle = '#b97e3a';
      ctx.lineWidth = 2.4;
      for (const dx of [-9, 0, 9]) {
        ctx.beginPath();
        ctx.arc(x + 38 + i * 46 + dx, 332, 5, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      }
    }
    // Cheese wedge
    ctx.beginPath();
    ctx.moveTo(x + 176, 348);
    ctx.lineTo(x + 218, 348);
    ctx.lineTo(x + 218, 322);
    ctx.closePath();
    ctx.fillStyle = '#ffd166';
    ctx.fill();
    circle(ctx, x + 204, 340, 4.5, '#e8a83e');
    circle(ctx, x + 192, 345, 3.2, '#e8a83e');
  };
}

export function drawMarket(ctx, w, h, variant) {
  skyAndMoon(ctx, w, variant);
  rooftops(ctx, w, variant);
  // Plaza ground
  const ground = ctx.createLinearGradient(0, 340, 0, h);
  ground.addColorStop(0, '#4a3060');
  ground.addColorStop(1, '#2c1e44');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 340, w, h - 340);
  const rand = seededRandom(31);
  ctx.strokeStyle = 'rgba(220,190,255,0.16)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 34; i++) {
    const x = rand() * w;
    const y = 356 + rand() * (h - 366);
    ctx.beginPath();
    ctx.ellipse(x, y, 22 + rand() * 26, 6 + rand() * 5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Centre rug
  ellipse(ctx, 298, 442, 118, 22, '#8c3f63');
  ellipse(ctx, 298, 442, 92, 16, '#a85177');
  ellipse(ctx, 298, 442, 62, 10, '#c96a8d');

  // DIFF cat scarf: yellow on the left, pink on the right.
  cat(ctx, 118, 192, 1.12, '#e8e2d6', variant === 0 ? '#ffd166' : '#f28bb4');

  bunting(ctx, 30, 238, 566, 238, 30, ['#e4574f', '#ffd166', '#2fb3a6', '#f28bb4', '#b678d8'], 13);
  // A second, lower string of glowing bulbs between the stalls.
  ctx.beginPath();
  ctx.moveTo(258, 276);
  ctx.quadraticCurveTo(298, 300, 338, 276);
  ctx.strokeStyle = 'rgba(24,18,48,0.85)';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const t = (i + 0.5) / 5;
    const bx = 258 + t * 80;
    const by = 276 + Math.sin(t * Math.PI) * 17;
    const glow = ctx.createRadialGradient(bx, by + 7, 1, bx, by + 7, 15);
    glow.addColorStop(0, 'rgba(255,220,150,0.85)');
    glow.addColorStop(1, 'rgba(255,220,150,0)');
    circle(ctx, bx, by + 7, 15, glow);
    circle(ctx, bx, by + 7, 4.2, '#ffd98a');
  }

  // Two different stalls: spices on the left, bakery on the right.
  stall(ctx, 28, '#e4574f', '#fff1d6', jarsAndBottles(28), 'spice');
  stall(ctx, 338, '#b678d8', '#fff1d6', breadAndCheese(338), 'bakery');
  // DIFF price tag: a little tag appears under the spice awning.
  if (variant === 1) {
    line(ctx, 214, 306, 214, 314, '#8a6a4d', 2.2);
    roundRect(ctx, 200, 314, 28, 20, 4);
    ctx.fillStyle = '#fff1d6';
    ctx.fill();
    ctx.strokeStyle = '#b97e3a';
    ctx.lineWidth = 2;
    ctx.stroke();
    star(ctx, 214, 324, 6.5, '#e4574f');
  }

  stringsAndSign(ctx, variant);

  // Fruit crate, front left. DIFF fruit: one apple becomes an orange.
  crate(ctx, 44, 404, 104, 52);
  const fruitCols = ['#e4574f', '#d63c3c', '#e4574f', '#d63c3c', '#e4574f'];
  if (variant === 1) fruitCols[2] = '#f28c28';
  fruitCols.forEach((c, i) => {
    const fx = 66 + i * 21;
    circle(ctx, fx, 400 - (i % 2) * 7, 12, c);
    line(ctx, fx, 390 - (i % 2) * 7, fx + 3, 382 - (i % 2) * 7, '#5d3c24', 2.4);
    ellipse(ctx, fx + 7, 386 - (i % 2) * 7, 6, 3.4, '#7fc96b', -0.6);
  });
  // Pumpkins, front right
  for (const [px, pr] of [[478, 24], [524, 19], [500, 15]]) {
    ellipse(ctx, px, 448 - pr * 0.4, pr, pr * 0.78, '#e07b39');
    ctx.strokeStyle = '#b95c26';
    ctx.lineWidth = 2.2;
    for (const t of [-0.5, 0, 0.5]) {
      ctx.beginPath();
      ctx.ellipse(px, 448 - pr * 0.4, Math.abs(pr * Math.cos(t * 2)) + 1, pr * 0.78, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    roundRect(ctx, px - 3, 448 - pr * 1.28, 7, 10, 3);
    ctx.fillStyle = '#5f7d3a';
    ctx.fill();
  }
  // Foreground clutter: sacks, a barrel, a basket and a ground lantern.
  for (const [sx, sy, sc] of [[168, 438, '#c9a86a'], [196, 446, '#b98d54']]) {
    ellipse(ctx, sx, sy, 24, 17, sc);
    roundRect(ctx, sx - 9, sy - 24, 18, 11, 5);
    ctx.fillStyle = sc;
    ctx.fill();
    line(ctx, sx - 10, sy - 14, sx + 10, sy - 14, '#8a6a4d', 3);
  }
  roundRect(ctx, 404, 404, 46, 52, 11);
  ctx.fillStyle = '#9a6636';
  ctx.fill();
  ctx.strokeStyle = '#7c4f27';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ellipse(ctx, 427, 406, 23, 8, '#b98d54');
  line(ctx, 405, 424, 449, 424, '#5d6b73', 4);
  line(ctx, 407, 442, 447, 442, '#5d6b73', 4);
  // Basket of flowers, front right of the rug.
  ctx.beginPath();
  ctx.moveTo(452, 436);
  ctx.lineTo(492, 436);
  ctx.lineTo(484, 460);
  ctx.lineTo(460, 460);
  ctx.closePath();
  ctx.fillStyle = '#a8732c';
  ctx.fill();
  flower(ctx, 462, 428, 8, '#f28bb4');
  flower(ctx, 478, 424, 8, '#ffd166');
  flower(ctx, 490, 432, 7, '#b678d8');
  lantern(ctx, 238, 432, 13, '#f28bb4');
  // Scattered petals on the plaza.
  const petals = seededRandom(64);
  for (let i = 0; i < 26; i++) {
    const px = 16 + petals() * (w - 32);
    const py = 424 + petals() * 38;
    ellipse(ctx, px, py, 4.5, 2.4, i % 3 ? 'rgba(242,139,180,0.55)' : 'rgba(255,209,102,0.55)', petals() * 3);
  }
  // Potted flowers by the stalls
  for (const px of [262, 334]) {
    ctx.beginPath();
    ctx.moveTo(px - 13, 428);
    ctx.lineTo(px + 13, 428);
    ctx.lineTo(px + 9, 454);
    ctx.lineTo(px - 9, 454);
    ctx.closePath();
    ctx.fillStyle = '#b95c26';
    ctx.fill();
    flower(ctx, px - 8, 416, 7, '#f28bb4');
    flower(ctx, px + 8, 412, 7, '#ffd166');
    flower(ctx, px, 404, 7, '#b678d8');
  }
  // DIFF Pip's scarf: mint on the left, coral on the right.
  hedgehog(ctx, 298, 388, 1.42, variant === 0 ? '#7fe0c3' : '#ff8a75');
}
