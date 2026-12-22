// Variables públicas de la web. Next solo incluye en el navegador las que se
// leen con el nombre literal `process.env.NEXT_PUBLIC_*`. Las de Supabase se
// leen en `lib/supabase/config.ts`.
export const env = {
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "",
  apiBaseUrl: process.env.NEXT_PUBLIC_API_URL ?? "",
  isDev: process.env.NODE_ENV !== "production",
} as const;
