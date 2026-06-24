import { Task } from "./types";

export function calculateFeasibility(task: Task, virtualDaysPassed = 0): number {
  const dynamicDaysElapsed = Math.min(task.daysElapsed + virtualDaysPassed, task.totalDaysAllocated);
  const daysRemaining = task.totalDaysAllocated - dynamicDaysElapsed;

  if (daysRemaining <= 0 && task.progressPercent < 100) {
    return 0; // Out of time!
  }

  // Component 1: Pace Deficit (Time elapsed vs progress done)
  const timeElapsedPercent = (dynamicDaysElapsed / task.totalDaysAllocated) * 100;
  let paceDeficitScore = 0;
  if (timeElapsedPercent > task.progressPercent) {
    paceDeficitScore = Math.min((timeElapsedPercent - task.progressPercent) * 1.2, 50);
  }

  // Component 2: History Track Record
  const historyRiskScore = (1 - task.historicalSuccessRate) * 20;

  // Component 3: Task Size Complexity
  let complexityRiskScore = 5;
  if (task.size === "L") complexityRiskScore = 15;
  if (task.size === "S") complexityRiskScore = 0;

  // Component 4: Deadline Urgency
  let bufferRiskScore = 0;
  if (daysRemaining <= 1) bufferRiskScore = 15;
  else if (daysRemaining <= 3) bufferRiskScore = 8;

  // Final scoring
  const totalRiskScore = paceDeficitScore + historyRiskScore + complexityRiskScore + bufferRiskScore;
  let feasibilityPercent = 100 - totalRiskScore;

  return Math.round(Math.max(0, Math.min(100, feasibilityPercent)));
}
