export type Direction = 0 | 1 | 2 | 3; // 0=North 1=East 2=South 3=West

export const turnRight = (dir: Direction): Direction =>
  ((dir + 1) % 4) as Direction;

export const turnLeft = (dir: Direction): Direction =>
  ((dir + 3) % 4) as Direction;

export const moveForward = (
  x: number,
  y: number,
  dir: Direction
): { x: number; y: number } => {
  const moves: Record<Direction, { x: number; y: number }> = {
    0: { x: 0,  y: -1 }, // North → move up
    1: { x: 1,  y: 0  }, // East  → move right
    2: { x: 0,  y: 1  }, // South → move down
    3: { x: -1, y: 0  }, // West  → move left
  };
  return {
    x: x + moves[dir].x,
    y: y + moves[dir].y,
  };
};

export const DIRECTION_ANGLES: Record<Direction, number> = {
  0: Math.PI * 1.5, // North
  1: 0,             // East
  2: Math.PI / 2,   // South
  3: Math.PI,       // West
};