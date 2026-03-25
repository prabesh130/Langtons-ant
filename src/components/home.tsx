import { Button } from "./ui/button";
import { CardContent } from "./ui/card";
import { useSimulation } from "@/hooks/useSimulation";
import { Card } from "./ui/card";
import { useAnimationLoop } from "@/hooks/useAnimationLoop";
import { CardTitle } from "./ui/card";
import { CardHeader } from "./ui/card";
import AntCanvas from "./canvas/AntCanvas";
import { Badge } from "./ui/badge";

//this is the hero section 
const HomeSection = () => {

  const {
    isRunning,
    stepCount,
    config,
    antRef,
    cellStatesRef,
    step,
    reset,
    toggleRunning,
  } = useSimulation();

  useAnimationLoop(isRunning, config.speed, step);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-800">
            Langton's Ant
          </h1>
          <p className="text-slate-500 mt-1">
            A two-dimensional Turing machine
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Canvas */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-4">
                {/* ✅ removed duplicate gridSize={20}, keep only config.gridSize */}
                <AntCanvas
                  cellStatesRef={cellStatesRef}
                  antRef={antRef}
                  gridSize={config.gridSize}
                  selectedRuleset={config.selectedRuleset}
                  stepCount={stepCount}
                />
              </CardContent>
            </Card>
          </div>

          {/* Controls */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Controls</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Badge variant={isRunning ? "default" : "secondary"}>
                  {isRunning ? "Running" : "Paused"}
                </Badge>
                <div className="flex gap-2">
                  <Button onClick={toggleRunning} className="flex-1">
                    {isRunning ? "Pause" : "Play"}
                  </Button>
                  <Button onClick={step} variant="outline" disabled={isRunning}>
                    Step
                  </Button>
                </div>
                <Button onClick={reset} variant="outline" className="w-full">
                  Reset
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-slate-800">
                  {stepCount.toLocaleString()}
                </p>
                <p className="text-sm text-slate-500">Steps</p>
                <div className="mt-2 text-sm text-slate-600">
                  <p>X: {antRef.current.x}</p>
                  <p>Y: {antRef.current.y}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSection;