// @boundary: server
// Contenido autorizado en docs/instructor.md; los datos viven en brand.instructor.
import { brand } from "@/config/brand";
import { AppImage } from "@/components/app/AppImage";
import { Badge } from "@/components/ui/badge";

export function InstructorSection() {
  const { instructor } = brand;
  const lists = [
    { title: "Sectores", items: instructor.sectors },
    { title: "Áreas", items: instructor.areas },
  ];

  return (
    <section
      id="instructor"
      aria-labelledby="instructor-nombre"
      className="border-border scroll-mt-20 border-t"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-16 md:grid-cols-[2fr_3fr] md:px-6 lg:gap-16">
        <AppImage
          src={instructor.photoUrl}
          alt={`Retrato de ${instructor.name}`}
          width={784}
          height={784}
          className="border-border aspect-square w-full max-w-sm justify-self-center rounded-xl border object-cover md:max-w-none"
        />
        <div className="grid min-w-0 gap-6">
          <div className="grid gap-2">
            <p className="text-link text-sm font-semibold">{instructor.role}</p>
            <h2
              id="instructor-nombre"
              className="text-3xl font-semibold tracking-tight text-balance md:text-4xl"
            >
              {instructor.name}
            </h2>
            <p className="text-muted-foreground text-lg">
              {instructor.headline}
            </p>
          </div>
          <dl className="grid gap-3 lg:grid-cols-3">
            {instructor.highlights.map((item) => (
              <div
                key={item.value}
                className="border-border bg-card flex flex-col-reverse justify-end gap-1 rounded-xl border p-5"
              >
                <dt className="text-muted-foreground text-sm">{item.label}</dt>
                <dd className="text-2xl font-bold tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
          <ul className="grid gap-1">
            {instructor.education.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {lists.map((list) => (
            <div key={list.title} className="grid gap-2">
              <h3 className="text-sm font-semibold">{list.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {list.items.map((item) => (
                  <li key={item}>
                    <Badge
                      variant="outline"
                      className="h-auto text-sm whitespace-normal"
                    >
                      {item}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
