/**
 * Jendela: a browser window lying flat, its page still a wireframe of dashed
 * slots. The sections drop in one at a time, top to bottom: navigation, hero,
 * three cards, footer. The section landing holds the bright stroke, so the page
 * reads as parts with a job each, assembled in reading order.
 */
import { play, span, ease } from "./story.js";

const { Cam, fit, facing, mk, poly, prism, proj, put, ringAt, rings, rrect, seg, disposer, solid } = HL;

const W = 150, L = 106, BT = 3, PT = BT + 1, FH = 2.4, LIFT = 18;
const BAR = 15, DOTS = [9, 16, 23], DOT_R = 2.1;
const SECTIONS = [
  [11, 20, 139, 27],
  [11, 32, 139, 60],
  [11, 65, 51, 85],
  [55, 65, 95, 85],
  [99, 65, 139, 85],
  [11, 90, 139, 96],
];
const DROPS = [[0.04, 0.16], [0.18, 0.34], [0.38, 0.5], [0.52, 0.64], [0.66, 0.78], [0.8, 0.92]];

function mount({ stage, svg }) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.6);
  fit(C, [[0, 0, 0], [W, L, 0], [W, 0, 0], [0, L, 0], [0, 0, PT + LIFT], [W, L, PT + FH]], 200, 166);
  const P = proj(C), front = facing(C);
  const block = (x0, y0, x1, y1, z0, z1, r, b) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b);
    return prism(P, front, ring, inner, z0, z1);
  };

  const g = mk("g", {}, svg);
  put(solid(g), block(0, 0, W, L, 0, BT, 6, 1.6));
  put(solid(g), block(5, BAR, W - 5, L - 5, BT, PT, 2, 0.8));
  for (const x of DOTS) {
    put(solid(g), block(x - DOT_R, BAR / 2 - DOT_R, x + DOT_R, BAR / 2 + DOT_R, BT, PT + 0.6, DOT_R, 0.6));
  }
  mk("path", { d: poly(ringAt(P, rrect(32, 4.5, W - 10, BAR - 4.5, 3), BT)), class: "nf lo" }, g);
  mk("path", { d: seg(P(38, BAR / 2, BT), P(70, BAR / 2, BT)), class: "nf lo" }, g);

  const sections = SECTIONS.map(([x0, y0, x1, y1], i) => {
    const slot = mk("path", { d: poly(ringAt(P, rrect(x0, y0, x1, y1, 2), PT)), class: "nf lo dash" }, g);
    return { i, x0, y0, x1, y1, slot };
  });
  const pieces = sections.map((s) => ({ ...s, el: solid(g) }));

  function drawPiece(piece, u) {
    if (u <= 0) { put(piece.el, { sil: "", crease: "" }); return; }
    const dz = (1 - u) * LIFT;
    put(piece.el, block(piece.x0, piece.y0, piece.x1, piece.y1, PT + dz, PT + FH + dz, 2, 0.8));
  }

  function draw(t) {
    const started = DROPS.filter(([a]) => t >= a).length;
    pieces.forEach((piece) => {
      const u = ease(span(t, ...DROPS[piece.i]));
      drawPiece(piece, u);
      piece.slot.style.visibility = u >= 1 ? "hidden" : "";
      piece.el.sil.classList.toggle("hi", piece.i === started - 1);
    });
  }

  bag.add(play(stage, { duration: 6400 }, draw));
  bag.add(() => svg.replaceChildren());
  return { set: () => {}, destroy: bag.dispose };
}

hairline({
  name: "jendela",
  means: "A browser window's wireframe slots fill one at a time, navigation, hero, cards and footer, in reading order.",
  rules: [4, 5, 6, 9],
  range: [0, 1, 1],
  tour: [],
  mount,
});
