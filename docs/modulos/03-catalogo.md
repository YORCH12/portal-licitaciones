# Catálogo

## Estado

Base técnica creada; funcionalidad pendiente.

## Fase

3. Oferta y membresía.

## Depende de

- Plataforma: convenciones, configuración y persistencia.

## Objetivo

Organizar las ofertas formativas y los contenidos que el portal presenta a sus
miembros.

## Alcance

- Pendiente de taxonomía, atributos y reglas editoriales.
- No define precios ni cobros.
- El contenido de video y los recursos descargables se detallarán en sus
  módulos.

## Entidades y endpoints

- Entidades: por definir.
- Endpoints: por definir.

## Decisiones

- El catálogo es independiente del proveedor de pagos y de reproducción de
  video.

## Checklist

- [ ] Definir categorías, productos y metadatos.
- [ ] Acordar publicación, orden y visibilidad.
- [ ] Diseñar contratos y pruebas.

## Registro de avances

- 2026-10-03: se creó la estructura vacía del módulo.
- 2026-12-21: se separaron las políticas de lectura de `anon` y `authenticated`
  para que el catálogo publicado sea legible sin sesión. Pendiente aplicar la
  migración al proyecto remoto.
- 2026-12-21: se migraron de la maqueta las pantallas `/app/cursos` y
  `/app/cursos/[courseSlug]` (`features/catalog/components`) con datos
  simulados en `features/catalog/mock.ts`. No hay base de datos, sesión ni
  control de membresía. `lessonCount` de cada curso no coincide con las
  lecciones de ejemplo que existen.
- 2026-12-21: `features/catalog/mock.ts` suma `listAllCourses`, `getCourseById`
  y `listAllLessons` (incluyen borradores) para el panel de administración.
- 2026-12-21: `LessonRoute` dibuja el temario como ruta del curso, con todas las
  lecciones abiertas. Aún no se usa en pantallas; lo hará R05.
- 2026-12-21: `/app/cursos/[courseSlug]` muestra cuánto llevas, qué lección sigue,
  la ruta (`LessonRoute`), la meta semanal y, al terminar, "Curso terminado"
  (R05). `next-lesson.ts` decide qué sigue: la primera lección sin ver. Las
  pantallas del suscriptor cuentan las lecciones publicadas de ejemplo, no
  `lessonCount`, que aún usan la landing y administración.
