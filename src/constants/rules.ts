export type TurnDirection= "L" |"R";



export interface Ruleset{
    name:string;
    description:string;
    rules:TurnDirection[];
}
//in defulat we are trying to create the highwwy pattern 
export const RULESETS: Record<string,Ruleset>={
    RL: {
    name: "RL (Classic)",
    description: "Classic Langton's Ant — creates a highway after ~10,000 steps",
    rules: ["R", "L"],
  },
  LR: {
    name: "LR (Symmetric)",
    description: "Mirror of classic — produces symmetric patterns",
    rules: ["L", "R"],
  },
  RRL: {
    name: "RRL",
    description: "Produces a filled triangle pattern",
    rules: ["R", "R", "L"],
  },
  LLRR: {
    name: "LLRR",
    description: "Produces a square spiral pattern",
    rules: ["L", "L", "R", "R"],
  },
  LRRL: {
    name: "LRRL",
    description: "Produces a complex chaotic pattern",
    rules: ["L", "R", "R", "L"],
  },
};

// export const Direction_Angles:Record<Direction,number>={
//     0:Math.PI *1.5;
//     1:0,
//     2:Math.PI/2,
//     3:Math.PI,
// };
export const DEFAULT_RULESET="RL"