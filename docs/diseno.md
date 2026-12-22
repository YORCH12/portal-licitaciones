# Guía de diseño

Estado: aprobada el 21 dic 2026 con la paleta B, "Ingeniería". Los tokens y los
componentes de `components/ui` ya la aplican (R03); las pantallas se rediseñan a
partir de R04.

## Decisiones

- Paleta B: azul profundo para actuar y ámbar para el avance.
- El avance se muestra como flexómetro.
- El modo oscuro es negro de verdad, con superficies neutras, no azul marino.
- Meta semanal, no racha diaria.
- Lecciones siempre abiertas.
- Casquito se queda como mascota, sin abusar.
- El público son ingenieros y profesionales con experiencia: divertido pero
  formal, intuitivo, con poco texto, con animaciones y nada infantil.

## Idea

Una plataforma de formación profesional: se ve qué sigue, cuánto llevas y nada
más. La personalidad está en detalles de obra, no en la decoración:

- **Flexómetro:** la barra de avance es una cinta de medir.
- **Línea de plano:** une las lecciones del temario.
- **Tuerca:** la medalla de los logros, en tamaño pequeño.
- **Casquito:** aparece en momentos puntuales.

No se copian marca, colores distintivos, ilustraciones ni textos de otras
plataformas.

## Color

La fuente es `apps/web/src/app/globals.css`. En Tailwind cada token es una clase:
`bg-tape`, `text-link`, `border-input`. No se escriben colores fijos en los
componentes. Los demás nombres de shadcn (`popover`, `secondary`, `accent`,
`sidebar-*`, `chart-*`) son alias de estos.

| Token                    | Uso                                    | Claro     | Oscuro    |
| ------------------------ | -------------------------------------- | --------- | --------- |
| `background`             | Página                                 | `#f5f7fb` | `#000000` |
| `card`                   | Tarjetas, campos y menús               | `#ffffff` | `#111111` |
| `muted`                  | Pistas, elegido, deshabilitado y carga | `#e6ebf4` | `#222222` |
| `sky`                    | Realce: fondo de Casquito y bienvenida | `#d6e2fb` | `#3d3d3d` |
| `foreground`             | Texto y gancho del flexómetro          | `#111c33` | `#f5f5f5` |
| `muted-foreground`       | Texto secundario                       | `#4b5872` | `#b5b5b5` |
| `border`                 | Separadores                            | `#d5dce9` | `#2e2e2e` |
| `input`                  | Borde de controles                     | `#72809a` | `#7d7d7d` |
| `ring`                   | Contorno de foco                       | `#111c33` | `#f5f5f5` |
| `primary`                | Botón principal, lección que sigue     | `#1d4ed8` | `#3568ee` |
| `primary-hover`          | Principal con el cursor encima         | `#163eb0` | `#2954c3` |
| `primary-edge`           | Borde del botón principal              | `#163ba6` | `#5f8bff` |
| `primary-foreground`     | Texto sobre principal                  | `#ffffff` | `#ffffff` |
| `primary-soft`           | Fondo de información                   | `#e3ebfd` | `#15213f` |
| `link`                   | Enlaces y marca de lo elegido          | `#1d4ed8` | `#8fb1ff` |
| `tape`                   | Flexómetro, logros y riesgo medio      | `#f5a623` | `#f5a623` |
| `tape-foreground`        | Marcas y texto sobre la cinta          | `#111c33` | `#1a1000` |
| `warning-soft`           | Fondo de avisos                        | `#fdeccd` | `#352405` |
| `success`                | Terminado o publicado                  | `#1a7a4c` | `#5bd097` |
| `success-foreground`     | Sobre éxito                            | `#ffffff` | `#000000` |
| `success-soft`           | Fondo de confirmación                  | `#dcf3e6` | `#0f2e20` |
| `destructive`            | Errores y borrar                       | `#bd3a26` | `#ff9583` |
| `destructive-hover`      | Borrar con el cursor encima            | `#9a2e1d` | `#ffa494` |
| `destructive-edge`       | Borde del botón de borrar              | `#822413` | `#ff9583` |
| `destructive-foreground` | Sobre error                            | `#ffffff` | `#000000` |
| `destructive-soft`       | Fondo de error                         | `#fce5e0` | `#3d1a14` |

`overlay` es el velo de los diálogos: negro al 80 % en ambos modos.

Reglas:

- Un solo botón principal por pantalla: lo siguiente que conviene hacer.
- El color de éxito es solo para lo terminado o publicado.
- El color nunca es la única señal: lo acompañan icono o texto.
- En oscuro, el color se reserva para acciones, avance y estados. Lo elegido usa
  gris `muted` con una marca de color `link`.

### Contraste (WCAG 2.1 AA)

Mínimo 4.5 para texto y 3 para iconos, bordes de control y foco. Cifras
redondeadas hacia abajo. `apps/web/src/app/globals.test.ts` lee los tokens reales
y falla si un par baja del mínimo en claro u oscuro, si éxito o error se parecen
demasiado al color de marca o si el fondo oscuro deja de ser negro neutro.

| Uso                                | Mínimo | Claro | Oscuro |
| ---------------------------------- | -----: | ----: | -----: |
| Texto sobre el fondo               |    4.5 |  15.8 |   19.2 |
| Texto en tarjeta                   |    4.5 |  16.9 |   17.3 |
| Texto en menús                     |    4.5 |  16.9 |   17.3 |
| Texto en zona hundida              |    4.5 |  14.1 |   14.5 |
| Texto en opción señalada           |    4.5 |  14.1 |   14.5 |
| Texto sobre realce                 |    4.5 |  13.0 |    9.9 |
| Texto secundario sobre el fondo    |    4.5 |   6.6 |   10.2 |
| Texto secundario en tarjeta        |    4.5 |   7.1 |    9.2 |
| Texto secundario en zona hundida   |    4.5 |   5.9 |    7.7 |
| Texto secundario sobre realce      |    4.5 |   5.4 |    5.2 |
| Botón principal                    |    4.5 |   6.7 |    4.8 |
| Botón principal con cursor         |    4.5 |   8.9 |    6.6 |
| Botón de borrar                    |    4.5 |   5.5 |    9.8 |
| Botón de borrar con cursor         |    4.5 |   7.5 |   10.9 |
| Etiqueta de riesgo medio           |    4.5 |   8.3 |    9.2 |
| Texto sobre éxito                  |    4.5 |   5.3 |   10.9 |
| Enlace sobre el fondo              |    4.5 |   6.2 |    9.9 |
| Enlace en tarjeta                  |    4.5 |   6.7 |    8.9 |
| Enlace en zona hundida             |    4.5 |   5.6 |    7.5 |
| Error sobre el fondo               |    4.5 |   5.1 |    9.8 |
| Error en tarjeta                   |    4.5 |   5.5 |    8.8 |
| Error en opción señalada           |    4.5 |   4.5 |    7.2 |
| Terminado sobre el fondo           |    4.5 |   4.9 |   10.9 |
| Terminado en tarjeta               |    4.5 |   5.3 |    9.8 |
| Aviso                              |    4.5 |  14.5 |   13.7 |
| Información                        |    4.5 |  14.1 |   14.5 |
| Confirmación                       |    4.5 |  14.5 |   13.4 |
| Mensaje de error                   |    4.5 |  14.0 |   14.2 |
| Icono de información               |      3 |   5.6 |    7.4 |
| Icono de confirmación              |      3 |   4.5 |    7.6 |
| Icono de terminado en fila elegida |      3 |   4.4 |    8.2 |
| Borde de control en tarjeta        |      3 |   3.9 |    4.5 |
| Borde de control sobre el fondo    |      3 |   3.7 |    5.1 |
| Borde del botón principal          |      3 |   9.5 |    5.9 |
| Interruptor apagado                |      3 |   3.9 |    4.5 |
| Gancho sobre la pista              |      3 |  14.1 |   14.5 |
| Contorno de foco sobre el fondo    |      3 |  15.8 |   19.2 |
| Contorno de foco en tarjeta        |      3 |  16.9 |   17.3 |

`border` es decorativa: no debe ser el único borde de un control.

## Letra

Outfit, ya instalada, sin fuentes nuevas.

| Uso               | Tamaño                | Peso      |
| ----------------- | --------------------- | --------- |
| Titular           | 28 a 40 px            | 700       |
| Título de sección | 22 a 26 px            | 700       |
| Título de tarjeta | 18 px                 | 600       |
| Texto             | 16 px, interlínea 1.5 | 400       |
| Botón             | 16 px                 | 600       |
| Dato menor        | 14 px                 | 400 a 600 |

Nada por debajo de 14 px. Líneas de hasta unos 62 caracteres. Mayúscula solo al
inicio. Cifras del mismo ancho en avances, tablas y precios.

## Forma y espacio

- Radios: control 8 px, tarjeta 12 px, marcas pequeñas 6 px.
- Bordes de 1 px. Sin sombras difusas.
- Espacios en múltiplos de 4 px; 20 px dentro de tarjetas y 64 px entre
  secciones.

## Botones

Casi planos: borde de 1 px y 1 px más abajo. Al presionar bajan 1 px. Altura
mínima de 44 px.

| Variante   | En `Button`   | Cuándo                                          |
| ---------- | ------------- | ----------------------------------------------- |
| Principal  | `default`     | La acción que sigue, una por pantalla           |
| Secundario | `outline`     | Alternativas                                    |
| Borrar     | `destructive` | Acciones que eliminan, siempre con confirmación |
| Texto      | `link`        | Descartar o posponer                            |
| Icono      | `ghost`       | Controles de solo icono, como el cambio de tema |

Estados: reposo, cursor encima, presionado, foco, guardando (`aria-busy`, con
texto que diga qué pasa) y no disponible.

## Tarjetas

- **Curso:** imagen 16:9, título y flexómetro. Sin empezar, muestra cuántas
  lecciones tiene. Toda la tarjeta es un enlace y el borde se marca con el cursor.
- **Informativa:** plana, borde `border`.
- **Vacía:** borde discontinuo, Casquito, una frase y una acción.

## Avance

- **Ruta del curso:** temario compacto en filas de 56 px o más, con estado, título
  y duración. Palomita si está vista, color principal en la que sigue y número en
  las demás. La línea es continua en lo visto y punteada en lo que falta. Todas se
  pueden abrir y marcar en cualquier orden.
- **Flexómetro:** siempre con el texto "2 de 4 lecciones". El gancho usa `foreground`,
  oscuro en modo claro y blanco en modo oscuro, y una línea lo separa de la cinta.
- **Meta semanal:** 2, 3 o 5 días, a elección. No hay racha y fallar un día no se
  señala.
- **Logros:** lista corta con medalla pequeña, sin puntos ni niveles.

Las metas y los logros son de ejemplo; sus reglas se definen en R15.

## Casquito

| Momento         | Pose         | Tamaño                 |
| --------------- | ------------ | ---------------------- |
| Bienvenida      | `wave.webp`  | 160 px; 96 px en móvil |
| Vacío           | `think.webp` | 96 px                  |
| Curso terminado | `cheer.webp` | 96 px                  |

Fuera de esos momentos no aparece: ni en el temario, ni dando consejos, ni en
administración, pagos, textos legales o acciones que borran. `read.webp` queda
sin uso previsto. Una vez por pantalla, sobre fondo `sky` para que el overol
se distinga en negro. `alt` vacío si el texto contiguo ya dice lo mismo. No se
deforma ni se recolorea.

## Movimiento

| Ritmo  | Duración | Uso                                                     |
| ------ | -------- | ------------------------------------------------------- |
| Rápido | 120 ms   | Presionar, pasar el cursor                              |
| Normal | 240 ms   | Palomita al marcar, cambio de lo elegido                |
| Cierre | 500 ms   | Extender la cinta, entrada de Casquito, curso terminado |

La celebración es eso: la cinta se completa, el panel entra y dice "Curso
terminado". Sin confeti, saltos ni sonido. Solo la carga se repite. Con
`prefers-reduced-motion` no hay animaciones: queda el resultado.

## Tono

De tú, como un colega con experiencia. Primero el dato o la acción; si una frase
no ayuda a decidir, se quita.

| Así                                                        | Así no                                |
| ---------------------------------------------------------- | ------------------------------------- |
| Retomar lección 3                                          | Continuar                             |
| No pudimos abrir el PDF. Prueba con uno de menos de 20 MB. | Error 413                             |
| 2 de 3 días                                                | ¡Vas a perder tu racha!               |
| Curso terminado                                            | ¡¡Eres un crack de las licitaciones!! |
| Aún no empiezas un curso.                                  | No hay datos                          |

Los errores dicen qué falló y qué hacer. No se prometen resultados ni funciones
que no existen.

## Administración

Misma base, más densa:

- Sin ruta, meta, logros ni Casquito.
- El inicio muestra tres cifras como máximo, lo que está por resolver y accesos a
  subir video, cursos, recursos y usuarios.
- Cada pendiente trae su acción al lado.

## Accesibilidad

- Zonas táctiles de 44 px o más, incluidos los enlaces del índice.
- Foco visible: contorno de 3 px `ring`.
- Si al presionar un botón este desaparece, el foco pasa al título nuevo.
- El avance usa `progressbar` con texto y los cambios se anuncian con
  `role="status"`.
- Sin desplazamiento horizontal a 375 px, salvo tablas dentro de su marco.

## Piezas

| Pieza                                | Dónde                                     | Estado                          |
| ------------------------------------ | ----------------------------------------- | ------------------------------- |
| Botones, campos, diálogos, etiquetas | `components/ui`                           | En uso                          |
| Barra del flexómetro                 | `components/ui/progress`                  | En uso en las tarjetas de curso |
| Flexómetro con texto                 | `components/app/TapeProgress`             | En uso                          |
| Aviso                                | `components/app/Notice`                   | Lista para usar                 |
| Medalla de logro                     | `components/app/AchievementBadge`         | En uso                          |
| Ruta del curso                       | `features/catalog/components/LessonRoute` | En uso                          |
| Meta semanal                         | `features/platform/components/WeeklyGoal` | En uso                          |
| Casquito con fondo de realce         | `components/app/Mascot`, con `framed`     | En uso en vacíos y errores      |

Las rutas parten de `apps/web/src`.

## Aprobación

21 dic 2026: el usuario confirmó que el cliente aprueba la paleta B,
"Ingeniería", con este estilo. La página de muestra se retiró a petición suya.
