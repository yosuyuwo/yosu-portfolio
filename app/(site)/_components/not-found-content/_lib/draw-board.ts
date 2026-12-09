import { parseCellKey, type Board, type Cell, type Grid } from "./snake"

const CELL = 20
const GAP = 1
const PITCH = CELL + GAP
const MIN_CELLS = 8
// the game sits faint behind the copy; only the food reads clearly so there's something to chase
const GRID_ALPHA = 0.02
const BLOCK_ALPHA = 0.06
const SNAKE_ALPHA = 0.15
const FOOD_ALPHA = 0.7
const SQUIRCLE_EXPONENT = 4
const SQUIRCLE_POINTS = 48

export interface Surface {
  ctx: CanvasRenderingContext2D
  width: number
  height: number
}

interface Palette {
  ink: string
  brand: string
  crash: string
}

// a superellipse, the same family as the CSS `squircle` corners on the page
function squirclePath(size: number): Path2D {
  const path = new Path2D()
  const r = size / 2
  const power = 2 / SQUIRCLE_EXPONENT
  for (let i = 0; i < SQUIRCLE_POINTS; i++) {
    const t = (i / SQUIRCLE_POINTS) * Math.PI * 2
    const cos = Math.cos(t)
    const sin = Math.sin(t)
    const x = r + r * Math.sign(cos) * Math.abs(cos) ** power
    const y = r + r * Math.sign(sin) * Math.abs(sin) ** power
    if (i === 0) path.moveTo(x, y)
    else path.lineTo(x, y)
  }
  path.closePath()
  return path
}

const CELL_PATH = typeof Path2D === "undefined" ? null : squirclePath(CELL)

export function gridFor(width: number, height: number): Grid {
  return {
    cols: Math.max(MIN_CELLS, Math.floor((width + GAP) / PITCH)),
    rows: Math.max(MIN_CELLS, Math.floor((height + GAP) / PITCH)),
  }
}

// canvas can't read CSS variables, so take the theme's tokens off the element each frame
export function readPalette(el: Element): Palette {
  const style = getComputedStyle(el)
  return {
    ink: style.getPropertyValue("--foreground").trim(),
    brand: style.getPropertyValue("--brand").trim(),
    crash: style.getPropertyValue("--destructive").trim(),
  }
}

export function drawBoard(
  { ctx, width, height }: Surface,
  board: Board,
  palette: Palette,
  crashFade: number
): void {
  if (!CELL_PATH) return
  const path = CELL_PATH
  const { cols, rows } = board.grid
  const ox = Math.floor((width - cols * PITCH + GAP) / 2)
  const oy = Math.floor((height - rows * PITCH + GAP) / 2)
  const fill = ([x, y]: Cell) => {
    const px = ox + x * PITCH
    const py = oy + y * PITCH
    ctx.translate(px, py)
    ctx.fill(path)
    ctx.translate(-px, -py)
  }

  ctx.clearRect(0, 0, width, height)
  ctx.fillStyle = palette.ink

  ctx.globalAlpha = GRID_ALPHA
  for (let x = 0; x < cols; x++) for (let y = 0; y < rows; y++) fill([x, y])

  ctx.globalAlpha = BLOCK_ALPHA
  for (const key of board.blocks) fill(parseCellKey(key))

  ctx.globalAlpha = FOOD_ALPHA
  ctx.fillStyle = palette.brand
  fill(board.food)

  ctx.globalAlpha = SNAKE_ALPHA * (1 - crashFade)
  ctx.fillStyle = palette.ink
  board.snake.forEach(fill)
  if (crashFade > 0) {
    ctx.globalAlpha = SNAKE_ALPHA * crashFade
    ctx.fillStyle = palette.crash
    board.snake.forEach(fill)
  }
  ctx.globalAlpha = 1
}
