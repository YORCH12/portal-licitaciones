// @boundary: server
import { PageHeader, PanelContainer } from "@/components/app/PageHeader";

import { listResources } from "../mock";
import { LibraryBrowser } from "./LibraryBrowser";

export async function LibraryView() {
  const resources = await listResources();

  return (
    <PanelContainer>
      <PageHeader
        title="Descargas"
        description="Plantillas, guías y bases de ejemplo listas para usar."
      />
      <LibraryBrowser resources={resources} />
    </PanelContainer>
  );
}
