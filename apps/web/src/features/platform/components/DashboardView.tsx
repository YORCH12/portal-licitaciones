// @boundary: server
import { getAnalysisUsage } from "@/features/ai/mock";
import { listCoursesWithLessons } from "@/features/catalog/mock";
import { getDemoUser } from "@/features/identity/mock";

import { HomeBoard } from "./HomeBoard";

export async function DashboardView() {
  const [user, items, usage] = await Promise.all([
    getDemoUser(),
    listCoursesWithLessons(),
    getAnalysisUsage(),
  ]);

  return (
    <HomeBoard
      firstName={user.name.split(" ")[0] ?? ""}
      items={items}
      analysesLeft={Math.max(usage.limit - usage.used, 0)}
    />
  );
}
