# Administración

## Estado

Interfaz del panel migrada con datos simulados. Sin API, persistencia, sesión ni
control de roles.

## Fase

2. Identidad y administración.

## Depende de

- Identidad: roles y permisos administrativos.
- Plataforma: configuración y convenciones comunes.

## Objetivo

Definir las herramientas internas necesarias para operar el portal.

## Alcance

- Pantallas `/admin`, `/admin/cursos`, `/admin/cursos/nuevo`,
  `/admin/cursos/[courseId]`, `/admin/recursos` y `/admin/usuarios`, solo como
  interfaz simulada.
- **Las rutas son públicas y no están protegidas.** El acceso real es T15.
- No hay subidas, escrituras ni gestión real de usuarios; pendiente definir
  actores, operaciones y necesidades de auditoría.

## Entidades y endpoints

- Entidades: por definir.
- Endpoints: por definir.

## Decisiones

- Las capacidades administrativas dependerán de permisos definidos en el
  módulo de identidad.

## Checklist

- [ ] Identificar tareas operativas y perfiles administrativos.
- [ ] Definir permisos, auditoría y límites de acceso.
- [x] Migrar la interfaz del panel con datos simulados.
- [ ] Diseñar contratos y pruebas de las operaciones reales.

## Registro de avances

- 2026-10-03: se creó la estructura vacía del módulo.
- 2026-12-21: se migró de la maqueta el panel a `features/admin`
  (datos de ejemplo en `features/admin/mock.ts`; cursos, lecciones y recursos
  salen de los mocks de catálogo y recursos). Las pantallas leen en Server
  Components y tienen `loading.tsx` y `error.tsx`; la de edición, también
  `not-found.tsx`. Crear curso, guardar, agregar lección, subir y eliminar
  recurso son simulados: nada se persiste ni se envía, y del archivo elegido no
  se lee el contenido. No se migró `RoleGate`.
