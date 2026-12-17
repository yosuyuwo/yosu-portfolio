// PROTOTYPE: the dress wall drawn in one pass: rising columns from a photo atlas, a spotlight on the dress under the pointer, and a sway that bends the wall, frames and gaps included, round the pointer.

import { COLUMN_COUNT, PER_COLUMN, PRODUCT_COUNT } from "./gaiana-wall"

export const ATLAS_COLS = 6
export const ATLAS_ROWS = Math.ceil(PRODUCT_COUNT / ATLAS_COLS)

export const WALL_FRAGMENT = `
precision highp float;

uniform vec2 uRes;
uniform float uDpr;
uniform sampler2D uAtlas;
uniform vec2 uAtlasTexel;
uniform float uCols;
uniform float uMargin;
uniform float uGap;
uniform float uColW;
uniform float uCellH;
uniform float uOffsets[${COLUMN_COUNT}];
uniform float uReveal[${COLUMN_COUNT}];
uniform vec2 uPointer;
uniform float uFocus;
uniform float uSway;
uniform float uTime;
uniform vec3 uSurface;

const float PER = ${PER_COLUMN.toFixed(1)};
const float COLUMNS = ${COLUMN_COUNT.toFixed(1)};
const float PRODUCTS = ${PRODUCT_COUNT.toFixed(1)};
const vec2 ATLAS = vec2(${ATLAS_COLS.toFixed(1)}, ${ATLAS_ROWS.toFixed(1)});
const float LIFT = 0.05;
const float SWAY_PX = 7.0;
const float RISE_PX = 140.0;
const float SWAY_REACH_PX = 220.0;

// uniform arrays only take loop indices in GLSL ES 1.0
float offsetFor(float column) {
  float offset = 0.0;
  for (int i = 0; i < ${COLUMN_COUNT}; i++) {
    if (float(i) == column) offset = uOffsets[i];
  }
  return offset;
}

float revealFor(float column) {
  float reveal = 1.0;
  for (int i = 0; i < ${COLUMN_COUNT}; i++) {
    if (float(i) == column) reveal = uReveal[i];
  }
  return reveal;
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  // bend the point before finding its column, so the grid itself sways like fabric brushed by the pointer
  vec2 fromPointer = (px - uPointer) / SWAY_REACH_PX;
  float near = exp(-dot(fromPointer, fromPointer));
  px.x += sin(px.y * 0.011 + px.x * 0.004 - uTime * 2.2) * SWAY_PX * uSway * near;
  float pitchX = uColW + uGap;
  float column = floor((px.x - uMargin) / pitchX);
  float inX = px.x - uMargin - column * pitchX;
  if (column < 0.0 || column >= uCols || inX > uColW) {
    gl_FragColor = vec4(uSurface, 1.0);
    return;
  }

  float pitchY = uCellH + uGap;
  float reveal = revealFor(column);
  // an entering column sits lower and rises into place as it fades up from the surface
  float offset = offsetFor(column) - (1.0 - reveal) * RISE_PX;
  float shifted = px.y + offset;
  float row = floor(shifted / pitchY);
  float inY = shifted - row * pitchY;
  if (inY > uCellH) {
    gl_FragColor = vec4(uSurface, 1.0);
    return;
  }

  vec2 center = vec2(uMargin + column * pitchX + uColW * 0.5, row * pitchY - offset + uCellH * 0.5);
  vec2 reach = (center - uPointer) / vec2(uColW, uCellH);
  float lit = uFocus * (1.0 - smoothstep(0.6, 1.0, length(reach)));

  vec2 uv = vec2(inX / uColW, inY / uCellH);
  uv = (uv - 0.5) / (1.0 + LIFT * lit) + 0.5;

  float index = mod(column + mod(row, PER) * COLUMNS, PRODUCTS);
  vec2 tile = vec2(mod(index, ATLAS.x), floor(index / ATLAS.x));
  vec2 inTile = clamp(uv, uAtlasTexel * ATLAS, 1.0 - uAtlasTexel * ATLAS);
  vec3 colour = texture2D(uAtlas, (tile + inTile) / ATLAS).rgb;

  float grey = dot(colour, vec3(0.299, 0.587, 0.114));
  vec3 muted = mix(mix(colour, vec3(grey), 0.85), uSurface, 0.5);
  gl_FragColor = vec4(mix(uSurface, mix(colour, muted, uFocus - lit), reveal), 1.0);
}
`
