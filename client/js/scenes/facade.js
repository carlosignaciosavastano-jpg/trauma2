import { F, R, W } from '../pix.js';
import { lamina } from '../art/imagenes.js';
import { SPRITES, drawSprite } from '../sprites.js';
import { player } from '../player.js';
import { NAMES } from '../game/characters.js';
import { resetGame } from '../game/state.js';

const IDS = Object.keys(SPRITES);
const XS = [48, 106, 214, 270];
const BASE = 171; // pies de los personajes; los nombres van debajo

export function drawFacade(c) {
  lamina(c, 'fachada');
  R(c, '#000', 0, 184, W, 16); // la lamina no llega abajo: tapa lo que dejo la escena anterior
}

export default {
  enter(_ctx, go) {
    this.go = go;
    this.hover = -1;
  },

  hit(x, y) {
    return IDS.findIndex((id, i) => Math.abs(x - XS[i]) < 16 && y > BASE - SPRITES[id].h && y < BASE + 14);
  },

  move(x, y) {
    this.hover = this.hit(x, y);
  },

  // Elegir personaje no cambia el curso del juego: arranca la historia general y despues la back story.
  click(x, y) {
    const i = this.hit(x, y);
    if (i < 0) return;
    const id = IDS[i];
    resetGame(id, player.name);
    // El servidor solo guarda quien es el jugador; si no hay servidor (pagina publicada) se ignora.
    fetch('/api/game/character', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id, name: player.name }),
    }).catch(() => {});
    this.go('historia');
  },

  draw(ctx) {
    drawFacade(ctx);
    ctx.textAlign = 'center';
    IDS.forEach((id, i) => {
      drawSprite(ctx, id, XS[i], BASE);

      // nombre debajo del personaje, sobre negro para que se lea sobre la vereda
      const on = i === this.hover;
      ctx.font = F(10);
      const w = ctx.measureText(NAMES[id]).width + 6;
      R(ctx, '#000', XS[i] - w / 2, BASE + 2, w, 11);
      ctx.fillStyle = on ? '#ffd23f' : '#fff';
      ctx.fillText(NAMES[id], XS[i], BASE + 11);

      if (on) {
        const top = BASE - SPRITES[id].h;
        R(ctx, '#ffd23f', XS[i] - 14, BASE + 1, 28, 2);
        R(ctx, '#ffd23f', XS[i] - 3, top - 8, 7, 1);
        R(ctx, '#ffd23f', XS[i] - 2, top - 7, 5, 1);
        R(ctx, '#ffd23f', XS[i] - 1, top - 6, 3, 1);
      }
    });

    R(ctx, '#000', 0, 184, W, 16);
    ctx.font = F(11);
    ctx.fillStyle = '#ffd23f';
    ctx.fillText('ELEGÍ A TU MÉDICO DE GUARDIA', 160, 196);
  },
};
