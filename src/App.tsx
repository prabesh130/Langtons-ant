import { useSimulation } from "./hooks/useSimulation";
import { useAnimationLoop } from "./hooks/useAnimationLoop";
// import AntCanvas from "./components/canvas/AntCanvas";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import HomeSection from "./components/home";
import AntCanvas from "./components/canvas/AntCanvas";
function App() {
  const simulation = useSimulation();
  useAnimationLoop(simulation.isRunning, simulation.config.speed, simulation.step);
  return (
    <>
      <HomeSection />
      <AntCanvas 
      cellStatesRef={simulation.cellStatesRef}
      antRef={simulation.antRef}
      gridSize={simulation.config.gridSize}
      selectedRuleset={simulation.config.selectedRuleset}
      stepCount={simulation.stepCount}
      />
    </>
  );
}
export default App;