// @boundary: server
import { PanelContainer } from "@/components/app/PageHeader";
import { listAllCourses } from "@/features/catalog/mock";
import { listResources } from "@/features/resources/mock";

import { ResourcesManager } from "./ResourcesManager";

export async function ResourcesAdminView() {
  const [resources, courses] = await Promise.all([
    listResources(),
    listAllCourses(),
  ]);

  return (
    <PanelContainer>
      <ResourcesManager
        initialResources={resources}
        courses={courses.map(({ id, title }) => ({ id, title }))}
      />
    </PanelContainer>
  );
}
