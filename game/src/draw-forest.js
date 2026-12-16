// Scene 3: Firefly Observatory Picnic. variant 0 is the left picture,
// variant 1 the right picture; the twelve differences are marked DIFF.
import {
  cat, circle, ellipse, flower, hedgehog, lantern, line, roundRect,
  seededRandom, sparkle, star, starField,
} from './draw-primitives.js';

export const FOREST_DIFFS = [
  { id: 'moon-star', x: 82, y: 68, r: 42, label: 'the bright star beside the moon vanished' },
  { id: 'owl-bow', x: 128, y: 146, r: 42, label: "the owl's bow changed colour" },
  { id: 'kite', x: 438, y: 92, r: 48, label: 'the kite changed colour' },
  { id: 'tent-flag', x: 486, y: 238, r: 40, label: "the tent flag changed colour" },
  { id: 'telescope', x: 362, y: 302, r: 46, label: 'the telescope changed colour' },
  { id: 'signpost', x: 540, y: 336, r: 40, label: 'the signpost symbol changed' },
  { id: 'mushroom', x: 74, y: 388, r: 44, label: 'the big mushroom changed colour' },
  { id: 'blanket', x: 224, y: 436, r: 42, label: 'the picnic blanket stripes changed' },
  { id: 'teapot', x: 292, y: 392, r: 42, label: 'the teapot changed colour' },
  { id: 'backpack', x: 146, y: 428, r: 42, label: 'the backpack patch changed' },
  { id: 'pip-hat', x: 388, y: 414, r: 46, label: "Pip's scarf changed colour" },
  { id: 'flowers', x: 500, y: 424, r: 46, label: 'the flower patch changed colour' },
];

function duskSky(ctx, w, variant) {
  const sky = ctx.createLinearGradient(0, 0, 0, 320);
  sky.addColorStop(0, '#173a4d');
  sky.addColorStop(0.6, '#2a6b6b');
  sky.addColorStop(1, '#7fb069');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, 330);
  starField(ctx, w, 200, 4242, 70, '#eaffea');
  // Crescent moon; DIFF: the bright star beside it vanishes.
  const glow = ctx.createRadialGradient(82, 68, 8, 82, 68, 80);
  glow.addColorStop(0, 'rgba(255,246,200,0.6)');
  glow.addColorStop(1, 'rgba(255,246,200,0)');
  circle(ctx, 82, 68, 80, glow);
  circle(ctx, 82, 68, 30, '#fff3c9');
  circle(ctx, 100, 58, 26, '#1d4257');
  if (variant === 0) sparkle(ctx, 132, 52, 13, '#ffe98a');
  sparkle(ctx, 210, 96, 6, '#eaffea');
  sparkle(ctx, 330, 60, 7, '#eaffea');
  // Rolling hills and pine silhouettes
  ctx.fillStyle = '#2f6b4f';
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.quadraticCurveTo(150, 262, 320, 308);
  ctx.quadraticCurveTo(470, 344, 596, 296);
  ctx.lineTo(596, 340);
  ctx.lineTo(0, 340);
  ctx.closePath();
  ctx.fill();
  const rand = seededRandom(55);
  for (let i = 0; i < 16; i++) {
    const x = 12 + rand() * (w - 24);
    const base = 300 + rand() * 26;
    const s = 0.7 + rand() * 0.7;
    ctx.fillStyle = '#24513d';
    for (let t = 0; t < 3; t++) {
      const tw = (30 - t * 7) * s;
      const ty = base - t * 22 * s;
      ctx.beginPath();
      ctx.moveTo(x - tw / 2, ty);
      ctx.lineTo(x, ty - 30 * s);
      ctx.lineTo(x + tw / 2, ty);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillRect(x - 3, base, 6, 12);
  }
}

function bigTreeAndOwl(ctx, variant) {
  // Trunk and branches
  ctx.strokeStyle = '#5d4030';
  ctx.lineCap = 'round';
  line(ctx, 96, 468, 104, 300, '#5d4030', 34);
  line(ctx, 104, 320, 52, 240, '#5d4030', 16);
  line(ctx, 106, 300, 176, 226, '#5d4030', 15);
  line(ctx, 108, 272, 150, 196, '#5d4030', 12);
  // Canopy blobs
  const blobs = [
    [70, 196, 58], [128, 164, 66], [188, 202, 52], [96, 128, 52],
    [162, 118, 48], [40, 248, 40], [216, 248, 38],
  ];
  for (const [x, y, r] of blobs) circle(ctx, x, y, r, '#2e7d5b');
  for (const [x, y, r] of blobs) circle(ctx, x - r * 0.25, y - r * 0.3, r * 0.62, '#3a9a6e');
  const rand = seededRandom(12);
  for (let i = 0; i < 26; i++) {
    const [bx, by, br] = blobs[i % blobs.length];
    circle(ctx, bx + (rand() - 0.5) * br * 1.3, by + (rand() - 0.5) * br * 1.1, 4.5, '#ffd166');
  }
  // Owl on a branch. DIFF: its bow is pink, then blue.
  const x = 128;
  const y = 150;
  line(ctx, 84, 196, 196, 188, '#5d4030', 11);
  ellipse(ctx, x, y + 22, 24, 30, '#9a6b4f');
  ellipse(ctx, x, y + 30, 15, 20, '#e8d3ae');
  circle(ctx, x, y - 8, 21, '#a87a58');
  for (const dx of [-14, 14]) {
    ctx.beginPath();
    ctx.moveTo(x + dx - 6, y - 24);
    ctx.lineTo(x + dx, y - 38);
    ctx.lineTo(x + dx + 7, y - 23);
    ctx.closePath();
    ctx.fillStyle = '#a87a58';
    ctx.fill();
  }
  circle(ctx, x - 8, y - 10, 8, '#fff6e3');
  circle(ctx, x + 8, y - 10, 8, '#fff6e3');
  circle(ctx, x - 8, y - 10, 3.6, '#26303a');
  circle(ctx, x + 8, y - 10, 3.6, '#26303a');
  ctx.beginPath();
  ctx.moveTo(x - 4, y - 2);
  ctx.lineTo(x + 4, y - 2);
  ctx.lineTo(x, y + 5);
  ctx.closePath();
  ctx.fillStyle = '#f2a03d';
  ctx.fill();
  ellipse(ctx, x - 24, y + 24, 9, 20, '#7c5233', 0.35);
  ellipse(ctx, x + 24, y + 24, 9, 20, '#7c5233', -0.35);
  const bow = variant === 0 ? '#f28bb4' : '#5ec8e8';
  ellipse(ctx, x + 14, y - 30, 9, 6, bow, -0.5);
  ellipse(ctx, x + 28, y - 30, 9, 6, bow, 0.5);
  circle(ctx, x + 21, y - 30, 4.4, bow);
  // Hanging lantern from the branch
  line(ctx, 196, 192, 196, 216, '#3a2a22', 2.4);
  lantern(ctx, 196, 238, 15, '#f2b04e');
}

function kite(ctx, variant) {
  const x = 438;
  const y = 92;
  // String down to the picnic
  ctx.beginPath();
  ctx.moveTo(x, y + 34);
  ctx.quadraticCurveTo(400, 210, 330, 360);
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 1.8;
  ctx.stroke();
  // DIFF kite: coral-and-gold, then teal-and-violet.
  const a = variant === 0 ? '#ff8a75' : '#2fb3a6';
  const b = variant === 0 ? '#ffd166' : '#9b6dd6';
  ctx.beginPath();
  ctx.moveTo(x, y - 40);
  ctx.lineTo(x + 32, y);
  ctx.lineTo(x, y + 44);
  ctx.lineTo(x - 32, y);
  ctx.closePath();
  ctx.fillStyle = a;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x, y - 40);
  ctx.lineTo(x + 32, y);
  ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fillStyle = b;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x, y + 44);
  ctx.lineTo(x - 32, y);
  ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fillStyle = b;
  ctx.fill();
  line(ctx, x, y - 40, x, y + 44, 'rgba(90,50,40,0.5)', 2);
  line(ctx, x - 32, y, x + 32, y, 'rgba(90,50,40,0.5)', 2);
  // Tail bows
  const rand = seededRandom(3);
  for (let i = 0; i < 5; i++) {
    const tx = x - 6 - i * 9 + rand() * 6;
    const ty = y + 58 + i * 24;
    ellipse(ctx, tx - 7, ty, 8, 5, i % 2 ? '#f28bb4' : '#ffd166', -0.5);
    ellipse(ctx, tx + 7, ty, 8, 5, i % 2 ? '#ffd166' : '#f28bb4', 0.5);
  }
}

function tentAndSignpost(ctx, variant) {
  // Tent
  ctx.beginPath();
  ctx.moveTo(420, 356);
  ctx.lineTo(486, 248);
  ctx.lineTo(552, 356);
  ctx.closePath();
  ctx.fillStyle = '#e8875a';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(486, 248);
  ctx.lineTo(552, 356);
  ctx.lineTo(486, 356);
  ctx.closePath();
  ctx.fillStyle = '#d96f45';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(462, 356);
  ctx.lineTo(486, 292);
  ctx.lineTo(510, 356);
  ctx.closePath();
  ctx.fillStyle = '#5d4030';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(486, 292);
  ctx.lineTo(510, 356);
  ctx.lineTo(486, 356);
  ctx.closePath();
  ctx.fillStyle = '#ffe9a8';
  ctx.fill();
  line(ctx, 420, 356, 402, 372, '#8a6a4d', 2.4);
  line(ctx, 552, 356, 570, 372, '#8a6a4d', 2.4);
  // DIFF tent flag: gold, then mint.
  line(ctx, 486, 248, 486, 222, '#5d4030', 3.4);
  ctx.beginPath();
  ctx.moveTo(486, 222);
  ctx.quadraticCurveTo(502, 218, 514, 226);
  ctx.quadraticCurveTo(502, 234, 486, 236);
  ctx.closePath();
  ctx.fillStyle = variant === 0 ? '#ffd166' : '#7fe0c3';
  ctx.fill();
  // Signpost. DIFF: a star symbol, then a crescent.
  ctx.fillStyle = '#6b4630';
  ctx.fillRect(536, 318, 9, 74);
  roundRect(ctx, 506, 312, 68, 34, 8);
  ctx.fillStyle = '#f6f1e7';
  ctx.fill();
  ctx.strokeStyle = '#8a5f3a';
  ctx.lineWidth = 3;
  ctx.stroke();
  if (variant === 0) star(ctx, 540, 329, 12, '#e8875a');
  else {
    circle(ctx, 540, 329, 11, '#2a6b8b');
    circle(ctx, 547, 324, 9, '#f6f1e7');
  }
}

function telescope(ctx, variant) {
  const x = 362;
  const y = 302;
  // Tripod
  line(ctx, x, y + 18, x - 30, y + 66, '#5d4030', 6);
  line(ctx, x, y + 18, x + 30, y + 66, '#5d4030', 6);
  line(ctx, x, y + 18, x, y + 68, '#5d4030', 6);
  // Tube angled at the sky. DIFF: brass, then violet.
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.62);
  roundRect(ctx, -58, -15, 116, 30, 13);
  ctx.fillStyle = variant === 0 ? '#c98f3d' : '#8b6dd6';
  ctx.fill();
  roundRect(ctx, 34, -19, 30, 38, 9);
  ctx.fillStyle = variant === 0 ? '#a8732c' : '#7355b8';
  ctx.fill();
  ellipse(ctx, 64, 0, 7, 17, '#bfe6f2');
  roundRect(ctx, -74, -9, 18, 18, 6);
  ctx.fillStyle = '#33566b';
  ctx.fill();
  for (const dx of [-34, 6]) {
    roundRect(ctx, dx, -16, 9, 32, 4);
    ctx.fillStyle = '#7c5233';
    ctx.fill();
  }
  ctx.restore();
  circle(ctx, x, y + 16, 10, '#33566b');
}

export function drawForest(ctx, w, h, variant) {
  duskSky(ctx, w, variant);
  // Meadow
  const meadow = ctx.createLinearGradient(0, 330, 0, h);
  meadow.addColorStop(0, '#4c9455');
  meadow.addColorStop(1, '#2f6b4f');
  ctx.fillStyle = meadow;
  ctx.fillRect(0, 330, w, h - 330);
  const rand = seededRandom(21);
  ctx.strokeStyle = 'rgba(190,255,190,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 60; i++) {
    const x = rand() * w;
    const y = 344 + rand() * (h - 352);
    line(ctx, x, y, x - 3, y - 9, 'rgba(190,255,190,0.35)', 2);
    line(ctx, x + 4, y, x + 7, y - 8, 'rgba(190,255,190,0.35)', 2);
  }
  kite(ctx, variant);
  bigTreeAndOwl(ctx, variant);
  tentAndSignpost(ctx, variant);
  telescope(ctx, variant);

  // Picnic blanket. DIFF: red checks, then blue checks.
  const checkA = variant === 0 ? '#e4574f' : '#3d7dc9';
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(128, 402);
  ctx.lineTo(318, 402);
  ctx.lineTo(344, 458);
  ctx.lineTo(104, 458);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = '#fff6e3';
  ctx.fillRect(100, 398, 250, 64);
  ctx.fillStyle = checkA;
  for (let i = 0; i < 6; i++) ctx.fillRect(104 + i * 42, 398, 21, 64);
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < 3; i++) ctx.fillRect(100, 402 + i * 21, 250, 10);
  ctx.globalAlpha = 1;
  ctx.restore();
  ctx.beginPath();
  ctx.moveTo(128, 402);
  ctx.lineTo(318, 402);
  ctx.lineTo(344, 458);
  ctx.lineTo(104, 458);
  ctx.closePath();
  ctx.strokeStyle = 'rgba(90,50,40,0.45)';
  ctx.lineWidth = 2.4;
  ctx.stroke();

  // Teapot and cups. DIFF teapot: coral, then teal.
  const pot = variant === 0 ? '#ff8a75' : '#2fb3a6';
  ellipse(ctx, 292, 398, 27, 21, pot);
  ellipse(ctx, 292, 380, 13, 7, pot);
  circle(ctx, 292, 373, 5, '#5d4030');
  ctx.beginPath();
  ctx.moveTo(318, 392);
  ctx.quadraticCurveTo(338, 384, 336, 372);
  ctx.quadraticCurveTo(326, 380, 316, 382);
  ctx.closePath();
  ctx.fillStyle = pot;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(262, 396, 12, Math.PI * 0.5, Math.PI * 1.55);
  ctx.strokeStyle = pot;
  ctx.lineWidth = 6;
  ctx.stroke();
  star(ctx, 292, 398, 9, '#fff6e3');
  for (const cx of [238, 262]) {
    roundRect(ctx, cx, 414, 20, 14, 4);
    ctx.fillStyle = '#fff6e3';
    ctx.fill();
    ellipse(ctx, cx + 10, 415, 10, 3.6, '#c98f3d');
  }
  // Cake on a plate
  ellipse(ctx, 196, 414, 30, 8, '#f6f1e7');
  roundRect(ctx, 176, 392, 40, 20, 5);
  ctx.fillStyle = '#f28bb4';
  ctx.fill();
  roundRect(ctx, 176, 392, 40, 8, 4);
  ctx.fillStyle = '#fff6e3';
  ctx.fill();
  circle(ctx, 196, 388, 6, '#d63c3c');
  line(ctx, 196, 384, 200, 376, '#5f7d3a', 2.2);

  // Backpack. DIFF patch: a star, then a heart.
  roundRect(ctx, 118, 398, 56, 62, 16);
  ctx.fillStyle = '#3d7dc9';
  ctx.fill();
  roundRect(ctx, 118, 398, 56, 20, 10);
  ctx.fillStyle = '#2f639e';
  ctx.fill();
  roundRect(ctx, 132, 426, 28, 26, 8);
  ctx.fillStyle = '#5ea3dd';
  ctx.fill();
  if (variant === 0) star(ctx, 146, 439, 9, '#ffd166');
  else {
    ctx.beginPath();
    ctx.moveTo(146, 448);
    ctx.bezierCurveTo(128, 434, 136, 420, 146, 430);
    ctx.bezierCurveTo(156, 420, 164, 434, 146, 448);
    ctx.fillStyle = '#f28bb4';
    ctx.fill();
  }
  // Mushrooms. DIFF: the big cap is red, then violet.
  const cap = variant === 0 ? '#e4574f' : '#9b6dd6';
  roundRect(ctx, 62, 392, 24, 34, 9);
  ctx.fillStyle = '#f6ead2';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(74, 396, 34, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = cap;
  ctx.fill();
  for (const [dx, dy, r] of [[-16, -14, 6], [4, -24, 7], [18, -10, 5]]) {
    circle(ctx, 74 + dx, 396 + dy, r, '#fff6e3');
  }
  roundRect(ctx, 24, 424, 15, 22, 6);
  ctx.fillStyle = '#f6ead2';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(31, 428, 20, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = '#f2a03d';
  ctx.fill();
  circle(ctx, 24, 416, 4, '#fff6e3');
  circle(ctx, 38, 420, 3.4, '#fff6e3');

  // Flower patch. DIFF: pink blooms, then blue blooms.
  const bloom = variant === 0 ? '#f28bb4' : '#6db3f2';
  const spots = [[468, 438], [496, 424], [524, 440], [482, 452], [514, 456], [540, 428]];
  for (const [fx, fy] of spots) {
    line(ctx, fx, fy + 16, fx, fy + 4, '#2f6b4f', 3);
    flower(ctx, fx, fy, 9, bloom);
  }
  flower(ctx, 452, 456, 8, '#ffd166');
  flower(ctx, 556, 454, 8, '#ffd166');

  // Pip and the cat at the picnic. DIFF: Pip's scarf, mint then coral.
  hedgehog(ctx, 388, 402, 1.0, variant === 0 ? '#7fe0c3' : '#ff8a75');
  cat(ctx, 336, 430, 0.78, '#e8e2d6', '#f2b04e');
  // Fireflies
  const flies = seededRandom(8);
  for (let i = 0; i < 22; i++) {
    const x = 20 + flies() * (w - 40);
    const y = 250 + flies() * 190;
    const g = ctx.createRadialGradient(x, y, 0, x, y, 12);
    g.addColorStop(0, 'rgba(255,240,150,0.9)');
    g.addColorStop(1, 'rgba(255,240,150,0)');
    circle(ctx, x, y, 12, g);
    circle(ctx, x, y, 2.2, '#fff3a0');
  }
}
