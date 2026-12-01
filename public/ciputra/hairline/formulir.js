/**
 * Formulir: a prompt as a clipboard form of four fields, Peran, Konteks, Tugas
 * and Format. The answers type themselves in but skip Konteks, and the AI's
 * reply drops in beside it: four even, dim lines, a generic answer. Then
 * Konteks is filled and the reply rewrites itself into lines of their own
 * lengths. The empty field is bright while it is missing; the reply is at the end.
 */
import { play, span, ease } from "./story.js";

const { Cam, facing, fit, lerp, mk, poly, prism, proj, put, ringAt, rings, rrect, seg, disposer, solid } = HL;

const FILL = [0.62, 0.78, 0.9, 0.48];
const TYPE_AT = [[0.04, 0.14], [0.58, 0.7], [0.16, 0.26], [0.28, 0.38]];
const W = 92, L = 124, BT = 3, PT = BT + 1, FH = 2.4;
const ROW0 = 30, RS = 22, RH = 11, FX0 = 30, FX1 = W - 12;
const CARD = { x0: 106, x1: 166, y0: 34, y1: 112, z: 3 };
const GENERIC = [0.5, 0.5, 0.5, 0.5], SPECIFIC = [0.92, 0.64, 0.84, 0.36];

function mount({ stage, svg }) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.6);
  fit(C, [[0, -6, 0], [CARD.x1, L, 0], [CARD.x1, CARD.y0, 0], [0, L, 0], [0, 0, 14], [CARD.x1, CARD.y0, 24]], 200, 166);
  const P = proj(C), front = facing(C);
  const block = (x0, y0, x1, y1, z0, z1, r, b) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b);
    return prism(P, front, ring, inner, z0, z1);
  };

  const g = mk("g", {}, svg);
  put(solid(g), block(0, 0, W, L, 0, BT, 6, 1.6));
  put(solid(g), block(6, 12, W - 6, L - 6, BT, PT, 2, 0.8));
  put(solid(g), block(W / 2 - 18, -5, W / 2 + 18, 14, BT, BT + 6, 4, 1.2));

  const rows = FILL.map((fill, i) => {
    const y0 = ROW0 + i * RS, y1 = y0 + RH;
    const slot = mk("path", { d: poly(ringAt(P, rrect(FX0, y0, FX1, y1, 2.5), PT)), class: "nf lo" }, g);
    mk("path", { d: seg(P(13, y0 + RH / 2, PT), P(FX0 - 6, y0 + RH / 2, PT)), class: "nf" }, g);
    return { i, y0, y1, fill, slot, el: solid(g) };
  });

  const card = solid(g);
  const lines = SPECIFIC.map(() => mk("path", { class: "nf lo" }, card.g));

  function drawRow(row, u) {
    if (u < 0.02) { put(row.el, { sil: "", crease: "" }); return; }
    const x1 = FX0 + 1.5 + (FX1 - FX0 - 3) * row.fill * u;
    put(row.el, block(FX0 + 1.5, row.y0 + 1.5, x1, row.y1 - 1.5, PT, PT + FH, 2, 0.8));
  }

  function drawCard(drop, rewrite) {
    if (drop <= 0) {
      put(card, { sil: "", crease: "" });
      lines.forEach((ln) => ln.setAttribute("d", ""));
      return;
    }
    const dz = (1 - drop) * 22, dx = (1 - drop) * 10, z = CARD.z + dz;
    put(card, block(CARD.x0 + dx, CARD.y0, CARD.x1 + dx, CARD.y1, dz, z, 3, 1));
    lines.forEach((ln, i) => {
      const w = lerp(GENERIC[i], SPECIFIC[i], rewrite), y = CARD.y0 + 12 + i * 16, x0 = CARD.x0 + 8 + dx;
      ln.setAttribute("d", poly(ringAt(P, rrect(x0, y, x0 + (CARD.x1 - CARD.x0 - 16) * w, y + 6, 1.5), z)));
      ln.classList.toggle("lo", rewrite < 0.5);
    });
  }

  function draw(t) {
    rows.forEach((row) => drawRow(row, ease(span(t, ...TYPE_AT[row.i]))));
    const konteks = rows[1], isMissing = t < TYPE_AT[1][0], isTyping = !isMissing && t < 0.74;
    konteks.slot.classList.toggle("hi", isMissing);
    konteks.slot.classList.toggle("lo", !isMissing);
    konteks.el.sil.classList.toggle("hi", isTyping);
    const rewrite = ease(span(t, 0.74, 0.9));
    drawCard(ease(span(t, 0.42, 0.54)), rewrite);
    card.sil.classList.toggle("hi", t >= 0.74);
  }

  bag.add(play(stage, { duration: 7000 }, draw));
  bag.add(() => svg.replaceChildren());
  return { set: () => {}, destroy: bag.dispose };
}

hairline({
  name: "formulir",
  means: "A prompt form fills itself but skips Konteks, the reply comes back generic, and rewrites itself once Konteks is filled.",
  rules: [4, 5, 6, 9],
  range: [0, 1, 1],
  tour: [],
  mount,
});
