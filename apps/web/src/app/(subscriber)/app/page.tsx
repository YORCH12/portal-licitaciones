import type { Metadata } from "next";

import { PlaceholderScreen } from "@/components/app/PlaceholderScreen";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: `Inicio | ${brand.name}`,
  description: "Tu panel de suscriptor.",
};

// El contenido del panel llega en T10.
export default function SubscriberHomePage() {
  return <PlaceholderScreen title="Inicio" />;
}
