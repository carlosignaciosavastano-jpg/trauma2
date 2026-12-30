// Consultorio en primera persona: fondo pixel art; monitor, cartelito y manos peludas del Dr por codigo.
import { F, R } from '../pix.js';
import { imagen, lamina, sprite } from './imagenes.js';

// Monitor grande (solo el Dr) o chico a un costado (cuando hay un paciente en la silla).
export const MONITOR = { centro: { x: 88, y: 66, w: 144, h: 92 }, lado: { x: 4, y: 94, w: 78, h: 60 } };
export const PANTALLA = { x: 94, y: 72, w: 132, h: 76 }; // zona util del monitor grande
// Los dos botones de la pantalla del hub.
export const BOTONES = [
  { x: 104, y: 92, w: 112, h: 18, t: 'Agenda de turnos' },
  { x: 104, y: 116, w: 112, h: 18, t: 'Dx por Imágenes' },
];

function monitor(c, m) {
  R(c, '#000', m.x + m.w / 2 - 25, m.y + m.h - 1, 50, 9); // pie
  R(c, '#8c8776', m.x + m.w / 2 - 24, m.y + m.h, 48, 7);
  R(c, '#b9b4a2', m.x + m.w / 2 - 24, m.y + m.h, 48, 2);
  R(c, '#000', m.x - 1, m.y - 1, m.w + 2, m.h + 2);
  R(c, '#cfc9b4', m.x, m.y, m.w, m.h);
  R(c, '#f0ead4', m.x, m.y, m.w, 1);
  R(c, '#f0ead4', m.x, m.y, 1, m.h);
  R(c, '#8c8776', m.x, m.y + m.h - 2, m.w, 2);
  R(c, '#8c8776', m.x + m.w - 2, m.y, 2, m.h);
  R(c, '#000', m.x + 5, m.y + 5, m.w - 10, m.h - 16);
  R(c, '#0c2a52', m.x + 6, m.y + 6, m.w - 12, m.h - 18);
  for (let y = m.y + 7; y < m.y + m.h - 12; y += 2) R(c, 'rgba(0,0,0,0.18)', m.x + 6, y, m.w - 12, 1); // barrido del tubo
  R(c, '#3fbf5a', m.x + m.w - 10, m.y + m.h - 7, 3, 2);
}

function cartelito(c) {
  R(c, '#000', 5, 173, 92, 22);
  R(c, '#c9a227', 6, 174, 90, 20);
  R(c, '#2a2a2a', 7, 175, 88, 18);
  c.textAlign = 'center';
  c.fillStyle = '#ffe27a';
  c.font = F(8.5);
  c.fillText('Dr Rubio · MP 007', 51, 183);
  c.font = F(7);
  c.fillText('Médico de las estrellas', 51, 190);
}

// Teclado y antebrazos peludos: los brazos del sprite del Dr, dados vuelta.
function manos(c) {
  R(c, '#000', 107, 169, 106, 12);
  R(c, '#d8d2bd', 108, 170, 104, 10);
  for (let k = 0; k < 24; k++) R(c, '#8c8776', 110 + k * 4.2, 172 + (k % 2) * 3, 3, 2);
  const i = imagen('dr_rubio.webp');
  if (!i) return;
  c.imageSmoothingEnabled = false;
  for (const [sx, x] of [[5, 116], [193, 180]]) {
    c.save();
    c.translate(x, 212);
    c.scale(1, -1);
    c.drawImage(i, sx, 262, 48, 102, 0, 0, 20, 40);
    c.restore();
  }
}

// o: { lado: bool, detras(c): dibuja algo entre la pared y el escritorio (el paciente) }
export function sala(c, _t = 0, { lado = false, detras } = {}) {
  lamina(c, 'consultorio');
  detras?.(c);
  monitor(c, lado ? MONITOR.lado : MONITOR.centro);
  cartelito(c);
  sprite(c, 'sello', 284, 197, 40); // sello del Dr sobre el escritorio
  if (!lado) manos(c);
}
