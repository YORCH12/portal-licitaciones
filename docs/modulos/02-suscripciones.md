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
- 2026-12-21: `/app/cuenta` muestra el plan y su renovación
  (`features/subscriptions/components/PlanPanel`) con datos simulados en
  `features/subscriptions/mock.ts` (planes Mensual y Anual, suscripción
  activa). "Administrar suscripción" solo muestra un aviso de pago simulado; no
  hay pasarela. El aviso de cobro vencido depende del estado de esos datos, no
  de una sesión. La fecha de renovación de ejemplo (14 de diciembre de 2026) ya
  pasó. Los precios son de ejemplo.
- 2026-12-21: la landing muestra los planes Mensual y Anual desde
  `features/subscriptions/mock.ts`; "Suscribirme" es un aviso simulado.
