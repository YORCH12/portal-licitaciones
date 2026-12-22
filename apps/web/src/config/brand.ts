export const brand = {
  name: "APCOM",
  tagline: "Gestión de proyectos y licitaciones de obra con IA",
  currency: "MXN",
  locale: "es",
  contactEmail: "contacto@apcom.example",
  // Mascota: nombre provisional.
  mascot: {
    name: "Casquito",
    basePath: "/images/mascot",
  },
  // Solo lo autorizado en docs/instructor.md.
  instructor: {
    name: "Ing. Jorge Armando Mendoza Ramírez",
    role: "Instructor y titular de APCOM",
    headline:
      "Director de proyectos · Licitaciones internacionales · Infraestructura, agua y energía",
    education: [
      "Ingeniero Civil (Instituto Politécnico Nacional)",
      "Maestría en Diseño y Gestión de Proyectos (UNIR)",
    ],
    highlights: [
      {
        value: "Más de 20 años",
        label:
          "en licitaciones, dirección de proyectos, procurement estratégico y desarrollo de negocios en Latinoamérica",
      },
      {
        value: "USD 220 millones",
        label: "ha participado en la estructuración de propuestas superiores a esta cifra",
      },
      {
        value: "USD 50 millones",
        label: "ha participado en la gestión de proyectos con inversiones mayores a esta cifra",
      },
    ],
    sectors: [
      "Agua",
      "Energía",
      "Infraestructura",
      "Construcción industrial",
      "Desarrollo inmobiliario",
    ],
    areas: [
      "Dirección de proyectos",
      "Procurement",
      "Administración contractual",
      "Evaluación técnico-económica",
      "Desarrollo de licitaciones",
      "Alianzas",
    ],
    photoUrl: "/images/instructor-jorge-mendoza.jpg",
  },
} as const;
