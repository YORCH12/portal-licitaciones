// @boundary: server
import { PageHeader, PanelContainer } from "@/components/app/PageHeader";

import { listUsers } from "../mock";
import { UsersBrowser } from "./UsersBrowser";

export async function UsersView() {
  const users = await listUsers();

  return (
    <PanelContainer>
      <PageHeader
        title="Usuarios"
        description="Suscriptores y el estado de su pago. Datos de ejemplo."
      />
      <UsersBrowser users={users} />
    </PanelContainer>
  );
}
