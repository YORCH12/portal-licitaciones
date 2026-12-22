import type { ReactNode } from "react";

import { SubscriberLayout } from "@/features/platform/components/SubscriberLayout";

// Sin sesión ni control de roles: estas rutas son públicas y NO están
// protegidas. El acceso real se implementa en T15.
export default function Layout({ children }: { children: ReactNode }) {
  return <SubscriberLayout>{children}</SubscriberLayout>;
}
