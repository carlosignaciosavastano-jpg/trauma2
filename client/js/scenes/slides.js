// Cinematica de cuadros: [{ draw(ctx, ms), text?, who?, ms?, centro?, enter?() }].
// Sin ms avanza con click (el primer click completa el texto); con ms avanza solo.
import { F, R, W, H } from '../pix.js';
import { Typer, caption, wrap } from '../ui.js';

export default {
  hud: false,

  enter(_ctx, _go, { frames, fin }) {
    this.frames = frames;
    this.fin = fin;
    this.i = -1;
    this.last = 0;
    this.siguiente();
  },

  siguiente() {
    if (++this.i >= this.frames.length) return this.fin();
    this.f = this.frames[this.i];
    this.t0 = null;
    this.typer = this.f.text ? new Typer(this.f.text, this.f.cps) : null;
    this.f.enter?.();
  },

  draw(ctx, t) {
    this.last = t;
    this.t0 ??= t;
    const f = this.f, dt = t - this.t0;
    f.draw(ctx, dt);
    if (this.typer) {
      const s = this.typer.shown(t);
      if (f.centro) {
        // renglones del texto completo, para que el cuadro quede quieto mientras se escribe
        ctx.font = F(14);
        const lineas = wrap(ctx, f.text, W - 32), alto = lineas.length * 18 + 14, y0 = (H - alto) / 2;
        R(ctx, 'rgba(0,0,0,0.8)', 0, y0, W, alto);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#fff';
        let quedan = s.length;
        lineas.forEach((l, i) => { ctx.fillText(l.slice(0, Math.max(0, quedan)), W / 2, y0 + 20 + i * 18); quedan -= l.length + 1; });
      } else caption(ctx, s, f.who, f.y, f.text);
      if (!f.ms && this.typer.done(t) && Math.floor(t / 400) % 2) {
        ctx.fillStyle = '#ffd23f';
        ctx.fillText('▼', W - 12, H - 6);
      }
    }
    if (f.ms && dt >= f.ms) this.siguiente();
  },

  click() {
    if (this.f.ms) return;
    if (this.typer && !this.typer.done(this.last)) this.typer.skip();
    else this.siguiente();
  },
};
