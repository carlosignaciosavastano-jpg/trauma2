// Pacientes: primer plano pintado para la entrada y sprite pixel art en la silla del consultorio.
import { primerPlano, sprite } from './imagenes.js';

// Cara a pantalla completa que se acerca temblando de bronca.
export const cara = (c, id, dt) =>
  primerPlano(c, `cara_${id}`, { zoom: 1.02 + Math.min(1, dt / 2400) * 0.12, temblor: 0.7, t: dt, fy: 80 });

const PTE = { armando: 160, dolores: 170 }; // centro x: Dolores levanta el yeso a la derecha

export const sentado = (c, id, t = 0) => sprite(c, `pte_${id}`, PTE[id], 150 + Math.sin(t / 700) * 0.8, 112);
