// @boundary: client (motivo: estado)
"use client";

import {
  demoToday,
  setWeeklyGoal,
  studiedDays,
  useDemoProgress,
} from "../demo-progress";
import { WeeklyGoal } from "./WeeklyGoal";

export function DemoWeeklyGoal() {
  const progress = useDemoProgress();
  return (
    <WeeklyGoal
      studiedDays={studiedDays(progress)}
      today={demoToday}
      goal={progress.weeklyGoal}
      onGoalChange={setWeeklyGoal}
    />
  );
}
