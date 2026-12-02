/**
 * Cip: a computer chip with a brain hovering above it, seen from above. The
 * chip's die lights, three pulses rise from it into the brain one after
 * another, and each lights the next bands of folds across both hemispheres,
 * until the whole brain holds the bright stroke: the machine feeding the thinking.
 */
import { play, span, ease } from "./story.js";

const { Cam, fit, facing, flatDot, mk, open, place, prism, proj, put, rings, seg, disposer, solid } = HL;

const CHIP = { r: 24, h: 6, die: 12, dieH: 2 };
const PIN = { at: [-15, -5, 5, 15], half: 1.8, out: 6, z0: 1, z1: 3 };
const BRAIN = { a: 14, b: 30, gap: 15.5, z0: 58, z1: 63 };
const E1 = [Math.SQRT1_2, -Math.SQRT1_2], E2 = [Math.SQRT1_2, Math.SQRT1_2];
const ROWS = [-0.72, -0.43, -0.14, 0.14, 0.43, 0.72];
const RISERS = [-15.5, 0, 15.5];
const PULSES = [[0.1, 0.32], [0.28, 0.5], [0.46, 0.68]];
const DIE_ON = [0.02, 0.68], BRAIN_ON = 0.74;

const local = (u, v) => [E1[0] * u + E2[0] * v, E1[1] * u + E2[1] * v];

function hemiRing(cu, a, b, n = 72) {
  const out = [];
  for (let k = 0; k < n; k++) {
    const t = (k / n) * Math.PI * 2, gu = Math.cos(t) / a, gv = Math.sin(t) / b, len = Math.hypot(gu, gv);
    const [x, y] = local(cu + a * Math.cos(t), b * Math.sin(t));
    out.push({ u: x, v: y, nu: (E1[0] * gu + E2[0] * gv) / len, nv: (E1[1] * gu + E2[1] * gv) / len });
  }
  return out;
}

function fold(P, cu, s) {
  const half = BRAIN.a * Math.sqrt(1 - s * s) - 2.5, n = 28;
  return open(Array.from({ length: n + 1 }, (_, k) => {
    const u = cu - half + (2 * half * k) / n, v = s * BRAIN.b + 2.4 * Math.sin((k / n) * Math.PI * 5 + s * 4);
    const [x, y] = local(u, v);
    return P(x, y, BRAIN.z1);
  }));
}

function mount({ stage, svg }) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.7);
  const reach = CHIP.r + PIN.out;
  const hemis = [-BRAIN.gap, BRAIN.gap].map((cu) => ({ cu, ring: hemiRing(cu, BRAIN.a, BRAIN.b) }));
  fit(C, [[-reach, -reach, 0], [reach, reach, 0], [-reach, reach, 0], [reach, -reach, 0], ...hemis.flatMap(({ ring }) => ring.map((q) => [q.u, q.v, BRAIN.z1]))], 200, 160);
  const P = proj(C), front = facing(C);
  const block = (x0, y0, x1, y1, z0, z1, r, b) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b);
    return prism(P, front, ring, inner, z0, z1);
  };

  const g = mk("g", {}, svg);
  const pins = PIN.at.flatMap((o) => [
    { isFront: false, box: [-reach, o - PIN.half, -CHIP.r, o + PIN.half] },
    { isFront: false, box: [o - PIN.half, -reach, o + PIN.half, -CHIP.r] },
    { isFront: true, box: [CHIP.r, o - PIN.half, reach, o + PIN.half] },
    { isFront: true, box: [o - PIN.half, CHIP.r, o + PIN.half, reach] },
  ]);
  const drawPins = (isFront) => pins.filter((p) => p.isFront === isFront).forEach(({ box: [x0, y0, x1, y1] }) => {
    put(solid(g), block(x0, y0, x1, y1, PIN.z0, PIN.z1, 0.6, 0.3));
  });
  drawPins(false);
  put(solid(g), block(-CHIP.r, -CHIP.r, CHIP.r, CHIP.r, 0, CHIP.h, 3, 1.4));
  const die = solid(g);
  put(die, block(-CHIP.die, -CHIP.die, CHIP.die, CHIP.die, CHIP.h, CHIP.h + CHIP.dieH, 2, 0.8));
  drawPins(true);

  const base = CHIP.h + CHIP.dieH;
  const risers = RISERS.map((u) => {
    const [x, y] = local(u, 0);
    const line = mk("path", { d: seg(P(x, y, base), P(x, y, BRAIN.z0)), class: "nf lo dash" }, g);
    return { x, y, line, dot: flatDot(g, C, 1.6, "dot") };
  });

  const brain = hemis.map(({ cu, ring }) => {
    const el = solid(g);
    put(el, prism(P, front, ring, null, BRAIN.z0, BRAIN.z1));
    const folds = ROWS.map((s) => mk("path", { d: fold(P, cu, s), class: "nf lo" }, el.g));
    return { el, folds };
  });

  function draw(t) {
    die.sil.classList.toggle("hi", t >= DIE_ON[0] && t < DIE_ON[1]);
    risers.forEach((riser, i) => {
      const [a, b] = PULSES[i], isMoving = t >= a && t < b;
      riser.line.classList.toggle("hi", isMoving);
      riser.line.classList.toggle("lo", !isMoving);
      riser.dot.style.visibility = isMoving ? "" : "hidden";
      const z = base + (BRAIN.z0 - base) * ease(span(t, a, b));
      place(riser.dot, P(riser.x, riser.y, z));
      brain.forEach(({ folds }) => folds.slice(i * 2, i * 2 + 2).forEach((f) => {
        f.classList.toggle("hi", t >= b);
        f.classList.toggle("lo", t < b);
      }));
    });
    brain.forEach(({ el }) => el.sil.classList.toggle("hi", t >= BRAIN_ON));
  }

  bag.add(play(stage, { duration: 6400 }, draw));
  bag.add(() => svg.replaceChildren());
  return { set: () => {}, destroy: bag.dispose };
}

hairline({
  name: "cip",
  means: "Three pulses rise from a chip into the brain above it, each lighting the next bands of its folds.",
  rules: [4, 5, 6, 9],
  range: [0, 1, 1],
  tour: [],
  mount,
});
