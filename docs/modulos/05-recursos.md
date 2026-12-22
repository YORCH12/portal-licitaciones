# Recursos

## Estado

Base técnica creada; funcionalidad pendiente.

## Fase

4. Contenidos y recursos.

## Depende de

- Identidad: determinar quién accede a los recursos.
- Catálogo: asociar recursos al contenido.
- Suscripciones: definir visibilidad para miembros.

## Objetivo

Definir la gestión y entrega de materiales complementarios del portal.

## Alcance

- Pendiente de tipos de archivo, metadatos, retención y permisos.
- Supabase Storage es el servicio elegido para documentos.
- Buckets, políticas, límites de carga y retención siguen pendientes.

## Entidades y endpoints

- Entidades: por definir.
- Endpoints: por definir.

## Decisiones

- El acceso a documentos debe alinearse con RLS y políticas de Storage de
  Supabase.

## Checklist

- [ ] Definir formatos y límites de recursos.
- [ ] Acordar controles de acceso y retención.
- [x] Elegir Supabase Storage para documentos.
- [ ] Definir buckets, políticas, límites y contratos.

## Registro de avances

- 2026-10-03: se creó la estructura vacía del módulo.
- 2026-12-21: las pantallas de inicio, curso y lección listan recursos de
  ejemplo (`features/resources/mock.ts`); la descarga es simulada y no usa
  Storage.
- 2026-12-21: se migró `/app/biblioteca` (`features/resources/components`), con
  búsqueda por título y filtro por tipo en el cliente sobre los datos de
  ejemplo. La descarga sigue simulada. No se migró `RoleGate`: la pantalla no
  está protegida ni comprueba membresía.
