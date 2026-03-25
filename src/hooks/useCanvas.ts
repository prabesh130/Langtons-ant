import { useEffect, useRef, useCallback } from "react";
import { AntState } from "../utils/antLogic";
import { DIRECTION_ANGLES } from "../utils/direction";
import { RULESETS } from "../constants/rules";

const CELL_COLORS = [
  "#ffffff", // state 0 — white
  "#1a1a2e", // state 1 — dark
  "#16213e", // state 2
  "#0f3460", // state 3
  "#533483", // state 4
];

interface UseCanvasProps {
  canvasRef: React.RefObject<HTMLCanvasElement>;
  cellStatesRef: React.MutableRefObject<Map<string, number>>;
  antRef: React.MutableRefObject<AntState>;
  gridSize: number;
  selectedRuleset: string;
}

export const useCanvas = ({
  canvasRef,
  cellStatesRef,
  antRef,
  gridSize,
  selectedRuleset,
}: UseCanvasProps) => {
 
  const antImageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new Image();
    img.src = "/ant.png"; // ✅ semicolon, not comma
    img.onload = () => {
      antImageRef.current = img;
    };
  }, []);

  const drawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cellSize = Math.floor(canvas.width / gridSize);

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const ruleset = RULESETS[selectedRuleset];

    // draw cells
    cellStatesRef.current.forEach((state, key) => {
      const [x, y] = key.split(",").map(Number);
      const colorIndex = state % ruleset.rules.length;
      ctx.fillStyle = CELL_COLORS[colorIndex + 1] ?? "#1a1a2e";
      ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
    });

    // draw grid lines
    ctx.strokeStyle = "#000000";
    ctx.lineWidth = 0.1;
    const offset = 0.5;

    for (let col = 0; col <= gridSize; col++) {
      const x = col * cellSize;
      ctx.beginPath();
      ctx.moveTo(x + offset, 0);
      ctx.lineTo(x + offset, canvas.height);
      ctx.stroke();
    }

    for (let row = 0; row <= gridSize; row++) {
      const y = row * cellSize;
      ctx.beginPath();
      ctx.moveTo(0, y + offset);
      ctx.lineTo(canvas.width, y + offset);
      ctx.stroke();
    }

    // draw ant
    const ant = antRef.current;
    const cx = ant.x * cellSize + cellSize / 2;
    const cy = ant.y * cellSize + cellSize / 2;
    const angle = DIRECTION_ANGLES[ant.direction];
    const size = Math.max(cellSize * 0.8, 4);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);

    if (antImageRef.current) {
      // ✅ draw image if loaded
      ctx.drawImage(antImageRef.current, -size / 2, -size / 2, size, size);
    } else {
      
      ctx.fillStyle = "#e63946";
      ctx.beginPath();
      ctx.moveTo(0, -size / 2);
      ctx.lineTo(-size / 3, size / 2);
      ctx.lineTo(size / 3, size / 2);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore(); // ✅ was missing the () call — ctx.restore not ctx.restore()
  }, [canvasRef, cellStatesRef, antRef, gridSize, selectedRuleset, antImageRef]);

  return { drawCanvas };
};