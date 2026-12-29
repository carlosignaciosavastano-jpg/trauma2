// Abogado, heroe con su pantalla de cierre y el "despertar" del Dr.
import { R, W, H } from '../pix.js';
import { lamina, primerPlano } from './imagenes.js';
import { wrap } from '../ui.js';

const el = (c, col, x, y, rx, ry) => { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill(); };

// Abogado con la citacion judicial; `texto` va escrito en la citacion.
export function abogado(c, dt, texto) {
  primerPlano(c, 'abogado', { zoom: 1 + Math.min(1, dt / 3000) * 0.05, fx: 80, fy: 90 });
  // citacion que se agita
  c.save();
  c.translate(240, 100);
  c.rotate(Math.sin(dt / 250) * 0.04);
  R(c, '#f4f0e0', -62, -62, 124, 124);
  R(c, '#c0201e', -62, -62, 124, 12);
  c.font = 'bold 12px VT323, monospace';
  c.textAlign = 'center';
  c.fillStyle = '#fff';
  c.fillText('CITACIÓN JUDICIAL', 0, -53);
  c.fillStyle = '#222';
  c.font = '9px VT323, monospace';
  wrap(c, texto, 112).slice(0, 10).forEach((l, i) => c.fillText(l, 0, -38 + i * 8));
  el(c, '#c0201e', 38, 52, 9, 9);
  c.restore();
}

// El Dr en pose de superheroe. inset: true (reduccion) | 'yeso' | 'cabestrillo', pantalla dentro de la pantalla.
export function heroe(c, dt, { inset = false } = {}) {
  lamina(c, 'heroe');
  if (inset === 'yeso') marco(c, 'yeso_abierto');
  else if (inset === 'cabestrillo') marco(c, 'cabestrillo');
  else if (inset) marco(c, 'reduccion', () => traccion(c, dt));
}

function marco(c, nombre, encima) {
  const X = 156, Y = 14, w = 156, h = 102;
  R(c, '#000', X - 2, Y - 2, w + 4, h + 4);
  c.save();
  c.beginPath(); c.rect(X, Y, w, h); c.clip();
  lamina(c, nombre, X, Y, w);
  encima?.();
  c.restore();
  camara(c);
}

// Flechas de la traccion (brazo) y contratraccion (sabana), sobre la lamina de la reduccion.
function traccion(c, dt) {
  const tira = Math.sin(dt / 160) * 1.5;
  c.strokeStyle = c.fillStyle = '#ffd23f';
  c.lineWidth = 2.5;
  for (const [x0, y0, x1, y1] of [[226, 79, 246 + tira, 75], [221, 76, 211 - tira, 58]]) {
    const a = Math.atan2(y1 - y0, x1 - x0);
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
    c.beginPath();
    c.moveTo(x1 + 5 * Math.cos(a), y1 + 5 * Math.sin(a));
    c.lineTo(x1 - 4 * Math.sin(a), y1 + 4 * Math.cos(a));
    c.lineTo(x1 + 4 * Math.sin(a), y1 - 4 * Math.cos(a));
    c.closePath(); c.fill();
  }
  c.lineWidth = 1;
}

function camara(c) {
  el(c, '#d02020', 305, 21, 2.5, 2.5); // luz de grabacion
}

// Parpadeo: el Dr abre y cierra los ojos al despertar. `fondo` ya esta dibujado.
export function parpadeo(c, dt) {
  const ciclo = [[0, 700, 1], [700, 1000, 0.15], [1000, 1500, 1], [1500, 1900, 0.4], [1900, 2300, 1], [2300, 2600, 0.5]];
  let cierre = 0;
  for (const [a, b, v] of ciclo) if (dt >= a && dt < b) cierre = v;
  if (dt < 2600 && cierre === 0) cierre = 0.15;
  if (dt >= 2600) cierre = 0;
  if (cierre > 0) {
    const h = (H / 2) * cierre;
    R(c, '#000', 0, 0, W, h);
    R(c, '#000', 0, H - h, W, h);
  }
}
