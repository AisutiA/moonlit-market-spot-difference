// Scene 2: Harbor Dawn. variant 0 is the left picture, variant 1 the
// right picture; the ten differences are the branches marked DIFF.
import {
  cat, circle, cloud, crate, ellipse, hedgehog, lantern, line, roundRect,
  seededRandom, sparkle, star, text,
} from './draw-primitives.js';

export const HARBOR_DIFFS = [
  { id: 'sun', x: 104, y: 82, r: 46, label: 'a bird crossed the sun' },
  { id: 'gull', x: 268, y: 100, r: 40, label: 'a seagull flew away' },
  { id: 'lamp', x: 502, y: 78, r: 42, label: 'a gull landed on the lighthouse' },
  { id: 'flag', x: 336, y: 148, r: 40, label: "the boat's flag changed colour" },
  { id: 'lighthouse-window', x: 502, y: 196, r: 40, label: 'a lighthouse window went dark' },
  { id: 'sail', x: 176, y: 246, r: 48, label: 'the sail emblem changed' },
  { id: 'portholes', x: 176, y: 332, r: 44, label: 'a porthole vanished' },
  { id: 'buoy', x: 424, y: 344, r: 40, label: 'the buoy gained a little flag' },
  { id: 'barrel', x: 88, y: 402, r: 46, label: "the barrel's lid changed colour" },
  { id: 'dock-lantern', x: 356, y: 404, r: 42, label: 'the dock lantern changed colour' },
];

function skySeaAndSun(ctx, w, h, variant) {
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, '#7ec8e3');
  sky.addColorStop(0.6, '#f9d976');
  sky.addColorStop(1, '#ffb37e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, 306);
  const glow = ctx.createRadialGradient(104, 82, 8, 104, 82, 92);
  glow.addColorStop(0, 'rgba(255,236,170,0.8)');
  glow.addColorStop(1, 'rgba(255,236,170,0)');
  circle(ctx, 104, 82, 92, glow);
  ctx.strokeStyle = '#ffb84e';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    line(ctx, 104 + Math.cos(a) * 44, 82 + Math.sin(a) * 44,
      104 + Math.cos(a) * 60, 82 + Math.sin(a) * 60, '#ffb84e', 6);
  }
  circle(ctx, 104, 82, 36, '#ffd166');
  circle(ctx, 92, 74, 5, '#f2b04e');
  circle(ctx, 116, 92, 4, '#f2b04e');
  // DIFF sun: a little bird silhouette crosses it on the right.
  if (variant === 1) {
    ctx.strokeStyle = '#7a4a3a';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(84, 76);
    ctx.quadraticCurveTo(94, 66, 104, 76);
    ctx.quadraticCurveTo(114, 66, 124, 76);
    ctx.stroke();
    ellipse(ctx, 104, 80, 7, 4.5, '#7a4a3a');
  }
  cloud(ctx, 232, 64, 0.9, 'rgba(255,248,238,0.92)');
  cloud(ctx, 404, 52, 0.75, 'rgba(255,248,238,0.85)');
  cloud(ctx, 330, 118, 0.6, 'rgba(255,240,224,0.8)');
  // Distant headland
  ctx.fillStyle = '#6a9a8c';
  ctx.beginPath();
  ctx.moveTo(0, 306);
  ctx.quadraticCurveTo(90, 252, 210, 292);
  ctx.quadraticCurveTo(300, 316, 420, 300);
  ctx.lineTo(w, 306);
  ctx.closePath();
  ctx.fill();
  // Sea
  const sea = ctx.createLinearGradient(0, 300, 0, h);
  sea.addColorStop(0, '#3d9db8');
  sea.addColorStop(1, '#1f6f8b');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 300, w, h - 300);
  const rand = seededRandom(99);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < 42; i++) {
    const x = rand() * (w - 40);
    const y = 312 + rand() * 130;
    const len = 14 + rand() * 26;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len / 2, y - 4, x + len, y);
    ctx.stroke();
  }
  // Sun glitter path
  ctx.fillStyle = 'rgba(255,220,140,0.35)';
  for (let i = 0; i < 12; i++) {
    const y = 312 + i * 11;
    ellipse(ctx, 104 + (rand() - 0.5) * 30, y, 16 + rand() * 22, 3, 'rgba(255,220,140,0.35)');
  }
}

function gull(ctx, x, y, s) {
  ctx.strokeStyle = '#33566b';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 16 * s, y);
  ctx.quadraticCurveTo(x - 6 * s, y - 9 * s, x, y);
  ctx.quadraticCurveTo(x + 6 * s, y - 9 * s, x + 16 * s, y);
  ctx.stroke();
}

function lighthouse(ctx, variant) {
  const x = 502;
  // Rocky base
  ellipse(ctx, x, 330, 62, 26, '#7d8a96');
  ellipse(ctx, x - 34, 340, 34, 18, '#68757f');
  ellipse(ctx, x + 36, 342, 30, 16, '#8b98a3');
  // Tower with red and cream stripes, the same in both pictures.
  const stripes = ['#f6f1e7', '#e4574f', '#f6f1e7', '#e4574f', '#f6f1e7'];
  stripes.forEach((c, i) => {
    const y = 128 + i * 40;
    const topW = 30 + i * 3.4;
    const botW = 30 + (i + 1) * 3.4;
    ctx.beginPath();
    ctx.moveTo(x - topW / 2, y);
    ctx.lineTo(x + topW / 2, y);
    ctx.lineTo(x + botW / 2, y + 40);
    ctx.lineTo(x - botW / 2, y + 40);
    ctx.closePath();
    ctx.fillStyle = c;
    ctx.fill();
  });
  roundRect(ctx, x - 8, 286, 16, 34, 7);
  ctx.fillStyle = '#33566b';
  ctx.fill();
  // DIFF lighthouse window: lit on the left, dark on the right.
  circle(ctx, x, 196, 8, '#33566b');
  circle(ctx, x, 196, 5, variant === 0 ? '#ffe9a8' : '#5d7d8c');
  // Lamp room, lit in both pictures.
  const beam = ctx.createRadialGradient(x, 104, 6, x, 104, 74);
  beam.addColorStop(0, 'rgba(255,240,180,0.85)');
  beam.addColorStop(1, 'rgba(255,240,180,0)');
  circle(ctx, x, 104, 74, beam);
  roundRect(ctx, x - 21, 88, 42, 34, 5);
  ctx.fillStyle = '#ffe9a8';
  ctx.fill();
  ctx.strokeStyle = '#33566b';
  ctx.lineWidth = 3;
  ctx.stroke();
  line(ctx, x - 7, 88, x - 7, 122, '#33566b', 2.4);
  line(ctx, x + 7, 88, x + 7, 122, '#33566b', 2.4);
  roundRect(ctx, x - 26, 120, 52, 9, 4);
  ctx.fillStyle = '#33566b';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 27, 88);
  ctx.lineTo(x, 62);
  ctx.lineTo(x + 27, 88);
  ctx.closePath();
  ctx.fillStyle = '#e4574f';
  ctx.fill();
  circle(ctx, x, 58, 5, '#33566b');
  // DIFF lamp: a gull lands on the lighthouse roof on the right.
  if (variant === 1) {
    ellipse(ctx, x + 17, 72, 13, 8, '#f6f9fb', -0.25);
    circle(ctx, x + 28, 64, 6.5, '#f6f9fb');
    ctx.beginPath();
    ctx.moveTo(x + 34, 64);
    ctx.lineTo(x + 43, 67);
    ctx.lineTo(x + 34, 69);
    ctx.closePath();
    ctx.fillStyle = '#f2a03d';
    ctx.fill();
    circle(ctx, x + 29, 63, 1.7, '#26303a');
    ellipse(ctx, x + 14, 70, 9, 5, '#c9d8e2', -0.35);
    line(ctx, x + 14, 79, x + 14, 86, '#f2a03d', 2.4);
    line(ctx, x + 20, 79, x + 20, 86, '#f2a03d', 2.4);
  }
}

function sailboat(ctx, variant) {
  const x = 176;
  // Mast and rigging
  line(ctx, x, 158, x, 318, '#6b4630', 5);
  line(ctx, x, 164, x - 74, 312, 'rgba(51,86,107,0.7)', 2);
  line(ctx, x, 164, x + 82, 312, 'rgba(51,86,107,0.7)', 2);
  // Main sail with emblem. DIFF sail: star, then a circle ring.
  ctx.beginPath();
  ctx.moveTo(x + 6, 172);
  ctx.quadraticCurveTo(x + 74, 240, x + 66, 310);
  ctx.lineTo(x + 6, 310);
  ctx.closePath();
  ctx.fillStyle = '#fff6e3';
  ctx.fill();
  ctx.strokeStyle = '#d9c49a';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  if (variant === 0) star(ctx, x + 34, 246, 13, '#e4574f');
  else {
    ctx.beginPath();
    ctx.arc(x + 34, 246, 11.5, 0, Math.PI * 2);
    ctx.strokeStyle = '#2fb3a6';
    ctx.lineWidth = 5;
    ctx.stroke();
  }
  // Fore sail
  ctx.beginPath();
  ctx.moveTo(x - 6, 186);
  ctx.quadraticCurveTo(x - 58, 250, x - 52, 310);
  ctx.lineTo(x - 6, 310);
  ctx.closePath();
  ctx.fillStyle = '#f7e3bd';
  ctx.fill();
  ctx.strokeStyle = '#d9c49a';
  ctx.stroke();
  // Hull with portholes. DIFF portholes: three, then two.
  ctx.beginPath();
  ctx.moveTo(x - 86, 314);
  ctx.lineTo(x + 92, 314);
  ctx.quadraticCurveTo(x + 74, 352, x + 40, 356);
  ctx.lineTo(x - 44, 356);
  ctx.quadraticCurveTo(x - 74, 350, x - 86, 314);
  ctx.closePath();
  ctx.fillStyle = '#b5503c';
  ctx.fill();
  roundRect(ctx, x - 88, 306, 182, 13, 6);
  ctx.fillStyle = '#7c5233';
  ctx.fill();
  const holes = variant === 0 ? [-42, 0, 42] : [-42, 42];
  for (const dx of holes) {
    circle(ctx, x + dx, 332, 8, '#ffe9a8');
    ctx.beginPath();
    ctx.arc(x + dx, 332, 8, 0, Math.PI * 2);
    ctx.strokeStyle = '#7c3a2a';
    ctx.lineWidth = 2.6;
    ctx.stroke();
  }
  ellipse(ctx, x, 364, 86, 8, 'rgba(255,255,255,0.35)');
}

function smallBoatAndFlag(ctx, variant) {
  const x = 336;
  line(ctx, x, 128, x, 252, '#6b4630', 4);
  // DIFF flag: coral on the left, purple on the right.
  ctx.beginPath();
  ctx.moveTo(x, 130);
  ctx.quadraticCurveTo(x + 26, 124, x + 44, 134);
  ctx.quadraticCurveTo(x + 26, 144, x, 148);
  ctx.closePath();
  ctx.fillStyle = variant === 0 ? '#ff8a75' : '#9b6dd6';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 4, 156);
  ctx.quadraticCurveTo(x + 52, 204, x + 46, 250);
  ctx.lineTo(x + 4, 250);
  ctx.closePath();
  ctx.fillStyle = '#dff3f7';
  ctx.fill();
  ctx.strokeStyle = '#a8ccd6';
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 58, 254);
  ctx.lineTo(x + 62, 254);
  ctx.quadraticCurveTo(x + 48, 282, x + 22, 286);
  ctx.lineTo(x - 30, 286);
  ctx.quadraticCurveTo(x - 50, 280, x - 58, 254);
  ctx.closePath();
  ctx.fillStyle = '#2e7d9b';
  ctx.fill();
  roundRect(ctx, x - 60, 247, 124, 10, 5);
  ctx.fillStyle = '#7c5233';
  ctx.fill();
  ellipse(ctx, x, 292, 58, 6, 'rgba(255,255,255,0.35)');
}

function distantBoats(ctx) {
  for (const [bx, by, s, sail] of [[58, 292, 0.55, '#fff6e3'], [452, 284, 0.45, '#f7e3bd']]) {
    ctx.save();
    ctx.translate(bx, by);
    ctx.scale(s, s);
    ctx.beginPath();
    ctx.moveTo(0, -52);
    ctx.quadraticCurveTo(30, -20, 26, 8);
    ctx.lineTo(0, 8);
    ctx.closePath();
    ctx.fillStyle = sail;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-34, 12);
    ctx.lineTo(38, 12);
    ctx.quadraticCurveTo(28, 28, 8, 30);
    ctx.lineTo(-18, 30);
    ctx.quadraticCurveTo(-30, 26, -34, 12);
    ctx.closePath();
    ctx.fillStyle = '#7c4a3a';
    ctx.fill();
    line(ctx, 0, -56, 0, 12, '#6b4630', 4);
    ctx.restore();
    ellipse(ctx, bx, by + 20 * s, 30 * s, 4, 'rgba(255,255,255,0.4)');
  }
}

export function drawHarbor(ctx, w, h, variant) {
  skySeaAndSun(ctx, w, h, variant);
  distantBoats(ctx);
  gull(ctx, 196, 128, 1);
  gull(ctx, 330, 84, 0.8);
  // DIFF gull: present on the left, gone on the right.
  if (variant === 0) gull(ctx, 268, 100, 1.15);
  gull(ctx, 430, 140, 0.7);
  lighthouse(ctx, variant);
  smallBoatAndFlag(ctx, variant);
  sailboat(ctx, variant);

  // Buoy, red-and-white in both. DIFF buoy: it gains a little flag.
  ellipse(ctx, 424, 372, 30, 7, 'rgba(255,255,255,0.4)');
  ctx.beginPath();
  ctx.moveTo(404, 366);
  ctx.lineTo(412, 338);
  ctx.lineTo(436, 338);
  ctx.lineTo(444, 366);
  ctx.closePath();
  ctx.fillStyle = '#e4574f';
  ctx.fill();
  ctx.fillStyle = '#fff6e3';
  ctx.fillRect(409, 350, 30, 8);
  circle(ctx, 424, 332, 7, '#e4574f');
  line(ctx, 424, 338, 424, 318, '#33566b', 3);
  if (variant === 1) {
    ctx.beginPath();
    ctx.moveTo(424, 318);
    ctx.lineTo(444, 324);
    ctx.lineTo(424, 331);
    ctx.closePath();
    ctx.fillStyle = '#ffd166';
    ctx.fill();
  }

  // Wooden dock across the foreground
  ctx.fillStyle = '#8a5f3a';
  ctx.fillRect(0, 398, w, 70);
  ctx.fillStyle = '#a06c40';
  ctx.fillRect(0, 398, w, 12);
  const rand = seededRandom(7);
  ctx.strokeStyle = 'rgba(90,58,32,0.55)';
  ctx.lineWidth = 2.2;
  for (let x = 24; x < w; x += 48) line(ctx, x, 412, x, 468, 'rgba(90,58,32,0.55)', 2.2);
  for (let i = 0; i < 20; i++) {
    const x = rand() * w;
    const y = 418 + rand() * 42;
    line(ctx, x, y, x + 18 + rand() * 24, y, 'rgba(90,58,32,0.35)', 2);
  }
  for (const x of [36, 210, 392, 556]) {
    roundRect(ctx, x, 386, 15, 52, 5);
    ctx.fillStyle = '#6b4630';
    ctx.fill();
  }
  // Rope coil and crates
  ctx.strokeStyle = '#d9b77c';
  ctx.lineWidth = 5;
  for (const r of [20, 14, 8]) {
    ctx.beginPath();
    ctx.ellipse(252, 438, r, r * 0.42, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  crate(ctx, 452, 402, 92, 52);
  for (let i = 0; i < 4; i++) {
    ellipse(ctx, 472 + i * 20, 400, 11, 7, '#bcd9e2');
    ctx.beginPath();
    ctx.moveTo(462 + i * 20, 400);
    ctx.lineTo(454 + i * 20, 392);
    ctx.lineTo(454 + i * 20, 408);
    ctx.closePath();
    ctx.fillStyle = '#8fb8c9';
    ctx.fill();
    circle(ctx, 478 + i * 20, 398, 1.8, '#33566b');
  }
  // Barrel. DIFF barrel lid: teal on the left, coral on the right.
  roundRect(ctx, 52, 392, 72, 66, 14);
  ctx.fillStyle = '#9a6636';
  ctx.fill();
  ctx.strokeStyle = '#7c4f27';
  ctx.lineWidth = 3;
  ctx.stroke();
  ellipse(ctx, 88, 394, 36, 11, variant === 0 ? '#2fb3a6' : '#ff8a75');
  ctx.strokeStyle = '#5d6b73';
  ctx.lineWidth = 5;
  line(ctx, 53, 416, 123, 416, '#5d6b73', 5);
  line(ctx, 55, 442, 121, 442, '#5d6b73', 5);
  // Signpost with a fish
  ctx.fillStyle = '#6b4630';
  ctx.fillRect(148, 386, 9, 66);
  roundRect(ctx, 118, 368, 76, 30, 7);
  ctx.fillStyle = '#f6f1e7';
  ctx.fill();
  ctx.strokeStyle = '#8a5f3a';
  ctx.lineWidth = 3;
  ctx.stroke();
  ellipse(ctx, 150, 383, 17, 9, '#2e9db8');
  ctx.beginPath();
  ctx.moveTo(134, 383);
  ctx.lineTo(124, 375);
  ctx.lineTo(124, 391);
  ctx.closePath();
  ctx.fillStyle = '#2e9db8';
  ctx.fill();
  circle(ctx, 158, 381, 2.2, '#ffffff');
  text(ctx, 'FISH', 178, 384, 13, '#33566b');
  // Dock lantern post. DIFF dock lantern: amber, then violet.
  line(ctx, 356, 452, 356, 382, '#33566b', 6);
  line(ctx, 356, 382, 356, 372, '#33566b', 4);
  lantern(ctx, 356, 404, 19, variant === 0 ? '#f2b04e' : '#b678d8');
  // Dock clutter: stacked crates, a bucket, a fishing net and a crab.
  crate(ctx, 196, 404, 64, 40);
  crate(ctx, 206, 372, 48, 34);
  for (let i = 0; i < 3; i++) ellipse(ctx, 218 + i * 15, 370, 8, 5.5, '#f2b04e');
  ctx.beginPath();
  ctx.moveTo(400, 428);
  ctx.lineTo(430, 428);
  ctx.lineTo(425, 456);
  ctx.lineTo(405, 456);
  ctx.closePath();
  ctx.fillStyle = '#2e9db8';
  ctx.fill();
  ellipse(ctx, 415, 428, 15, 4.5, '#bfe6f2');
  ctx.strokeStyle = 'rgba(246,241,231,0.75)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 5; i++) {
    line(ctx, 128 + i * 9, 414, 140 + i * 9, 452, 'rgba(246,241,231,0.6)', 1.6);
    line(ctx, 128, 420 + i * 8, 176, 414 + i * 8, 'rgba(246,241,231,0.6)', 1.6);
  }
  ellipse(ctx, 318, 456, 13, 8, '#e4574f');
  circle(ctx, 303, 448, 6, '#e4574f');
  circle(ctx, 333, 448, 6, '#e4574f');
  circle(ctx, 313, 450, 2, '#26303a');
  circle(ctx, 323, 450, 2, '#26303a');
  for (const s of [-1, 1]) {
    line(ctx, 318 + s * 12, 458, 318 + s * 22, 464, '#c93b3b', 3);
    line(ctx, 318 + s * 12, 452, 318 + s * 21, 452, '#c93b3b', 3);
  }
  // A gull perched on a dock post.
  ellipse(ctx, 43, 378, 14, 9, '#f6f9fb', -0.2);
  circle(ctx, 55, 370, 7, '#f6f9fb');
  ctx.beginPath();
  ctx.moveTo(61, 370);
  ctx.lineTo(71, 373);
  ctx.lineTo(61, 375);
  ctx.closePath();
  ctx.fillStyle = '#f2a03d';
  ctx.fill();
  circle(ctx, 56, 369, 1.8, '#26303a');
  ellipse(ctx, 40, 376, 9, 5, '#c9d8e2', -0.3);
  // Pip with a fishing rod, and the cat watching the fish crate.
  line(ctx, 302, 416, 374, 366, '#6b4630', 3.4);
  line(ctx, 374, 366, 374, 398, 'rgba(51,86,107,0.8)', 1.8);
  circle(ctx, 374, 402, 3.4, '#e4574f');
  hedgehog(ctx, 290, 408, 1.18, '#2fb3a6');
  cat(ctx, 548, 400, 0.95, '#8a93a6', '#ffd166');
  sparkle(ctx, 140, 330, 6, 'rgba(255,255,255,0.8)');
  sparkle(ctx, 470, 318, 5, 'rgba(255,255,255,0.8)');
}
