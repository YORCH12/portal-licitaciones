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
| T06 | Igualar `Progress` y botón `destructive` a la maqueta y usar una sola utilidad de clases | agente | | Ningún componente importa `cn` de otra fuente que la elegida; web pasa typecheck, lint, test y build | hecha |
| T07 | Migrar `config`, `types` y `lib/format` | agente | | Web pasa typecheck y lint | hecha |
| T08 | Migrar `components/app` (AppLink, AppImage y estados) | agente | T05, T07 | Sin imports de TanStack; web pasa typecheck, lint y build | hecha |
| T09 | Migrar layout del suscriptor y cambiar `/dashboard` por `/app` | agente | T08 | `/app` compila y muestra la navegación | hecha |
| T10 | Migrar Dashboard, Cursos, Curso y Lección con datos simulados | agente | T09 | Las cuatro rutas compilan; web pasa las cuatro comprobaciones | hecha |
| T11 | Migrar Biblioteca, Cuenta y las dos pantallas del Analizador con datos simulados | agente | T09 | Las cuatro rutas compilan; web pasa las cuatro comprobaciones | hecha |
| T12 | Migrar landing y páginas legales | agente | T08 | `/`, `/legal/terminos` y `/legal/privacidad` compilan | hecha |
| T13 | Migrar layout y pantallas de administración con datos simulados | agente | T08 | Las seis rutas compilan; web pasa las cuatro comprobaciones | hecha |
| T14 | Actualizar `CLAUDE.md` y ADR 0002 con las decisiones ya tomadas | tú | | Sin contradicciones con el historial | pendiente |
| T15 | Pantallas de acceso y protección de rutas | agente | T03, T14 | Requiere tu decisión explícita | bloqueada |
| T16 | Inventariar el repo y proponer la limpieza y la estructura, sin mover ni borrar | agente | T01 | `docs/limpieza.md` lista cada archivo a borrar o mover, con motivo y evidencia de que nada lo usa | hecha |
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

## Fase R: rediseño amigable

Estilo profesional para ingenieros con experiencia, al modo de una plataforma de
cursos para adultos: intuitivo, con poco texto, animaciones sobrias y Casquito
solo en momentos puntuales. Identidad propia, sin copiar otras marcas. Desde estas
tareas la referencia visual es `docs/diseno.md`, no la maqueta de Lovable. Se
modifica `apps/web`; `../simple-gateway-project` no se toca. `Modelo` es el que
deben usar el integrador, el revisor y el aprobador en esa tarea.

| ID  | Tarea | Responsable | Depende de | Listo cuando | Modelo | Estado |
| --- | ----- | ----------- | ---------- | ------------ | ------ | ------ |
| R01 | Guía de diseño: colores, tipografía, botones con relieve, tarjetas, mascota, movimiento, tono y accesibilidad, con una página de muestra en `/diseno` | agente | | `docs/diseno.md` cubre claro y oscuro con contraste AA; `/diseno` compila y muestra cada pieza | opus | hecha |
| R01b | Ajuste pedido por el cliente: estilo profesional (educación para ingenieros con experiencia), menos texto, animaciones sobrias, oscuro en negro, meta semanal, lecciones abiertas y varias paletas comparables en `/diseno` | agente | R01 | Guía actualizada; `/diseno` permite cambiar de paleta en claro y oscuro; todas cumplen AA | opus | hecha |
| R02 | Revisar `/diseno` y aprobar o pedir cambios | tú | R01b | Tu visto bueno anotado en `docs/diseno.md` | | hecha |
| R03 | Aplicar la paleta B y el estilo aprobado a tokens y componentes `ui`, y retirar `/diseno` | agente | R02 | Sin colores fijos en componentes; `/diseno` y sus piezas no existen ni se referencian; la prueba de contraste cubre los tokens reales en claro y oscuro; pasan las cuatro comprobaciones | opus | hecha |
| R03b | Cambiar el nombre del producto a APCOM en todo el portal (marca, títulos, metadatos, logo de texto) | agente | R03 | No queda «Cuantía» ni el nombre genérico anterior en la interfaz; pasan las cuatro comprobaciones | sonnet | hecha |
| R03c | Sección del instructor en la landing con `docs/instructor.md` y su foto; quitar promesas de funciones que no existen | agente | R03b | Solo aparece lo autorizado en `docs/instructor.md`; foto optimizada y sin metadatos; la landing no promete factura ni borrado de documentos; pasan las cuatro comprobaciones | sonnet | hecha |
| R04 | Rediseñar la navegación del suscriptor (escritorio y móvil) | agente | R03 | Usable a 375, 768 y 1280 px y con teclado | sonnet | hecha |
| R05 | Prototipo del inicio y del curso como ruta profesional (temario compacto con lecciones siempre abiertas), con progreso, meta semanal y logros discretos simulados | agente | R04 | `/app` y el curso muestran la ruta y la meta semanal; se ve qué hacer a continuación; datos marcados como de ejemplo | opus | hecha |
| R05b | Sección «Por qué vale la pena» en la landing con `docs/propuesta-valor.md`, separando lo incluido de lo que llegará | agente | R05 | Texto breve y claro; todo lo que no existe va como «Próximamente» y fuera del precio; no promete ganar licitaciones; pasan las cuatro comprobaciones | sonnet | hecha |
| R06 | Probar el prototipo y aprobarlo | tú | R05 | Tu visto bueno antes de extenderlo | | pendiente |
| R07 | Lección y aula: video, recursos, marcar como vista y cierre breve al completar | agente | R06 | Respeta `prefers-reduced-motion`; pasan las cuatro comprobaciones | sonnet | pendiente |
| R08 | Biblioteca, analizador y cuenta | agente | R06 | Estados de carga, vacío y error con el nuevo estilo | sonnet | pendiente |
| R09 | Landing y legales | agente | R06 | Sin prometer funciones que no existen | sonnet | pendiente |
| R10 | Administración esencial: inicio con pocas cifras, lo pendiente y accesos a subir video, cursos, recursos y usuarios | agente | R03 | Cada acción frecuente está a un clic del inicio; más sobrio que el panel del suscriptor | opus | pendiente |
| R11 | Subir videos de clase (simulado): elegir curso y lección, arrastrar archivo, progreso, estados y publicar | agente | R10 | Flujo completo con éxito, error y cancelación; avisa que no sube nada | sonnet | pendiente |
| R12 | Cursos, recursos y usuarios del admin con el nuevo estilo | agente | R10 | Las seis rutas de admin usan la guía; pasan las cuatro comprobaciones | sonnet | pendiente |
| R13 | Revisión final de accesibilidad, móvil y modo oscuro en todas las rutas | agente | R07, R08, R09, R11, R12 | Informe en `docs/revision-diseno.md` y fallos corregidos | opus | pendiente |
| R14 | Subida real de video a Bunny Stream | agente | R11, T15 | Requiere tu decisión: cuenta de pago, credenciales y endpoints | opus | bloqueada |
| R15 | Meta semanal y logros con datos reales | agente | R06, T15 | Requiere definir las reglas y las tablas | opus | bloqueada |

## Notas de la Fase R

Sugerencias de la revisión de R03, por aplicar:

- R04: la opción activa del menú usa fondo gris `muted` con marca `link`, en vez
  de `bg-primary-soft`, como pide `docs/diseno.md`.
- R04 y siguientes: ningún texto baja de 14 px (`text-sm`); corregir los que
  queden en cada pantalla que se rediseñe.

Sugerencias de la revisión de R04, pendientes (para R10 o R12):

- En el menú lateral contraído, la etiqueta emergente no se cierra con Escape
  (`SideNav`, compartido con administración).
- `AdminMobileMenu` aún marca la opción activa con `bg-primary-soft`, en vez de
  `muted` con marca `link`.

Sugerencias de la revisión de R05, pendientes (para R07):

- A 1280 x 800, el aviso emergente tapa el botón «Ir al curso» de la lección.
- «Reproductor simulado» usa `text-xs`; el mínimo es `text-sm`.
- La lección muestra dos botones principales; debe quedar uno.

Sugerencias de la revisión de R05b, pendientes (para R09):

- La lista de planes incluye «Actualizaciones de contenido» y «Cancelación desde
  tu cuenta»; revisar que no prometan algo que todavía no existe.
- Revisar el titular «Aprende a ganar licitaciones de obra, paso a paso», para
  que no suene a promesa de ganar.

## Fase F: herramientas para cada licitación

Salen de `docs/propuesta-valor.md`. Lo que no esté en `hecha` se anuncia como
«Próximamente». Ninguna empieza sin que el usuario lo pida.

| ID | Tarea | Responsable | Depende de | Listo cuando | Modelo | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| F01 | Decidir proveedor de IA, gasto máximo por análisis y cuánto tiempo se guardan los documentos | tú | — | Decisión anotada en `docs/adr/` | — | pendiente |
| F02 | Redactar borradores del aviso de privacidad y términos según esa decisión; los revisa un abogado | agente | F01 | Borradores completos, sin promesas que el sistema no cumpla | opus | pendiente |
| F03 | Analizador real: subir PDF, extraer texto y devolver hallazgos con la cláusula citada | agente | F01, T15 | Probado con bases reales de ejemplo; cada usuario solo ve sus documentos | opus | pendiente |
| F04 | Checklist: modelo de datos y extracción de requisitos desde las bases | agente | F03 | Migración con RLS y pgTAP; cada requisito cita su origen | opus | pendiente |
| F05 | Checklist: pantalla con responsable, fecha y avance | agente | F04 | Crear, asignar y marcar requisitos en móvil y escritorio | sonnet | pendiente |
| F06 | Calendario del concurso: visita, aclaraciones, entrega y fallo, con descarga a tu calendario | agente | F04 | Fechas editables y archivo .ics válido | sonnet | pendiente |
| F07 | Avisos por correo y WhatsApp | agente | F06 + proveedor y costo | Con consentimiento y baja en cada aviso | opus | bloqueada |
| F08 | Datos de la empresa y llenado de cartas y formatos | agente | T15, F02 | Genera al menos dos formatos revisados por el ingeniero | sonnet | pendiente |
| F09 | Revisor antes de entregar: faltantes, vencidos e inconsistencias | agente | F04, F08 | Probado con una propuesta con errores conocidos; aclara que no garantiza la aceptación | opus | pendiente |
| F10 | Entregar fórmulas, casos de prueba y rangos de precios unitarios | ingeniero | — | Hoja con al menos tres casos resueltos | — | pendiente |
| F11 | Asistente de precios unitarios: salario real, indirectos y financiamiento | agente | F10, T15 | Los cálculos coinciden con los casos del ingeniero | opus | pendiente |
| F12 | Investigar qué permiten consultar Compras MX y otras fuentes oficiales | agente | — | Informe con fuentes, condiciones de uso y límites; sin extraer datos | opus | pendiente |
| F13 | Radar de convocatorias por estado, especialidad y monto | agente | F12, F07 | Solo usa fuentes permitidas | opus | bloqueada |
| F14 | Análisis de fallos: ganador, monto y motivos de desechamiento | agente | F12 | Cada dato enlaza a su fallo publicado | opus | bloqueada |
| F15 | Simulador de licitación evaluado con IA | agente | F03 + casos del ingeniero | Un caso completo con rúbrica aprobada | opus | bloqueada |
| F16 | Meta semanal y retos con avance real guardado | agente | T15 | El avance persiste entre sesiones | sonnet | pendiente |
| F17 | Constancias verificables | agente | F16 | Cada constancia se comprueba con un código, sin exponer datos personales | sonnet | pendiente |
| F18 | Tutor con IA que cita el minuto de la clase | agente | R14 + transcripciones | Cada respuesta enlaza al minuto; si no sabe, lo dice | opus | bloqueada |
| F19 | Sesiones en vivo y revisión por experto, con cobro aparte | tú | precio y pagos | Definidos formato, precio y quién atiende | — | bloqueada |
| F20 | Plan para empresas con varios usuarios y expediente compartido | agente | pagos + decisión de precio | Ninguna empresa ve datos de otra, comprobado con pgTAP | opus | bloqueada |
