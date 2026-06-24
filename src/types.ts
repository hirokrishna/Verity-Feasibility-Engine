export interface Task {
  id: number;
  title: string;
  category: string;
  size: "S" | "M" | "L";
  totalDaysAllocated: number;
  daysElapsed: number;
  progressPercent: number;
  historicalSuccessRate: number;
  description?: string;
}
