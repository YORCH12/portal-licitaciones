# Lista de tareas

Estados: `pendiente`, `en curso`, `por confirmar` (aprobada por el revisor,
falta tu commit), `hecha`, `bloqueada`. Responsable `tú` significa que los
agentes no la toman. Se toma la primera tarea `pendiente` de `agente`, de
arriba abajo, cuyas dependencias estén `por confirmar` o `hecha`.

| ID  | Tarea | Responsable | Depende de | Listo cuando | Estado |
| --- | ----- | ----------- | ---------- | ------------ | ------ |
| T01 | Guardar en git los cambios del 21 dic | tú | | Commit hecho | hecha |
| T02 | Subir las tres migraciones al Supabase de desarrollo | tú | T01 | `supabase migration list` muestra las cuatro aplicadas | pendiente |
| T03 | Activar el Custom Access Token Hook en el panel | tú | T02 | El JWT incluye `user_role` | pendiente |
| T04 | Que la web lea sus variables: documentar `apps/web/.env.local` en README y `.env.example` | agente | | Las instrucciones separan variables de web y API; web pasa lint y build | hecha |
| T05 | Crear `dialog`, `alert-dialog`, `sheet`, `textarea`, `toggle` y `toggle-group` con Base UI | agente | | Existen en `components/ui`; web pasa typecheck, lint y build | hecha |
| T06 | Igualar `Progress` y botón `destructive` a la maqueta y usar una sola utilidad de clases | agente | | Ningún componente importa `cn` de otra fuente que la elegida; web pasa typecheck, lint, test y build | en curso |
| T07 | Migrar `config`, `types` y `lib/format` | agente | | Web pasa typecheck y lint | pendiente |
| T08 | Migrar `components/app` (AppLink, AppImage y estados) | agente | T05, T07 | Sin imports de TanStack; web pasa typecheck, lint y build | pendiente |
| T09 | Migrar layout del suscriptor y cambiar `/dashboard` por `/app` | agente | T08 | `/app` compila y muestra la navegación | pendiente |
| T10 | Migrar Dashboard, Cursos, Curso y Lección con datos simulados | agente | T09 | Las cuatro rutas compilan; web pasa las cuatro comprobaciones | pendiente |
| T11 | Migrar Biblioteca, Cuenta y las dos pantallas del Analizador con datos simulados | agente | T09 | Las cuatro rutas compilan; web pasa las cuatro comprobaciones | pendiente |
| T12 | Migrar landing y páginas legales | agente | T08 | `/`, `/legal/terminos` y `/legal/privacidad` compilan | pendiente |
| T13 | Migrar layout y pantallas de administración con datos simulados | agente | T08 | Las seis rutas compilan; web pasa las cuatro comprobaciones | pendiente |
| T14 | Actualizar `CLAUDE.md` y ADR 0002 con las decisiones ya tomadas | tú | | Sin contradicciones con el historial | pendiente |
| T15 | Pantallas de acceso y protección de rutas | agente | T03, T14 | Requiere tu decisión explícita | bloqueada |
| T16 | Inventariar el repo y proponer la limpieza y la estructura, sin mover ni borrar | agente | T01 | `docs/limpieza.md` lista cada archivo a borrar o mover, con motivo y evidencia de que nada lo usa | pendiente |
| T17 | Aplicar la limpieza aprobada, ordenar la estructura y actualizar el README | agente | T16 | Solo se tocó lo aprobado; no quedan enlaces ni rutas rotas; el README describe lo que hay; pasan las comprobaciones de web, API y base de datos | bloqueada |

## Notas de T16 y T17

- T17 se desbloquea cuando apruebes `docs/limpieza.md`.
- Candidatos a revisar, no a borrar sin comprobar: SVG de ejemplo en
  `apps/web/public`, `lucide-react` sin uso, `.gitkeep` sobrantes, contrato
  OpenAPI duplicado en YAML y JSON, y documentos con decisiones antiguas.
- Fuera del repo (`../lovable-source`, `../supabase`, `../.env*`): solo se
  mencionan en el inventario; los agentes no los tocan.
  `../simple-gateway-project` es la referencia de la migración y se conserva.
- No se borran ni reescriben migraciones de `supabase/migrations`.
- El README debe cubrir: qué es el proyecto, estado actual, estructura,
  variables de entorno, cómo correr web, API y base de datos, cómo probar y
  cómo tomar tareas.
