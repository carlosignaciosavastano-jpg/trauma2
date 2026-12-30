// Cinematica de cuadros: [{ draw(ctx, ms), text?, who?, ms?, centro?, enter?() }].
// Sin ms avanza con click (el texto aparece entero); con ms avanza solo.
import { F, R, W, H } from '../pix.js';
import { caption, wrap } from '../ui.js';

export default {
  hud: false,

  enter(_ctx, _go, { frames, fin }) {
    this.frames = frames;
    this.fin = fin;
    this.i = -1;
    this.siguiente();
  },

  siguiente() {
    if (++this.i >= this.frames.length) return this.fin();
    this.f = this.frames[this.i];
    this.t0 = null;
    this.f.enter?.();
  },

  draw(ctx, t) {
    this.t0 ??= t;
    const f = this.f, dt = t - this.t0;
    f.draw(ctx, dt);
    if (f.text) {
      if (f.centro) {
        ctx.font = F(14);
        const lineas = wrap(ctx, f.text, W - 32), alto = lineas.length * 18 + 14, y0 = (H - alto) / 2;
        R(ctx, 'rgba(0,0,0,0.8)', 0, y0, W, alto);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fff';
        lineas.forEach((l, i) => ctx.fillText(l, W / 2, y0 + 20 + i * 18));
      } else caption(ctx, f.text, f.who, f.y);
      if (!f.ms && Math.floor(t / 400) % 2) {
        ctx.fillStyle = '#ffd23f';
        ctx.fillText('▼', W - 12, H - 6);
      }
    }
    if (f.ms && dt >= f.ms) this.siguiente();
  },

  click() {
    if (!this.f.ms) this.siguiente();
  },
};
