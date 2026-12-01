/**
 * Laci: one chat as a drawer of message cards. The first card, the detail
 * that matters, is bright and stands at the front. New cards keep dropping in
 * at the front, each pushing the rest one slot back, until the drawer is full
 * and the first card is lifted over the back wall and falls out behind it.
 */
import { play, span, ease } from "./story.js";

const { Cam, facing, fillet, fit, lerp, mk, poly, prism, proj, put, rad, rings, disposer, solid } = HL;

const L = 100, D = 44, WALL = 13, WT = 3, X0 = 12, PITCH = 13, SLOTS = 7;
const CT = 2.4, CY0 = 6, CY1 = D - 6, CHT = 30, DROP = 26;
const PUSHES = Array.from({ length: SLOTS }, (_, n) => (n < SLOTS - 1 ? [0.05 + n * 0.1, 0.13 + n * 0.1] : [0.66, 0.92]));
const slotX = (s) => X0 + s * PITCH;

function mount({ stage, svg }) {
  const bag = disposer();
  const C = Cam(45, 0.5, 2.1);
  fit(C, [[-CHT - 6, 0, 0], [L, D, 0], [L, 0, 0], [-CHT - 6, D, 0], [slotX(SLOTS - 1), 0, CHT + DROP], [X0, 0, CHT + WALL]], 200, 166);
  const P = proj(C), front = facing(C);
  const block = (x0, y0, x1, y1, z0, z1) => {
    const [ring, inner] = rings(x0, y0, x1, y1, 1.6, 0.9);
    return prism(P, front, ring, inner, z0, z1);
  };

  const g = mk("g", {}, svg);
  const backWall = solid(g);
  put(backWall, block(0, 0, WT, D, 0, WALL));
  put(solid(g), block(WT, 0, L - WT, WT, 0, WALL));
  put(solid(g), block(WT, WT, L - WT, D - WT, -3, 0));
  const near = solid(g);
  put(near, block(WT, D - WT, L - WT, D, 0, WALL));
  put(solid(g), block(L - WT, 0, L, D, 0, WALL));

  const shape = fillet([[CY0, 0], [CY1, 0], [CY1, CHT], [CY0, CHT]], [0.8, 0.8, 3, 3]);
  const cards = Array.from({ length: SLOTS + 1 }, (_, j) => {
    const grp = mk("g", {}, g);
    g.insertBefore(grp, near.g);
    return { j, grp, back: mk("path", { class: "lo" }, grp), face: mk("path", { class: j === 0 ? "sil hi" : "sil" }, grp), line: mk("path", { class: "nf lo" }, grp) };
  });

  function drawCard(cd, cx, cz, deg) {
    const th = rad(deg), sn = Math.sin(th), cs = Math.cos(th);
    const at = (u, v, off) => P(cx - v * sn + off * cs, u, cz + v * cs + off * sn);
    cd.back.setAttribute("d", poly(shape.map(([u, v]) => at(u, v, -CT))));
    cd.face.setAttribute("d", poly(shape.map(([u, v]) => at(u, v, 0))));
    cd.line.setAttribute("d", poly(shape.map(([u, v]) => at(lerp(CY0 + 5, CY1 - 5, (u - CY0) / (CY1 - CY0)), lerp(CHT * 0.55, CHT - 5, v / CHT), 0))));
  }
  const hide = (cd) => [cd.back, cd.face, cd.line].forEach((p) => p.setAttribute("d", ""));

  function draw(t) {
    const done = PUSHES.map(([a, b]) => ease(span(t, a, b)));
    const pushed = done.reduce((s, u) => s + u, 0);
    cards.forEach((cd) => {
      if (cd.j > 0 && pushed <= cd.j - 1) { hide(cd); return; }
      if (cd.j > 0 && pushed < cd.j) {
        drawCard(cd, slotX(SLOTS - 1), 0.5 + (1 - done[cd.j - 1]) * DROP, 0);
        return;
      }
      const slot = SLOTS - 1 - (pushed - cd.j);
      if (slot >= 0) { drawCard(cd, slotX(slot), 0.5, 0); return; }
      const out = span(t, ...PUSHES[SLOTS - 1]), lift = ease(span(out, 0, 0.45)), tip = ease(span(out, 0.45, 1));
      drawCard(cd, lerp(lerp(X0, -2, lift), -5, tip), lerp(lerp(0.5, WALL + 5, lift), 0.5, tip), 90 * tip);
    });
    const first = cards[0], isOut = span(span(t, ...PUSHES[SLOTS - 1]), 0.45, 1) > 0;
    const anchor = isOut ? backWall.g : cards[1].grp;
    if (first.grp.nextSibling !== anchor) g.insertBefore(first.grp, anchor);
  }

  bag.add(play(stage, { duration: 7600 }, draw));
  bag.add(() => svg.replaceChildren());
  return { set: () => {}, destroy: bag.dispose };
}

hairline({
  name: "laci",
  means: "New message cards push into a drawer until the first, bright card falls out over the back wall.",
  rules: [4, 5, 6, 9],
  range: [0, 1, 1],
  tour: [],
  mount,
});
