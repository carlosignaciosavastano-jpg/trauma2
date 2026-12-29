import { sprite } from './art/imagenes.js';

// Alto en pixeles del canvas; distinto a proposito: Kline es el mas alto.
export const SPRITES = { rubio: { h: 67 }, lince: { h: 78 }, kline: { h: 84 }, hart: { h: 75 } };

export const drawSprite = (c, id, cx, by) => sprite(c, `dr_${id}`, cx, by, SPRITES[id].h);
