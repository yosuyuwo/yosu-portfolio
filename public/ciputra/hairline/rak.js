/**
 * Rak: a shop shelf abroad, three boards of competitors' boxes and one empty
 * slot on the middle board. A wave runs through the boxes, each pulled forward
 * and put back, as they are checked one by one; then a new box slides in from
 * the front and takes the empty slot. The slot is bright until it is filled.
 */
import { play, span, ease, arc } from "./story.js";

const { Cam, fit, facing, poly, prism, proj, ringAt, rings, rrect, mk, put, disposer, solid } = HL;

const W = 128, D = 34, SIDE = 4, BOARD = 3, LEVEL = 38, PULL = 12, ENTER = 42;
const COLS = 4, MINE = [22, 24];
const SIZES = [
  [[22, 26], [18, 20], [24, 30], [20, 16]],
  [[20, 22], [24, 28], null, [18, 24]],
  [[24, 18], [18, 26], [22, 22], [20, 28]],
];

function mount({ stage, svg }) {
  const bag = disposer();
  const H = 3 * LEVEL + BOARD;
  const C = Cam(45, 0.5, 1.5);
  fit(C, [[-SIDE, 0, 0], [W + SIDE, D + ENTER, 0], [W + SIDE, 0, 0], [-SIDE, D + ENTER, 0], [-SIDE, 0, H], [W + SIDE, 0, H]], 200, 166);
  const P = proj(C), front = facing(C);
  const block = (x0, y0, x1, y1, z0, z1, r = 1.6) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, 0.9);
    return prism(P, front, ring, inner, z0, z1);
  };

  const g = mk("g", {}, svg);
  put(solid(g), block(-SIDE, -3, W + SIDE, 0, 0, H));
  put(solid(g), block(-SIDE, 0, 0, D, 0, H));

  const pitch = W / COLS, boxes = [];
  let gap = null;
  for (let level = 0; level < 3; level++) {
    const z = level * LEVEL;
    put(solid(g), block(0, 0, W, D, z, z + BOARD));
    for (let col = 0; col < COLS; col++) {
      const size = SIZES[level][col], cx = (col + 0.5) * pitch, top = z + BOARD;
      if (!size) {
        const slot = mk("path", { d: poly(ringAt(P, rrect(cx - 11, 6, cx + 11, D - 4, 2), top)), class: "nf hi" }, g);
        gap = { cx, top, slot, el: solid(g) };
        continue;
      }
      const at = 0.04 + col * 0.07 + level * 0.025;
      boxes.push({ w: size[0], h: size[1], cx, top, at, el: solid(g) });
    }
  }
  put(solid(g), block(W, 0, W + SIDE, D, 0, H));

  const drawBox = (el, cx, top, w, h, dy) => put(el, block(cx - w / 2, 5 + dy, cx + w / 2, D - 5 + dy, top, top + h));

  function draw(t) {
    for (const b of boxes) drawBox(b.el, b.cx, b.top, b.w, b.h, arc(span(t, b.at, b.at + 0.16), PULL));
    const slide = ease(span(t, 0.6, 0.86));
    if (t < 0.6) put(gap.el, { sil: "", crease: "" });
    else drawBox(gap.el, gap.cx, gap.top, MINE[0], MINE[1], (1 - slide) * ENTER);
    const isFilled = slide >= 1;
    gap.slot.classList.toggle("hi", !isFilled);
    gap.slot.classList.toggle("lo", isFilled);
    gap.el.sil.classList.toggle("hi", t >= 0.6);
  }

  bag.add(play(stage, { duration: 6000 }, draw));
  bag.add(() => svg.replaceChildren());
  return { set: () => {}, destroy: bag.dispose };
}

hairline({
  name: "rak",
  means: "A wave checks each competitor's box on a shop shelf, then a new box slides into the one empty slot.",
  rules: [2, 4, 6, 9],
  range: [0, 1, 1],
  tour: [],
  mount,
});
