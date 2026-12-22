// @boundary: server
// Página de muestra de docs/diseno.md. Datos de ejemplo; no hace nada real.
import {
  BookOpen,
  CaretRight,
  CircleNotch,
  Files,
  FilmSlate,
  HardHat,
  MagnifyingGlass,
  Play,
  Ruler,
  Trash,
  UploadSimple,
  Users,
  WarningCircle,
} from "@phosphor-icons/react/dist/ssr";

import { Mascot, type MascotPose } from "@/components/app/Mascot";
import { ThemeToggle } from "@/components/app/ThemeToggle";
import { cn } from "@/lib/utils";

import { CaminoDemo } from "./CaminoDemo";
import s from "./diseno.module.css";
import {
  cifra,
  contrasteDelPar,
  cssPaleta,
  paleta,
  pares,
  type Color,
  type Modo,
  type Par,
} from "./paleta";
import { Aviso, Boton, Dialogo, Flexometro, Seccion, Tuerca } from "./piezas";
import { SeleccionDemo } from "./SeleccionDemo";

const indice = [
  ["camino", "Camino"],
  ["constancia", "Constancia y logros"],
  ["botones", "Botones"],
  ["tarjetas", "Tarjetas"],
  ["casquito", "Casquito"],
  ["mensajes", "Mensajes y campos"],
  ["color", "Color"],
  ["letra", "Letra"],
  ["movimiento", "Movimiento"],
  ["tono", "Tono"],
  ["administracion", "Administración"],
  ["modos", "Claro y oscuro"],
] as const;

const familias: { nombre: string; uso: string; colores: Color[] }[] = [
  {
    nombre: "Base",
    uso: "Fondos, texto y bordes",
    colores: [
      "fondo",
      "superficie",
      "hundido",
      "cielo",
      "tinta",
      "tinta-suave",
      "linea",
      "linea-fuerte",
    ],
  },
  {
    nombre: "Casco",
    uso: "La acción principal y el avance",
    colores: ["casco", "casco-canto", "casco-suave"],
  },
  {
    nombre: "Overol",
    uso: "Enlaces, selección e información",
    colores: ["overol", "overol-canto", "overol-suave"],
  },
  {
    nombre: "Visto",
    uso: "Solo lo que ya está terminado",
    colores: ["visto", "visto-canto", "visto-suave"],
  },
  {
    nombre: "Teja",
    uso: "Errores y acciones que borran",
    colores: ["teja", "teja-canto", "teja-suave"],
  },
];

const semana = [
  ["L", "lunes", true],
  ["M", "martes", true],
  ["M", "miércoles", false],
  ["J", "jueves", false],
  ["V", "viernes", false],
  ["S", "sábado", false],
  ["D", "domingo", false],
] as const;

const logros = [
  {
    icono: HardHat,
    nombre: "Primera piedra",
    texto: "Terminaste tu primera lección.",
    ganado: true,
  },
  {
    icono: Ruler,
    nombre: "A plomo",
    texto: "Cumpliste tu meta cuatro semanas seguidas.",
    ganado: true,
  },
  {
    icono: MagnifyingGlass,
    nombre: "Ojo de bases",
    texto: "Termina el curso Lectura de bases.",
    ganado: false,
  },
];

const poses: { pose: MascotPose; nombre: string; uso: string }[] = [
  { pose: "wave", nombre: "Saluda", uso: "Inicio y primera visita" },
  { pose: "read", nombre: "Lee", uso: "Consejos y lecciones" },
  { pose: "think", nombre: "Piensa", uso: "Vacíos, errores y esperas largas" },
  { pose: "cheer", nombre: "Festeja", uso: "Lección o curso terminado" },
];

const tonos = [
  ["Retomar lección 3", "Continuar"],
  ["No pudimos abrir el PDF. Prueba con uno de menos de 20 MB.", "Error 413"],
  ["Esta semana llevas 2 de 3 días.", "¡Vas a perder tu racha!"],
  ["Terminaste el curso", "¡¡Eres un crack de las licitaciones!!"],
  ["Aquí verás los cursos que empieces.", "No hay datos"],
];

const movimientos = [
  ["Rápido", "120 ms", "Presionar un botón, pasar el cursor"],
  ["Normal", "240 ms", "Abrir un panel, asentar la losa actual"],
  ["Fiesta", "600 ms", "Sacar la cinta, saltar al terminar"],
];

const pendientes = [
  {
    titulo: "Rendimientos de mano de obra",
    nota: "El video no se pudo procesar",
    estado: "Con error",
    clase: s.etiquetaTeja,
    accion: "Revisar",
  },
  {
    titulo: "Del catálogo al programa",
    nota: "Falta agregar la descripción",
    estado: "Borrador",
    clase: s.etiquetaCasco,
    accion: "Completar",
  },
  {
    titulo: "Matriz de riesgos de una licitación",
    nota: "Video listo, sin publicar",
    estado: "Listo",
    clase: s.etiquetaVisto,
    accion: "Publicar",
  },
];

function CeldaContraste({ par, modo }: { par: Par; modo: Modo }) {
  return (
    <td className={cn(s.numero, s.cifras)}>
      <span className={s.fila} style={{ justifyContent: "flex-end" }}>
        <span
          aria-hidden
          className={s.parMuestra}
          style={{
            background: paleta[par.fondo][modo],
            color: paleta[par.frente][modo],
          }}
        >
          Aa
        </span>
        {cifra(contrasteDelPar(par, modo))}
      </span>
    </td>
  );
}

function MuestraModo({ modo, titulo }: { modo: Modo; titulo: string }) {
  return (
    <div data-modo={modo} className={s.modo}>
      <h3 className={s.subtitulo}>{titulo}</h3>
      <div className={s.tarjeta}>
        <Flexometro etiqueta="Precios unitarios" hechas={7} total={18} />
        <p className={s.suave}>Te quedaste en Rendimientos de mano de obra.</p>
        <div className={s.fila}>
          <Boton>Retomar lección 8</Boton>
          <Boton variante="secundario">Ver el curso</Boton>
        </div>
      </div>
      <Aviso tipo="exito" titulo="Lección vista">
        Llevas 7 de 18.
      </Aviso>
      <Aviso tipo="error" titulo="No se guardó tu avance">
        Revisa tu conexión y vuelve a marcarla.
      </Aviso>
      <Dialogo pose="wave">Qué bueno verte de nuevo.</Dialogo>
    </div>
  );
}

export function DisenoView() {
  return (
    <div className="guia">
      {/* Las variables viven en `.guia`: no alcanzan al resto del portal. */}
      <style dangerouslySetInnerHTML={{ __html: cssPaleta }} />
      <div className={s.guia}>
        <header className={s.cabecera}>
          <div className={cn(s.contenedor, s.cabeceraFila)}>
            <div className={s.cabeceraTexto}>
              <div className={s.fila}>
                <ThemeToggle />
                <span className={s.menor}>
                  Propuesta por aprobar, con datos de ejemplo
                </span>
              </div>
              <h1 className={s.titular}>
                Aprender licitaciones, un paso a la vez
              </h1>
              <p>
                Guía visual del portal. Botones que se hunden, un camino que
                muestra qué sigue y Casquito al lado. El estilo sale de la obra:
                casco, plano, flexómetro y tuerca.
              </p>
            </div>
            <div className={s.cabeceraMascota}>
              <Mascot
                pose="wave"
                size="lg"
                alt="Casquito, la mascota, saluda"
              />
            </div>
          </div>
        </header>

        <main className={s.contenedor}>
          <nav aria-label="Secciones de la guía" className={s.indice}>
            {indice.map(([id, nombre]) => (
              <a key={id} href={`#${id}`} className={s.enlace}>
                {nombre}
              </a>
            ))}
          </nav>

          <Seccion
            id="camino"
            titulo="Camino de lecciones"
            intro="El curso se recorre como el trazo de un plano. La losa amarilla es la que sigue, las verdes ya están vistas. Marca una lección para ver el avance y la celebración."
          >
            <CaminoDemo />
          </Seccion>

          <Seccion
            id="constancia"
            titulo="Constancia y logros"
            intro="La meta es semanal, porque quien trabaja en obra no siempre puede estudiar a diario. Los logros son tuercas y siempre dicen cómo se ganan."
          >
            <div className={s.dosColumnas}>
              <div className={s.tarjeta}>
                <h3 className={s.subtitulo}>Llevas 2 de 3 días esta semana</h3>
                <ul className={s.semana}>
                  {semana.map(([letra, dia, hecho]) => (
                    <li key={dia} className={s.dia} data-hecho={hecho}>
                      <span className={s.diaMarca}>
                        {hecho ? (
                          <HardHat size={24} weight="fill" aria-hidden />
                        ) : null}
                      </span>
                      <span aria-hidden>{letra}</span>
                      <span className="sr-only">
                        {dia}: {hecho ? "estudiaste" : "sin actividad"}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className={s.suave}>
                  Racha de 4 semanas. Con un día más cumples esta.
                </p>
              </div>
              <ul className={s.pila}>
                {logros.map((l) => (
                  <li key={l.nombre} className={cn(s.tarjeta, s.logro)}>
                    <Tuerca icono={l.icono} ganado={l.ganado} />
                    <div>
                      <h3 className={s.subtitulo}>{l.nombre}</h3>
                      <p className={s.suave}>{l.texto}</p>
                      <p className={s.menor} style={{ fontWeight: 600 }}>
                        {l.ganado ? "Ganado" : "Por ganar"}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Seccion>

          <Seccion
            id="botones"
            titulo="Botones con relieve"
            intro="Cada botón tiene un canto de 4 px y se hunde al presionarlo. Un solo botón amarillo por pantalla: es lo siguiente que conviene hacer."
          >
            <div className={s.dosColumnas}>
              <div className={s.tarjeta}>
                <h3 className={s.subtitulo}>Variantes</h3>
                <Boton>
                  <Play size={20} weight="fill" aria-hidden />
                  Retomar lección 3
                </Boton>
                <Boton variante="secundario">Ver el curso</Boton>
                <Boton variante="azul">Analizar unas bases</Boton>
                <Boton variante="verde">Ir a la siguiente</Boton>
                <Boton variante="borrar">
                  <Trash size={20} weight="bold" aria-hidden />
                  Borrar recurso
                </Boton>
                <Boton variante="texto">Ahora no</Boton>
              </div>
              <div className={s.tarjeta}>
                <h3 className={s.subtitulo}>Estados</h3>
                <Boton>En reposo</Boton>
                <Boton muestra="presionado">Presionado</Boton>
                <Boton muestra="foco">Con foco de teclado</Boton>
                <Boton aria-busy="true">
                  <CircleNotch
                    size={20}
                    weight="bold"
                    className={s.gira}
                    aria-hidden
                  />
                  Guardando
                </Boton>
                <Boton disabled>No disponible</Boton>
              </div>
            </div>
          </Seccion>

          <Seccion
            id="tarjetas"
            titulo="Tarjetas"
            intro="El relieve significa que se puede presionar. Una tarjeta que solo informa es plana."
          >
            <div className={s.rejilla}>
              <div className={s.pila}>
                <h3 className={s.subtitulo}>Informativa</h3>
                <div className={s.tarjeta}>
                  <span className={s.icono}>
                    <BookOpen size={26} weight="bold" aria-hidden />
                  </span>
                  <p className={s.pasoTitulo}>
                    Catálogo de conceptos y precios unitarios
                  </p>
                  <Flexometro etiqueta="Tu avance" hechas={7} total={18} />
                </div>
              </div>
              <div className={s.pila}>
                <h3 className={s.subtitulo}>Que se elige</h3>
                <SeleccionDemo />
              </div>
              <div className={s.pila}>
                <h3 className={s.subtitulo}>Vacía</h3>
                <div className={cn(s.tarjeta, s.tarjetaHundida)}>
                  <div className={s.pedestal}>
                    <Mascot pose="think" size="sm" />
                  </div>
                  <p>Aquí verás los cursos que empieces.</p>
                  <Boton variante="secundario">Elegir un curso</Boton>
                </div>
              </div>
            </div>
          </Seccion>

          <Seccion
            id="casquito"
            titulo="Casquito"
            intro="Acompaña y explica, no interrumpe. Aparece una vez por pantalla y siempre sobre un fondo cielo, para que el overol se distinga también en modo oscuro."
          >
            <ul className={cn(s.rejilla, s.rejillaCuatro)}>
              {poses.map((p) => (
                <li key={p.pose} className={s.tarjeta}>
                  <div className={s.pedestal}>
                    <Mascot pose={p.pose} size="md" />
                  </div>
                  <h3 className={s.subtitulo}>{p.nombre}</h3>
                  <p className={s.suave}>{p.uso}</p>
                </li>
              ))}
            </ul>
          </Seccion>

          <Seccion
            id="mensajes"
            titulo="Mensajes y campos"
            intro="Cada estado se reconoce por icono, texto y color, nunca solo por el color."
          >
            <div className={s.dosColumnas}>
              <div className={s.pila}>
                <Aviso tipo="info" titulo="Puedes seguir donde ibas">
                  Guardamos el minuto en el que te quedaste.
                </Aviso>
                <Aviso tipo="exito" titulo="Lección vista">
                  Llevas 3 de 4.
                </Aviso>
                <Aviso tipo="atencion" titulo="Te queda un análisis este mes">
                  Se renueva el día 1.
                </Aviso>
                <Aviso tipo="error" titulo="No pudimos abrir el PDF">
                  Prueba con uno de menos de 20 MB.
                </Aviso>
              </div>
              <div className={s.tarjeta}>
                <div className={s.campo}>
                  <label htmlFor="g-nombre">Nombre de la licitación</label>
                  <input
                    id="g-nombre"
                    className={s.entrada}
                    placeholder="Pavimentación, tramo norte"
                  />
                </div>
                <div className={s.campo}>
                  <label htmlFor="g-correo">Correo</label>
                  <input
                    id="g-correo"
                    className={s.entrada}
                    defaultValue="laura@constructora"
                    aria-invalid="true"
                    aria-describedby="g-correo-error"
                  />
                  <p
                    id="g-correo-error"
                    className={cn(s.mensajeError, s.menor)}
                  >
                    <WarningCircle size={18} weight="fill" aria-hidden />
                    Falta la terminación, por ejemplo .com
                  </p>
                </div>
                <div className={s.pila}>
                  <p className={s.pasoTitulo}>Mientras carga</p>
                  <div aria-hidden className={s.pila}>
                    <div className={s.hueso} style={{ width: "70%" }} />
                    <div className={s.hueso} />
                    <div className={s.hueso} style={{ width: "45%" }} />
                  </div>
                </div>
              </div>
            </div>
          </Seccion>

          <Seccion
            id="color"
            titulo="Color"
            intro="Los colores salen de Casquito: casco, overol y camisa. Cada uno tiene un trabajo fijo."
          >
            <div className={s.rejilla}>
              {familias.map((f) => (
                <div key={f.nombre} className={s.tarjeta}>
                  <div>
                    <h3 className={s.subtitulo}>{f.nombre}</h3>
                    <p className={s.suave}>{f.uso}</p>
                  </div>
                  <ul className={s.pila}>
                    {f.colores.map((c) => (
                      <li key={c} className={s.muestra}>
                        <span
                          aria-hidden
                          className={s.muestraColor}
                          style={{ background: `var(--g-${c})` }}
                        />
                        <span>
                          <span className={s.pasoTitulo}>{c}</span>
                          <br />
                          <span className={cn(s.menor, s.suave, s.cifras)}>
                            {paleta[c].claro} / {paleta[c].oscuro}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <h3 className={s.subtitulo}>Contraste medido</h3>
            <div
              className={s.tablaMarco}
              role="region"
              aria-label="Tabla de contraste"
              tabIndex={0}
            >
              <table className={s.tabla}>
                <thead>
                  <tr>
                    <th scope="col">Uso</th>
                    <th scope="col" className={s.numero}>
                      Claro
                    </th>
                    <th scope="col" className={s.numero}>
                      Oscuro
                    </th>
                    <th scope="col" className={s.numero}>
                      Mínimo
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {pares.map((par) => (
                    <tr key={par.uso}>
                      <th scope="row">{par.uso}</th>
                      <CeldaContraste par={par} modo="claro" />
                      <CeldaContraste par={par} modo="oscuro" />
                      <td className={cn(s.numero, s.cifras)}>{par.minimo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Seccion>

          <Seccion
            id="letra"
            titulo="Letra"
            intro="Outfit, la que ya usa el portal, con más peso en los títulos. El texto de lectura nunca baja de 16 px."
          >
            <div className={cn(s.tarjeta, s.pila)}>
              <p className={s.titular}>Lee las bases primero</p>
              <p className={cn(s.menor, s.suave)}>Titular, 32 a 48 px, 800</p>
              <p className={s.titulo}>Plazos, garantías y penalizaciones</p>
              <p className={cn(s.menor, s.suave)}>
                Título de sección, 24 a 30 px, 800
              </p>
              <p className={s.subtitulo}>
                Junta de aclaraciones: qué preguntar
              </p>
              <p className={cn(s.menor, s.suave)}>
                Título de tarjeta, 19 px, 700
              </p>
              <p style={{ maxWidth: "62ch" }}>
                Una cláusula mal leída cuesta más que cualquier error de precio.
                Por eso el curso empieza por las bases y deja la cotización para
                después.
              </p>
              <p className={cn(s.menor, s.suave)}>Texto, 16 px, 400</p>
              <p className={cn(s.menor, s.cifras)}>
                22 min, 14 lecciones, $1,250.00
              </p>
              <p className={cn(s.menor, s.suave)}>
                Dato menor, 14 px, con cifras del mismo ancho
              </p>
            </div>
          </Seccion>

          <Seccion
            id="movimiento"
            titulo="Movimiento"
            intro="Responde a algo que hiciste. Nada se mueve solo, salvo los indicadores de carga. Si tu equipo pide menos movimiento, desaparecen los saltos y el confeti y queda el mensaje."
          >
            <div className={s.tablaMarco}>
              <table className={s.tabla}>
                <thead>
                  <tr>
                    <th scope="col">Ritmo</th>
                    <th scope="col">Duración</th>
                    <th scope="col">Se usa para</th>
                  </tr>
                </thead>
                <tbody>
                  {movimientos.map(([nombre, ms, uso]) => (
                    <tr key={nombre}>
                      <th scope="row">{nombre}</th>
                      <td className={s.cifras} style={{ whiteSpace: "nowrap" }}>
                        {ms}
                      </td>
                      <td>{uso}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Seccion>

          <Seccion
            id="tono"
            titulo="Tono"
            intro="Te habla de tú un colega con experiencia: claro, breve y sin regaños. El dibujo pone lo lúdico; el texto se mantiene profesional."
          >
            <div className={s.tablaMarco}>
              <table className={s.tabla}>
                <thead>
                  <tr>
                    <th scope="col">Así</th>
                    <th scope="col">Así no</th>
                  </tr>
                </thead>
                <tbody>
                  {tonos.map(([si, no]) => (
                    <tr key={si}>
                      <td style={{ fontWeight: 600 }}>{si}</td>
                      <td className={s.suave}>{no}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Seccion>

          <Seccion
            id="administracion"
            titulo="Administración"
            intro="Mismos colores, sin juego: esquinas más cerradas, canto de 2 px, sin camino, sin racha y sin celebraciones. Primero lo que hay que resolver."
          >
            <div className={s.sobrio}>
              <div
                className={s.fila}
                style={{ justifyContent: "space-between" }}
              >
                <h3 className={s.subtitulo}>Inicio</h3>
                <Boton>
                  <UploadSimple size={20} weight="bold" aria-hidden />
                  Subir video
                </Boton>
              </div>
              <div className={s.rejilla}>
                {[
                  ["128", "suscriptores activos"],
                  ["5", "cursos publicados"],
                  ["3", "cosas por resolver"],
                ].map(([n, texto]) => (
                  <div key={texto} className={s.tarjeta} style={{ gap: 4 }}>
                    <p className={s.cifraGrande}>{n}</p>
                    <p className={s.suave}>{texto}</p>
                  </div>
                ))}
              </div>
              <div className={s.dosColumnas}>
                <div className={s.tarjeta}>
                  <h4 className={s.pasoTitulo}>Por resolver</h4>
                  <ul className={s.lista}>
                    {pendientes.map((p) => (
                      <li key={p.titulo} className={s.renglon}>
                        <div style={{ flex: "1 1 13rem" }}>
                          <p style={{ fontWeight: 600 }}>{p.titulo}</p>
                          <p className={cn(s.menor, s.suave)}>{p.nota}</p>
                          <span
                            className={cn(s.etiqueta, p.clase)}
                            style={{ marginTop: 6 }}
                          >
                            {p.estado}
                          </span>
                        </div>
                        <Boton variante="secundario">{p.accion}</Boton>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={s.pila}>
                  <div className={s.tarjeta}>
                    <h4 className={s.pasoTitulo}>Ir a</h4>
                    <ul className={s.lista}>
                      {[
                        { icono: FilmSlate, nombre: "Cursos y lecciones" },
                        { icono: Files, nombre: "Recursos" },
                        { icono: Users, nombre: "Usuarios" },
                      ].map(({ icono: Icono, nombre }) => (
                        <li key={nombre} className={s.renglon}>
                          <a href="#administracion" className={s.enlace}>
                            <Icono
                              size={20}
                              aria-hidden
                              style={{ marginRight: 8 }}
                            />
                            {nombre}
                          </a>
                          <CaretRight size={18} aria-hidden />
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={cn(s.tarjeta, s.tarjetaHundida)}>
                    <h4 className={s.pasoTitulo}>
                      Arrastra aquí el video de la clase
                    </h4>
                    <p className={s.suave}>
                      O elígelo desde tu equipo. Es una muestra: no sube nada.
                    </p>
                    <Boton variante="secundario">Elegir archivo</Boton>
                  </div>
                </div>
              </div>
            </div>
          </Seccion>

          <Seccion
            id="modos"
            titulo="Claro y oscuro, lado a lado"
            intro="Las mismas piezas en ambos modos, sin importar el tema que tengas puesto."
          >
            <div className={s.dosColumnas}>
              <MuestraModo modo="claro" titulo="Claro" />
              <MuestraModo modo="oscuro" titulo="Oscuro" />
            </div>
          </Seccion>
        </main>
      </div>
    </div>
  );
}
