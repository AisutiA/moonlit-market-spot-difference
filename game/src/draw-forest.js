// Scene 3: Firefly Observatory Picnic. variant 0 is the left picture,
// variant 1 the right picture; the twelve differences are marked DIFF.
import {
  cat, circle, ellipse, flower, hedgehog, lantern, line, roundRect,
  seededRandom, sparkle, star, starField,
} from './draw-primitives.js';

export const FOREST_DIFFS = [
  { id: 'moon-star', x: 82, y: 68, r: 42, label: 'the bright star beside the moon vanished' },
  { id: 'owl-bow', x: 128, y: 146, r: 42, label: "the owl's bow changed colour" },
  { id: 'kite', x: 438, y: 92, r: 48, label: 'the kite gained white spots' },
  { id: 'tent-flag', x: 486, y: 238, r: 40, label: "the tent flag changed colour" },
  { id: 'telescope', x: 362, y: 302, r: 46, label: 'a moon decal appeared on the telescope' },
  { id: 'signpost', x: 540, y: 336, r: 40, label: 'the signpost symbol changed' },
  { id: 'mushroom', x: 74, y: 388, r: 44, label: 'the big mushroom lost a spot' },
  { id: 'blanket', x: 224, y: 436, r: 42, label: 'a book appeared on the blanket' },
  { id: 'teapot', x: 292, y: 392, r: 42, label: "the teapot's star turned gold" },
  { id: 'backpack', x: 146, y: 428, r: 42, label: 'the backpack patch changed' },
  { id: 'pip-hat', x: 388, y: 410, r: 50, label: "Pip's scarf changed colour" },
  { id: 'flowers', x: 500, y: 424, r: 46, label: 'one flower changed colour' },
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
  // Coral-and-gold kite in both pictures.
  const a = '#ff8a75';
  const b = '#ffd166';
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
  // DIFF kite: white spots appear on it on the right.
  if (variant === 1) {
    for (const [dx, dy, r] of [[-13, -16, 5], [14, -8, 4.2], [-8, 14, 4.6], [10, 22, 3.8], [0, -28, 3.6]]) {
      circle(ctx, x + dx, y + dy, r, 'rgba(255,255,255,0.92)');
    }
  }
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
  // Brass tube angled at the sky, the same in both pictures.
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.62);
  roundRect(ctx, -58, -15, 116, 30, 13);
  ctx.fillStyle = '#c98f3d';
  ctx.fill();
  roundRect(ctx, 34, -19, 30, 38, 9);
  ctx.fillStyle = '#a8732c';
  ctx.fill();
  // DIFF telescope: a crescent-moon decal appears on the tube.
  if (variant === 1) {
    circle(ctx, -14, 0, 10, '#fff3c9');
    circle(ctx, -8, -4, 8.5, '#c98f3d');
    sparkle(ctx, 2, -8, 4.5, '#fff3c9');
  }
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

  // Red-check picnic blanket, the same in both pictures.
  const checkA = '#e4574f';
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
  // DIFF blanket: a little book appears on it on the right.
  if (variant === 1) {
    ctx.save();
    ctx.translate(224, 438);
    ctx.rotate(-0.18);
    roundRect(ctx, -20, -13, 40, 26, 4);
    ctx.fillStyle = '#2a6b8b';
    ctx.fill();
    roundRect(ctx, -16, -9, 32, 18, 3);
    ctx.fillStyle = '#fff6e3';
    ctx.fill();
    line(ctx, 0, -9, 0, 9, '#d9c49a', 2.4);
    star(ctx, -8, 0, 5, '#e8875a');
    line(ctx, 4, -4, 13, -4, '#9fb2d8', 2.2);
    line(ctx, 4, 1, 13, 1, '#9fb2d8', 2.2);
    line(ctx, 4, 6, 11, 6, '#9fb2d8', 2.2);
    ctx.restore();
  }

  // Coral teapot and cups in both pictures.
  const pot = '#ff8a75';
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
  // DIFF teapot: its star is cream on the left, gold on the right.
  star(ctx, 292, 398, 9.5, variant === 0 ? '#fff6e3' : '#ffd166');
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
  // Mushrooms. DIFF: the big red cap loses its middle spot.
  roundRect(ctx, 62, 392, 24, 34, 9);
  ctx.fillStyle = '#f6ead2';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(74, 396, 34, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = '#e4574f';
  ctx.fill();
  const capSpots = variant === 0
    ? [[-16, -14, 6], [4, -24, 7], [18, -10, 5]]
    : [[-16, -14, 6], [18, -10, 5]];
  for (const [dx, dy, r] of capSpots) {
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

  // Flower patch. DIFF: just the middle bloom turns blue.
  const spots = [[468, 438], [496, 424], [524, 440], [482, 452], [514, 456], [540, 428]];
  spots.forEach(([fx, fy], i) => {
    line(ctx, fx, fy + 16, fx, fy + 4, '#2f6b4f', 3);
    flower(ctx, fx, fy, 9, variant === 1 && i === 1 ? '#6db3f2' : '#f28bb4');
  });
  flower(ctx, 452, 456, 8, '#ffd166');
  flower(ctx, 556, 454, 8, '#ffd166');

  // String lights from the owl tree toward the tent.
  ctx.beginPath();
  ctx.moveTo(150, 196);
  ctx.quadraticCurveTo(300, 244, 442, 212);
  ctx.strokeStyle = 'rgba(16,24,40,0.8)';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  const bulbCols = ['#ffd166', '#f28bb4', '#7fe0c3', '#ffb84e', '#b678d8'];
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const bx = 150 + t * 292;
    const by = 196 + Math.sin(t * Math.PI) * 30 + t * 16;
    const glow = ctx.createRadialGradient(bx, by + 8, 1, bx, by + 8, 16);
    glow.addColorStop(0, 'rgba(255,230,170,0.8)');
    glow.addColorStop(1, 'rgba(255,230,170,0)');
    circle(ctx, bx, by + 8, 16, glow);
    circle(ctx, bx, by + 8, 4.6, bulbCols[i % bulbCols.length]);
  }
  // Cushions, ground lanterns and a jar of fireflies on the blanket.
  roundRect(ctx, 168, 446, 44, 20, 9);
  ctx.fillStyle = '#7a5aa8';
  ctx.fill();
  star(ctx, 190, 456, 6, '#ffd166');
  roundRect(ctx, 300, 450, 40, 18, 9);
  ctx.fillStyle = '#2a6b8b';
  ctx.fill();
  circle(ctx, 320, 459, 5, '#bfe6f2');
  lantern(ctx, 96, 448, 12, '#ffd166');
  lantern(ctx, 448, 452, 11, '#f28bb4');
  roundRect(ctx, 252, 404, 20, 26, 6);
  ctx.fillStyle = 'rgba(190,230,242,0.4)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(220,240,250,0.8)';
  ctx.lineWidth = 2;
  ctx.stroke();
  roundRect(ctx, 254, 400, 16, 7, 3);
  ctx.fillStyle = '#8a6a4d';
  ctx.fill();
  circle(ctx, 259, 414, 2.6, '#fff3a0');
  circle(ctx, 266, 421, 2.2, '#fff3a0');
  circle(ctx, 261, 425, 1.9, '#fff3a0');
  // Pip and the cat at the picnic. DIFF: Pip's scarf, mint then coral.
  hedgehog(ctx, 388, 398, 1.22, variant === 0 ? '#7fe0c3' : '#ff8a75');
  cat(ctx, 336, 428, 0.9, '#e8e2d6', '#f2b04e');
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
