import type { Metadata } from "next";

import { brand } from "@/config/brand";
import { listPublishedCourses } from "@/features/catalog/mock";
import { BentoSection } from "@/features/landing/components/BentoSection";
import { CurriculumSection } from "@/features/landing/components/CurriculumSection";
import { FaqSection } from "@/features/landing/components/FaqSection";
import { Hero } from "@/features/landing/components/Hero";
import { InstructorSection } from "@/features/landing/components/InstructorSection";
import { PlansSection } from "@/features/landing/components/PlansSection";
import { ValueSection } from "@/features/landing/components/ValueSection";
import { listPlans } from "@/features/subscriptions/mock";

const title = `${brand.name}: licitaciones de obra con método y con IA`;
const description =
  "Clases en video, formatos descargables y un analizador con IA que marca riesgos en tus bases antes de ofertar.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", siteName: brand.name },
  twitter: { card: "summary" },
};

export default async function HomePage() {
  const [courses, plans] = await Promise.all([
    listPublishedCourses(),
    listPlans(),
  ]);

  return (
    <>
      <Hero />
      <BentoSection />
      <CurriculumSection courses={courses} />
      <InstructorSection />
      <ValueSection />
      <PlansSection plans={plans} />
      <FaqSection />
    </>
  );
}
