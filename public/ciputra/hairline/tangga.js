/**
 * Tangga: five steps, one per step of the branding brief, pelanggan, pesaing,
 * inti merek, visual and pamer, rising toward the front, with a product box on
 * the first. The box climbs them one hop at a time; each tread lights when the
 * box lands on it and stays drawn once passed, so the stair fills in as the
 * brief is worked through.
 */
import { play, span, ease, arc } from "./story.js";

const { Cam, fit, facing, lerp, poly, prism, proj, ringAt, rings, rrect, mk, put, disposer, solid } = HL;

const STEPS = 5, SW = 28, D = 44, RISE = 15, CW = 16, CD = 18, CH = 14, HOP = 20;
const HOPS = [[0.08, 0.24], [0.31, 0.47], [0.54, 0.7], [0.77, 0.93]];
const top = (k) => RISE * (k + 1);

function mount({ stage, svg }) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.9);
  fit(C, [[0, 0, 0], [STEPS * SW, D, 0], [STEPS * SW, 0, 0], [0, D, 0], [0, 0, top(STEPS - 1) + CH + 18], [STEPS * SW, D, top(STEPS - 1)]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const steps = Array.from({ length: STEPS }, (_, k) => {
    const grp = mk("g", {}, g), x0 = k * SW, x1 = x0 + SW;
    const [ring, inner] = rings(x0, 0, x1, D, 1.8, 1);
    put(solid(grp), prism(P, front, ring, inner, 0, top(k)));
    const tread = mk("path", { d: poly(ringAt(P, rrect(x0 + 4, 5, x1 - 4, D - 5, 2), top(k))), class: "nf lo" }, grp);
    return { k, grp, tread };
  });

  const crateG = mk("g", {}, g), body = solid(crateG), lid = mk("path", { class: "nf" }, crateG);

  function draw(t) {
    const s = HOPS.reduce((sum, [a, b]) => sum + ease(span(t, a, b)), 0);
    const from = Math.min(Math.floor(s), STEPS - 1), f = s - from;
    const z = f === 0 ? top(from) : lerp(top(from), top(from + 1), f) + arc(f, HOP);
    const cx = s * SW + SW / 2, cy = D / 2;
    const [ring, inner] = rings(cx - CW / 2, cy - CD / 2, cx + CW / 2, cy + CD / 2, 1.6, 0.9);
    put(body, prism(P, front, ring, inner, z, z + CH));
    lid.setAttribute("d", poly(ringAt(P, rrect(cx - CW / 2 + 3, cy - CD / 2 + 3, cx + CW / 2 - 3, cy + CD / 2 - 3, 1.2), z + CH)));
    const after = steps.find((st) => top(st.k) > z + 1e-6);
    g.insertBefore(crateG, after ? after.grp : null);
    steps.forEach((st) => {
      st.tread.classList.toggle("hi", st.k === from && f === 0);
      st.tread.classList.toggle("lo", st.k > from);
    });
  }

  bag.add(play(stage, { duration: 5600 }, draw));
  bag.add(() => svg.replaceChildren());
  return { set: () => {}, destroy: bag.dispose };
}

hairline({
  name: "tangga",
  means: "A product box climbs five steps one hop at a time, each tread lighting as it lands.",
  rules: [4, 5, 6, 9],
  range: [0, 1, 1],
  tour: [],
  mount,
});
