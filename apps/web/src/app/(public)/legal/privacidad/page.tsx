import type { Metadata } from "next";

import { PlaceholderScreen } from "@/components/app/PlaceholderScreen";
import { brand } from "@/config/brand";

const title = `Aviso de privacidad | ${brand.name}`;
const description = "Cómo tratamos tus datos.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", siteName: brand.name },
  twitter: { card: "summary" },
};

// La maqueta solo tiene el título: el texto legal está pendiente.
export default function PrivacyPage() {
  return <PlaceholderScreen title="Aviso de privacidad" />;
}
