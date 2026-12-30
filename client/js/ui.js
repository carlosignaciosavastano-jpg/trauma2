// Ayudas de interfaz compartidas por las escenas: puntero, texto con efecto de maquina de escribir,
// cuadro de dialogo y botones.
import { F, R, W, H } from './pix.js';
import * as audio from './audio.js';

export const mouse = { x: -1, y: -1 }; // lo actualiza main.js en cada movimiento

export const inRect = (x, y, r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h;
export const hover = (r) => inRect(mouse.x, mouse.y, r);

// Parte el texto en lineas que entran en maxW (ctx.font ya debe estar puesto).
export function wrap(ctx, text, maxW) {
  const lines = [];
  let cur = '';
  for (const w of text.split(' ')) {
    const next = cur ? `${cur} ${w}` : w;
    if (cur && ctx.measureText(next).width > maxW) { lines.push(cur); cur = w; } else cur = next;
  }
  if (cur) lines.push(cur);
  return lines;
}

// Texto que aparece letra a letra con sonido de maquina de escribir.
export class Typer {
  constructor(text, cps = 28) { this.text = text; this.cps = cps; this.t0 = null; this.n = 0; }
  shown(t) {
    this.t0 ??= t;
    const n = Math.min(this.text.length, Math.floor(((t - this.t0) * this.cps) / 1000));
    if (n > this.n && n % 2 === 0) audio.type();
    this.n = n;
    return this.text.slice(0, n);
  }
  done(t) { return this.shown(t).length === this.text.length; }
  skip() { this.t0 = -1e9; }
}

export const COLOR = { Dr: '#ffd23f', Pte: '#8fe3a0' };

// Cuadro de texto abajo: `who` colorea el nombre de quien habla. `full` es el texto completo cuando
// `text` se va escribiendo: asi el cuadro no crece ni saltan las palabras. Devuelve la altura usada.
export function caption(ctx, text, who, y = 150, full = text) {
  ctx.font = F(11);
  ctx.textAlign = 'left';
  const lines = wrap(ctx, full, W - 20);
  const h = 9 + lines.length * 13 + (who ? 13 : 0);
  const top = Math.min(y, H - h);
  R(ctx, 'rgba(0,0,0,0.92)', 0, top, W, H - top);
  let ty = top + 13;
  if (who) { ctx.fillStyle = COLOR[who] ?? '#fff'; ctx.fillText(`${who}:`, 10, ty); ty += 13; }
  ctx.fillStyle = '#fff';
  let quedan = text.length;
  for (const l of lines) { ctx.fillText(l.slice(0, Math.max(0, quedan)), 10, ty); quedan -= l.length + 1; ty += 13; }
  return H - top;
}

export function button(ctx, r, label, { off = false } = {}) {
  const on = !off && hover(r);
  R(ctx, '#000', r.x - 1, r.y - 1, r.w + 2, r.h + 2);
  R(ctx, off ? '#444' : on ? '#ffd23f' : '#d02020', r.x, r.y, r.w, r.h);
  let px = Math.min(11, r.h - 5);
  do ctx.font = F(px); while (ctx.measureText(label).width > r.w - 6 && (px -= 0.5) > 6);
  ctx.textAlign = 'center';
  ctx.fillStyle = off ? '#c4c4c4' : on ? '#000' : '#fff';
  ctx.fillText(label, r.x + r.w / 2, r.y + r.h / 2 + px * 0.35);
}

// Lista de opciones de dialogo, de abajo hacia arriba. Devuelve los rectangulos para detectar clicks.
export function options(ctx, list) {
  ctx.font = F(10.5);
  const rows = list.map((t) => wrap(ctx, t, W - 32));
  const h = rows.reduce((s, r) => s + r.length * 12 + 6, 4);
  const top = H - h;
  R(ctx, 'rgba(0,0,0,0.92)', 0, top, W, h);
  ctx.textAlign = 'left';
  let y = top + 2;
  return rows.map((lines, i) => {
    const r = { x: 2, y, w: W - 4, h: lines.length * 12 + 5 };
    if (hover(r)) R(ctx, 'rgba(255,210,63,0.25)', r.x, r.y, r.w, r.h);
    ctx.fillStyle = '#ffd23f';
    ctx.fillText(`${i + 1})`, 6, y + 11);
    ctx.fillStyle = '#fff';
    lines.forEach((l, k) => ctx.fillText(l, 22, y + 11 + k * 12));
    y += r.h + 1;
    return r;
  });
}
