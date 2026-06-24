import { Task } from "./types";

const initialTasks: Task[] = [
  // --- SCHOOL CATEGORY ---
  {
    id: 1,
    title: "Final History Term Paper",
    category: "School",
    size: "L",
    totalDaysAllocated: 10,
    daysElapsed: 2,
    progressPercent: 25,
    historicalSuccessRate: 0.85
  },
  {
    id: 2,
    title: "Math Problem Set 4",
    category: "School",
    size: "S",
    totalDaysAllocated: 3,
    daysElapsed: 1,
    progressPercent: 50,
    historicalSuccessRate: 0.85
  },
  {
    id: 3,
    title: "Chemistry Lab Report",
    category: "School",
    size: "M",
    totalDaysAllocated: 5,
    daysElapsed: 4,
    progressPercent: 40,
    historicalSuccessRate: 0.85
  },
  {
    id: 4,
    title: "Study for Biology Midterm",
    category: "School",
    size: "L",
    totalDaysAllocated: 7,
    daysElapsed: 6,
    progressPercent: 30,
    historicalSuccessRate: 0.85,
    description: "Review cellular metabolism, mitochondria ATP cycles, and practice drawing the Krebs cycle diagram."
  },
  {
    id: 5,
    title: "Read Philosophy Chapter 3",
    category: "School",
    size: "S",
    totalDaysAllocated: 2,
    daysElapsed: 0.5,
    progressPercent: 10,
    historicalSuccessRate: 0.85,
    description: "Read Kantian ethics chapter 3 and write a 2-page critique on moral imperatives."
  },

  // --- WORK CATEGORY ---
  {
    id: 6,
    title: "Client Website Q&A Fixes",
    category: "Work",
    size: "M",
    totalDaysAllocated: 5,
    daysElapsed: 3,
    progressPercent: 30,
    historicalSuccessRate: 0.65
  },
  {
    id: 7,
    title: "Prepare Q3 Slide Deck",
    category: "Work",
    size: "L",
    totalDaysAllocated: 8,
    daysElapsed: 2,
    progressPercent: 40,
    historicalSuccessRate: 0.65
  },
  {
    id: 8,
    title: "Submit Weekly Timesheets",
    category: "Work",
    size: "S",
    totalDaysAllocated: 1,
    daysElapsed: 0.9,
    progressPercent: 95,
    historicalSuccessRate: 0.65
  },
  {
    id: 9,
    title: "Review Marketing Copy",
    category: "Work",
    size: "S",
    totalDaysAllocated: 2,
    daysElapsed: 1.8,
    progressPercent: 20,
    historicalSuccessRate: 0.65,
    description: "Review and rewrite the Q3 ad copy and landing page headers for the product relaunch campaign."
  },
  {
    id: 10,
    title: "Code API Integration Module",
    category: "Work",
    size: "L",
    totalDaysAllocated: 12,
    daysElapsed: 4,
    progressPercent: 35,
    historicalSuccessRate: 0.65
  },

  // --- PERSONAL CATEGORY ---
  {
    id: 11,
    title: "Book Flight for Summer Vacation",
    category: "Personal",
    size: "S",
    totalDaysAllocated: 3,
    daysElapsed: 2.5,
    progressPercent: 10,
    historicalSuccessRate: 0.90
  },
  {
    id: 12,
    title: "Renew Car Insurance",
    category: "Personal",
    size: "S",
    totalDaysAllocated: 4,
    daysElapsed: 1,
    progressPercent: 80,
    historicalSuccessRate: 0.90
  },
  {
    id: 13,
    title: "Gym Workout - Leg Day",
    category: "Personal",
    size: "S",
    totalDaysAllocated: 1,
    daysElapsed: 0.5,
    progressPercent: 0,
    historicalSuccessRate: 0.90
  },
  {
    id: 14,
    title: "Meal Prep for the Week",
    category: "Personal",
    size: "M",
    totalDaysAllocated: 2,
    daysElapsed: 1,
    progressPercent: 50,
    historicalSuccessRate: 0.90
  },
  {
    id: 15,
    title: "Clean the Apartment Layout",
    category: "Personal",
    size: "M",
    totalDaysAllocated: 3,
    daysElapsed: 2.8,
    progressPercent: 15,
    historicalSuccessRate: 0.90,
    description: "Deep clean the kitchen counters, vacuum the living room area rug, and organize the storage closet."
  }
];

export default initialTasks;
