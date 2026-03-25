import { useRef, useEffect } from "react";
import { useCanvas } from "../../hooks/useCanvas";
import { AntState } from "../../utils/antLogic";

interface AntCanvasProps {
  cellStatesRef: React.MutableRefObject<Map<string, number>>;
  antRef: React.MutableRefObject<AntState>;
  gridSize: number;
  selectedRuleset: string;
  stepCount: number; // triggers redraw on each step
}

const AntCanvas = ({
  cellStatesRef,
  antRef,
  gridSize,
  selectedRuleset,
  stepCount,
}: AntCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { drawCanvas } = useCanvas({
    canvasRef,
    cellStatesRef,
    antRef,
    gridSize,
    selectedRuleset,
  });

  // set canvas size on mount
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = 600;
    canvas.height = 600;
    drawCanvas();
  }, []);

  // redraw on every step
  useEffect(() => {
    drawCanvas();
  }, [stepCount, drawCanvas]);

  return (
    <canvas
      ref={canvasRef}
      className="border border-slate-200 rounded-lg w-full"
      style={{ imageRendering: "pixelated" }}
    />
  );
};

export default AntCanvas;