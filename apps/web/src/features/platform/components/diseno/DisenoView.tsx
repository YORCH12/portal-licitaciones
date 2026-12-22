// @boundary: server
// Página de muestra de docs/diseno.md. Datos de ejemplo; no hace nada real.
import {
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

import { AppImage } from "@/components/app/AppImage";
import { Mascot } from "@/components/app/Mascot";
import { cn } from "@/lib/utils";

import { ColorDemo } from "./ColorDemo";
import s from "./diseno.module.css";
import { Marco } from "./Marco";
import { MetaDemo } from "./MetaDemo";
import { cssPaletas, type Modo } from "./paleta";
import { Aviso, Boton, Flexometro, Seccion, Tuerca } from "./piezas";
import { RutaDemo } from "./RutaDemo";

const indice = [
  ["inicio", "Inicio"],
  ["cursos", "Cursos"],
  ["ruta", "Ruta del curso"],
  ["constancia", "Meta y logros"],
  ["botones", "Botones"],
  ["mensajes", "Mensajes y campos"],
  ["administracion", "Administración"],
  ["modos", "Claro y oscuro"],
  ["color", "Color"],
  ["letra", "Letra"],
] as const;

const cursos = [
  {
    titulo: "Lectura de bases",
    imagen: "/images/cursos/lectura-de-bases.jpg",
    hechas: 2,
    total: 4,
  },
  {
    titulo: "Precios unitarios",
    imagen: "/images/cursos/precios-unitarios.jpg",
    hechas: 7,
    total: 18,
  },
  {
    titulo: "Programa de obra",
    imagen: "/images/cursos/programa-de-obra.jpg",
    hechas: 0,
    total: 12,
  },
];

const logros = [
  { icono: HardHat, nombre: "Primera lección", ganado: true },
  { icono: Ruler, nombre: "Cuatro metas semanales", ganado: true },
  {
    icono: MagnifyingGlass,
    nombre: "Terminar Lectura de bases",
    ganado: false,
  },
];

const pendientes = [
  {
    titulo: "Rendimientos de mano de obra",
    estado: "Video con error",
    clase: s.etiquetaError,
    accion: "Revisar",
  },
  {
    titulo: "Del catálogo al programa",
    estado: "Sin descripción",
    clase: s.etiquetaAviso,
    accion: "Completar",
  },
  {
    titulo: "Matriz de riesgos de una licitación",
    estado: "Listo para publicar",
    clase: s.etiquetaExito,
    accion: "Publicar",
  },
];

function MuestraModo({ modo, titulo }: { modo: Modo; titulo: string }) {
  return (
    <div data-modo={modo} className={s.modo}>
      <h3 className={s.subtitulo}>{titulo}</h3>
      <div className={s.tarjeta}>
        <Flexometro etiqueta="Precios unitarios" hechas={7} total={18} />
        <div className={s.fila}>
          <Boton>Retomar lección 8</Boton>
          <Boton variante="secundario">Ver el curso</Boton>
        </div>
      </div>
      <Aviso tipo="exito" titulo="Lección vista" />
      <Aviso tipo="error" titulo="No se guardó tu avance" />
    </div>
  );
}

export function DisenoView() {
  return (
    <>
      {/* Las variables viven en `.guia`: no alcanzan al resto del portal. */}
      <style dangerouslySetInnerHTML={{ __html: cssPaletas }} />
      <Marco>
        <main className={s.contenedor}>
          <header className={s.cabecera}>
            <h1 className={s.titular}>Guía de diseño</h1>
            <p className={s.suave}>
              Propuesta por aprobar, con datos de ejemplo.
            </p>
            <nav aria-label="Secciones de la guía" className={s.indice}>
              {indice.map(([id, nombre]) => (
                <a key={id} href={`#${id}`} className={s.enlace}>
                  {nombre}
                </a>
              ))}
            </nav>
          </header>

          <Seccion id="inicio" titulo="Inicio">
            <div className={cn(s.tarjeta, s.bienvenida)}>
              <div className={s.bienvenidaTexto}>
                <p className={s.titulo}>Hola, Laura</p>
                <Flexometro etiqueta="Lectura de bases" hechas={2} total={4} />
                <div className={s.fila}>
                  <Boton>
                    <Play size={18} weight="fill" aria-hidden />
                    Retomar lección 3
                  </Boton>
                  <span className={cn(s.menor, s.suave)}>19 min</span>
                </div>
              </div>
              <div className={s.bienvenidaMascota}>
                <Mascot
                  pose="wave"
                  size="md"
                  alt="Casquito, la mascota, saluda"
                />
              </div>
            </div>
          </Seccion>

          <Seccion id="cursos" titulo="Cursos">
            <ul className={s.rejilla}>
              {cursos.map((c) => (
                <li key={c.titulo}>
                  <a href="#ruta" className={cn(s.tarjeta, s.curso)}>
                    <AppImage
                      src={c.imagen}
                      alt=""
                      width={640}
                      height={360}
                      className={s.cursoImagen ?? ""}
                    />
                    <div className={s.cursoTexto}>
                      {c.hechas > 0 ? (
                        <Flexometro
                          etiqueta={c.titulo}
                          hechas={c.hechas}
                          total={c.total}
                        />
                      ) : (
                        <>
                          <span className={s.fuerte}>{c.titulo}</span>
                          <span className={cn(s.menor, s.suave, s.cifras)}>
                            {c.total} lecciones, sin empezar
                          </span>
                        </>
                      )}
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </Seccion>

          <Seccion
            id="ruta"
            titulo="Ruta del curso"
            intro="Todas las lecciones están abiertas. Marca las que faltan para ver el cierre."
          >
            <RutaDemo />
          </Seccion>

          <Seccion id="constancia" titulo="Meta y logros">
            <div className={s.dosColumnas}>
              <MetaDemo />
              <div className={s.tarjeta}>
                <h3 className={s.subtitulo}>Logros</h3>
                <ul className={s.lista}>
                  {logros.map((l) => (
                    <li key={l.nombre} className={cn(s.renglon, s.logro)}>
                      <Tuerca icono={l.icono} ganado={l.ganado} />
                      <span className={s.fuerte}>{l.nombre}</span>
                      <span className={cn(s.menor, s.suave)}>
                        {l.ganado ? "Obtenido" : "Pendiente"}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Seccion>

          <Seccion id="botones" titulo="Botones">
            <div className={s.dosColumnas}>
              <div className={s.tarjeta}>
                <h3 className={s.subtitulo}>Variantes</h3>
                <div className={s.fila}>
                  <Boton>
                    <Play size={18} weight="fill" aria-hidden />
                    Retomar lección 3
                  </Boton>
                  <Boton variante="secundario">Ver el curso</Boton>
                  <Boton variante="borrar">
                    <Trash size={18} weight="bold" aria-hidden />
                    Borrar recurso
                  </Boton>
                  <Boton variante="texto">Ahora no</Boton>
                </div>
              </div>
              <div className={s.tarjeta}>
                <h3 className={s.subtitulo}>Estados</h3>
                <div className={s.fila}>
                  <Boton>En reposo</Boton>
                  <Boton muestra="presionado">Presionado</Boton>
                  <Boton muestra="foco">Con foco</Boton>
                  <Boton aria-busy="true">
                    <CircleNotch
                      size={18}
                      weight="bold"
                      className={s.gira}
                      aria-hidden
                    />
                    Guardando
                  </Boton>
                  <Boton disabled>No disponible</Boton>
                </div>
              </div>
            </div>
          </Seccion>

          <Seccion id="mensajes" titulo="Mensajes y campos">
            <div className={s.dosColumnas}>
              <div className={s.pila}>
                <Aviso tipo="info" titulo="Guardamos el minuto en que ibas" />
                <Aviso tipo="exito" titulo="Lección vista" />
                <Aviso tipo="atencion" titulo="Te queda un análisis este mes" />
                <Aviso tipo="error" titulo="No pudimos abrir el PDF">
                  Prueba con uno de menos de 20 MB.
                </Aviso>
                <div className={cn(s.tarjeta, s.vacia)}>
                  <div className={s.pedestal}>
                    <Mascot pose="think" size="sm" />
                  </div>
                  <p>Aún no empiezas un curso.</p>
                  <Boton variante="secundario">Elegir un curso</Boton>
                </div>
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
                <div className={s.campo}>
                  <p className={s.fuerte}>Mientras carga</p>
                  <div aria-hidden className={s.pila}>
                    <div className={s.hueso} style={{ width: "70%" }} />
                    <div className={s.hueso} />
                    <div className={s.hueso} style={{ width: "45%" }} />
                  </div>
                </div>
              </div>
            </div>
          </Seccion>

          <Seccion id="administracion" titulo="Administración">
            <div className={s.sobrio}>
              <div className={s.entre}>
                <h3 className={s.subtitulo}>Inicio</h3>
                <Boton>
                  <UploadSimple size={18} weight="bold" aria-hidden />
                  Subir video
                </Boton>
              </div>
              <dl className={s.cifrasFila}>
                {[
                  ["128", "suscriptores"],
                  ["5", "cursos"],
                  ["3", "por resolver"],
                ].map(([n, texto]) => (
                  <div key={texto} className={s.dato}>
                    <dt className={cn(s.menor, s.suave)}>{texto}</dt>
                    <dd className={s.cifraGrande}>{n}</dd>
                  </div>
                ))}
              </dl>
              <div className={s.dosColumnas}>
                <div className={s.tarjeta}>
                  <h4 className={s.fuerte}>Por resolver</h4>
                  <ul className={s.lista}>
                    {pendientes.map((p) => (
                      <li key={p.titulo} className={s.renglon}>
                        <div className={s.renglonTexto}>
                          <p>{p.titulo}</p>
                          <span className={cn(s.etiqueta, p.clase)}>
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
                    <h4 className={s.fuerte}>Ir a</h4>
                    <ul className={s.lista}>
                      {[
                        { icono: FilmSlate, nombre: "Cursos y lecciones" },
                        { icono: Files, nombre: "Recursos" },
                        { icono: Users, nombre: "Usuarios" },
                      ].map(({ icono: Icono, nombre }) => (
                        <li key={nombre} className={s.renglon}>
                          <a href="#administracion" className={s.enlace}>
                            <Icono size={20} aria-hidden />
                            {nombre}
                          </a>
                          <CaretRight size={16} aria-hidden />
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={cn(s.tarjeta, s.vacia)}>
                    <p className={s.fuerte}>Arrastra aquí el video</p>
                    <Boton variante="secundario">Elegir archivo</Boton>
                    <p className={cn(s.menor, s.suave)}>
                      Es una muestra: no sube nada.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Seccion>

          <Seccion id="modos" titulo="Claro y oscuro">
            <div className={s.dosColumnas}>
              <MuestraModo modo="claro" titulo="Claro" />
              <MuestraModo modo="oscuro" titulo="Oscuro" />
            </div>
          </Seccion>

          <Seccion id="color" titulo="Color">
            <ColorDemo />
          </Seccion>

          <Seccion id="letra" titulo="Letra">
            <dl className={cn(s.tarjeta, s.letras)}>
              {[
                [s.titular, "Lee las bases primero", "Titular, 700"],
                [s.titulo, "Plazos y garantías", "Sección, 700"],
                [s.subtitulo, "Junta de aclaraciones", "Tarjeta, 600"],
                [undefined, "Después se cotiza.", "Texto, 16 px, 400"],
                [
                  cn(s.menor, s.cifras),
                  "22 min, $1,250.00",
                  "Dato, 14 px, 400",
                ],
              ].map(([clase, muestra, nota]) => (
                <div key={nota}>
                  <dt className={cn(s.menor, s.suave)}>{nota}</dt>
                  <dd className={clase}>{muestra}</dd>
                </div>
              ))}
            </dl>
          </Seccion>
        </main>
      </Marco>
    </>
  );
}
