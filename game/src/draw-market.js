// Scene 1: Moonlit Market. variant 0 is the left picture, variant 1 the
// right picture; the eight differences are the branches marked DIFF.
import {
  bunting, cat, circle, crate, ellipse, flower, hedgehog, lantern, line,
  roundRect, seededRandom, sparkle, star, starField,
} from './draw-primitives.js';

export const MARKET_DIFFS = [
  { id: 'moon', x: 502, y: 66, r: 44, label: 'the moon turned full' },
  { id: 'lantern', x: 148, y: 120, r: 40, label: 'the big lantern changed colour' },
  { id: 'sign', x: 298, y: 158, r: 40, label: 'the hanging sign changed its symbol' },
  { id: 'cat-scarf', x: 118, y: 214, r: 42, label: "the cat's scarf changed colour" },
  { id: 'window', x: 438, y: 250, r: 36, label: 'a window went dark' },
  { id: 'awning', x: 143, y: 290, r: 52, label: 'the awning stripes changed colour' },
  { id: 'fruit', x: 96, y: 402, r: 46, label: 'an orange hid among the apples' },
  { id: 'pip-scarf', x: 298, y: 408, r: 48, label: "Pip's scarf changed colour" },
];

function skyAndMoon(ctx, w, variant) {
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, '#191d4d');
  sky.addColorStop(0.55, '#46306e');
  sky.addColorStop(1, '#c65d73');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, 340);
  starField(ctx, w, 230, 1234, 90);
  // DIFF moon: crescent on the left, full on the right.
  const glow = ctx.createRadialGradient(502, 66, 10, 502, 66, 86);
  glow.addColorStop(0, 'rgba(255,240,200,0.65)');
  glow.addColorStop(1, 'rgba(255,240,200,0)');
  circle(ctx, 502, 66, 86, glow);
  circle(ctx, 502, 66, 34, '#ffeec2');
  circle(ctx, 490, 56, 6, '#f2d492');
  circle(ctx, 514, 78, 4.5, '#f2d492');
  circle(ctx, 508, 48, 3.5, '#f2d492');
  if (variant === 0) circle(ctx, 524, 54, 30, '#2c2760');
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
  // Chimneys and smoke
  for (const x of [64, 352, 540]) {
    ctx.fillStyle = '#241b47';
    ctx.fillRect(x, 188, 16, 34);
    ctx.globalAlpha = 0.5;
    circle(ctx, x + 8, 176, 8, '#cfc4e8');
    circle(ctx, x + 16, 162, 11, '#cfc4e8');
    circle(ctx, x + 27, 146, 14, '#cfc4e8');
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
  // DIFF lantern: red on the left, teal on the right.
  lantern(ctx, 148, 120, 23, variant === 0 ? '#e4574f' : '#2fb3a6');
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

function stall(ctx, x, awningA, awningB, goods) {
  const w = 230;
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
  cat(ctx, 118, 196, 0.95, '#e8e2d6', variant === 0 ? '#ffd166' : '#f28bb4');

  bunting(ctx, 30, 238, 566, 238, 30, ['#e4574f', '#ffd166', '#2fb3a6', '#f28bb4', '#b678d8'], 13);

  // DIFF awning: coral stripes on the left, teal stripes on the right.
  stall(ctx, 28, variant === 0 ? '#e4574f' : '#2fb3a6', '#fff1d6', jarsAndBottles(28));
  stall(ctx, 338, '#b678d8', '#fff1d6', breadAndCheese(338));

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
  // Potted flowers by the stalls
  for (const px of [272, 324]) {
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
  hedgehog(ctx, 298, 396, 1.05, variant === 0 ? '#7fe0c3' : '#ff8a75');
}
