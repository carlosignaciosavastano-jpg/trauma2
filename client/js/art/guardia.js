// Sala de espera de la guardia con los cuatro pacientes.
import { R, W, H } from '../pix.js';
import { lamina } from './imagenes.js';

function etiqueta(c, texto, x, y) {
  c.font = 'bold 9px VT323, monospace';
  c.textAlign = 'center';
  const w = c.measureText(texto).width + 6;
  R(c, '#000', x - w / 2, y - 7, w, 9);
  c.fillStyle = '#ffd23f';
  c.fillText(texto, x, y);
}

// dt en ms: el parpadeo de la luz y el temblor dan clima de terror.
export function sala(c, dt) {
  lamina(c, 'guardia');
  const flick = Math.sin(dt / 90) > 0.85 ? 0.4 : 0.12;
  R(c, `rgba(40,0,0,${flick})`, 0, 0, W, H);
  etiqueta(c, 'Laescalera Armando', 44, 38);
  etiqueta(c, 'Dedalos Dolores', 112, 196);
  etiqueta(c, 'Tirado JuanMarcos', 196, 184);
  etiqueta(c, 'Leonel Armando Mise', 280, 42);
}
