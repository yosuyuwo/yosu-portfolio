export type Cell = readonly [number, number]
export type Turn = "left" | "right"

export interface Grid {
  cols: number
  rows: number
}

export interface Board {
  grid: Grid
  snake: readonly Cell[]
  dir: Cell
  food: Cell
  blocks: ReadonlySet<string>
}

export type Outcome = "moved" | "ate" | "crashed"

type Random = () => number

const START_LENGTH = 4
const START_X = 6
const MAX_WALL = 4
const LANE_HALF_HEIGHT = 1
const FOOD_TRIES = 500
const SCATTER_TRIES_PER_BLOCK = 20
const RIGHT: Cell = [1, 0]

export const TURN_KEYS: Readonly<Record<string, Turn>> = {
  a: "left",
  arrowleft: "left",
  d: "right",
  arrowright: "right",
}

const wrap = (v: number, n: number) => ((v % n) + n) % n
const cellKey = ([x, y]: Cell) => `${x},${y}`
const sameCell = (a: Cell, b: Cell) => a[0] === b[0] && a[1] === b[1]
const laneRow = (grid: Grid) => Math.floor(grid.rows / 2)

// the lane is the obstacle-free band the snake cruises along until the visitor takes over
export function isInLane(grid: Grid, y: number): boolean {
  return Math.abs(y - laneRow(grid)) <= LANE_HALF_HEIGHT
}

// y grows downward on screen, so a left turn maps (dx, dy) to (dy, -dx)
export function turn(dir: Cell, side: Turn): Cell {
  // `0 - n` instead of `-n` so turning never yields -0, which fails deep equality
  return side === "left" ? [dir[1], 0 - dir[0]] : [0 - dir[1], dir[0]]
}

export function parseCellKey(key: string): Cell {
  const [x, y] = key.split(",").map(Number)
  return [x, y]
}

function onSnake(snake: readonly Cell[], cell: Cell, skipTail: boolean) {
  const end = skipTail ? snake.length - 1 : snake.length
  return snake.slice(0, end).some((part) => sameCell(part, cell))
}

function isBlocked(board: Board, cell: Cell): boolean {
  return board.blocks.has(cellKey(cell)) || onSnake(board.snake, cell, true)
}

function placeFood(
  grid: Grid,
  snake: readonly Cell[],
  blocks: ReadonlySet<string>,
  random: Random
): Cell {
  let cell: Cell = [0, 0]
  for (let tries = 0; tries < FOOD_TRIES; tries++) {
    cell = [Math.floor(random() * grid.cols), Math.floor(random() * grid.rows)]
    const isFree =
      !blocks.has(cellKey(cell)) &&
      !onSnake(snake, cell, false) &&
      !isInLane(grid, cell[1])
    if (isFree) return cell
  }
  return cell
}

function scatterBlocks(
  grid: Grid,
  density: number,
  random: Random
): ReadonlySet<string> {
  const blocks = new Set<string>()
  const target = Math.round(grid.cols * grid.rows * density)

  for (
    let tries = 0;
    blocks.size < target && tries < target * SCATTER_TRIES_PER_BLOCK;
    tries++
  ) {
    const x = Math.floor(random() * grid.cols)
    const y = Math.floor(random() * grid.rows)
    const isHorizontal = random() < 0.5
    const length = 1 + Math.floor(random() * MAX_WALL)
    for (let i = 0; i < length; i++) {
      const cell: Cell = isHorizontal
        ? [wrap(x + i, grid.cols), y]
        : [x, wrap(y + i, grid.rows)]
      if (!isInLane(grid, cell[1])) blocks.add(cellKey(cell))
    }
  }
  return blocks
}

export function createBoard(
  grid: Grid,
  density: number,
  random: Random = Math.random
): Board {
  const y = laneRow(grid)
  const x = Math.min(START_X, grid.cols - 1)
  const snake = Array.from({ length: START_LENGTH }, (_, i): Cell => [
    wrap(x - i, grid.cols),
    y,
  ])
  const blocks = scatterBlocks(grid, density, random)
  return {
    grid,
    snake,
    dir: RIGHT,
    blocks,
    food: placeFood(grid, snake, blocks, random),
  }
}

export function refitBoard(
  board: Board,
  grid: Grid,
  random: Random = Math.random
): Board {
  const snake = board.snake.map(([x, y]): Cell => [
    wrap(x, grid.cols),
    wrap(y, grid.rows),
  ])
  const snakeKeys = new Set(snake.map(cellKey))
  const blocks = new Set(
    [...board.blocks].filter((key) => {
      const [x, y] = parseCellKey(key)
      return x < grid.cols && y < grid.rows && !snakeKeys.has(key)
    })
  )
  const isFoodInside = board.food[0] < grid.cols && board.food[1] < grid.rows
  const food = isFoodInside
    ? board.food
    : placeFood(grid, snake, blocks, random)
  return { ...board, grid, snake, blocks, food }
}

export function step(
  board: Board,
  dir: Cell,
  random: Random = Math.random
): { board: Board; outcome: Outcome } {
  const [hx, hy] = board.snake[0]
  const head: Cell = [
    wrap(hx + dir[0], board.grid.cols),
    wrap(hy + dir[1], board.grid.rows),
  ]
  if (isBlocked(board, head)) return { board, outcome: "crashed" }

  const hasEaten = sameCell(head, board.food)
  const snake = hasEaten
    ? [head, ...board.snake]
    : [head, ...board.snake.slice(0, -1)]
  const food = hasEaten
    ? placeFood(board.grid, snake, board.blocks, random)
    : board.food
  return {
    board: { ...board, snake, dir, food },
    outcome: hasEaten ? "ate" : "moved",
  }
}
