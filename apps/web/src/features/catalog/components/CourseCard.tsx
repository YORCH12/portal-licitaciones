// @boundary: server
import { AppImage } from "@/components/app/AppImage";
import { AppLink } from "@/components/app/AppLink";
import { Progress } from "@/components/ui/progress";
import { formatDuration } from "@/lib/format";
import type { Course } from "@/types/domain";

export function CourseCard({
  course,
  done,
  heading: Heading = "h2",
  showDuration = false,
}: {
  course: Course;
  done: number;
  heading?: "h2" | "h3";
  showDuration?: boolean;
}) {
  return (
    <AppLink
      href={`/app/cursos/${course.slug}`}
      className="border-border bg-card hover:border-foreground/30 focus-visible:ring-ring grid h-full grid-rows-[auto_1fr] overflow-hidden rounded-lg border transition-colors focus-visible:ring-2 focus-visible:outline-none"
    >
      <AppImage
        src={course.coverUrl}
        alt=""
        width={640}
        height={360}
        className="aspect-video w-full object-cover"
      />
      <div className="grid content-between gap-4 p-4">
        <div className="grid gap-1">
          <Heading className="leading-snug font-semibold">
            {course.title}
          </Heading>
          {showDuration && (
            <p className="text-muted-foreground text-sm">
              {formatDuration(course.totalMinutes)} de clase
            </p>
          )}
        </div>
        <div className="grid gap-1.5">
          <span className="text-muted-foreground text-sm">
            {done} de {course.lessonCount} lecciones
          </span>
          <Progress
            value={Math.round((done / course.lessonCount) * 100)}
            aria-hidden
          />
        </div>
      </div>
    </AppLink>
  );
}
