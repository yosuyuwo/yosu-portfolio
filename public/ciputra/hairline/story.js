const { clamp, register, reducedMotion } = HL;

export const span = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
export const ease = (u) => u * u * (3 - 2 * u);
export const arc = (u, h) => Math.sin(Math.PI * u) * h;

const FADE = 450;

export function play(stage, { delay = 500, duration, hold = 2400 }, draw) {
  let last = -1;
  const frame = (t) => {
    if (t === last) return;
    last = t;
    draw(t);
  };
  if (stage.dataset.t) {
    frame(Number(stage.dataset.t));
    return () => {};
  }
  let t0 = null;
  const loop = register(stage, (dt, now) => {
    if (reducedMotion()) { stage.style.opacity = ""; frame(1); return false; }
    if (t0 === null) {
      stage.style.opacity = "0";
      frame(0);
      if (!dt) return true;
      t0 = now;
    }
    const cycle = delay + duration + hold, elapsed = (now - t0) % cycle;
    stage.style.opacity = String(ease(Math.min(clamp(elapsed / FADE, 0, 1), clamp((cycle - elapsed) / FADE, 0, 1))));
    frame(clamp((elapsed - delay) / duration, 0, 1));
    return true;
  });
  return () => { loop.unregister(); stage.style.opacity = ""; };
}
