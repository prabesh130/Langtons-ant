import { Direction, turnRight, turnLeft, moveForward } from "./direction";
import { TurnDirection } from "src/constants/rules";

export interface AntState {
  x: number;
  y: number;
  direction: Direction;
}

// encode cell position as string key
export const encodeCell = (x: number, y: number): string => `${x},${y}`;

// get cell color index (which rule to apply)
// for multi-color rulesets, tracks how many times cell was visited
export const getCellState = (
  key: string,
  cellStates: Map<string, number>,
  rulesLength: number
): number => {
  return (cellStates.get(key) ?? 0) % rulesLength;
};

export const stepAnt = (
  ant: AntState,
  cellStates: Map<string, number>,
  rules: TurnDirection[],
  gridSize: number
): { newAnt: AntState; newCellStates: Map<string, number> } => {
  const key = encodeCell(ant.x, ant.y);

  // get current state of this cell
  const currentState = getCellState(key, cellStates, rules.length);

  // get the rule for this state
  const rule = rules[currentState];

  // advance cell state
  const newCellStates = new Map(cellStates);
  newCellStates.set(key, currentState + 1);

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