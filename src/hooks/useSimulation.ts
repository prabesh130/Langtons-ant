import { useState, useRef, useCallback } from "react";
import { AntState, stepAnt, encodeCell } from "../utils/antLogic";
import { Direction } from "src/utils/direction";
import { RULESETS, DEFAULT_RULESET } from "../constants/rules"

export interface SimulationConfig {
  gridSize: number;
  speed: number;
  selectedRuleset: string;
}

const DEFAULT_CONFIG: SimulationConfig = {
  gridSize: 20,
  speed: 1,
  selectedRuleset: DEFAULT_RULESET,
};

export const useSimulation = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [stepCount, setStepCount] = useState(0);
  const [config, setConfig] = useState<SimulationConfig>(DEFAULT_CONFIG);

  // use refs for simulation state to avoid re-renders
  const antRef = useRef<AntState>({
    x: Math.floor(DEFAULT_CONFIG.gridSize / 2),
    y: Math.floor(DEFAULT_CONFIG.gridSize / 2),
    direction: 0 as Direction,
  });

  const cellStatesRef = useRef<Map<string, number>>(new Map());
  //step function only changes when the config changes
  const step = useCallback(() => {// to prevent the function to be recreated on every render
    const ruleset = RULESETS[config.selectedRuleset];
    const { newAnt, newCellStates } = stepAnt(
      antRef.current,
      cellStatesRef.current,
      ruleset.rules,
      config.gridSize
    );
    antRef.current = newAnt;
    cellStatesRef.current = newCellStates;
    setStepCount((prev) => prev + 1);
  }, [config]);

  const reset = useCallback(() => {
    antRef.current = {
      x: Math.floor(config.gridSize / 2),
      y: Math.floor(config.gridSize / 2),
      direction: 0 as Direction,
    };
    cellStatesRef.current = new Map();
    setStepCount(0);
    setIsRunning(false);
  }, [config.gridSize]);

  const toggleRunning = useCallback(() => {
    setIsRunning((prev) => !prev);
  }, []);

  const updateConfig = useCallback(
    (newConfig: Partial<SimulationConfig>) => {
      setConfig((prev) => ({ ...prev, ...newConfig }));
    },
    []
  );

  return {
    isRunning,
    stepCount,
    config,
    antRef,
    cellStatesRef,
    step,
    reset,
    toggleRunning,
    updateConfig,
  };
};