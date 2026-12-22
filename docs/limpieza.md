# Inventario y propuesta de limpieza (T16)

Fecha: 2026-12-21. Nada se ha borrado ni movido. T17 aplica solo lo que
apruebes aquí (responde con los IDs).

Las búsquedas se hicieron con `grep -rn` sobre todo el repo, sin `node_modules`,
`.next`, `.venv`, cachés, `pnpm-lock.yaml` ni archivos `.env`. Los imports de
`apps/web/src` se cruzaron además con un script que resuelve rutas `@/` y
relativas. "Versionado" se comprobó leyendo `.git/index`, sin ejecutar git.

## Resumen para aprobar

| ID | Ruta | Acción | Riesgo | Recomendación |
| -- | ---- | ------ | ------ | ------------- |
| L01 | `apps/web/public/{file,globe,next,vercel,window}.svg` | Borrar | Nulo | Aprobar |
| L02 | 9 archivos `apps/web/src/features/*/.gitkeep` | Borrar | Nulo | Aprobar |
| L03 | `apps/web/README.md` | Borrar | Nulo | Aprobar |
| L04 | `docs/contrato/openapi.yaml` | Mover a `docs/arquitectura/api-borrador.yaml` | Bajo | Aprobar |
| L05 | `components/ui/{badge,card,dropdown-menu,table,tabs}.tsx` | Borrar | Bajo | Aprobar |
| L06 | `lucide-react` en `apps/web/package.json` | Quitar dependencia | Bajo | Decides tú |
| L07 | Regla sobre `schema.d.ts` en `apps/web/.gitignore` | Descartado: la regla no existe | Ninguno | No aplica |
| L08 | `supabase/snippets/` | Borrar carpeta vacía | Nulo | Opcional |
| D01 | `README.md` | Actualizar | Nulo | Aprobar |
| D02 | `docs/README.md` | Actualizar | Nulo | Aprobar |
| D03 | `docs/modulos/*.md`, `docs/historial.md` | Actualizar estado | Bajo | Aprobar |

## Borrar o mover

### L01. SVG de ejemplo

- **Ruta:** `apps/web/public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg`,
  `window.svg`.
- **Acción:** borrar.
- **Motivo:** vienen de la plantilla `create-next-app`.
- **Evidencia:** `file\.svg`, `globe\.svg`, `next\.svg`, `vercel\.svg` y
  `window\.svg` sin ninguna coincidencia.
- **Riesgo:** nulo.

### L02. `.gitkeep` sobrantes

- **Ruta:** `apps/web/src/features/{admin,ai,catalog,identity,landing,platform,resources,subscriptions,video}/.gitkeep`.
- **Acción:** borrar los nueve.
- **Motivo:** las nueve carpetas ya tienen archivos.
- **Evidencia:** `find apps/web/src -type f` muestra componentes en las nueve.
  `gitkeep` solo aparece en `docs/tareas.md`.
- **Riesgo:** nulo.

### L03. README de la plantilla web

- **Ruta:** `apps/web/README.md`.
- **Acción:** borrar; el README de la raíz cubre la web.
- **Motivo:** es el texto original de `create-next-app`: habla de npm, yarn,
  bun, `app/page.tsx`, Geist y Vercel, que no describen este proyecto.
- **Evidencia:** `web/README` sin coincidencias; ningún archivo lo enlaza.
- **Riesgo:** nulo.

### L04. Contrato OpenAPI "duplicado"

- **Ruta:** `docs/contrato/openapi.yaml`.
- **Acción:** mover a `docs/arquitectura/api-borrador.yaml` y añadir en la
  cabecera que es un diseño de endpoints futuros, no el contrato vigente.
- **Motivo:** no es una copia del JSON. El JSON se exporta desde FastAPI y solo
  tiene `/health`; el YAML es un borrador escrito a mano con suscripciones,
  webhook de Mercado Pago, video y otros endpoints sin implementar. Juntos en
  `contrato/` parecen dos fuentes de verdad.
- **Evidencia:** `openapi\.yaml` sin coincidencias. `openapi.json` lo usan
  `export_openapi.py`, `generate:api`, `ci.yml`, `CLAUDE.md` y `docs/README.md`.
- **Riesgo:** bajo. Borrarlo perdería el diseño; por eso se propone moverlo.

### L05. Componentes `ui` sin uso

- **Ruta:** `apps/web/src/components/ui/badge.tsx`, `card.tsx`,
  `dropdown-menu.tsx`, `table.tsx`, `tabs.tsx` (616 líneas).
- **Acción:** borrar.
- **Motivo:** nada los importa, ni aquí ni en la maqueta.
- **Evidencia:** sin imports de producción ni de pruebas en `apps/web/src`; sin
  `<Badge`, `<Card`, `<DropdownMenu`, `<Table` ni `<Tabs` fuera de `ui/`; sin
  imports en `../simple-gateway-project/src`.
- **Riesgo:** bajo. Se recuperan de git o con `shadcn add` (revisar entonces el
  import de `cn`, ver `docs/modulos/09-plataforma.md`). Si prefieres conservar
  el kit completo, no apruebes este punto.

### L06. `lucide-react`

- **Ruta:** dependencia en `apps/web/package.json` (y `pnpm-lock.yaml`).
- **Acción:** quitar. Los iconos en uso son de `@phosphor-icons/react`
  (`iconLibrary: phosphor` en `components.json`).
- **Evidencia:** `lucide` solo aparece en `package.json`, `CLAUDE.md`,
  `docs/tareas.md` y ADR 0001. Ningún import.
- **Riesgo:** bajo en el código. `CLAUDE.md` y ADR 0001 lo nombran como parte
  del stack, y cambiarlos es decisión tuya (T14). T17 tendría que actualizar el
  lockfile y pasar las comprobaciones web.

### L07. Descartado: regla de `.gitignore` inexistente

- **Acción:** ninguna. No aprobar.
- **Motivo:** el punto era un error de lectura. `apps/web/.gitignore` no
  menciona `schema.d.ts`; la línea está en `apps/web/.prettierignore`, donde es
  correcta porque evita formatear el archivo generado.
- **Evidencia:** `grep -n schema apps/web/.gitignore apps/web/.prettierignore`
  solo devuelve `.prettierignore:1`.

### L08. Carpeta vacía

- **Ruta:** `supabase/snippets/`.
- **Acción:** borrar (opcional).
- **Evidencia:** vacía; `snippets` sin coincidencias; no está en el índice.
- **Riesgo:** nulo. Supabase Studio puede volver a crearla.

## Documentos desactualizados

### D01. `README.md`

- **Acción:** actualizar en T17.
- **Problemas:**
  - Dice que no hay lógica ni pantallas; ya existen landing, páginas legales,
    área de suscriptor (`/app`) y panel (`/admin`) con datos simulados.
  - No advierte que `/app` y `/admin` son públicos, sin sesión ni roles.
  - No explica cómo probar la base de datos (`supabase test db`).
  - No explica cómo tomar tareas (`docs/tareas.md`, `/tarea`, `/auto`).
  - Faltan `uv run ruff format --check app tests scripts`, que CI sí ejecuta, y
    el aviso de que CI solo corre en `main` y en pull requests.
- **Evidencia:** lectura del README frente a `apps/web/src/app`,
  `supabase/tests`, `.claude/commands` y `ci.yml`.
- **Riesgo:** nulo.
- **Esquema propuesto:** qué es; estado actual (qué es real y qué simulado);
  estructura; requisitos; variables de entorno; cómo correr web, API y base de
  datos; cómo probar; cómo tomar tareas; enlaces a `docs/`.

### D02. `docs/README.md`

- **Acción:** actualizar.
- **Problemas:** "todavía no contienen lógica de negocio" y "Base técnica
  creada; funcionalidad pendiente" no reflejan las interfaces migradas; no
  enlaza ADR 0003, `arquitectura/erd.md`, `tareas.md` ni el borrador de API.
- **Evidencia:** `0003-contrato` y `erd\.md` sin enlaces en ningún `.md`.
- **Riesgo:** nulo.

### D03. Módulos e historial

- `docs/modulos/02` a `06`: la sección "Estado" dice "funcionalidad pendiente"
  aunque el registro de avances describe pantallas migradas. Actualizar solo
  "Estado".
- `docs/historial.md`: falta la entrada de la migración de la interfaz
  (T04 a T13). Añadirla sin reescribir las anteriores.
- **Riesgo:** bajo.

## Se conserva (revisado y descartado)

| Ruta | Por qué |
| ---- | ------- |
| `components/ui/checkbox.tsx`, `tooltip.tsx` | Sin uso hoy, pero la maqueta los usa en `SignUpForm` (T15) y `sidebar` |
| `components/ui/sonner.tsx` | Sin uso: `providers.tsx` importa `Toaster` de `sonner` directamente. La maqueta usa este envoltorio; es una diferencia a corregir, no a borrar |
| `lib/supabase/{client,server}.ts`, `config/env.ts` | Sin imports hoy; son la base para T15 y las llamadas a la API |
| `components/app/PlaceholderScreen.tsx` | Lo usan las dos páginas legales |
| `openapi-fetch` | Sin imports; es el cliente previsto en `CLAUDE.md` y ADR 0001 |
| `@supabase/supabase-js`, `react-dom`, `@testing-library/dom` | Sin imports directos; los requieren otras dependencias |
| `shadcn`, `tw-animate-css` | Importados en `globals.css` |
| Módulos vacíos de `apps/api/app/modules` | Placeholders que pide `CLAUDE.md` |
| Imágenes de `public/images` | Referenciadas en `catalog/mock.ts`, `brand.ts`, `BentoSection.tsx` y `Mascot.tsx` |
| `apps/web/src/features/README.md`, `apps/api/README.md` | Describen convenciones vigentes |
| `supabase/migrations`, `seed.sql`, `tests` | Las migraciones no se tocan |
| `.github/`, `.claude/`, `CLAUDE.md` | Configuración del proyecto y del flujo |

## Archivos locales no versionados

No se propone borrarlos; están ignorados y se regeneran.

- `node_modules/` (unos 735 MB), `apps/web/node_modules/`,
  `apps/api/.venv/` (159 MB): dependencias instaladas.
- `apps/web/.next/`, `next-env.d.ts`, `tsconfig.tsbuildinfo`: salida de Next y
  TypeScript. No tocar `.next` mientras haya un servidor en el puerto 3000.
- `apps/api/{.mypy_cache,.pytest_cache,.ruff_cache}`, `__pycache__/`,
  `portal_licitaciones_api.egg-info/`: cachés y metadatos.
- `supabase/.temp/`, `supabase/.branches/`: estado de la CLI de Supabase.
- `.claude/settings.local.json` (ignorado por tu configuración global de git) y
  `.claude/.inicio-tarea` (ignorado por el repo).

## Fuera del repo (solo mención, no se tocan)

- `../.env` y `../.env.local`: existen; no se leyó su contenido.
- `../supabase/`: copia antigua, con la migración inicial, `seed.sql` y `.temp/`.
  Conviene que la revises para no confundirla con `supabase/`.
- `../lovable-source/`: no forma parte del repo.
- `../simple-gateway-project/`: referencia de la migración; se conserva.

Dentro del repo solo se encontró `.env.example` como archivo de entorno.

## Estructura propuesta

No se propone reorganizar el código: `apps/`, `features/<modulo>`,
`app/modules/<modulo>`, `supabase/` y `.github/` ya siguen `CLAUDE.md`. Mover
carpetas rompería rutas en CI, scripts y agentes sin beneficio claro.

```text
portal-licitaciones/
├── apps/
│   ├── api/          FastAPI: app/{core,modules}, scripts, tests
│   └── web/          Next.js: src/{app,components,config,features,lib,types}
├── docs/
│   ├── README.md     índice de toda la documentación
│   ├── tareas.md
│   ├── historial.md
│   ├── adr/
│   ├── arquitectura/ erd.md, api-borrador.yaml (desde contrato/)
│   ├── contrato/     openapi.json (única fuente, generado)
│   └── modulos/
├── supabase/         config.toml, migrations, tests, seed.sql
└── CLAUDE.md, README.md, .env.example, package.json, pnpm-*.yaml
```

Este archivo (`docs/limpieza.md`) y las "Notas de T16 y T17" pueden retirarse al
cerrar T17, si lo apruebas; hasta entonces se conservan.

## Hallazgos fuera del alcance de la limpieza

Requieren tu decisión; T17 no debería tocarlos sin ella.

1. `docs/adr/0002-supabase.md`: el encabezado tiene un bloque mal insertado que
   dice "roles en app_metadata", contrario al resto del ADR (parte de T14).
2. `CLAUDE.md` afirma que solo existen infraestructura y placeholders (T14).
3. `supabase/config.toml` tiene `[db.seed] enabled = false` y `sql_paths = []`:
   `supabase db reset` no carga `seed.sql`. Confirma si es intencional.
