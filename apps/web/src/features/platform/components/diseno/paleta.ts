// Paleta propuesta para el rediseño (R01). Fuente única de la página /diseno:
// de aquí salen las variables CSS, la tabla de contraste y su prueba.
// Solo tiene efecto dentro de `.guia`; los tokens globales cambian en R03.

export type Modo = "claro" | "oscuro";

export const paleta = {
  // Superficies y texto
  fondo: { claro: "#f2f7fd", oscuro: "#0e1829" },
  superficie: { claro: "#ffffff", oscuro: "#17253c" },
  hundido: { claro: "#e4edf8", oscuro: "#22344f" },
  tinta: { claro: "#14233b", oscuro: "#ecf3fb" },
  "tinta-suave": { claro: "#4a5d78", oscuro: "#abbdd6" },
  linea: { claro: "#d3dfed", oscuro: "#2d4162" },
  "linea-fuerte": { claro: "#6f84a1", oscuro: "#7a91b3" },
  cielo: { claro: "#cbe4fb", oscuro: "#34618f" },
  // Acción principal y avance
  casco: { claro: "#ffc42e", oscuro: "#ffc42e" },
  "casco-canto": { claro: "#a97000", oscuro: "#a87200" },
  "casco-suave": { claro: "#fff0c4", oscuro: "#463a1c" },
  "sobre-casco": { claro: "#14233b", oscuro: "#14233b" },
  // Enlaces, selección e información
  overol: { claro: "#1d5fb8", oscuro: "#86bdff" },
  "overol-canto": { claro: "#133f7c", oscuro: "#4a7fbe" },
  "overol-suave": { claro: "#dfecfb", oscuro: "#1f3a5e" },
  "sobre-overol": { claro: "#ffffff", oscuro: "#0e1829" },
  // Terminado
  visto: { claro: "#1a7a4c", oscuro: "#5bd097" },
  "visto-canto": { claro: "#0f5232", oscuro: "#2f8a5d" },
  "visto-suave": { claro: "#dcf3e6", oscuro: "#173f33" },
  "sobre-visto": { claro: "#ffffff", oscuro: "#0e1829" },
  // Error y acciones que borran
  teja: { claro: "#bd3a26", oscuro: "#ff9583" },
  "teja-canto": { claro: "#822413", oscuro: "#bb5443" },
  "teja-suave": { claro: "#fce5e0", oscuro: "#4a2529" },
  "sobre-teja": { claro: "#ffffff", oscuro: "#0e1829" },
} as const satisfies Record<string, Record<Modo, string>>;

export type Color = keyof typeof paleta;

export interface Par {
  uso: string;
  frente: Color;
  fondo: Color;
  // WCAG 2.1 AA: 4.5 para texto, 3 para iconos, bordes de control y foco.
  minimo: 4.5 | 3;
}

export const pares: Par[] = [
  { uso: "Texto sobre el fondo", frente: "tinta", fondo: "fondo", minimo: 4.5 },
  {
    uso: "Texto en tarjeta",
    frente: "tinta",
    fondo: "superficie",
    minimo: 4.5,
  },
  {
    uso: "Texto en zona hundida",
    frente: "tinta",
    fondo: "hundido",
    minimo: 4.5,
  },
  { uso: "Texto sobre cielo", frente: "tinta", fondo: "cielo", minimo: 4.5 },
  {
    uso: "Texto secundario sobre el fondo",
    frente: "tinta-suave",
    fondo: "fondo",
    minimo: 4.5,
  },
  {
    uso: "Texto secundario en tarjeta",
    frente: "tinta-suave",
    fondo: "superficie",
    minimo: 4.5,
  },
  {
    uso: "Texto secundario en zona hundida",
    frente: "tinta-suave",
    fondo: "hundido",
    minimo: 4.5,
  },
  {
    uso: "Botón principal",
    frente: "sobre-casco",
    fondo: "casco",
    minimo: 4.5,
  },
  { uso: "Botón azul", frente: "sobre-overol", fondo: "overol", minimo: 4.5 },
  { uso: "Botón verde", frente: "sobre-visto", fondo: "visto", minimo: 4.5 },
  { uso: "Botón de borrar", frente: "sobre-teja", fondo: "teja", minimo: 4.5 },
  {
    uso: "Enlace sobre el fondo",
    frente: "overol",
    fondo: "fondo",
    minimo: 4.5,
  },
  {
    uso: "Enlace en tarjeta",
    frente: "overol",
    fondo: "superficie",
    minimo: 4.5,
  },
  {
    uso: "Mensaje de error en tarjeta",
    frente: "teja",
    fondo: "superficie",
    minimo: 4.5,
  },
  {
    uso: "Estado terminado en tarjeta",
    frente: "visto",
    fondo: "superficie",
    minimo: 4.5,
  },
  {
    uso: "Texto secundario en tarjeta elegida",
    frente: "tinta-suave",
    fondo: "overol-suave",
    minimo: 4.5,
  },
  { uso: "Aviso", frente: "tinta", fondo: "casco-suave", minimo: 4.5 },
  { uso: "Información", frente: "tinta", fondo: "overol-suave", minimo: 4.5 },
  { uso: "Confirmación", frente: "tinta", fondo: "visto-suave", minimo: 4.5 },
  { uso: "Error", frente: "tinta", fondo: "teja-suave", minimo: 4.5 },
  {
    uso: "Icono de información",
    frente: "overol",
    fondo: "overol-suave",
    minimo: 3,
  },
  {
    uso: "Icono de confirmación",
    frente: "visto",
    fondo: "visto-suave",
    minimo: 3,
  },
  { uso: "Icono de error", frente: "teja", fondo: "teja-suave", minimo: 3 },
  {
    uso: "Borde de control en tarjeta",
    frente: "linea-fuerte",
    fondo: "superficie",
    minimo: 3,
  },
  {
    uso: "Borde de control sobre el fondo",
    frente: "linea-fuerte",
    fondo: "fondo",
    minimo: 3,
  },
  {
    uso: "Canto amarillo en tarjeta",
    frente: "casco-canto",
    fondo: "superficie",
    minimo: 3,
  },
  {
    uso: "Contorno de foco sobre el fondo",
    frente: "tinta",
    fondo: "fondo",
    minimo: 3,
  },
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

export function contrasteDelPar(par: Par, modo: Modo): number {
  return contraste(paleta[par.frente][modo], paleta[par.fondo][modo]);
}

// Redondea hacia abajo para no mostrar como 4.5 algo que no llega.
export function cifra(valor: number): string {
  return (Math.floor(valor * 10) / 10).toFixed(1);
}

function variables(modo: Modo): string {
  return Object.entries(paleta)
    .map(([nombre, valor]) => `--g-${nombre}:${valor[modo]};`)
    .join("");
}

// `data-modo` fuerza un modo en una muestra, sin importar el tema elegido.
export const cssPaleta = [
  `.guia,.guia [data-modo=claro]{${variables("claro")}}`,
  `.dark .guia,.guia [data-modo=oscuro]{${variables("oscuro")}}`,
].join("\n");
