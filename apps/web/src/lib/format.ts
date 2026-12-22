import { brand } from "@/config/brand";

const base = { timeZone: "UTC" } as const;

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat(brand.locale, {
    ...base,
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function formatMoney(
  cents: number,
  currency: string = brand.currency,
): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

export function formatDuration(totalMin: number): string {
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  if (h === 0) return `${m} min`;
  return `${h} h ${String(m).padStart(2, "0")} min`;
}

export function formatSize(kb: number): string {
  return kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
}

// "14 de diciembre"
export function formatDayMonth(iso: string): string {
  return new Intl.DateTimeFormat(brand.locale, {
    ...base,
    day: "numeric",
    month: "long",
  }).format(new Date(iso));
}
