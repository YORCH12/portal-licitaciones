// @boundary: server
import { BookOpen } from "@phosphor-icons/react/dist/ssr";

import { AppImage } from "@/components/app/AppImage";
import { AppLink } from "@/components/app/AppLink";
import { EmptyState } from "@/components/app/EmptyState";
import { PageHeader, PanelContainer } from "@/components/app/PageHeader";
import { PublishLabel } from "@/components/app/PublishLabel";
import { buttonVariants } from "@/components/ui/button";
import { listAllCourses } from "@/features/catalog/mock";
import { formatDuration } from "@/lib/format";

const columns =
  "md:grid-cols-[4rem_minmax(0,1fr)_5rem_7rem_7rem_5rem] md:gap-4";

export async function CoursesAdminView() {
  const courses = await listAllCourses();
  const newButton = (
    <AppLink href="/admin/cursos/nuevo" className={buttonVariants()}>
      Nuevo curso
    </AppLink>
  );

  return (
    <PanelContainer>
      <PageHeader
        title="Cursos"
        description="Crea cursos, sube lecciones y decide qué se publica."
        action={newButton}
      />
      {courses.length === 0 ? (
        <EmptyState
          icon={<BookOpen size={28} aria-hidden />}
          title="Aún no hay cursos"
          description="Crea el primero y sube sus lecciones."
          action={newButton}
        />
      ) : (
        <ul className="divide-border border-border bg-card divide-y rounded-lg border">
          <li
            className={`text-muted-foreground hidden px-4 py-2 text-xs font-medium md:grid ${columns}`}
            aria-hidden
          >
            <span />
            <span>Curso</span>
            <span>Lecciones</span>
            <span>Duración</span>
            <span>Estado</span>
            <span />
          </li>
          {courses.map((c) => (
            <li
              key={c.id}
              className={`grid grid-cols-[4rem_minmax(0,1fr)_auto] items-center gap-3 p-4 ${columns}`}
            >
              <AppImage
                src={c.coverUrl}
                alt=""
                width={128}
                height={72}
                className="aspect-video w-16 rounded object-cover"
              />
              <div className="grid min-w-0 gap-1">
                <span className="truncate font-medium">{c.title}</span>
                <span className="text-muted-foreground flex flex-wrap items-center gap-2 text-xs md:hidden">
                  {c.lessonCount} lecciones
                  <PublishLabel published={c.published} />
                </span>
              </div>
              <span className="hidden text-sm tabular-nums md:block">
                {c.lessonCount}
              </span>
              <span className="hidden text-sm tabular-nums md:block">
                {formatDuration(c.totalMinutes)}
              </span>
              <span className="hidden md:block">
                <PublishLabel published={c.published} />
              </span>
              <AppLink
                href={`/admin/cursos/${c.id}`}
                aria-label={`Editar ${c.title}`}
                className={buttonVariants({ variant: "outline" })}
              >
                Editar
              </AppLink>
            </li>
          ))}
        </ul>
      )}
    </PanelContainer>
  );
}
