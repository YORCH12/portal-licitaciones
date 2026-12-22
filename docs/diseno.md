# Guía de diseño

Estado: propuesta de R01 ajustada en R01b, pendiente de aprobación (R02).
Muestra en `/diseno`. Hasta R03 solo se aplica en esa página: los tokens de
`globals.css` y las pantallas actuales no han cambiado.

## Decisiones del usuario (21 dic 2026)

Tras ver la primera muestra. No son el visto bueno final.

- Le gustan los colores y el avance como flexómetro.
- El modo oscuro es negro de verdad, con superficies neutras, no azul marino.
- Meta semanal, no racha diaria.
- Lecciones siempre abiertas.
- Casquito se queda como mascota, con los ajustes que pidió el cliente:
  divertido pero formal, como una plataforma de cursos para adultos. El público
  son ingenieros y profesionales con experiencia. Interfaz intuitiva, poco texto,
  con animaciones, mascota presente sin abusar y nada infantil.
- Quiere comparar otras paletas antes de elegir.

Outfit no se discutió: se mantiene.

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

Cuatro paletas por comparar en `/diseno`, con el selector fijo de arriba:

| Paleta            | Principal      | Acento             | Carácter                                                                   |
| ----------------- | -------------- | ------------------ | -------------------------------------------------------------------------- |
| A Casco y overol  | Amarillo       | Azul en enlaces    | La actual; la más cercana a Casquito y la más llamativa                    |
| B Ingeniería      | Azul profundo  | Ámbar en el avance | Sobria y familiar; el botón y el avance no compiten                        |
| C Cobre y pizarra | Cobre          | Pizarra en enlaces | Cálida y distinta; botón y avance comparten color y el error pasa a carmín |
| D Topográfico     | Verde petróleo | Ámbar en el avance | Serena; el éxito pasa a verde hoja para no confundirse con el principal    |

Los tokens llevan el prefijo `--g-` en la muestra. La fuente es `paleta.ts` en
`apps/web/src/features/platform/components/diseno`.

### Modo claro

| Token             | Uso                                   | A         | B         | C         | D         |
| ----------------- | ------------------------------------- | --------- | --------- | --------- | --------- |
| `fondo`           | Página                                | `#f2f7fd` | `#f5f7fb` | `#f5f7f9` | `#f4f8f7` |
| `superficie`      | Tarjetas y campos                     | `#ffffff` | `#ffffff` | `#ffffff` | `#ffffff` |
| `hundido`         | Pistas, elegido, deshabilitado, carga | `#e4edf8` | `#e6ebf4` | `#e7ebf0` | `#e3ecea` |
| `realce`          | Fondo de Casquito                     | `#cbe4fb` | `#d6e2fb` | `#d9e0e9` | `#cfe6e2` |
| `tinta`           | Texto, gancho y foco                  | `#14233b` | `#111c33` | `#1b2533` | `#12302d` |
| `tinta-suave`     | Texto secundario                      | `#4a5d78` | `#4b5872` | `#4d5a6b` | `#47605d` |
| `linea`           | Separadores                           | `#d3dfed` | `#d5dce9` | `#d7dde5` | `#d0dedb` |
| `linea-fuerte`    | Borde de controles                    | `#6f84a1` | `#72809a` | `#748194` | `#6d8682` |
| `principal`       | Botón principal, lección actual       | `#ffc42e` | `#1d4ed8` | `#b4541f` | `#0f766e` |
| `principal-canto` | Borde del botón principal             | `#a97000` | `#163ba6` | `#853b12` | `#0a544e` |
| `sobre-principal` | Texto sobre principal                 | `#14233b` | `#ffffff` | `#ffffff` | `#ffffff` |
| `enlace`          | Enlaces y marca de lo elegido         | `#1d5fb8` | `#1d4ed8` | `#334155` | `#0f766e` |
| `enlace-suave`    | Fondo de información                  | `#dfecfb` | `#e3ebfd` | `#e3e8ef` | `#dcf0ed` |
| `cinta`           | Flexómetro y logros                   | `#ffc42e` | `#f5a623` | `#b4541f` | `#eab308` |
| `sobre-cinta`     | Marcas de la cinta                    | `#14233b` | `#111c33` | `#ffffff` | `#12302d` |
| `aviso-suave`     | Fondo de avisos                       | `#fff0c4` | `#fdeccd` | `#fbe8dc` | `#fbf0c5` |
| `exito`           | Terminado o publicado                 | `#1a7a4c` | `#1a7a4c` | `#1a7a4c` | `#4a7a10` |
| `exito-suave`     | Fondo de confirmación                 | `#dcf3e6` | `#dcf3e6` | `#dcf3e6` | `#e9f4d7` |
| `sobre-exito`     | Sobre éxito                           | `#ffffff` | `#ffffff` | `#ffffff` | `#ffffff` |
| `error`           | Errores y borrar                      | `#bd3a26` | `#bd3a26` | `#b3123f` | `#bd3a26` |
| `error-canto`     | Borde del botón de borrar             | `#822413` | `#822413` | `#7d0a2a` | `#822413` |
| `error-suave`     | Fondo de error                        | `#fce5e0` | `#fce5e0` | `#fce4ea` | `#fce5e0` |
| `sobre-error`     | Sobre error                           | `#ffffff` | `#ffffff` | `#ffffff` | `#ffffff` |

### Modo oscuro

Negro con grises neutros, iguales en las cuatro paletas:

`fondo` `#000000`, `superficie` `#111111`, `hundido` `#222222`, `realce` `#3d3d3d`, `tinta` `#f5f5f5`, `tinta-suave` `#b5b5b5`, `linea` `#2e2e2e`, `linea-fuerte` `#7d7d7d`.

| Token             | A         | B         | C         | D         |
| ----------------- | --------- | --------- | --------- | --------- |
| `principal`       | `#ffc42e` | `#3568ee` | `#e8935f` | `#35bdaf` |
| `principal-canto` | `#ffc42e` | `#5f8bff` | `#e8935f` | `#35bdaf` |
| `sobre-principal` | `#1a1300` | `#ffffff` | `#1f0d03` | `#001a17` |
| `enlace`          | `#86bdff` | `#8fb1ff` | `#b4c3d8` | `#5fd4c7` |
| `enlace-suave`    | `#14263d` | `#15213f` | `#232a34` | `#0d2b28` |
| `cinta`           | `#ffc42e` | `#f5a623` | `#e8935f` | `#eab308` |
| `sobre-cinta`     | `#1a1300` | `#1a1000` | `#1f0d03` | `#1a1300` |
| `aviso-suave`     | `#332700` | `#352405` | `#371c0c` | `#322700` |
| `exito`           | `#5bd097` | `#5bd097` | `#5bd097` | `#9bd455` |
| `exito-suave`     | `#0f2e20` | `#0f2e20` | `#0f2e20` | `#1f2e0c` |
| `sobre-exito`     | `#000000` | `#000000` | `#000000` | `#000000` |
| `error`           | `#ff9583` | `#ff9583` | `#ff86a5` | `#ff9583` |
| `error-canto`     | `#ff9583` | `#ff9583` | `#ff86a5` | `#ff9583` |
| `error-suave`     | `#3d1a14` | `#3d1a14` | `#3d1320` | `#3d1a14` |
| `sobre-error`     | `#000000` | `#000000` | `#000000` | `#000000` |

Reglas:

- Un solo botón principal por pantalla: lo siguiente que conviene hacer.
- El color de éxito es solo para lo terminado o publicado.
- El color nunca es la única señal: lo acompañan icono o texto.
- En oscuro, el color se reserva para acciones, avance y estados. Lo elegido usa
  gris `hundido` con una marca de color `enlace`.

### Contraste (WCAG 2.1 AA)

Mínimo 4.5 para texto y 3 para iconos, bordes de control y foco. Cada celda es
claro / oscuro, redondeado hacia abajo. `paleta.test.ts` falla si un par baja del
mínimo, si éxito o error se parecen demasiado al color de marca o si el fondo
oscuro deja de ser negro neutro.

| Uso                              | Mínimo |           A |           B |           C |           D |
| -------------------------------- | -----: | ----------: | ----------: | ----------: | ----------: |
| Texto sobre el fondo             |    4.5 | 14.6 / 19.2 | 15.8 / 19.2 | 14.3 / 19.2 | 13.1 / 19.2 |
| Texto en tarjeta                 |    4.5 | 15.7 / 17.3 | 16.9 / 17.3 | 15.4 / 17.3 | 14.1 / 17.3 |
| Texto en zona hundida            |    4.5 | 13.3 / 14.5 | 14.1 / 14.5 | 12.9 / 14.5 | 11.7 / 14.5 |
| Texto sobre realce               |    4.5 |  12.0 / 9.9 |  13.0 / 9.9 |  11.6 / 9.9 |  10.8 / 9.9 |
| Texto secundario sobre el fondo  |    4.5 |  6.2 / 10.2 |  6.6 / 10.2 |  6.5 / 10.2 |  6.3 / 10.2 |
| Texto secundario en tarjeta      |    4.5 |   6.7 / 9.2 |   7.1 / 9.2 |   7.0 / 9.2 |   6.7 / 9.2 |
| Texto secundario en zona hundida |    4.5 |   5.6 / 7.7 |   5.9 / 7.7 |   5.8 / 7.7 |   5.6 / 7.7 |
| Botón principal                  |    4.5 |  9.8 / 11.5 |   6.7 / 4.8 |   4.9 / 7.8 |   5.4 / 7.8 |
| Botón de borrar                  |    4.5 |   5.5 / 9.8 |   5.5 / 9.8 |   6.8 / 9.2 |   5.5 / 9.8 |
| Enlace sobre el fondo            |    4.5 |  5.7 / 10.7 |   6.2 / 9.9 |  9.6 / 11.7 |  5.1 / 11.7 |
| Enlace en tarjeta                |    4.5 |   6.2 / 9.6 |   6.7 / 8.9 | 10.3 / 10.5 |  5.4 / 10.5 |
| Enlace en zona hundida           |    4.5 |   5.2 / 8.1 |   5.6 / 7.5 |   8.6 / 8.8 |   4.5 / 8.8 |
| Error en tarjeta                 |    4.5 |   5.5 / 8.8 |   5.5 / 8.8 |   6.8 / 8.2 |   5.5 / 8.8 |
| Terminado en tarjeta             |    4.5 |   5.3 / 9.8 |   5.3 / 9.8 |   5.3 / 9.8 |  5.1 / 10.7 |
| Aviso                            |    4.5 | 13.8 / 13.4 | 14.5 / 13.7 | 13.0 / 14.4 | 12.3 / 13.5 |
| Información                      |    4.5 | 13.1 / 14.0 | 14.1 / 14.5 | 12.5 / 13.2 | 11.9 / 13.8 |
| Confirmación                     |    4.5 | 13.5 / 13.4 | 14.5 / 13.4 | 13.2 / 13.4 | 12.3 / 13.2 |
| Mensaje de error                 |    4.5 | 13.0 / 14.2 | 14.0 / 14.2 | 12.8 / 14.6 | 11.7 / 14.2 |
| Icono de información             |      3 |   5.1 / 7.8 |   5.6 / 7.4 |   8.4 / 8.0 |   4.6 / 8.4 |
| Icono de confirmación            |      3 |   4.5 / 7.6 |   4.5 / 7.6 |   4.5 / 7.6 |   4.5 / 8.2 |
| Icono de error                   |      3 |   4.5 / 7.2 |   4.5 / 7.2 |   5.6 / 7.0 |   4.5 / 7.2 |
| Palomita de lección vista        |      3 |  5.3 / 10.9 |  5.3 / 10.9 |  5.3 / 10.9 |  5.1 / 11.9 |
| Borde de control en tarjeta      |      3 |   3.8 / 4.5 |   3.9 / 4.5 |   3.9 / 4.5 |   3.9 / 4.5 |
| Borde de control sobre el fondo  |      3 |   3.5 / 5.1 |   3.7 / 5.1 |   3.6 / 5.1 |   3.6 / 5.1 |
| Borde del botón principal        |      3 |  4.1 / 11.8 |   9.5 / 5.9 |   7.9 / 7.8 |   8.7 / 8.1 |
| Marcas de la cinta               |      3 |  9.8 / 11.5 |   8.3 / 9.2 |   4.9 / 7.8 |   7.3 / 9.6 |
| Gancho sobre la pista            |      3 | 13.3 / 14.5 | 14.1 / 14.5 | 12.9 / 14.5 | 11.7 / 14.5 |
| Marca de lo elegido              |      3 |   5.2 / 8.1 |   5.6 / 7.5 |   8.6 / 8.8 |   4.5 / 8.8 |
| Contorno de foco                 |      3 | 14.6 / 19.2 | 15.8 / 19.2 | 14.3 / 19.2 | 13.1 / 19.2 |

`linea` es decorativa: no debe ser el único borde de un control.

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

| Variante   | Cuándo                                          |
| ---------- | ----------------------------------------------- |
| Principal  | La acción que sigue, una por pantalla           |
| Secundario | Alternativas                                    |
| Borrar     | Acciones que eliminan, siempre con confirmación |
| Texto      | Descartar o posponer                            |

Estados: reposo, cursor encima, presionado, foco, guardando (`aria-busy`, con
texto que diga qué pasa) y no disponible.

## Tarjetas

- **Curso:** imagen 16:9, título y flexómetro. Sin empezar, muestra cuántas
  lecciones tiene. Toda la tarjeta es un enlace y el borde se marca con el cursor.
- **Informativa:** plana, borde `linea`.
- **Vacía:** borde discontinuo, Casquito, una frase y una acción.

## Avance

- **Ruta del curso:** temario compacto en filas de 56 px o más, con estado, título
  y duración. Palomita si está vista, color principal en la que sigue y número en
  las demás. La línea es continua en lo visto y punteada en lo que falta. Todas se
  pueden abrir y marcar en cualquier orden.
- **Flexómetro:** siempre con el texto "2 de 4 lecciones". El gancho usa `tinta`,
  oscuro en modo claro y blanco en modo oscuro, y una línea lo separa de la cinta.
- **Meta semanal:** 2, 3 o 5 días, a elección. No hay racha y fallar un día no se
  señala.
- **Logros:** lista corta con medalla pequeña, sin puntos ni niveles.

Las metas y los logros son de ejemplo; sus reglas se definen en R15.

## Casquito

| Momento         | Pose         | Tamaño |
| --------------- | ------------ | ------ |
| Bienvenida      | `wave.webp`  | 160 px |
| Vacío           | `think.webp` | 96 px  |
| Curso terminado | `cheer.webp` | 96 px  |

Fuera de esos momentos no aparece: ni en el temario, ni dando consejos, ni en
administración, pagos, textos legales o acciones que borran. `read.webp` queda
sin uso previsto. Una vez por pantalla, sobre fondo `realce` para que el overol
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
- Foco visible: contorno de 3 px `tinta`.
- Si al presionar un botón este desaparece, el foco pasa al título nuevo.
- El avance usa `progressbar` con texto y los cambios se anuncian con
  `role="status"`.
- Sin desplazamiento horizontal a 375 px, salvo tablas dentro de su marco.

## Aprobación (R02)

Pendiente. Decisiones por tomar:

1. ¿Qué paleta: A, B, C o D?
2. ¿Te convence el estilo ajustado: ruta del curso, tarjetas, botones, cierre y
   presencia de Casquito?
3. ¿`/diseno` sigue publicada o se retira antes de producción? Hoy es pública,
   pero pide a los buscadores no indexarla.

Visto bueno: _sin anotar_

## Aprobación (2026-12-21)

El usuario confirmó que el cliente aprueba la paleta **B, Ingeniería**, con este
estilo, y pidió retirar `/diseno`.
