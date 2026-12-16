// Procedural painting helpers for The Last Lighthouse Log.
// Every scene is drawn from these primitives at runtime — no images, no network.
export const W = 460, H = 460;

export function sky(g, top, mid, low, horizon = 300) {
  const grad = g.createLinearGradient(0, 0, 0, horizon);
  grad.addColorStop(0, top); grad.addColorStop(0.55, mid); grad.addColorStop(1, low);
  g.fillStyle = grad; g.fillRect(0, 0, W, horizon);
}
export function sea(g, y, deep, light, t = 0) {
  const grad = g.createLinearGradient(0, y, 0, H);
  grad.addColorStop(0, light); grad.addColorStop(1, deep);
  g.fillStyle = grad; g.fillRect(0, y, W, H - y);
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2; g.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const yy = y + 12 + (i * 37) % (H - y - 18);
    const xx = (i * 83 + (t * 14) % 90) % (W + 60) - 30;
    const len = 16 + (i * 13) % 30;
    g.beginPath(); g.moveTo(xx, yy); g.quadraticCurveTo(xx + len / 2, yy - 3, xx + len, yy); g.stroke();
  }
}
export function sun(g, x, y, r, color = '#ffd98a', glow = 'rgba(255,190,90,.35)') {
  const rg = g.createRadialGradient(x, y, r * 0.4, x, y, r * 3.2);
  rg.addColorStop(0, glow); rg.addColorStop(1, 'rgba(255,190,90,0)');
  g.fillStyle = rg; g.beginPath(); g.arc(x, y, r * 3.2, 0, 7); g.fill();
  g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
}
export function moon(g, x, y, r, covered = 0) {
  g.fillStyle = '#f4ecd8'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  g.fillStyle = 'rgba(180,170,150,.5)';
  [[-6, -4, 5], [7, 6, 4], [2, -10, 3]].forEach(([dx, dy, rr]) => { g.beginPath(); g.arc(x + dx, y + dy, rr, 0, 7); g.fill(); });
  if (covered) cloud(g, x + 6, y + 2, 1.1, 'rgba(38,44,66,.92)');
}
export function cloud(g, x, y, s = 1, color = 'rgba(255,255,255,.9)') {
  g.fillStyle = color;
  [[0, 0, 30], [-28, 6, 21], [28, 6, 23], [-8, -11, 22], [14, -8, 18]].forEach(([dx, dy, r]) => {
    g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, 7); g.fill();
  });
  g.fillRect(x - 46 * s, y, 92 * s, 13 * s);
}
export function gull(g, x, y, s = 1, color = '#33404f') {
  g.strokeStyle = color; g.lineWidth = 2.4 * s; g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x - 13 * s, y); g.quadraticCurveTo(x - 5 * s, y - 7 * s, x, y);
  g.quadraticCurveTo(x + 5 * s, y - 7 * s, x + 13 * s, y);
  g.stroke();
}
export function rock(g, x, y, w, h, color = '#5b6470', dark = '#424a55') {
  g.fillStyle = color; g.beginPath();
  g.moveTo(x - w / 2, y); g.lineTo(x - w * 0.32, y - h * 0.72); g.lineTo(x - w * 0.08, y - h);
  g.lineTo(x + w * 0.22, y - h * 0.88); g.lineTo(x + w / 2, y); g.closePath(); g.fill();
  g.fillStyle = dark; g.beginPath();
  g.moveTo(x + w * 0.05, y); g.lineTo(x + w * 0.22, y - h * 0.88); g.lineTo(x + w / 2, y); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(x - w * 0.32, y - h * 0.72); g.lineTo(x - w * 0.08, y - h); g.stroke();
}
export function lighthouse(g, x, y, s = 1, lit = true, stripe = '#c8433c') {
  // y = base of tower
  const tw = 54 * s, th = 190 * s;
  g.fillStyle = '#f3ead9';
  g.beginPath(); g.moveTo(x - tw / 2, y); g.lineTo(x - tw * 0.34, y - th); g.lineTo(x + tw * 0.34, y - th); g.lineTo(x + tw / 2, y); g.closePath(); g.fill();
  g.fillStyle = stripe;
  [0.18, 0.48, 0.78].forEach((f) => {
    const yy = y - th * f, hh = th * 0.16, wob = tw * (0.5 - 0.16 * f);
    g.beginPath(); g.moveTo(x - wob, yy); g.lineTo(x + wob, yy); g.lineTo(x + wob * 0.94, yy - hh); g.lineTo(x - wob * 0.94, yy - hh); g.closePath(); g.fill();
  });
  g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(x + tw * 0.12, y - th, tw * 0.3, th);
  // gallery + lamp room
  g.fillStyle = '#2e3742'; g.fillRect(x - tw * 0.52, y - th - 10 * s, tw * 1.04, 10 * s);
  g.fillStyle = lit ? '#ffe9a8' : '#9fb4c0';
  g.fillRect(x - tw * 0.34, y - th - 44 * s, tw * 0.68, 34 * s);
  g.strokeStyle = '#2e3742'; g.lineWidth = 3 * s; g.strokeRect(x - tw * 0.34, y - th - 44 * s, tw * 0.68, 34 * s);
  g.beginPath(); g.moveTo(x, y - th - 44 * s); g.lineTo(x, y - th - 10 * s); g.stroke();
  g.fillStyle = '#2e3742';
  g.beginPath(); g.moveTo(x - tw * 0.5, y - th - 44 * s); g.lineTo(x, y - th - 74 * s); g.lineTo(x + tw * 0.5, y - th - 44 * s); g.closePath(); g.fill();
  g.fillRect(x - 2 * s, y - th - 88 * s, 4 * s, 16 * s);
  if (lit) {
    const beam = g.createLinearGradient(x, y - th - 27 * s, x + 300 * s, y - th - 70 * s);
    beam.addColorStop(0, 'rgba(255,236,170,.55)'); beam.addColorStop(1, 'rgba(255,236,170,0)');
    g.fillStyle = beam; g.beginPath();
    g.moveTo(x + 8 * s, y - th - 27 * s); g.lineTo(x + 310 * s, y - th - 96 * s); g.lineTo(x + 310 * s, y - th + 30 * s); g.closePath(); g.fill();
    sun(g, x, y - th - 27 * s, 9 * s, '#fff3c4', 'rgba(255,230,160,.5)');
  }
  // door + windows
  g.fillStyle = '#4a3626'; roundRect(g, x - 9 * s, y - 34 * s, 18 * s, 34 * s, 8 * s); g.fill();
  g.fillStyle = '#ffd98a'; g.beginPath(); g.arc(x + 5 * s, y - 17 * s, 2.2 * s, 0, 7); g.fill();
}
export function windowLit(g, x, y, w, h, lit, frame = '#3c4653') {
  g.fillStyle = frame; g.fillRect(x - w / 2 - 3, y - h / 2 - 3, w + 6, h + 6);
  g.fillStyle = lit ? '#ffd98a' : '#7e97a8'; g.fillRect(x - w / 2, y - h / 2, w, h);
  g.strokeStyle = frame; g.lineWidth = 2;
  g.beginPath(); g.moveTo(x, y - h / 2); g.lineTo(x, y + h / 2); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.stroke();
  if (lit) { g.fillStyle = 'rgba(255,205,110,.25)'; g.beginPath(); g.arc(x, y, w * 1.15, 0, 7); g.fill(); }
}
export function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
export function boat(g, x, y, s = 1, hull = '#8a4b32', sail = '#f6efdd', stripe = null) {
  g.strokeStyle = '#5a4030'; g.lineWidth = 4 * s;
  g.beginPath(); g.moveTo(x, y - 6 * s); g.lineTo(x, y - 96 * s); g.stroke();
  g.fillStyle = sail; g.beginPath();
  g.moveTo(x + 4 * s, y - 94 * s); g.quadraticCurveTo(x + 44 * s, y - 52 * s, x + 4 * s, y - 14 * s); g.closePath(); g.fill();
  g.fillStyle = 'rgba(0,0,0,.08)'; g.beginPath();
  g.moveTo(x + 4 * s, y - 94 * s); g.quadraticCurveTo(x + 44 * s, y - 52 * s, x + 4 * s, y - 14 * s);
  g.quadraticCurveTo(x + 22 * s, y - 52 * s, x + 4 * s, y - 94 * s); g.fill();
  if (stripe) { g.fillStyle = stripe; g.beginPath(); g.moveTo(x + 5 * s, y - 58 * s); g.quadraticCurveTo(x + 34 * s, y - 52 * s, x + 5 * s, y - 38 * s); g.closePath(); g.fill(); }
  g.fillStyle = '#e9dfca'; g.beginPath();
  g.moveTo(x - 4 * s, y - 88 * s); g.quadraticCurveTo(x - 34 * s, y - 50 * s, x - 4 * s, y - 14 * s); g.closePath(); g.fill();
  g.fillStyle = hull; g.beginPath();
  g.moveTo(x - 52 * s, y); g.lineTo(x + 56 * s, y); g.lineTo(x + 38 * s, y + 24 * s); g.lineTo(x - 34 * s, y + 24 * s); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(x - 52 * s, y, 108 * s, 5 * s);
  g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(x - 40 * s, y + 14 * s, 84 * s, 4 * s);
}
export function flag(g, x, y, s = 1, color = '#c8433c', wave = 0) {
  g.strokeStyle = '#4a4038'; g.lineWidth = 3 * s;
  g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 52 * s); g.stroke();
  g.fillStyle = color; g.beginPath();
  g.moveTo(x, y - 52 * s);
  g.quadraticCurveTo(x + 20 * s, y - 56 * s + wave, x + 38 * s, y - 48 * s + wave);
  g.quadraticCurveTo(x + 20 * s, y - 40 * s + wave, x, y - 36 * s);
  g.closePath(); g.fill();
}
export function crate(g, x, y, s = 1, color = '#a97c50') {
  g.fillStyle = color; g.fillRect(x - 20 * s, y - 34 * s, 40 * s, 34 * s);
  g.strokeStyle = 'rgba(70,45,25,.65)'; g.lineWidth = 2.5 * s; g.strokeRect(x - 20 * s, y - 34 * s, 40 * s, 34 * s);
  g.beginPath(); g.moveTo(x - 20 * s, y - 34 * s); g.lineTo(x + 20 * s, y); g.moveTo(x + 20 * s, y - 34 * s); g.lineTo(x - 20 * s, y); g.stroke();
}
export function barrel(g, x, y, s = 1, color = '#7d5a3a') {
  g.fillStyle = color;
  g.beginPath(); g.moveTo(x - 15 * s, y); g.quadraticCurveTo(x - 20 * s, y - 22 * s, x - 14 * s, y - 42 * s);
  g.lineTo(x + 14 * s, y - 42 * s); g.quadraticCurveTo(x + 20 * s, y - 22 * s, x + 15 * s, y); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(40,30,20,.7)'; g.lineWidth = 3 * s;
  [-8, -21, -34].forEach((dy) => { g.beginPath(); g.moveTo(x - 17 * s, y + dy * s); g.quadraticCurveTo(x, y + (dy - 3) * s, x + 17 * s, y + dy * s); g.stroke(); });
  g.fillStyle = '#96754e'; g.beginPath(); g.ellipse(x, y - 42 * s, 14 * s, 4 * s, 0, 0, 7); g.fill();
}
export function buoy(g, x, y, s = 1, color = '#c8433c') {
  g.fillStyle = color; g.beginPath();
  g.moveTo(x - 13 * s, y); g.lineTo(x, y - 34 * s); g.lineTo(x + 13 * s, y); g.closePath(); g.fill();
  g.fillStyle = '#f3ead9'; g.fillRect(x - 8 * s, y - 20 * s, 16 * s, 7 * s);
  g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 2;
  g.beginPath(); g.ellipse(x, y + 3 * s, 22 * s, 5 * s, 0, 0, 7); g.stroke();
}
export function cat(g, x, y, s = 1, color = '#2e2a33') {
  g.fillStyle = color;
  g.beginPath(); g.ellipse(x, y - 9 * s, 13 * s, 10 * s, 0, 0, 7); g.fill();
  g.beginPath(); g.arc(x + 11 * s, y - 20 * s, 8 * s, 0, 7); g.fill();
  [[5, -27], [15, -27]].forEach(([dx, dy]) => {
    g.beginPath(); g.moveTo(x + (dx - 4) * s, y + (dy + 4) * s); g.lineTo(x + dx * s, y + dy * s); g.lineTo(x + (dx + 4) * s, y + (dy + 4) * s); g.closePath(); g.fill();
  });
  g.strokeStyle = color; g.lineWidth = 4 * s; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x - 12 * s, y - 8 * s); g.quadraticCurveTo(x - 24 * s, y - 20 * s, x - 18 * s, y - 32 * s); g.stroke();
  g.fillStyle = '#ffd98a';
  g.beginPath(); g.arc(x + 14 * s, y - 21 * s, 1.6 * s, 0, 7); g.fill();
}
export function lampPost(g, x, y, s = 1, lit = true, tint = '#ffd98a') {
  g.strokeStyle = '#2e3742'; g.lineWidth = 5 * s; g.lineCap = 'round';
  g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 86 * s); g.stroke();
  g.fillStyle = '#2e3742'; g.fillRect(x - 12 * s, y - 4 * s, 24 * s, 5 * s);
  if (lit) sun(g, x, y - 96 * s, 11 * s, tint, 'rgba(255,205,110,.4)');
  else { g.fillStyle = '#8fa5b2'; g.beginPath(); g.arc(x, y - 96 * s, 11 * s, 0, 7); g.fill(); }
  g.strokeStyle = '#2e3742'; g.lineWidth = 3 * s;
  g.beginPath(); g.arc(x, y - 96 * s, 13 * s, 0, 7); g.stroke();
  g.fillStyle = '#2e3742'; g.beginPath();
  g.moveTo(x - 16 * s, y - 106 * s); g.lineTo(x, y - 122 * s); g.lineTo(x + 16 * s, y - 106 * s); g.closePath(); g.fill();
}
export function house(g, x, y, w, h, wall, roof) {
  g.fillStyle = wall; g.fillRect(x - w / 2, y - h, w, h);
  g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(x + w * 0.18, y - h, w * 0.32, h);
  g.fillStyle = roof; g.beginPath();
  g.moveTo(x - w / 2 - 12, y - h); g.lineTo(x, y - h - w * 0.42); g.lineTo(x + w / 2 + 12, y - h); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath();
  g.moveTo(x - w / 2 - 12, y - h); g.lineTo(x, y - h - w * 0.42); g.lineTo(x, y - h); g.closePath(); g.fill();
}
export function starfish(g, x, y, s = 1, color = '#e08a4c') {
  g.fillStyle = color; g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, r = (i % 2 ? 8 : 20) * s;
    const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
    i ? g.lineTo(px, py) : g.moveTo(px, py);
  }
  g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,.55)';
  g.beginPath(); g.arc(x, y, 3 * s, 0, 7); g.fill();
}
export function crab(g, x, y, s = 1, color = '#c8553d') {
  g.fillStyle = color;
  g.beginPath(); g.ellipse(x, y, 17 * s, 11 * s, 0, 0, 7); g.fill();
  [[-24, -10], [24, -10]].forEach(([dx, dy]) => { g.beginPath(); g.arc(x + dx * s, y + dy * s, 9 * s, 0, 7); g.fill(); });
  g.strokeStyle = color; g.lineWidth = 3.5 * s; g.lineCap = 'round';
  [-1, 1].forEach((side) => [0, 1, 2].forEach((i) => {
    g.beginPath(); g.moveTo(x + side * 14 * s, y + (2 + i * 4) * s);
    g.lineTo(x + side * (26 + i * 3) * s, y + (10 + i * 5) * s); g.stroke();
  }));
  g.fillStyle = '#fff';
  [-6, 6].forEach((dx) => { g.beginPath(); g.arc(x + dx * s, y - 12 * s, 3.4 * s, 0, 7); g.fill(); });
  g.fillStyle = '#222';
  [-6, 6].forEach((dx) => { g.beginPath(); g.arc(x + dx * s, y - 12 * s, 1.7 * s, 0, 7); g.fill(); });
}
export function bucket(g, x, y, s = 1, color = '#3e7fa6') {
  g.fillStyle = color; g.beginPath();
  g.moveTo(x - 17 * s, y - 30 * s); g.lineTo(x + 17 * s, y - 30 * s); g.lineTo(x + 13 * s, y); g.lineTo(x - 13 * s, y); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(x - 17 * s, y - 30 * s, 34 * s, 5 * s);
  g.strokeStyle = '#5a6a75'; g.lineWidth = 2.5 * s;
  g.beginPath(); g.arc(x, y - 30 * s, 16 * s, Math.PI, 0); g.stroke();
}
export function sign(g, x, y, s = 1, text = '', board = '#6d4c2f', tilt = 0) {
  g.save(); g.translate(x, y); g.rotate(tilt);
  g.fillStyle = '#5a4030'; g.fillRect(-3 * s, -46 * s, 6 * s, 46 * s);
  g.fillStyle = board; roundRect(g, -42 * s, -78 * s, 84 * s, 36 * s, 5 * s); g.fill();
  g.strokeStyle = 'rgba(255,240,210,.7)'; g.lineWidth = 2 * s; roundRect(g, -38 * s, -74 * s, 76 * s, 28 * s, 4 * s); g.stroke();
  g.fillStyle = '#f6ead2'; g.font = `bold ${15 * s}px Georgia, serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, -59 * s);
  g.restore();
}
export function ropeCoil(g, x, y, s = 1) {
  g.strokeStyle = '#b08d57'; g.lineWidth = 5 * s;
  [20, 14, 8].forEach((r) => { g.beginPath(); g.ellipse(x, y, r * s, r * 0.45 * s, 0, 0, 7); g.stroke(); });
}
export function lifeRing(g, x, y, s = 1, swapped = false) {
  g.fillStyle = '#f6f1e4'; g.beginPath(); g.arc(x, y, 26 * s, 0, 7); g.fill();
  g.fillStyle = swapped ? '#3e7fa6' : '#c8433c';
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + (swapped ? Math.PI / 4 : 0);
    g.save(); g.translate(x, y); g.rotate(a);
    g.fillRect(13 * s, -8 * s, 13 * s, 16 * s); g.restore();
  }
  g.fillStyle = '#7a5c40'; g.beginPath(); g.arc(x, y, 13 * s, 0, 7); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2 * s;
  g.beginPath(); g.arc(x, y, 26 * s, 0, 7); g.stroke();
}
export function deckChair(g, x, y, s = 1, color = '#3e7fa6') {
  g.strokeStyle = '#6d4c2f'; g.lineWidth = 5 * s; g.lineCap = 'round';
  g.beginPath();
  g.moveTo(x - 26 * s, y); g.lineTo(x + 6 * s, y - 44 * s);
  g.moveTo(x + 30 * s, y); g.lineTo(x - 2 * s, y - 20 * s);
  g.moveTo(x - 20 * s, y); g.lineTo(x + 24 * s, y - 18 * s);
  g.stroke();
  g.fillStyle = color; g.beginPath();
  g.moveTo(x + 6 * s, y - 44 * s); g.lineTo(x + 16 * s, y - 40 * s); g.lineTo(x - 8 * s, y - 16 * s); g.lineTo(x - 18 * s, y - 20 * s); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,.8)';
  g.beginPath(); g.moveTo(x + 2 * s, y - 36 * s); g.lineTo(x + 9 * s, y - 34 * s); g.lineTo(x - 12 * s, y - 18 * s); g.lineTo(x - 16 * s, y - 21 * s); g.closePath(); g.fill();
}
export function suitcase(g, x, y, s = 1, color = '#8a4b32') {
  g.fillStyle = color; roundRect(g, x - 30 * s, y - 44 * s, 60 * s, 44 * s, 7 * s); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 3 * s; roundRect(g, x - 30 * s, y - 44 * s, 60 * s, 44 * s, 7 * s); g.stroke();
  g.fillStyle = 'rgba(255,230,180,.85)';
  g.fillRect(x - 22 * s, y - 44 * s, 7 * s, 44 * s); g.fillRect(x + 15 * s, y - 44 * s, 7 * s, 44 * s);
  g.strokeStyle = '#4a3626'; g.lineWidth = 4 * s;
  g.beginPath(); g.arc(x, y - 44 * s, 13 * s, Math.PI, 0); g.stroke();
  g.fillStyle = '#f3ead9'; roundRect(g, x - 9 * s, y - 30 * s, 18 * s, 12 * s, 2 * s); g.fill();
}
export function cup(g, x, y, s = 1, steam = true) {
  g.fillStyle = '#f6f1e4'; roundRect(g, x - 13 * s, y - 18 * s, 26 * s, 18 * s, 4 * s); g.fill();
  g.strokeStyle = '#f6f1e4'; g.lineWidth = 4 * s;
  g.beginPath(); g.arc(x + 16 * s, y - 9 * s, 7 * s, -1.2, 1.2); g.stroke();
  g.fillStyle = '#6d4c2f'; g.beginPath(); g.ellipse(x, y - 18 * s, 12 * s, 3.4 * s, 0, 0, 7); g.fill();
  if (steam) {
    g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 3 * s; g.lineCap = 'round';
    [-6, 5].forEach((dx) => {
      g.beginPath(); g.moveTo(x + dx * s, y - 24 * s);
      g.quadraticCurveTo(x + (dx - 5) * s, y - 34 * s, x + dx * s, y - 44 * s); g.stroke();
    });
  }
}
export function telescope(g, x, y, s = 1, angle = -0.5) {
  g.strokeStyle = '#4a4038'; g.lineWidth = 4 * s; g.lineCap = 'round';
  [[-16, 0], [16, 0], [0, 4]].forEach(([dx, dy]) => {
    g.beginPath(); g.moveTo(x, y - 34 * s); g.lineTo(x + dx * s, y + dy * s); g.stroke();
  });
  g.save(); g.translate(x, y - 38 * s); g.rotate(angle);
  g.fillStyle = '#b08d57'; roundRect(g, -8 * s, -8 * s, 62 * s, 16 * s, 7 * s); g.fill();
  g.fillStyle = '#8a6a3e'; roundRect(g, 38 * s, -10 * s, 18 * s, 20 * s, 6 * s); g.fill();
  g.fillStyle = '#9fd4e8'; g.beginPath(); g.ellipse(56 * s, 0, 4 * s, 8 * s, 0, 0, 7); g.fill();
  g.restore();
}
export function bunting(g, x1, y1, x2, y2, colors, sag = 34) {
  g.strokeStyle = 'rgba(40,40,50,.7)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(x1, y1);
  g.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2); g.stroke();
  const n = 9;
  for (let i = 1; i < n; i++) {
    const t = i / n;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * (x1 + x2) / 2 + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    g.fillStyle = colors[i % colors.length];
    g.beginPath(); g.moveTo(px - 9, py); g.lineTo(px + 9, py); g.lineTo(px, py + 20); g.closePath(); g.fill();
  }
}
export function pine(g, x, y, s = 1, color = '#2f5d50') {
  g.fillStyle = '#5a4030'; g.fillRect(x - 4 * s, y - 22 * s, 8 * s, 22 * s);
  g.fillStyle = color;
  [[46, 0], [36, 34], [25, 66]].forEach(([w, dy]) => {
    g.beginPath(); g.moveTo(x - w * s / 1.4, y - 14 * s - dy * s);
    g.lineTo(x, y - 62 * s - dy * s); g.lineTo(x + w * s / 1.4, y - 14 * s - dy * s); g.closePath(); g.fill();
  });
}
export function foam(g, x, y, w, alpha = 0.8) {
  g.fillStyle = `rgba(255,255,255,${alpha})`;
  for (let i = 0; i < 7; i++) {
    g.beginPath(); g.ellipse(x + (i - 3) * w / 6, y + (i % 2) * 4, w / 7, 6, 0, 0, 7); g.fill();
  }
}
