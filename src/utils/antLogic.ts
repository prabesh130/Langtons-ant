import { Direction, turnRight, turnLeft, moveForward } from "./direction";
import { TurnDirection } from "src/constants/rules";

export interface AntState {
  x: number;
  y: number;
  direction: Direction;
}

// encode cell position as string key
export const encodeCell = (x: number, y: number): string => `${x},${y}`;

// get raw cell state (no modulo here)
export const getCellState = (
  key: string,
  cellStates: Map<string, number>
): number => {
  return cellStates.get(key) ?? 0;
};

export const stepAnt = (
  ant: AntState,
  cellStates: Map<string, number>,
  rules: TurnDirection[],
  gridSize: number
): { newAnt: AntState; newCellStates: Map<string, number> } => {
  const key = encodeCell(ant.x, ant.y);

  // get current state of this cell
  const currentState = getCellState(key, cellStates);

  // get the rule for this state (modulo here for safe lookup)
  const rule = rules[currentState % rules.length];

  // advance cell state, wrap around, delete if back to 0
  const nextState = (currentState + 1) % rules.length;
  const newCellStates = new Map(cellStates);
  if (nextState === 0) {
    newCellStates.delete(key); // back to white, no need to store
  } else {
    newCellStates.set(key, nextState);
  }

  // turn the ant based on rule
  const newDirection =
    rule === "R"
      ? turnRight(ant.direction)
      : turnLeft(ant.direction);

  // move forward and wrap around grid edges
  const moved = moveForward(ant.x, ant.y, newDirection);
  const newAnt: AntState = {
    x: (moved.x + gridSize) % gridSize,
    y: (moved.y + gridSize) % gridSize,
    direction: newDirection,
  };

  return { newAnt, newCellStates };
};