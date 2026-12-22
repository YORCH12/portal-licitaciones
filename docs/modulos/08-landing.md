# Landing

## Estado

Interfaz migrada desde la maqueta, con datos simulados.

## Fase

3. Oferta y membresía.

## Depende de

- Catálogo: información pública de la oferta.
- Plataforma: aplicación web y convenciones transversales.

## Objetivo

Presentar el propósito y la oferta de APCOM a personas visitantes.

## Alcance

- `/` muestra presentación con lector de bases de ejemplo, beneficios, temario,
  instructor, «Por qué vale la pena», planes y preguntas frecuentes (`features/landing/components`).
- `/legal/terminos` y `/legal/privacidad` solo tienen el título, como la maqueta:
  falta el texto legal.
- "Suscribirme" e "Ingresar" (`components/app/AccessButton`) solo muestran un
  aviso; no hay registro, sesión ni cobros. En T15 pasan a ser enlaces.
- Provisional, por revisar antes de publicar: respuestas frecuentes (pendientes
  de revisión legal), precios de
  ejemplo y correo de contacto `contacto@apcom.example`.
- No incluye captura de leads ni analítica de terceros.

## Entidades y endpoints

- Entidades: por definir.
- Endpoints: por definir.

## Decisiones

- La experiencia pública se organiza en el grupo de rutas `(public)` de Next.js.

## Checklist

- [ ] Acordar audiencia, mensajes y contenido.
- [x] Definir navegación.
- [ ] Acordar requisitos de accesibilidad.
- [x] Implementar la experiencia responsive.
- [ ] Validarla en dispositivos.
- [ ] Redactar los textos legales.

## Registro de avances

- 2026-10-03: se creó la página placeholder pública.
- 2026-12-21: se migraron la landing y las páginas legales (T12).
- 2026-12-21: el producto pasa a llamarse APCOM en la marca, los títulos y los
  metadatos de la web (R03b). La marca sale de `brand.name`.
- 2026-12-21: la sección del instructor muestra los datos autorizados en
  `docs/instructor.md` (`brand.instructor`) y su foto, recortada y sin metadatos,
  en `public/images/instructor-jorge-mendoza.jpg`. Se quitaron de las preguntas
  frecuentes la factura y el borrado de documentos, que no existen (R03c).
- 2026-12-21: sección «Por qué vale la pena» (R05b) con el texto de
  `docs/propuesta-valor.md`: lo incluido aparte de lo que llegará («Próximamente»,
  sin fecha y fuera del precio). Planes aclara que no lo incluye y las cifras del
  temario se marcan como de ejemplo.
