---
description: Encadena tareas sin intervención, con integrador, revisor y aprobador
---

Repite mientras haya una tarea de `agente` disponible en `docs/tareas.md`:

1. Márcala `en curso` y delégala al `integrador`.
2. Delega la revisión al `revisor`. Con `CAMBIOS`, vuelve al `integrador`.
3. Si el revisor aprueba, márcala `por confirmar` y delega al `aprobador`.
4. Con `APROBADO`, pasa a la siguiente tarea.

Máximo dos rondas de correcciones por tarea. Detente y explica por qué si se
agotan, si el aprobador responde `DECISIÓN`, o si falla un commit o un push.
No empieces otra tarea con cambios sin guardar.

Si la tarea tiene columna `Modelo`, usa ese modelo en cada agente.
