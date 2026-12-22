# Portal de Gestión de Proyectos y Licitaciones de Obra

Monorepo base para un portal de membresía sobre gestión de proyectos y
licitaciones de obra. Esta etapa establece la arquitectura, el contrato entre
web y API, y el tooling; no implementa lógica de negocio ni pantallas de
autenticación, pagos o integración de video e IA.

## Estructura del repositorio

- `apps/web`: Next.js 15, App Router, TypeScript strict, Tailwind CSS v4 y
  shadcn/ui.
- `apps/api`: FastAPI sobre Python 3.12, uv, Pydantic v2, SQLAlchemy async y
  validación Supabase Auth vía JWKS.
- `docs/`: módulos, ADR, historial y contrato OpenAPI.
- `.github/`: CI y plantillas de colaboración.
- `supabase/`: configuración local y migraciones, fuente única del esquema.

Consulta [docs/README.md](./docs/README.md) para el estado y organización de
los nueve módulos y [CLAUDE.md](./CLAUDE.md) para las reglas de trabajo.

## Requisitos

- Node.js 22 o superior y pnpm 9 (se puede habilitar con `corepack enable pnpm`).
- Python 3.12 y [uv](https://docs.astral.sh/uv/).
- [Supabase CLI](https://supabase.com/docs/guides/cli) y Docker para los
  servicios locales de Supabase.

## Desarrollo local

Desde la raíz del repositorio:

```sh
corepack enable pnpm
pnpm install --frozen-lockfile
supabase start
supabase status
```

### Variables de entorno

La web y la API leen archivos distintos. `.env.example` está dividido en esos
dos grupos. Next.js solo carga los archivos `.env*` de `apps/web`, así que el
`.env` de la raíz no le llega a la web.

#### Web: `apps/web/.env.local`

Créalo desde la raíz. El comando copia solo las variables `NEXT_PUBLIC_*` y no
hace nada si el archivo ya existe:

```sh
[ -e apps/web/.env.local ] || grep '^NEXT_PUBLIC_' .env.example > apps/web/.env.local
```

Después sustituye los marcadores por los valores locales. `supabase status -o env`
los muestra con los nombres `API_URL`, `ANON_KEY` y `SERVICE_ROLE_KEY`. Sin las
dos variables de Supabase, la web responde con error en todas las páginas.

| Variable | Valor local |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | `API_URL` de `supabase status -o env` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `ANON_KEY` de `supabase status -o env` |
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` (aún no hay llamadas a la API) |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` (aún no se usa en ninguna pantalla) |

Estos valores quedan visibles en el navegador. Nunca pongas aquí la clave
service role ni la cadena de la base de datos. Reinicia `pnpm --filter web dev`
después de cambiar el archivo; en producción, vuelve a ejecutar el build.

#### API: `.env` en la raíz

Créalo desde la raíz. El comando no hace nada si el archivo ya existe:

```sh
[ -e .env ] || cp .env.example .env
```

Los valores de `.env.example` para la base de datos, JWKS y CORS ya apuntan al
entorno local. La API ignora las líneas `NEXT_PUBLIC_*` de este archivo; puedes borrarlas.

| Variable | Valor local |
| --- | --- |
| `DATABASE_URL` | `postgresql+asyncpg://postgres:postgres@127.0.0.1:54322/postgres` |
| `SUPABASE_JWKS_URL` | `http://127.0.0.1:54321/auth/v1/.well-known/jwks.json` |
| `CORS_ORIGINS` | `http://localhost:3000` |
| `SUPABASE_SERVICE_ROLE_KEY` | `SERVICE_ROLE_KEY` de `supabase status -o env` (la API aún no la lee) |

La clave service role es solo de servidor: no la uses ni la compartas en el
navegador. La cadena del pooler transaccional se usa en entornos remotos.

Inicia la web en una terminal desde la raíz:

```sh
pnpm --filter web dev
```

Inicia la API en otra terminal:

```sh
cd apps/api
uv sync
uv run uvicorn app.main:app --reload
```

La web queda disponible en `http://localhost:3000`, la API en
`http://localhost:8000` y su documentación interactiva en `/docs`. El endpoint
`GET /health` devuelve el estado de la API.

Para detener los servicios locales de Supabase:

```sh
supabase stop
```

## Supabase y migraciones

`supabase/migrations` es la única fuente del esquema; no se usa Alembic. Crea
una migración con `supabase migration new <nombre>` y aplícala localmente con
`supabase db reset`.

Para vincular un proyecto remoto desde la raíz:

```sh
supabase login
supabase link --project-ref <project-ref>
```

La CLI puede solicitar la contraseña de base de datos de forma interactiva. No
la pases en comandos ni la guardes en el repositorio. Usa los archivos locales
descritos arriba, el Dashboard de Supabase y los secretos protegidos del entorno
de despliegue.

Para un proyecto remoto:

- Web (`apps/web/.env.local`): `https://<project-ref>.supabase.co` en
  `NEXT_PUBLIC_SUPABASE_URL` y la clave anon del proyecto en
  `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- API (`.env`): `https://<project-ref>.supabase.co/auth/v1/.well-known/jwks.json`
  en `SUPABASE_JWKS_URL` y la cadena del pooler transaccional en `DATABASE_URL`.

Activa RLS y añade políticas explícitas para cada tabla nueva. Usa Supabase
Storage para documentos; la decisión de proveedor de video queda pendiente.

## Calidad y contrato API

```sh
pnpm --filter web lint
pnpm --filter web typecheck
pnpm --filter web test
pnpm --filter web build
```

Desde `apps/api`:

```sh
uv run ruff check app tests scripts
uv run mypy
uv run pytest
```

Después de cambiar el contrato de la API, desde la raíz exporta y regenera sus
tipos:

```sh
cd apps/api && uv run python scripts/export_openapi.py
cd ../.. && pnpm --filter web generate:api
```
