# Video

## Estado

Base técnica creada; funcionalidad pendiente.

## Fase

4. Contenidos y recursos.

## Depende de

- Identidad: determinar el contexto de acceso.
- Catálogo: asociar material audiovisual con la oferta.
- Suscripciones: aplicar las reglas de membresía acordadas.

## Objetivo

Definir cómo se organiza y se presenta el contenido audiovisual del portal.

## Alcance

- Pendiente de requisitos de publicación, acceso y seguimiento.
- No incluye proveedor, almacenamiento ni reproducción de video.

## Entidades y endpoints

- Entidades: por definir.
- Endpoints: por definir.

## Decisiones

- No se instala ni selecciona un proveedor de video hasta decidir los
  requisitos.

## Checklist

- [ ] Acordar requisitos de reproducción y disponibilidad.
- [ ] Evaluar proveedor y modelo de integración.
- [ ] Definir metadatos, acceso y contratos.

## Registro de avances

- 2026-10-03: se creó la estructura vacía del módulo.
- 2026-12-21: se migró la pantalla de lección
  `/app/cursos/[courseSlug]/[lessonId]` (`features/video`) con reproductor
  simulado. El avance es de ejemplo y marcar una lección como vista no se
  guarda. El proveedor de video sigue pendiente.
- 2026-12-21: marcar una lección como vista actualiza el avance simulado de todas
  las pantallas (`features/platform/demo-progress.ts`). No se envía a ningún
  servidor. El rediseño de la lección es R07.
