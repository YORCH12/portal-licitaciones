// Paletas propuestas para el rediseño (R01b). Fuente única de la página
// /diseno: de aquí salen las variables CSS, el selector, la tabla de contraste
// y su prueba. Solo tienen efecto dentro de `.guia`; los tokens globales
// cambian en R03.

export type Modo = "claro" | "oscuro";
export type PaletaId = "A" | "B" | "C" | "D";

type Tono = Record<Modo, string>;

// El modo oscuro es negro y sus superficies son grises neutros, iguales en las
// cuatro paletas. En claro, cada paleta tiñe apenas sus fondos.
const oscuro = {
  fondo: "#000000",
  superficie: "#111111",
  hundido: "#222222",
  realce: "#3d3d3d",
  tinta: "#f5f5f5",
  "tinta-suave": "#b5b5b5",
  linea: "#2e2e2e",
  "linea-fuerte": "#7d7d7d",
} as const;

type Base = keyof typeof oscuro;

function base(claro: Record<Base, string>): Record<Base, Tono> {
  const tono = (c: Base): Tono => ({ claro: claro[c], oscuro: oscuro[c] });
  return {
    fondo: tono("fondo"),
    superficie: tono("superficie"),
    hundido: tono("hundido"),
    realce: tono("realce"),
    tinta: tono("tinta"),
    "tinta-suave": tono("tinta-suave"),
    linea: tono("linea"),
    "linea-fuerte": tono("linea-fuerte"),
  };
}

const exito = {
  exito: { claro: "#1a7a4c", oscuro: "#5bd097" },
  "exito-suave": { claro: "#dcf3e6", oscuro: "#0f2e20" },
  "sobre-exito": { claro: "#ffffff", oscuro: "#000000" },
};

const error = {
  error: { claro: "#bd3a26", oscuro: "#ff9583" },
  "error-canto": { claro: "#822413", oscuro: "#ff9583" },
  "error-suave": { claro: "#fce5e0", oscuro: "#3d1a14" },
  "sobre-error": { claro: "#ffffff", oscuro: "#000000" },
};

const A = {
  ...base({
    fondo: "#f2f7fd",
    superficie: "#ffffff",
    hundido: "#e4edf8",
    realce: "#cbe4fb",
    tinta: "#14233b",
    "tinta-suave": "#4a5d78",
    linea: "#d3dfed",
    "linea-fuerte": "#6f84a1",
  }),
  principal: { claro: "#ffc42e", oscuro: "#ffc42e" },
  "principal-canto": { claro: "#a97000", oscuro: "#ffc42e" },
  "sobre-principal": { claro: "#14233b", oscuro: "#1a1300" },
  enlace: { claro: "#1d5fb8", oscuro: "#86bdff" },
  "enlace-suave": { claro: "#dfecfb", oscuro: "#14263d" },
  cinta: { claro: "#ffc42e", oscuro: "#ffc42e" },
  "sobre-cinta": { claro: "#14233b", oscuro: "#1a1300" },
  "aviso-suave": { claro: "#fff0c4", oscuro: "#332700" },
  ...exito,
  ...error,
} satisfies Record<string, Tono>;

export type Color = keyof typeof A;
type Paleta = Record<Color, Tono>;

const B: Paleta = {
  ...base({
    fondo: "#f5f7fb",
    superficie: "#ffffff",
    hundido: "#e6ebf4",
    realce: "#d6e2fb",
    tinta: "#111c33",
    "tinta-suave": "#4b5872",
    linea: "#d5dce9",
    "linea-fuerte": "#72809a",
  }),
  principal: { claro: "#1d4ed8", oscuro: "#3568ee" },
  "principal-canto": { claro: "#163ba6", oscuro: "#5f8bff" },
  "sobre-principal": { claro: "#ffffff", oscuro: "#ffffff" },
  enlace: { claro: "#1d4ed8", oscuro: "#8fb1ff" },
  "enlace-suave": { claro: "#e3ebfd", oscuro: "#15213f" },
  cinta: { claro: "#f5a623", oscuro: "#f5a623" },
  "sobre-cinta": { claro: "#111c33", oscuro: "#1a1000" },
  "aviso-suave": { claro: "#fdeccd", oscuro: "#352405" },
  ...exito,
  ...error,
};

const C: Paleta = {
  ...base({
    fondo: "#f5f7f9",
    superficie: "#ffffff",
    hundido: "#e7ebf0",
    realce: "#d9e0e9",
    tinta: "#1b2533",
    "tinta-suave": "#4d5a6b",
    linea: "#d7dde5",
    "linea-fuerte": "#748194",
  }),
  principal: { claro: "#b4541f", oscuro: "#e8935f" },
  "principal-canto": { claro: "#853b12", oscuro: "#e8935f" },
  "sobre-principal": { claro: "#ffffff", oscuro: "#1f0d03" },
  enlace: { claro: "#334155", oscuro: "#b4c3d8" },
  "enlace-suave": { claro: "#e3e8ef", oscuro: "#232a34" },
  cinta: { claro: "#b4541f", oscuro: "#e8935f" },
  "sobre-cinta": { claro: "#ffffff", oscuro: "#1f0d03" },
  "aviso-suave": { claro: "#fbe8dc", oscuro: "#371c0c" },
  ...exito,
  // El rojo se va hacia carmín para no confundirse con el cobre.
  error: { claro: "#b3123f", oscuro: "#ff86a5" },
  "error-canto": { claro: "#7d0a2a", oscuro: "#ff86a5" },
  "error-suave": { claro: "#fce4ea", oscuro: "#3d1320" },
  "sobre-error": { claro: "#ffffff", oscuro: "#000000" },
};

const D: Paleta = {
  ...base({
    fondo: "#f4f8f7",
    superficie: "#ffffff",
    hundido: "#e3ecea",
    realce: "#cfe6e2",
    tinta: "#12302d",
    "tinta-suave": "#47605d",
    linea: "#d0dedb",
    "linea-fuerte": "#6d8682",
  }),
  principal: { claro: "#0f766e", oscuro: "#35bdaf" },
  "principal-canto": { claro: "#0a544e", oscuro: "#35bdaf" },
  "sobre-principal": { claro: "#ffffff", oscuro: "#001a17" },
  enlace: { claro: "#0f766e", oscuro: "#5fd4c7" },
  "enlace-suave": { claro: "#dcf0ed", oscuro: "#0d2b28" },
  cinta: { claro: "#eab308", oscuro: "#eab308" },
  "sobre-cinta": { claro: "#12302d", oscuro: "#1a1300" },
  "aviso-suave": { claro: "#fbf0c5", oscuro: "#322700" },
  // El verde se va hacia hoja para no confundirse con el petróleo.
  exito: { claro: "#4a7a10", oscuro: "#9bd455" },
  "exito-suave": { claro: "#e9f4d7", oscuro: "#1f2e0c" },
  "sobre-exito": { claro: "#ffffff", oscuro: "#000000" },
  ...error,
};

export const paletas: Record<PaletaId, { nombre: string; colores: Paleta }> = {
  A: { nombre: "Casco y overol", colores: A },
  B: { nombre: "Ingeniería", colores: B },
  C: { nombre: "Cobre y pizarra", colores: C },
  D: { nombre: "Topográfico", colores: D },
};

export const ids = ["A", "B", "C", "D"] as const satisfies PaletaId[];

export interface Par {
  uso: string;
  frente: Color;
  fondo: Color;
  // WCAG 2.1 AA: 4.5 para texto, 3 para iconos, bordes de control y foco.
  minimo: 4.5 | 3;
}

const texto = (uso: string, frente: Color, fondo: Color): Par => ({
  uso,
  frente,
  fondo,
  minimo: 4.5,
});
const forma = (uso: string, frente: Color, fondo: Color): Par => ({
  uso,
  frente,
  fondo,
  minimo: 3,
});

export const pares: Par[] = [
  texto("Texto sobre el fondo", "tinta", "fondo"),
  texto("Texto en tarjeta", "tinta", "superficie"),
  texto("Texto en zona hundida", "tinta", "hundido"),
  texto("Texto sobre realce", "tinta", "realce"),
  texto("Texto secundario sobre el fondo", "tinta-suave", "fondo"),
  texto("Texto secundario en tarjeta", "tinta-suave", "superficie"),
  texto("Texto secundario en zona hundida", "tinta-suave", "hundido"),
  texto("Botón principal", "sobre-principal", "principal"),
  texto("Botón de borrar", "sobre-error", "error"),
  texto("Enlace sobre el fondo", "enlace", "fondo"),
  texto("Enlace en tarjeta", "enlace", "superficie"),
  texto("Enlace en zona hundida", "enlace", "hundido"),
  texto("Error en tarjeta", "error", "superficie"),
  texto("Terminado en tarjeta", "exito", "superficie"),
  texto("Aviso", "tinta", "aviso-suave"),
  texto("Información", "tinta", "enlace-suave"),
  texto("Confirmación", "tinta", "exito-suave"),
  texto("Mensaje de error", "tinta", "error-suave"),
  forma("Icono de información", "enlace", "enlace-suave"),
  forma("Icono de confirmación", "exito", "exito-suave"),
  forma("Icono de error", "error", "error-suave"),
  forma("Palomita de lección vista", "sobre-exito", "exito"),
  forma("Borde de control en tarjeta", "linea-fuerte", "superficie"),
  forma("Borde de control sobre el fondo", "linea-fuerte", "fondo"),
  forma("Borde del botón principal", "principal-canto", "superficie"),
  forma("Marcas de la cinta", "sobre-cinta", "cinta"),
  forma("Gancho sobre la pista", "tinta", "hundido"),
  forma("Marca de lo elegido", "enlace", "hundido"),
  forma("Contorno de foco", "tinta", "fondo"),
];

function luminancia(hex: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contraste(a: string, b: string): number {
  const la = luminancia(a);
  const lb = luminancia(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export function contrasteDelPar(id: PaletaId, par: Par, modo: Modo): number {
  const { colores } = paletas[id];
  return contraste(colores[par.frente][modo], colores[par.fondo][modo]);
}

// Redondea hacia abajo para no mostrar como 4.5 algo que no llega.
export function cifra(valor: number): string {
  return (Math.floor(valor * 10) / 10).toFixed(1);
}

// Con el cursor encima, el botón se aleja del color de su letra: el contraste
// sube, nunca baja.
function encima(id: PaletaId, letra: Color, modo: Modo): string {
  const claridad = luminancia(paletas[id].colores[letra][modo]);
  return claridad > 0.5 ? "#000000" : "#ffffff";
}

function variables(id: PaletaId, modo: Modo): string {
  return Object.entries(paletas[id].colores)
    .map(([nombre, valor]) => `--g-${nombre}:${valor[modo]};`)
    .concat(
      `--g-encima-principal:${encima(id, "sobre-principal", modo)};`,
      `--g-encima-error:${encima(id, "sobre-error", modo)};`,
    )
    .join("");
}

// `data-modo` fuerza un modo en una muestra, sin importar el tema elegido.
export const cssPaletas = ids
  .flatMap((id) => {
    const guia = `.guia[data-paleta=${id}]`;
    return [
      `${guia},${guia} [data-modo=claro]{${variables(id, "claro")}}`,
      `.dark ${guia},${guia} [data-modo=oscuro]{${variables(id, "oscuro")}}`,
    ];
  })
  .join("\n");
