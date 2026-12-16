// Small vector-art helpers shared by every scene painter.
// All scenes are drawn with code: no images, no fonts, no network.

export function roundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function ellipse(ctx, x, y, rx, ry, fill, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
}

export function line(ctx, x1, y1, x2, y2, stroke, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function star(ctx, x, y, r, fill, points = 5) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function sparkle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fillStyle = fill;
  ctx.fill();
}

// Deterministic pseudo-random from a seed, so both panels share identical
// stars, speckles and other background detail.
export function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function starField(ctx, w, h, seed, count, color = '#ffffff') {
  const rand = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 0.8 + rand() * 1.8;
    ctx.globalAlpha = 0.35 + rand() * 0.65;
    circle(ctx, x, y, r, color);
    if (rand() > 0.88) sparkle(ctx, x, y, r * 3.2, color);
  }
  ctx.globalAlpha = 1;
}

export function cloud(ctx, x, y, scale, fill) {
  ctx.fillStyle = fill;
  ellipse(ctx, x, y, 34 * scale, 15 * scale, fill);
  ellipse(ctx, x - 26 * scale, y + 5 * scale, 24 * scale, 12 * scale, fill);
  ellipse(ctx, x + 28 * scale, y + 5 * scale, 26 * scale, 13 * scale, fill);
  ellipse(ctx, x + 2 * scale, y - 10 * scale, 24 * scale, 14 * scale, fill);
}

export function lantern(ctx, x, y, r, body, trim = '#7a3b2e') {
  // Glow
  const glow = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 2.6);
  glow.addColorStop(0, 'rgba(255,214,140,0.55)');
  glow.addColorStop(1, 'rgba(255,214,140,0)');
  circle(ctx, x, y, r * 2.6, glow);
  // Body with ribs
  ellipse(ctx, x, y, r * 0.82, r, body);
  ctx.strokeStyle = 'rgba(90,40,30,0.35)';
  ctx.lineWidth = 1.4;
  for (const t of [-0.55, -0.28, 0, 0.28, 0.55]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(r * 0.82 * Math.cos(t * 1.9)) + 1, r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  roundRect(ctx, x - r * 0.42, y - r - 5, r * 0.84, 7, 3);
  ctx.fillStyle = trim; ctx.fill();
  roundRect(ctx, x - r * 0.42, y + r - 2, r * 0.84, 7, 3);
  ctx.fillStyle = trim; ctx.fill();
  line(ctx, x, y + r + 5, x, y + r + 16, '#e8b34b', 2.5);
  circle(ctx, x, y + r + 19, 3.2, '#e8b34b');
}

export function bunting(ctx, x1, y1, x2, y2, sag, colors, flags = 9) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.strokeStyle = 'rgba(40,30,60,0.8)';
  ctx.lineWidth = 2;
  ctx.stroke();
  for (let i = 0; i < flags; i++) {
    const t = (i + 0.5) / flags;
    const mt = 1 - t;
    const x = mt * mt * x1 + 2 * mt * t * ((x1 + x2) / 2) + t * t * x2;
    const y = mt * mt * y1 + 2 * mt * t * (Math.max(y1, y2) + sag) + t * t * y2;
    ctx.beginPath();
    ctx.moveTo(x - 9, y);
    ctx.lineTo(x + 9, y);
    ctx.lineTo(x, y + 18);
    ctx.closePath();
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();
  }
}

export function flower(ctx, x, y, r, petal, center = '#ffd166') {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * r * 0.85, y + Math.sin(a) * r * 0.85, r * 0.62, petal);
  }
  circle(ctx, x, y, r * 0.5, center);
}

export function crate(ctx, x, y, w, h, wood = '#9a6636', dark = '#7c4f27') {
  roundRect(ctx, x, y, w, h, 4);
  ctx.fillStyle = wood; ctx.fill();
  ctx.strokeStyle = dark;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  line(ctx, x + 3, y + h / 3, x + w - 3, y + h / 3, dark, 2);
  line(ctx, x + 3, y + (2 * h) / 3, x + w - 3, y + (2 * h) / 3, dark, 2);
  line(ctx, x + 8, y + 3, x + 8, y + h - 3, dark, 2);
  line(ctx, x + w - 8, y + 3, x + w - 8, y + h - 3, dark, 2);
}

// Pip, the little hedgehog who appears in every scene.
export function hedgehog(ctx, x, y, scale, scarf) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // Spines
  ctx.fillStyle = '#5b4636';
  ctx.beginPath();
  ctx.moveTo(-34, 14);
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI - (i / 10) * Math.PI;
    const r = i % 2 === 0 ? 40 : 31;
    ctx.lineTo(Math.cos(a) * r - 4, 14 - Math.sin(a) * r * 0.82);
  }
  ctx.lineTo(30, 14);
  ctx.closePath();
  ctx.fill();
  // Face
  ellipse(ctx, 22, 2, 20, 16, '#f3d9b8');
  circle(ctx, 40, 6, 4.5, '#3a2a22'); // nose
  circle(ctx, 26, -3, 3.4, '#2b1d16'); // eye
  circle(ctx, 27.2, -4.2, 1.2, '#ffffff');
  ellipse(ctx, 16, 7, 6, 4, 'rgba(244,140,140,0.65)'); // cheek
  circle(ctx, 8, -14, 6, '#5b4636'); // ear
  circle(ctx, 8, -14, 3, '#e8b48f');
  // Scarf (a difference in two scenes)
  roundRect(ctx, -2, 12, 34, 10, 5);
  ctx.fillStyle = scarf; ctx.fill();
  roundRect(ctx, 2, 20, 10, 18, 4);
  ctx.fillStyle = scarf; ctx.fill();
  line(ctx, 4, 34, 4, 40, scarf, 2.4);
  line(ctx, 8, 34, 8, 40, scarf, 2.4);
  // Feet
  ellipse(ctx, -16, 24, 10, 5, '#8a6a4d');
  ellipse(ctx, 16, 24, 10, 5, '#8a6a4d');
  ctx.restore();
}

export function cat(ctx, x, y, scale, fur, scarf) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // Tail
  ctx.beginPath();
  ctx.moveTo(-16, 16);
  ctx.quadraticCurveTo(-34, 10, -30, -14);
  ctx.strokeStyle = fur;
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.stroke();
  circle(ctx, -30, -16, 5, fur);
  // Body and head
  ellipse(ctx, 0, 10, 20, 16, fur);
  circle(ctx, 8, -10, 15, fur);
  // Ears
  for (const dx of [-4, 18]) {
    ctx.beginPath();
    ctx.moveTo(dx - 7, -20);
    ctx.lineTo(dx, -34);
    ctx.lineTo(dx + 8, -19);
    ctx.closePath();
    ctx.fillStyle = fur; ctx.fill();
    ctx.beginPath();
    ctx.moveTo(dx - 3, -21);
    ctx.lineTo(dx, -29);
    ctx.lineTo(dx + 4, -20);
    ctx.closePath();
    ctx.fillStyle = '#f2a7b8'; ctx.fill();
  }
  // Face
  circle(ctx, 3, -11, 2.4, '#26303a');
  circle(ctx, 14, -11, 2.4, '#26303a');
  ellipse(ctx, 8.5, -5, 3, 2.2, '#e56b8c');
  ctx.strokeStyle = 'rgba(38,48,58,0.55)';
  ctx.lineWidth = 1.3;
  for (const s of [-1, 1]) {
    line(ctx, 8.5 + s * 7, -5, 8.5 + s * 17, -7, 'rgba(38,48,58,0.55)', 1.3);
    line(ctx, 8.5 + s * 7, -3, 8.5 + s * 17, -1, 'rgba(38,48,58,0.55)', 1.3);
  }
  // Scarf
  roundRect(ctx, -6, 2, 28, 8, 4);
  ctx.fillStyle = scarf; ctx.fill();
  roundRect(ctx, 12, 8, 8, 15, 3);
  ctx.fillStyle = scarf; ctx.fill();
  // Paws
  ellipse(ctx, -8, 25, 8, 4.5, fur);
  ellipse(ctx, 12, 25, 8, 4.5, fur);
  ctx.restore();
}

export function text(ctx, str, x, y, size, fill, align = 'center', weight = 700) {
  ctx.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = fill;
  ctx.fillText(str, x, y);
}
