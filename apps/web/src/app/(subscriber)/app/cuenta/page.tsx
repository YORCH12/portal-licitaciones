import type { Metadata } from "next";

import { brand } from "@/config/brand";
import { AccountView } from "@/features/platform/components/AccountView";

export const metadata: Metadata = {
  title: `Cuenta | ${brand.name}`,
  description: "Tu suscripción y perfil.",
};

export default function AccountPage() {
  return <AccountView />;
}
