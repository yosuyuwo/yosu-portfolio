/**
 * Kemasan: a plain product box with three color chips on the ground in front
 * of it. The chips lift in turn as each is considered, the chosen one arcs up
 * onto the box, and a label in that color spreads over its two front faces.
 * The other chips dim; the label is the brand.
 */
import { play, span, ease, arc } from "./story.js";

const { Cam, fit, facing, lerp, mk, poly, prism, proj, ringAt, rings, rrect, disposer, put, solid } = HL;

const BOX = { x0: 50, y0: 0, x1: 86, y1: 36, h: 58 };
const LABEL = { mid: 30, half: 12, inset: 4, t: 1.4 };
const CHIP = 18, CHIP_T = 2, CHIP_Y = 58, CHIP_X = [18, 42, 66], PICK = 1, LIFT = 8, FLY = 30;

function mount({ stage, svg }) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.8);
  const reach = BOX.h + FLY;
  fit(C, [[CHIP_X[0], 0, 0], [BOX.x1 + LABEL.t, CHIP_Y + CHIP, 0], [BOX.x1 + LABEL.t, 0, 0], [CHIP_X[0], CHIP_Y + CHIP, 0], [BOX.x0, BOX.y0, BOX.h], [BOX.x0 + 18, BOX.y0 + 18, reach]], 200, 166);
  const P = proj(C), front = facing(C);
  const block = (x0, y0, x1, y1, z0, z1, r = 1.6, b = 0.9) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b);
    return prism(P, front, ring, inner, z0, z1);
  };

  const g = mk("g", {}, svg);
  put(solid(g), block(BOX.x0, BOX.y0, BOX.x1, BOX.y1, 0, BOX.h, 3, 1.2));
  const faces = [solid(g), solid(g)];
  const slot = mk("path", { class: "nf dash" }, g);
  const chips = CHIP_X.map((x, i) => ({ i, x, el: solid(g) }));

  const drawChip = (el, cx, cy, cz) => put(el, block(cx - CHIP / 2, cy - CHIP / 2, cx + CHIP / 2, cy + CHIP / 2, cz, cz + CHIP_T, 2, 0.8));
  const hide = (el) => put(el, { sil: "", crease: "" });

  function draw(t) {
    const fly = ease(span(t, 0.4, 0.62)), wrap = ease(span(t, 0.62, 0.82)), isDone = t >= 0.82;
    for (const chip of chips) {
      const cx = chip.x + CHIP / 2, cy = CHIP_Y + CHIP / 2;
      const lift = arc(span(t, 0.04 + chip.i * 0.1, 0.18 + chip.i * 0.1), LIFT);
      chip.el.sil.classList.toggle("lo", isDone && chip.i !== PICK);
      if (chip.i !== PICK) { drawChip(chip.el, cx, cy, lift); continue; }
      if (fly >= 1) { hide(chip.el); continue; }
      const tx = (BOX.x0 + BOX.x1) / 2, ty = BOX.y1 + 2;
      drawChip(chip.el, lerp(cx, tx, fly), lerp(cy, ty, fly), lift + lerp(0, LABEL.mid, fly) + arc(fly, FLY));
      chip.el.sil.classList.toggle("hi", t >= 0.34);
    }
    slot.setAttribute("d", t >= 0.4 ? poly(ringAt(P, rrect(CHIP_X[PICK], CHIP_Y, CHIP_X[PICK] + CHIP, CHIP_Y + CHIP, 2), 0)) : "");
    if (wrap <= 0) { faces.forEach(hide); return; }
    const half = lerp(1, LABEL.half, wrap), z0 = LABEL.mid - half, z1 = LABEL.mid + half, k = LABEL.inset;
    put(faces[0], block(BOX.x1, BOX.y0 + k, BOX.x1 + LABEL.t, BOX.y1 - k, z0, z1, 0.6, 0.4));
    put(faces[1], block(BOX.x0 + k, BOX.y1, BOX.x1 - k, BOX.y1 + LABEL.t, z0, z1, 0.6, 0.4));
    faces.forEach((face) => face.sil.classList.add("hi"));
  }

  bag.add(play(stage, { duration: 5600 }, draw));
  bag.add(() => svg.replaceChildren());
  return { set: () => {}, destroy: bag.dispose };
}

hairline({
  name: "kemasan",
  means: "Three color chips are weighed in turn; the chosen one flies onto a plain box and becomes its label.",
  rules: [4, 5, 6, 9],
  range: [0, 1, 1],
  tour: [],
  mount,
});
