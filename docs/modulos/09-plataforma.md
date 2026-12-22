# Plataforma

## Estado

Base técnica creada; endpoint `GET /health` implementado y Supabase CLI
inicializada.

## Fase

1. Fundación técnica.

## Depende de

- No tiene dependencias de módulos de negocio.

## Objetivo

Proveer convenciones e infraestructura compartidas para la web y la API.

## Alcance

- Configuración por entorno, CORS y conexión asíncrona por pooler a Supabase
  PostgreSQL.
- Migraciones con Supabase CLI en `supabase/migrations`.
- Contrato OpenAPI y herramientas de desarrollo.
- El endpoint de salud comprueba que la API responde; no consulta PostgreSQL.

## Entidades y endpoints

- Entidades de dominio: ninguna definida.
- `GET /health`: respuesta técnica con estado `ok`.

## Decisiones

- Supabase CLI administra la base local y Supabase remoto es la plataforma de
  persistencia.
- `supabase/migrations` es la única fuente del esquema; no se usa Alembic.
- SQLAlchemy 2 async usa asyncpg; `statement_cache_size=0` es necesario para el
  pooler.
- `CORS_ORIGINS` configura los orígenes permitidos.
- RLS y políticas explícitas son obligatorias para cada tabla nueva.

## Checklist

- [x] Crear la base de API y el endpoint de salud.
- [x] Inicializar Supabase local y crear la primera migración vacía.
- [x] Preparar conexión pooler, configuración y autenticación JWKS.
- [x] Exportar OpenAPI y generar tipos de cliente.
- [ ] Definir necesidades operativas adicionales según avance el producto.

## Registro de avances

- 2026-10-03: se creó la base técnica y la prueba asíncrona del endpoint.
- 2026-12-21: se separó la documentación de variables de entorno. La web usa
  `apps/web/.env.local` (solo `NEXT_PUBLIC_*`) y la API usa `.env` en la raíz;
  `.env.example` agrupa ambas por separado, sus valores de base de datos apuntan
  al entorno local y los comandos del README no sobrescriben archivos existentes.
- 2026-12-21: se agregaron a `apps/web/src/components/ui` los componentes
  compartidos `dialog`, `alert-dialog`, `sheet`, `textarea`, `toggle` y
  `toggle-group`. Los interactivos usan Base UI; `textarea` es el elemento
  nativo.
- 2026-12-21: `Progress` y la variante `destructive` de `Button` se igualaron a
  la maqueta. Todos los componentes importan `cn` de `@/lib/utils` (`clsx` +
  `tailwind-merge`), el alias de `components.json` y la utilidad de la maqueta;
  se quitó la dependencia `cn`. Si `shadcn add` genera `import ... from "cn"`,
  hay que cambiarlo a `@/lib/utils`.
- 2026-12-21: se migraron de la maqueta `src/config/brand.ts`,
  `src/config/env.ts`, `src/types/domain.ts` y `src/lib/format.ts`. `env` lee
  `NEXT_PUBLIC_APP_URL` y `NEXT_PUBLIC_API_URL`. Los tipos de dominio son un
  borrador para las pantallas con datos simulados y no coinciden del todo con la
  base: `SubscriptionStatus` no incluye `pending`, `paused` ni `expired` y añade
  `none`; `Role` añade `visitor`, que no existe en `app_role`. No deben usarse
  para autorizar. Los datos de `brand` (nombre, contacto, instructor, mascota)
  son provisionales.
- 2026-12-21: se migraron de la maqueta a `apps/web/src/components/app` los
  componentes `AppLink` (sobre `next/link`), `AppImage` (sobre `next/image`),
  `EmptyState`, `ErrorState`, `Skeletons`, `PageHeader`, `PlaceholderScreen`,
  `Logo`, `Mascot`, `ThemeToggle`, `ResourceList` (descarga simulada),
  `ResourceKindIcon` y las etiquetas `JobStatusLabel`, `PublishLabel` y
  `SeverityLabel`, y las imágenes de la mascota a `public/images/mascot`. Son
  cliente `AppLink`, `ThemeToggle` y `ResourceList`. No se migraron `RoleGate`
  ni `DevRoleSwitcher` porque dependen de la sesión simulada; el control de
  acceso queda para T15. `public/images/instructor.jpg` aún falta: la necesita
  la landing (T12). Para un enlace con aspecto de botón se usa
  `<AppLink className={buttonVariants()}>`, sin `asChild`.
- 2026-12-21: se migró de la maqueta el layout del suscriptor a
  `apps/web/src/features/platform/components` (`SubscriberLayout`, `SideNav`,
  `nav-items`) y la ruta `/dashboard` pasó a `/app`, sin redirección desde la
  anterior. `/app` muestra un título provisional hasta T10; los enlaces a cursos,
  biblioteca, analizador y cuenta responden 404 hasta T10 y T11. **No hay sesión
  ni control de roles: las rutas del suscriptor son públicas y no están
  protegidas.** No se migraron `mock-session`, `RoleGate` ni `DevRoleSwitcher`;
  el acceso real es T15. El layout no muestra ningún nombre de persona, así que
  todavía no hay usuario ficticio.
- 2026-12-21: `/app` muestra el inicio del suscriptor
  (`features/platform/components/DashboardView`) con datos simulados, un usuario
  ficticio y el saludo correspondiente. Las rutas migradas leen los datos en
  Server Components y tienen `loading.tsx`, `error.tsx` y, las dinámicas,
  `not-found.tsx`. No se migraron el estado de suscripción vencida del inicio ni
  `RoleGate`: dependen de la sesión (T15). **Las rutas siguen sin protección.**
- 2026-12-21: con `/app/biblioteca`, `/app/cuenta` y el analizador ya no quedan
  enlaces del menú del suscriptor en 404. Cada ruta tiene `loading.tsx` y
  `error.tsx`, y la de resultado, `not-found.tsx`. `/app/cuenta` se compone en
  `features/platform/components/AccountView` a partir de identidad y
  suscripciones. **Las rutas siguen sin protección.**
- 2026-12-21: las rutas `(public)` usan `PublicLayout`
  (`features/platform/components`) con navegación a secciones de la landing,
  menú móvil, cambio de tema y pie con enlaces legales.
- 2026-12-21: se corrigió la tipografía. Las variables de `next/font` pasan de
  `<body>` a `<html>`, donde `globals.css` aplica `font-sans`; antes no se
  resolvían y el texto salía con serifa en todo el portal.
- 2026-12-21: `features/platform/components` suma `AdminLayout`,
  `AdminMobileMenu` y `adminNav` para las rutas `(admin)`, que reutilizan
  `SideNav`. **No hay sesión ni control de roles: `/admin` es público.**
- 2026-12-21: se propuso la guía de diseño en `docs/diseno.md`, con muestra en
  `/diseno` (`features/platform/components/diseno`). Usa variables propias
  (`--g-*`) que solo existen dentro de esa página; los tokens globales y las
  pantallas no cambian hasta R03. `paleta.test.ts` comprueba el contraste AA en
  claro y oscuro. La ruta es pública, con `noindex`, y usa datos de ejemplo.
- 2026-12-21: la guía se ajustó a un estilo profesional (R01b): oscuro en negro,
  ruta del curso en lugar de camino, meta semanal, relieve mínimo y Casquito solo
  en bienvenida, vacío y curso terminado. `/diseno` permite comparar cuatro
  paletas y `paleta.test.ts` las comprueba en claro y oscuro. Falta elegir una
  (R02).
- 2026-12-21: se aplicó la paleta B, "Ingeniería", y el estilo aprobado (R03).
  `globals.css` define los colores en claro y en oscuro negro, y
  `globals.test.ts` comprueba su contraste AA leyendo ese archivo. Los
  componentes de `components/ui` usan solo tokens: botones casi planos, foco de
  3 px, controles de 44 px y `Progress` dibujado como flexómetro. `Providers` usa
  el `Toaster` de `components/ui/sonner`, que sigue el tema.
- 2026-12-21: se retiraron `/diseno` y sus piezas. Lo reutilizable quedó en
  `components/app` (`TapeProgress`, `Notice`, `AchievementBadge` y `Mascot` con
  `framed`), `features/catalog/components/LessonRoute` y
  `features/platform/components/WeeklyGoal`. `LessonRoute`, `WeeklyGoal`,
  `TapeProgress`, `Notice` y `AchievementBadge` aún no aparecen en ninguna
  pantalla: las usarán R05 y siguientes.
- 2026-12-21: se rediseñó la navegación del suscriptor (R04). La opción elegida
  usa fondo `muted` con marca `link`, el texto no baja de 14 px y hay un enlace
  "Saltar al contenido". En menos de 1024 px hay cuatro pestañas inferiores y la
  cuenta es un icono del encabezado. El menú lateral contraído muestra el nombre
  al enfocar o pasar el cursor. `SideNav` se comparte con administración, así que
  esos cambios del menú lateral también se ven ahí.
- 2026-12-21: `/app` es un prototipo con lo que sigue, la ruta del curso, la meta
  semanal y tres logros (R05). El avance simulado vive en
  `features/platform/demo-progress.ts`: se guarda en `sessionStorage`, dura lo que
  la pestaña y se reinicia desde el aviso "Datos de ejemplo". La semana es fija
  (hoy es jueves) para poder cumplir la meta al probar. Las reglas y los datos
  reales son de R15. Se quitó "Nuevo en descargas" del inicio; sigue en
  Descargas.
