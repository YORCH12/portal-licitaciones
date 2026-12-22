---
description: Toma la siguiente tarea, la implementa el integrador y la revisa el revisor
---

Tarea pedida: $ARGUMENTS (si está vacío, elige según las reglas de
`docs/tareas.md`).

1. Di qué tarea vas a tomar y márcala `en curso`.
2. Delega la implementación al agente `integrador`.
3. Delega la revisión al agente `revisor`, pasándole el ID y el informe.
4. Si responde `CAMBIOS`, devuelve las observaciones al `integrador` y repite la
   revisión. Máximo dos rondas; si sigue sin aprobar, detente y explícame.
5. Si aprueba, márcala `por confirmar`, resume los cambios y sugiere un mensaje
   de commit. No tomes otra tarea ni ejecutes git.

Si la tarea tiene columna `Modelo`, usa ese modelo en cada agente.
