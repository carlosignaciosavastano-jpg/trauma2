// Sala de espera de la guardia con los cuatro pacientes.
import { F, R, W, H } from '../pix.js';
import { lamina } from './imagenes.js';

function etiqueta(c, texto, x, y) {
  c.font = F(8.5);
  c.textAlign = 'center';
  const w = c.measureText(texto).width + 6;
  R(c, '#000', x - w / 2, y - 8, w, 11);
  c.fillStyle = '#ffd23f';
  c.fillText(texto, x, y);
}

// dt en ms: el parpadeo de la luz y el temblor dan clima de terror.
export function sala(c, dt) {
  lamina(c, 'guardia');
  const flick = Math.sin(dt / 90) > 0.85 ? 0.4 : 0.12;
  R(c, `rgba(40,0,0,${flick})`, 0, 0, W, H);
  etiqueta(c, 'Laescalera Armando', 48, 34);
  etiqueta(c, 'Dedalos Dolores', 88, 176);
  etiqueta(c, 'Tirado JuanMarcos', 150, 196);
  etiqueta(c, 'Leonel Armando Mise', 270, 26);
}
