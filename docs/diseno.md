# Guía de diseño

Estado: propuesta de R01, pendiente de aprobación (R02). Muestra en `/diseno`.
Hasta R03 solo se aplica en esa página: los tokens de `globals.css` y las
pantallas actuales no han cambiado.

## Idea

Aprender licitaciones con la claridad de un juego: siempre se ve qué sigue,
cuánto llevas y qué lograste. El público es profesional: lo lúdico está en las
formas, el movimiento y la mascota; el texto se mantiene serio y cercano.

La identidad sale de la obra y de Casquito, no de otra app:

- **Trazo de plano:** el camino de lecciones une losas con líneas que doblan en
  ángulo recto.
- **Flexómetro:** la barra de avance es una cinta de medir.
- **Tuerca:** los logros son hexágonos.
- **Casco:** marca los días de estudio y da el color principal.

No se usan marca, mascota, ilustraciones, sonidos ni textos de Duolingo, ni sus
señas más reconocibles: verde como color principal, llama para la racha, vidas,
botones en mayúsculas.

## Color

Cada familia tiene un solo trabajo. En la muestra los tokens llevan el prefijo
`--g-`; la fuente es `paleta.ts` en
`apps/web/src/features/platform/components/diseno`.

| Token          | Claro     | Oscuro    | Uso                                     |
| -------------- | --------- | --------- | --------------------------------------- |
| `fondo`        | `#f2f7fd` | `#0e1829` | Fondo de página                         |
| `superficie`   | `#ffffff` | `#17253c` | Tarjetas y campos                       |
| `hundido`      | `#e4edf8` | `#22344f` | Pistas, deshabilitados, carga           |
| `tinta`        | `#14233b` | `#ecf3fb` | Texto y contorno de foco                |
| `tinta-suave`  | `#4a5d78` | `#abbdd6` | Texto secundario                        |
| `linea`        | `#d3dfed` | `#2d4162` | Separadores y borde de tarjeta plana    |
| `linea-fuerte` | `#6f84a1` | `#7a91b3` | Borde y canto de controles              |
| `cielo`        | `#cbe4fb` | `#34618f` | Fondo de Casquito y cabeceras           |
| `casco`        | `#ffc42e` | `#ffc42e` | Botón principal, lección actual, avance |
| `casco-canto`  | `#a97000` | `#a87200` | Canto del amarillo                      |
| `casco-suave`  | `#fff0c4` | `#463a1c` | Avisos y borradores                     |
| `sobre-casco`  | `#14233b` | `#14233b` | Texto sobre amarillo                    |
| `overol`       | `#1d5fb8` | `#86bdff` | Enlaces, selección, información         |
| `overol-canto` | `#133f7c` | `#4a7fbe` | Canto del azul                          |
| `overol-suave` | `#dfecfb` | `#1f3a5e` | Selección y avisos informativos         |
| `sobre-overol` | `#ffffff` | `#0e1829` | Texto sobre azul                        |
| `visto`        | `#1a7a4c` | `#5bd097` | Terminado o publicado                   |
| `visto-canto`  | `#0f5232` | `#2f8a5d` | Canto del verde                         |
| `visto-suave`  | `#dcf3e6` | `#173f33` | Confirmaciones                          |
| `sobre-visto`  | `#ffffff` | `#0e1829` | Texto sobre verde                       |
| `teja`         | `#bd3a26` | `#ff9583` | Errores y borrar                        |
| `teja-canto`   | `#822413` | `#bb5443` | Canto del rojo                          |
| `teja-suave`   | `#fce5e0` | `#4a2529` | Fondo de errores                        |
| `sobre-teja`   | `#ffffff` | `#0e1829` | Texto sobre rojo                        |

Reglas:

- Un solo botón amarillo por pantalla: lo siguiente que conviene hacer.
- El verde es solo para lo terminado o publicado. No es decoración.
- El amarillo no se usa para texto ni como única señal sobre fondos claros: le
  falta contraste. Va con texto `sobre-casco`, canto o gancho oscuro.
- El color nunca es la única señal: lo acompañan icono o texto.

### Contraste (WCAG 2.1 AA)

Mínimo 4.5 para texto y 3 para iconos, bordes de control y foco. Cifras
redondeadas hacia abajo. `paleta.test.ts` falla si un par baja del mínimo.

| Uso                                 | Colores                            | Claro | Oscuro | Mínimo |
| ----------------------------------- | ---------------------------------- | ----: | -----: | -----: |
| Texto sobre el fondo                | `tinta` sobre `fondo`              |  14.6 |   15.8 |    4.5 |
| Texto en tarjeta                    | `tinta` sobre `superficie`         |  15.7 |   13.7 |    4.5 |
| Texto en zona hundida               | `tinta` sobre `hundido`            |  13.3 |   11.2 |    4.5 |
| Texto sobre cielo                   | `tinta` sobre `cielo`              |  12.0 |    5.7 |    4.5 |
| Texto secundario sobre el fondo     | `tinta-suave` sobre `fondo`        |   6.2 |    9.2 |    4.5 |
| Texto secundario en tarjeta         | `tinta-suave` sobre `superficie`   |   6.7 |    8.0 |    4.5 |
| Texto secundario en zona hundida    | `tinta-suave` sobre `hundido`      |   5.6 |    6.5 |    4.5 |
| Botón principal                     | `sobre-casco` sobre `casco`        |   9.8 |    9.8 |    4.5 |
| Botón azul                          | `sobre-overol` sobre `overol`      |   6.2 |    9.0 |    4.5 |
| Botón verde                         | `sobre-visto` sobre `visto`        |   5.3 |    9.2 |    4.5 |
| Botón de borrar                     | `sobre-teja` sobre `teja`          |   5.5 |    8.3 |    4.5 |
| Enlace sobre el fondo               | `overol` sobre `fondo`             |   5.7 |    9.0 |    4.5 |
| Enlace en tarjeta                   | `overol` sobre `superficie`        |   6.2 |    7.8 |    4.5 |
| Mensaje de error en tarjeta         | `teja` sobre `superficie`          |   5.5 |    7.2 |    4.5 |
| Estado terminado en tarjeta         | `visto` sobre `superficie`         |   5.3 |    7.9 |    4.5 |
| Texto secundario en tarjeta elegida | `tinta-suave` sobre `overol-suave` |   5.6 |    6.0 |    4.5 |
| Aviso                               | `tinta` sobre `casco-suave`        |  13.8 |    9.9 |    4.5 |
| Información                         | `tinta` sobre `overol-suave`       |  13.1 |   10.2 |    4.5 |
| Confirmación                        | `tinta` sobre `visto-suave`        |  13.5 |   10.4 |    4.5 |
| Error                               | `tinta` sobre `teja-suave`         |  13.0 |   11.8 |    4.5 |
| Icono de información                | `overol` sobre `overol-suave`      |   5.1 |    5.8 |      3 |
| Icono de confirmación               | `visto` sobre `visto-suave`        |   4.5 |    6.0 |      3 |
| Icono de error                      | `teja` sobre `teja-suave`          |   4.5 |    6.2 |      3 |
| Borde de control en tarjeta         | `linea-fuerte` sobre `superficie`  |   3.8 |    4.7 |      3 |
| Borde de control sobre el fondo     | `linea-fuerte` sobre `fondo`       |   3.5 |    5.5 |      3 |
| Canto amarillo en tarjeta           | `casco-canto` sobre `superficie`   |   4.1 |    3.7 |      3 |
| Contorno de foco sobre el fondo     | `tinta` sobre `fondo`              |  14.6 |   15.8 |      3 |

`linea` es decorativa y no llega a 3: no debe ser el único borde de un control.

## Letra

Outfit, ya instalada, sin fuentes nuevas.

| Uso               | Tamaño                 | Peso      |
| ----------------- | ---------------------- | --------- |
| Titular           | 32 a 48 px             | 800       |
| Título de sección | 24 a 30 px             | 800       |
| Título de tarjeta | 19 px                  | 700       |
| Texto             | 16 px, interlínea 1.55 | 400       |
| Botón             | 16 px                  | 700       |
| Dato menor        | 14 px                  | 400 a 600 |

Nada por debajo de 14 px. Líneas de hasta unos 62 caracteres. Mayúscula solo al
inicio. Cifras del mismo ancho en avances, tablas y precios.

## Forma y espacio

- Radios: control 14 px, tarjeta 20 px, losa 22 px.
- Espacios en múltiplos de 4 px; 20 px dentro de tarjetas y 80 px entre
  secciones.
- **El relieve significa "se puede presionar".** Lo que solo informa es plano.
  La excepción son las tuercas de los logros, que son un dibujo.

## Botones

Canto sólido de 4 px, sin difuminar. Al presionar, el botón baja 4 px y el canto
desaparece; el tamaño no cambia. Altura mínima de 48 px, 44 px en administración.

| Variante              | Cuándo                                                           |
| --------------------- | ---------------------------------------------------------------- |
| Principal (amarillo)  | La acción que sigue, una por pantalla                            |
| Secundario (contorno) | Alternativas                                                     |
| Azul                  | Acción destacada fuera del avance del curso, como analizar bases |
| Verde                 | Seguir después de terminar algo                                  |
| Borrar (rojo)         | Acciones que eliminan, siempre con confirmación                  |
| Texto                 | Descartar o posponer                                             |

Estados: reposo, cursor encima, presionado, foco, guardando (`aria-busy`, con
texto que diga qué pasa) y no disponible (plano, con texto legible).

## Tarjetas

- Informativa: plana, borde de 2 px `linea`.
- Que se elige: con canto; elegida en azul, con icono y `aria-pressed`.
- Vacía: borde discontinuo, Casquito pensando, una frase y una acción.

## Avance

- **Camino:** losa verde con palomita (vista), amarilla (sigue aquí), blanca con
  número (por ver) y bandera al final. El trazo es continuo en lo recorrido y
  punteado en lo que falta. El orden es una sugerencia: no se cierran lecciones.
- **Flexómetro:** siempre con el texto "2 de 4 lecciones". El gancho oscuro marca
  el punto exacto.
- **Constancia:** meta semanal, no diaria. Fallar un día no se castiga.
- **Logros:** dicen cómo se ganan, también antes de ganarlos.

Las reglas de racha y logros son de ejemplo; se definen en R15.

## Casquito

| Pose    | Archivo      | Cuándo                           |
| ------- | ------------ | -------------------------------- |
| Saluda  | `wave.webp`  | Inicio y primera visita          |
| Lee     | `read.webp`  | Consejos y lecciones             |
| Piensa  | `think.webp` | Vacíos, errores y esperas largas |
| Festeja | `cheer.webp` | Lección o curso terminado        |

Una vez por pantalla, sobre fondo `cielo` para que el overol se distinga en modo
oscuro. `alt` vacío si el texto contiguo ya dice lo mismo. No se deforma ni se
recolorea. No aparece en pagos, textos legales ni acciones que borran. La página
`/diseno` lo repite solo porque es un catálogo.

## Movimiento

| Ritmo  | Duración | Uso                                    |
| ------ | -------- | -------------------------------------- |
| Rápido | 120 ms   | Presionar, pasar el cursor             |
| Normal | 240 ms   | Abrir un panel, asentar la losa actual |
| Fiesta | 600 ms   | Extender la cinta, salto de Casquito   |

El confeti dura 900 ms y sale una vez, al terminar un curso. Solo la carga se
repite. Con `prefers-reduced-motion` no hay saltos, giros ni confeti: queda el
mensaje. Sin sonido.

## Tono

De tú, como un colega con experiencia: claro, breve y sin regaños.

| Así                                                        | Así no                                |
| ---------------------------------------------------------- | ------------------------------------- |
| Retomar lección 3                                          | Continuar                             |
| No pudimos abrir el PDF. Prueba con uno de menos de 20 MB. | Error 413                             |
| Esta semana llevas 2 de 3 días.                            | ¡Vas a perder tu racha!               |
| Terminaste el curso                                        | ¡¡Eres un crack de las licitaciones!! |
| Aquí verás los cursos que empieces.                        | No hay datos                          |

Los botones dicen qué pasa al presionarlos. Los errores dicen qué falló y qué
hacer. No se prometen resultados ni funciones que no existen.

## Administración

Mismos colores y letra, sin juego:

- Radio de 10 px, bordes de 1 px y canto de 2 px.
- Sin camino, racha, logros, confeti ni Casquito.
- El inicio muestra tres cifras como máximo, lo que está por resolver y accesos a
  subir video, cursos, recursos y usuarios.
- Cada pendiente trae su acción al lado.

## Accesibilidad

- Zonas táctiles de 44 px o más.
- Foco visible: contorno de 3 px `tinta`, separado 3 px.
- Si al presionar un botón este desaparece, el foco pasa al título nuevo.
- El avance usa `progressbar` con texto y los cambios se anuncian con
  `role="status"`.
- Sin desplazamiento horizontal a 375 px, salvo tablas dentro de su marco.

## Aprobación (R02)

Pendiente. Decisiones por tomar:

1. ¿Te convence la dirección: colores, camino, flexómetro y tuercas?
2. ¿Meta semanal, como se propone, o racha diaria?
3. ¿Lecciones siempre abiertas, como se propone, o en orden obligatorio?
4. ¿Outfit, como se propone, o una fuente más redonda? Lo segundo añade una
   fuente al proyecto.
5. ¿Casquito se queda como mascota y nombre definitivos? Hoy son provisionales.
6. ¿`/diseno` sigue publicada o se retira antes de producción? Hoy es pública,
   pero pide a los buscadores no indexarla.

Visto bueno: _sin anotar_
