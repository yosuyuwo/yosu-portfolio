/**
 * Mixer: a small mixing desk with four faders, one per habit of AI fluency,
 * delegation, description, discernment and diligence. The faders start pulled
 * down and are set one at a time into an uneven mix; the one being moved holds
 * the bright stroke, so the desk reads as a skill you tune, not a switch.
 */
import { play, span, ease } from "./story.js";

const { Cam, fit, facing, lerp, poly, prism, proj, ringAt, rings, rrect, seg, mk, put, disposer, solid } = HL;

const DESK = { x0: 0, y0: 0, x1: 124, y1: 78, h: 12 };
const BRIDGE = { y1: 16, h: 26 };
const LANE_X = [22, 49, 76, 103], LANE = { y0: 26, y1: 70, w: 3 };
const CAP = { w: 16, d: 8, h: 7 }, KNOB = { y: 9.5, r: 3.6, h: 3 };
const FROM = 0.06, MIX = [0.78, 0.42, 0.92, 0.6];
const MOVES = [[0.06, 0.24], [0.28, 0.46], [0.5, 0.68], [0.72, 0.9]];

function mount({ stage, svg }) {
  const bag = disposer();
  const C = Cam(45, 0.5, 2.1);
  fit(C, [[DESK.x0, DESK.y0, 0], [DESK.x1, DESK.y1, 0], [DESK.x1, DESK.y0, 0], [DESK.x0, DESK.y1, 0], [DESK.x0, DESK.y0, BRIDGE.h + KNOB.h], [DESK.x1, DESK.y1, DESK.h + CAP.h]], 200, 166);
  const P = proj(C), front = facing(C);
  const block = (x0, y0, x1, y1, z0, z1, r, b) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b);
    return prism(P, front, ring, inner, z0, z1);
  };

  const g = mk("g", {}, svg);
  put(solid(g), block(DESK.x0, DESK.y0, DESK.x1, DESK.y1, 0, DESK.h, 4, 1.6));
  put(solid(g), block(DESK.x0 + 3, DESK.y0 + 3, DESK.x1 - 3, BRIDGE.y1, DESK.h, BRIDGE.h, 3, 1.2));
  for (const x of LANE_X) {
    put(solid(g), block(x - KNOB.r, KNOB.y - KNOB.r, x + KNOB.r, KNOB.y + KNOB.r, BRIDGE.h, BRIDGE.h + KNOB.h, KNOB.r, 0.8));
  }
  for (const x of LANE_X) {
    mk("path", { d: poly(ringAt(P, rrect(x - LANE.w / 2, LANE.y0, x + LANE.w / 2, LANE.y1, LANE.w / 2), DESK.h)), class: "nf lo" }, g);
  }

  const caps = LANE_X.map((x, i) => {
    const el = solid(g);
    return { i, x, el, grip: mk("path", { class: "nf" }, el.g) };
  });
  const yOf = (u) => lerp(LANE.y1 - CAP.d / 2, LANE.y0 + CAP.d / 2, u);

  function draw(t) {
    const moving = MOVES.findIndex(([a, b]) => t >= a && t < b);
    const lit = moving >= 0 ? moving : Math.max(0, MOVES.filter(([a]) => t >= a).length - 1);
    for (const cap of caps) {
      const [a, b] = MOVES[cap.i];
      const u = lerp(FROM, MIX[cap.i], ease(span(t, a, b)));
      const cy = yOf(u);
      cap.cy = cy;
      put(cap.el, block(cap.x - CAP.w / 2, cy - CAP.d / 2, cap.x + CAP.w / 2, cy + CAP.d / 2, DESK.h, DESK.h + CAP.h, 1.6, 0.9));
      const top = DESK.h + CAP.h, half = CAP.w / 2 - 3;
      cap.grip.setAttribute("d", seg(P(cap.x - half, cy, top), P(cap.x + half, cy, top)));
      cap.el.sil.classList.toggle("hi", cap.i === lit);
    }
    [...caps].sort((p, q) => p.x + p.cy - (q.x + q.cy)).forEach((cap) => g.appendChild(cap.el.g));
  }

  bag.add(play(stage, { duration: 5600 }, draw));
  bag.add(() => svg.replaceChildren());
  return { set: () => {}, destroy: bag.dispose };
}

hairline({
  name: "mixer",
  means: "A mixing desk's four faders, one per habit of AI fluency, are set one at a time into an uneven mix.",
  rules: [4, 5, 6, 9],
  range: [0, 1, 1],
  tour: [],
  mount,
});
