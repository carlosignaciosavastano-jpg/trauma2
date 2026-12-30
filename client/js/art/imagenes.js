// Imagenes del juego. imagen() devuelve null mientras no cargaron, asi las escenas
// dibujan un fondo liso y no se rompen si falta el archivo.
import { W, H, R } from '../pix.js';

const cache = {};

export function imagen(nombre) {
  if (!(nombre in cache)) {
    if (typeof Image === 'undefined') cache[nombre] = null;
    else {
      const i = new Image();
      // la version empaquetada (pagina publicada) trae las imagenes embebidas en TRAUMA_ASSETS
      i.src = globalThis.TRAUMA_ASSETS?.[nombre] ?? new URL(`../../assets/${nombre}`, import.meta.url).href;
      cache[nombre] = i;
    }
  }
  const i = cache[nombre];
  return i && i.complete !== false && i.width > 0 ? i : null;
}

// Arte hecho con GPT (docs/ARTE.md). PIXEL se escala sin suavizar; el resto son primeros planos pintados.
const PIXEL = ['quirofano', 'fachada', 'guardia', 'consultorio', 'sala_lateral', 'sala_frente', 'sala_espalda', 'heroe'];
const PINTADO = ['cara_rubio', 'cara_armando', 'cara_dolores', 'abogado', 'mano', 'reduccion', 'yeso_abierto', 'cabestrillo'];
const SPRITES = ['dr_rubio', 'dr_lince', 'dr_kline', 'dr_hart', 'pte_armando', 'pte_dolores', 'taza', 'celular', 'secretaria', 'sello'];

// Se piden todas al arrancar para que ninguna escena aparezca vacia.
export const precargar = () => [...PIXEL, ...PINTADO, ...SPRITES].forEach((n) => imagen(`${n}.webp`));

// Dibuja un fondo en (x, y) con ancho w y su alto proporcional.
export function lamina(c, nombre, x = 0, y = 0, w = W) {
  const i = imagen(`${nombre}.webp`);
  if (!i) return R(c, '#1a1a22', x, y, w, H);
  c.imageSmoothingEnabled = !PIXEL.includes(nombre) || c.canvas.width < i.width * 1.5; // achicado sin suavizar se ve sucio
  c.imageSmoothingQuality = 'high';
  c.drawImage(i, x, y, w, (i.height * w) / i.width);
}

// Dibuja un sprite apoyado en (cx, by) con alto h.
export function sprite(c, nombre, cx, by, h) {
  const i = imagen(`${nombre}.webp`);
  if (!i) return;
  const w = (i.width * h) / i.height;
  c.imageSmoothingEnabled = true;
  c.imageSmoothingQuality = 'high';
  c.drawImage(i, cx - w / 2, by - h, w, h);
}

// Primer plano que respira: zoom alrededor de (fx, fy) y temblor en pixeles del canvas.
export function primerPlano(c, nombre, { zoom = 1, temblor = 0, t = 0, fx = W / 2, fy = H / 2 } = {}) {
  c.save();
  c.translate(fx + Math.sin(t / 23) * temblor, fy + Math.cos(t / 17) * temblor);
  c.scale(zoom, zoom);
  c.translate(-fx, -fy);
  lamina(c, nombre);
  c.restore();
}
