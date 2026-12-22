// @boundary: server
// Texto del instructor provisional: datos de ejemplo en brand.instructor.
import { brand } from "@/config/brand";
import { AppImage } from "@/components/app/AppImage";

export function InstructorSection() {
  const { instructor } = brand;
  return (
    <section className="border-border border-t">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 md:grid-cols-[2fr_3fr] md:px-6 lg:gap-16">
        <AppImage
          src={instructor.photoUrl}
          alt={`Retrato de ${instructor.name}`}
          width={800}
          height={1008}
          className="aspect-[4/5] w-full rounded-lg object-cover"
        />
        <div className="grid gap-5">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            {instructor.name}
          </h2>
          <p className="text-muted-foreground text-lg">{instructor.role}</p>
          <p className="max-w-[65ch] leading-relaxed">{instructor.bio}</p>
          <blockquote className="border-primary max-w-[60ch] border-l-2 pl-4 text-xl leading-snug">
            {instructor.method}
          </blockquote>
        </div>
      </div>
    </section>
  );
}
