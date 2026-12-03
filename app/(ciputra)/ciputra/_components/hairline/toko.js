/**
 * Toko: a small corner shop on its own plot, a parapet roof with a signboard on
 * two posts, and a shop front of a window and a glazed door under a striped,
 * scalloped awning. The owner gets it ready: the awning rolls out, the
 * opening-hours plate goes up on the door, then a promo poster lands in the
 * window. The piece being set out holds the bright stroke; the poster keeps it.
 */
import { play, span, ease } from "./story.js";

const { Cam, fit, facing, fillet, mk, open, poly, prism, proj, put, rings, ringAt, rrect, seg, disposer, solid } = HL;

const W = 70, D = 84, H = 92, Z = 3, FACE = D + 1.5, DROP = 14;
const PLOT = [-14, -14, W + 14, D + 28];
const WIN = [6, 34, 12, 42], DOOR = [40, 64, 0, 48], GLASS = [44, 60, 22, 44];
const FASCIA = [H - 14, H];
const AWN = { x0: 2, x1: W - 2, top: H - 16, fall: 12, depth: 18, valance: 5, bays: 6 };
const SIGN = [8, W - 8, D - 14, D - 11, H + 7, H + 21], POSTS = [16, W - 16];
const PLATE = [47, 57, 32, 39], HOOK = [52, 46], POSTER = [11, 29, 16, 38];
const STEPS = [[0.06, 0.32], [0.4, 0.58], [0.66, 0.86]];

function mount({ stage, svg }) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.75);
  fit(C, [[PLOT[0], PLOT[1], 0], [PLOT[2], PLOT[3], 0], [PLOT[2], PLOT[1], 0], [PLOT[0], PLOT[3], 0], [0, 0, Z + H], [W, D, Z + SIGN[5]]], 200, 166);
  const P = proj(C), front = facing(C);
  const at = (x, y, z) => P(x, y, Z + z);
  const block = (x0, y0, x1, y1, z0, z1, r = 1.2, b = 0.6) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b);
    return prism(P, front, ring, inner, Z + z0, Z + z1);
  };
  const pane = (x0, x1, z0, z1, y, r = 3) =>
    poly(fillet([at(x0, y, z0), at(x1, y, z0), at(x1, y, z1), at(x0, y, z1)], [r, r, r, r]));
  const hide = (el) => put(el, { sil: "", crease: "" });

  const g = mk("g", {}, svg);
  const [plot, plotIn] = rings(PLOT[0], PLOT[1], PLOT[2], PLOT[3], 4, 1.6);
  put(solid(g), prism(P, front, plot, plotIn, 0, Z));
  put(solid(g), block(0, 0, W, D, 0, H, 2, 1.2));
  mk("path", { d: poly(ringAt(P, rrect(5, 5, W - 5, D - 5, 2), Z + H)), class: "nf lo" }, g);
  for (const x of POSTS) put(solid(g), block(x - 1.5, SIGN[2], x + 1.5, SIGN[3], H, SIGN[4], 0.8, 0.4));
  put(solid(g), block(SIGN[0], SIGN[2], SIGN[1], SIGN[3], SIGN[4], SIGN[5]));
  put(solid(g), block(0, D, W, FACE, FASCIA[0], FASCIA[1]));
  mk("path", { d: pane(WIN[0], WIN[1], WIN[2], WIN[3], D) + pane(WIN[0] + 3, WIN[1] - 3, WIN[2] + 3, WIN[3] - 3, D), class: "nf lo" }, g);
  put(solid(g), block(DOOR[0], D, DOOR[1], FACE, DOOR[2], DOOR[3]));
  mk("path", { d: pane(GLASS[0], GLASS[1], GLASS[2], GLASS[3], FACE), class: "nf lo" }, g);
  put(solid(g), block(GLASS[0] - 1, FACE, GLASS[0] + 2, FACE + 2, 18, 24, 0.8, 0.4));

  const poster = solid(g);
  const posterLines = mk("path", { class: "nf lo" }, g);
  const string = mk("path", { class: "nf lo" }, g);
  const plate = solid(g);
  const awning = solid(g);

  function drawAwning(u) {
    const { x0, x1, top, fall, depth, valance, bays } = AWN;
    const dy = depth * u, lip = top - fall * u;
    if (dy < 2) { hide(awning); return; }
    const y = D + dy, bay = (x1 - x0) / bays, hem = [];
    for (let i = bays * 4; i >= 0; i--) {
      const x = x0 + (i / 4) * bay;
      hem.push(at(x, y, lip - valance - 3 * Math.sin(Math.PI * ((i % 4) / 4))));
    }
    const sil = poly([at(x0, D, top), at(x1, D, top), at(x1, y, lip), ...hem, at(x0, y, lip)]);
    let crease = seg(at(x0, y, lip), at(x1, y, lip));
    for (let k = 1; k < bays; k++) {
      const x = x0 + k * bay;
      crease += open([at(x, D, top), at(x, y, lip), at(x, y, lip - valance)]);
    }
    put(awning, { sil, crease });
  }

  function drawPlate(u) {
    if (u <= 0) { hide(plate); string.setAttribute("d", ""); return; }
    const dz = (1 - u) * DROP, [x0, x1, z0, z1] = PLATE;
    put(plate, block(x0, FACE, x1, FACE + 1, z0 + dz, z1 + dz, 0.8, 0.3));
    string.setAttribute("d", open([at(x0 + 1, FACE + 1, z1 + dz), at(HOOK[0], FACE + 1, HOOK[1]), at(x1 - 1, FACE + 1, z1 + dz)]));
  }

  function drawPoster(u) {
    if (u <= 0) { hide(poster); posterLines.setAttribute("d", ""); return; }
    const dz = (1 - u) * DROP, [x0, x1, z0, z1] = POSTER, y = D + 1;
    put(poster, block(x0, D, x1, y, z0 + dz, z1 + dz, 0.8, 0.3));
    posterLines.setAttribute("d", seg(at(x0 + 3, y, z1 - 6 + dz), at(x1 - 3, y, z1 - 6 + dz)) + seg(at(x0 + 3, y, z1 - 11 + dz), at(x1 - 7, y, z1 - 11 + dz)));
  }

  function draw(t) {
    const landing = STEPS.filter(([a]) => t >= a).length - 1;
    const [a, p, q] = STEPS.map((range) => ease(span(t, ...range)));
    drawAwning(a);
    drawPlate(p);
    drawPoster(q);
    awning.sil.classList.toggle("hi", landing === 0);
    plate.sil.classList.toggle("hi", landing === 1);
    poster.sil.classList.toggle("hi", landing === 2);
  }

  bag.add(play(stage, { duration: 6000 }, draw));
  bag.add(() => svg.replaceChildren());
  return { set: () => {}, destroy: bag.dispose };
}

hairline({
  name: "toko",
  means: "A corner shop gets ready: the awning rolls out, the opening-hours plate goes up on the door, a promo poster lands in the window.",
  rules: [4, 5, 6, 9],
  range: [0, 1, 1],
  tour: [],
  mount,
});
