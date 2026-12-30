// Consulta con un paciente: entrada indignada, dialogo por nodos (game/pacientes.js) y salida a puzzles,
// demandas o victoria.
import { sala } from '../art/consultorio.js';
import { sentado, cara } from '../art/pacientes.js';
import { mano, rxDiagnostico } from '../art/cuerpo.js';
import { W, H } from '../pix.js';
import { game } from '../game/state.js';
import { ARBOL, PACIENTES } from '../game/pacientes.js';
import { iniciarCaso } from '../game/caso.js';
import { caption, charla, options, inRect } from '../ui.js';
import { demanda, victoria } from './final.js';
import * as audio from '../audio.js';

const INTRO_MS = 2400;

export default {
  enter(_c, go, arg = {}) {
    this.go = go;
    this.rects = [];
    this.vista = undefined;
    game.pantalla = 'consultorio';
    if (arg.id) {
      iniciarCaso(arg.id);
      this.fase = 'intro';
      this.t0 = null;
      audio.babble();
    } else this.entrar(arg.nodo ?? game.caso.nodo);
  },

  // La charla del nodo se muestra completa en un solo cuadro. `previo`: lo que el Dr acaba de elegir.
  entrar(nid, previo = []) {
    game.caso.nodo = nid;
    this.n = ARBOL[game.caso.id][nid];
    this.vista = this.n.vista ?? (previo.length ? this.vista : undefined);
    this.turnos = [...previo, ...(this.n.lines ?? [])];
    this.fase = 'dialogo';
    if (this.n.lines?.some(([who]) => who === 'Pte')) audio.babble();
    if (!this.turnos.length) this.accion();
  },

  accion() {
    const n = this.n;
    if (n.opciones) this.fase = 'opciones';
    else if (n.ir) this.entrar(n.ir);
    else if (n.demanda) demanda(this.go, n.demanda.texto, n.demanda.vuelve);
    else if (n.puzzle) this.go(n.puzzle.escena);
    else if (n.victoria) victoria(this.go, n.victoria, n.heroe);
  },

  elegir(i) {
    const [texto, destino] = this.n.opciones[i];
    this.entrar(destino, [['Dr', texto]]);
  },

  draw(ctx, t) {
    const id = game.caso.id;
    if (this.fase === 'intro') {
      this.t0 ??= t;
      cara(ctx, id, t - this.t0);
      caption(ctx, PACIENTES[id].nombre, null, 176);
      if (t - this.t0 > INTRO_MS) this.entrar('inicio');
      return;
    }
    const vista = this.vista;
    if (vista === 'mano') mano(ctx);
    else if (vista === 'rx_ac') rxDiagnostico(ctx);
    else sala(ctx, t, { lado: true, detras: (c) => sentado(c, id, t) });

    if (this.fase === 'opciones') this.rects = options(ctx, this.n.opciones.map((o) => o[0]));
    else {
      charla(ctx, this.turnos);
      if (Math.floor(t / 400) % 2) { ctx.fillStyle = '#ffd23f'; ctx.fillText('▼', W - 12, H - 6); }
    }
  },

  click(x, y) {
    if (this.fase === 'intro') return this.entrar('inicio');
    if (this.fase === 'opciones') {
      const i = this.rects.findIndex((r) => inRect(x, y, r));
      if (i >= 0) this.elegir(i);
    } else this.accion();
  },
};
