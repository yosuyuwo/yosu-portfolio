/**
 * Syuting: a small film set, a backdrop flat behind a table with a product on
 * it, a lamp on a stand at the side and a camera on a pedestal in front.
 * The lamp switches on and its beam falls on the table as dashed guides, then
 * the camera dollies in toward the product. The lamp holds the bright stroke
 * while it comes on; the camera takes it as it moves and keeps it at rest.
 */
import { play, span, ease } from "./story.js";

const { Cam, fit, facing, mk, prism, proj, put, rings, seg, disposer, solid } = HL;

const BACK = [0, 110, 0, 3, 76], TABLE = [36, 74, 18, 40, 24], PRODUCT = [49, 61, 24, 34, 16];
const LAMP = { x: 122, y: 36, pole: 70, head: [112, 132, 26, 46, 70, 86] };
const CAM = { x: 56, y: 96 }, DOLLY = 24;
const ON = [0.08, 0.3], MOVE = [0.38, 0.86];

function mount({ stage, svg }) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.75);
  fit(C, [[0, 0, 0], [LAMP.x + 10, CAM.y + DOLLY + 12, 0], [LAMP.x + 10, 0, 0], [0, CAM.y + DOLLY + 12, 0], [0, 0, BACK[4]], [LAMP.x, LAMP.y, 86]], 200, 166);
  const P = proj(C), front = facing(C);
  const block = (x0, y0, x1, y1, z0, z1, r = 1.6, b = 0.8) => {
    const [ring, inner] = rings(x0, y0, x1, y1, r, b);
    return prism(P, front, ring, inner, z0, z1);
  };

  const g = mk("g", {}, svg);
  put(solid(g), block(BACK[0], BACK[2], BACK[1], BACK[3], 0, BACK[4], 1.4, 0.7));
  const beam = mk("path", { class: "nf lo dash" }, g);
  put(solid(g), block(TABLE[0], TABLE[2], TABLE[1], TABLE[3], 0, TABLE[4], 2, 1.2));
  put(solid(g), block(PRODUCT[0], PRODUCT[2], PRODUCT[1], PRODUCT[3], TABLE[4], TABLE[4] + PRODUCT[4]));

  const rig = Array.from({ length: 6 }, () => solid(g));
  const body = rig[5];

  const { x, y, pole, head } = LAMP;
  put(solid(g), block(x - 9, y - 9, x + 9, y + 9, 0, 3, 9, 1));
  put(solid(g), block(x - 1.5, y - 1.5, x + 1.5, y + 1.5, 3, pole, 1.5, 0.6));
  const lamp = solid(g);
  put(lamp, block(head[0], head[2], head[1], head[3], head[4], head[5], 3, 1.2));

  function drawCamera(dy) {
    const cx = CAM.x, cy = CAM.y + dy;
    put(rig[0], block(cx - 11, cy - 11, cx + 11, cy + 11, 0, 4, 11, 1.2));
    put(rig[1], block(cx - 2, cy - 2, cx + 2, cy + 2, 4, 46, 2, 0.8));
    put(rig[2], block(cx - 6, cy - 7, cx + 6, cy + 7, 46, 50, 2, 0.8));
    put(rig[3], block(cx - 7, cy - 40, cx + 7, cy - 33, 50, 66, 1.2, 0.6));
    put(rig[4], block(cx - 4.5, cy - 33, cx + 4.5, cy - 18, 53, 63, 4.5, 1));
    put(rig[5], block(cx - 6, cy - 18, cx + 6, cy + 8, 50, 68, 2, 1));
  }

  function drawBeam(isOn) {
    if (!isOn) { beam.setAttribute("d", ""); return; }
    const from = [P(head[0], head[2] + 4, head[5] - 3), P(head[0], head[3] - 4, head[4] + 3)];
    const to = [P(TABLE[1] - 2, TABLE[2] + 2, TABLE[4]), P(TABLE[0] + 2, TABLE[3] - 2, TABLE[4])];
    beam.setAttribute("d", seg(from[0], to[0]) + seg(from[1], to[1]));
  }

  let last = null;
  function draw(t) {
    const on = span(t, ...ON), move = ease(span(t, ...MOVE));
    drawBeam(on >= 1);
    const dy = (1 - move) * DOLLY;
    if (dy !== last) { drawCamera(dy); last = dy; }
    lamp.sil.classList.toggle("hi", t >= ON[0] && t < MOVE[0]);
    body.sil.classList.toggle("hi", t >= MOVE[0]);
  }

  bag.add(play(stage, { duration: 5600 }, draw));
  bag.add(() => svg.replaceChildren());
  return { set: () => {}, destroy: bag.dispose };
}

hairline({
  name: "syuting",
  means: "A small film set: the lamp comes on over the product table, then the camera on its pedestal dollies in.",
  rules: [4, 5, 6, 9],
  range: [0, 1, 1],
  tour: [],
  mount,
});
