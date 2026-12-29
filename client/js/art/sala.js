// Sala de medicos (pixel art) y primer plano del Dr (pintado).
import { R, W, H } from '../pix.js';
import { imagen, lamina, sprite } from './imagenes.js';

// Zonas que usa la escena para arrastrar y soltar.
export const ZONA = {
  taza: { x: 24, y: 150, w: 28, h: 26 },
  celular: { x: 262, y: 148, w: 20, h: 30 },
  dr: { x: 95, y: 5, w: 130, h: 155 },
};
export const CELULAR_ESPALDA = { x: 256, y: 116, w: 20, h: 28 };

export function taza(c, x, y, t = 0, llena = true) {
  sprite(c, 'taza', x + 10, y + 19, 19);
  if (llena) for (let i = 0; i < 3; i++) R(c, 'rgba(255,255,255,0.7)', x + 4 + i * 4, y - 3 - ((t / 90 + i * 5) % 12), 1.5, 3);
}

export function celular(c, x, y, vibra = 0) {
  sprite(c, 'celular', x + 6 + (vibra ? Math.sin(vibra / 30) : 0), y + 22, 22);
}

// Toma lateral: el Dr duerme sobre el escritorio.
export function lateral(c, t) {
  lamina(c, 'sala_lateral');
  // "Zzz" que sube
  c.font = 'bold 16px VT323, monospace';
  c.textAlign = 'left';
  for (let i = 0; i < 3; i++) {
    const k = (t / 500 + i) % 3;
    c.globalAlpha = 1 - k / 3;
    c.fillStyle = '#000';
    c.fillText('z', 79 - i * 8 - k * 6, 71 - i * 8 - k * 8);
    c.fillStyle = '#fff';
    c.fillText('z', 78 - i * 8 - k * 6, 70 - i * 8 - k * 8);
  }
  c.globalAlpha = 1;
  taza(c, 40, 126, t);
  celular(c, 262, 124, (t % 1500) < 400 ? t : 0);
}

// Vista de frente: el Dr detras del escritorio, con la taza y el celular encima.
export function frente(c, t, { taza: tz = true, celular: cl = true } = {}) {
  lamina(c, 'sala_frente');
  if (tz) taza(c, 28, 154, t);
  if (cl) celular(c, 266, 152);
}

// Vista de espalda: el Dr sentado frente al escritorio.
export function espalda(c, t, { celular: cl = true } = {}) {
  lamina(c, 'sala_espalda');
  taza(c, 34, 122, 0, false);
  if (cl) celular(c, 260, 119);
}

// Centro y radios de los ojos en la lamina cara_rubio.
const OJOS = [[315, 183], [462, 182]], RX = 56, RY = 46;
const DX = -34; // la cara se corre a la izquierda para dejar lugar a la puerta

// Primer plano de la cara. o: { venas 0-1: los ojos se hinchan y se inyectan, sorpresa: se salen, t }
export function cara(c, o = {}) {
  const v = o.venas ?? 0, t = o.t ?? 0, i = imagen('cara_rubio.webp'), S = W / 759;
  lamina(c, 'cara_rubio', DX);
  if (!i) return;
  c.drawImage(i, 735, 0, 20, 370, W + DX - 1, 0, -DX + 1, 370 * S); // completa el fondo a la derecha
  c.drawImage(i, 735, 0, 20, 370, W + DX - 1, 370 * S - 1, -DX + 1, H);
  const k = o.sorpresa ? 1.45 : 1 + v * (0.12 + Math.sin(t / 60) * 0.03);
  if (k === 1) return;
  for (const [ox, oy] of OJOS) {
    c.save();
    c.translate(ox * S + DX, oy * S);
    c.scale(k, k);
    c.beginPath();
    c.ellipse(0, 0, RX * S, RY * S, 0, 0, Math.PI * 2);
    c.clip();
    c.drawImage(i, ox - RX, oy - RY, RX * 2, RY * 2, -RX * S, -RY * S, RX * 2 * S, RY * 2 * S);
    c.fillStyle = `rgba(200,0,0,${v * 0.13})`;
    c.fillRect(-RX, -RY, RX * 2, RY * 2);
    c.restore();
  }
}

// Silueta femenina con sobrepeso sobre el hombro del Dr.
export function sombra(c) {
  c.fillStyle = '#0c0c12';
  c.beginPath();
  c.ellipse(262, 168, 52, 46, 0, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.ellipse(262, 100, 20, 24, 0, 0, Math.PI * 2);
  c.fill();
  R(c, '#0c0c12', 248, 118, 28, 20);
}

export function globo(c, x, y, w, h) {
  R(c, '#000', x - 1, y - 1, w + 2, h + 2);
  R(c, '#fff', x, y, w, h);
  R(c, '#fff', x + 14, y + h, 6, 6);
}
