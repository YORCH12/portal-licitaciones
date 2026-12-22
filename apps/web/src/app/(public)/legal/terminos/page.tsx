import type { Metadata } from "next";

import { PlaceholderScreen } from "@/components/app/PlaceholderScreen";

const title = "Términos y condiciones | Cuantía";
const description = "Términos de uso del portal.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary" },
};

// La maqueta solo tiene el título: el texto legal está pendiente.
export default function TermsPage() {
  return <PlaceholderScreen title="Términos y condiciones" />;
}
