import { RIPPLE_SLOTS } from "./ripples"

export const DITHER_FRAGMENT = `
precision highp float;
uniform vec2 uRes;
uniform float uCell;
uniform vec2 uGrid;
uniform float uDpr;
uniform vec2 uPortraitY;
uniform float uTextTone;
uniform float uReveal;
uniform float uIsLightInk;
uniform vec3 uRipples[${RIPPLE_SLOTS}];
uniform vec3 uInk;
uniform vec3 uBrand;
uniform sampler2D uStage;
uniform sampler2D uField;

const float PUSH_PX = 46.0;
const float SCATTER_PX = 15.0;
const float RIPPLE_PX = 20.0;
const float RIPPLE_REACH = 620.0;
const float RIPPLE_WIDTH = 46.0;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float bayer2(vec2 a) { a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }

void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 cell = floor(px / uCell);
  vec2 center = (cell + 0.5) * uCell;
  float grain = hash(cell);

  // each dot picks its own distance, so a drag pulls the picture apart into grain instead of sliding it
  vec3 field = texture2D(uField, center / uRes).rgb;
  vec2 push = (field.rg * 255.0 - 128.0) / 127.0;
  vec2 jitter = vec2(hash(cell + 17.0), hash(cell + 43.0)) - 0.5;
  vec2 shift = push * PUSH_PX * (0.35 + grain * 0.9);
  shift += jitter * 2.0 * SCATTER_PX * smoothstep(0.15, 1.0, field.b);
  float lit = field.b;

  // each ripple: origin in css px, then 0..1 progress
  for (int i = 0; i < ${RIPPLE_SLOTS}; i++) {
    vec3 ripple = uRipples[i];
    if (ripple.z <= 0.0) continue;
    vec2 away = center / uDpr - ripple.xy;
    float span = length(away);
    float offset = (span - ripple.z * RIPPLE_REACH) / RIPPLE_WIDTH;
    float ring = exp(-offset * offset) * (1.0 - ripple.z);
    shift += away / max(span, 1.0) * ring * RIPPLE_PX * (0.5 + grain);
    lit += ring * 1.3;
  }
  lit = clamp(lit, 0.0, 1.0);

  vec2 source = cell - floor(shift * uDpr / uCell + 0.5);
  vec2 uv = (source + 0.5) / uGrid;
  float isInside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
  vec4 stage = texture2D(uStage, uv) * isInside;
  float person = step(0.5, stage.g);
  float border = step(0.5, stage.b) * (1.0 - person);
  float text = stage.a;

  float tone = smoothstep(0.05, 0.95, mix(1.0 - stage.r, stage.r, uIsLightInk));
  // the lift fills the light half of the face with dots without closing up the darks
  float onPale = 0.07 + 0.89 * pow(tone, 0.74);
  // on black, dark hair would vanish into the page, so its shadows get their own lift and only skin runs bright
  float onBlack = 0.07 + 0.2 * smoothstep(0.0, 0.22, stage.r) + 0.7 * pow(tone, 2.3);
  float density = mix(onPale, onBlack, uIsLightInk) * person;
  density = max(density, border * 0.85);
  density *= 1.0 - smoothstep(0.58, 0.97, (source.y - uPortraitY.x) / uPortraitY.y);
  density *= 1.0 + lit * 0.35;

  // letters sit in front: they clear the portrait behind them and lay down their own even tone
  float letter = text * mix(uTextTone, 0.9, lit);
  density = min(1.0, density * (1.0 - smoothstep(0.0, 0.5, text)) + letter);

  // dots switch on in a scattered sweep from the bottom up
  density *= step(grain * 0.45 + (1.0 - uv.y) * 0.55, uReveal * 1.001);

  float mark = step(bayer8(cell) + 0.008, density);
  float isText = step(0.004, text);
  float isBorder = border * (1.0 - isText);
  vec3 color = mix(uInk, uBrand, max(isBorder, lit));
  float rest = mix(mix(0.36, 0.88, uIsLightInk), 0.36, isText);
  float alpha = mark * mix(mix(rest, 0.6, isBorder), 0.95, lit);
  gl_FragColor = vec4(color * alpha, alpha);
}
`
