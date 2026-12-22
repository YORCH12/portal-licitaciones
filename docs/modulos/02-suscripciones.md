# Suscripciones

## Estado

Base técnica creada; funcionalidad pendiente.

## Fase

3. Oferta y membresía.

## Depende de

- Identidad: asociar el acceso a una persona usuaria.
- Catálogo: referenciar la oferta publicada.

## Objetivo

Definir cómo se representa la pertenencia de una persona al portal y qué
contenido habilita.

## Alcance

- Pendiente de modelo y reglas de vigencia.
- No incluye cobros ni integración con proveedores de pagos.
- El alta y renovación se definirán con una decisión de producto posterior.

## Entidades y endpoints

- Entidades: por definir.
- Endpoints: por definir.

## Decisiones

- Mantener suscripciones separadas de la pasarela de pagos; todavía no se elige
  proveedor.

## Checklist

- [ ] Definir estados, vigencia y reglas de acceso.
- [ ] Acordar procesos de alta, renovación y cancelación.
- [ ] Diseñar persistencia, contratos y pruebas.

## Registro de avances

- 2026-10-03: se creó la estructura vacía del módulo.
- 2026-12-21: los planes activos vuelven a ser legibles sin sesión
  (`plans_select_anon`).
