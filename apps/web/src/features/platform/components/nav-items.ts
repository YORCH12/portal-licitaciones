import type { Icon } from "@phosphor-icons/react";
import {
  BookOpen,
  Books,
  House,
  MagnifyingGlass,
  UserCircle,
} from "@phosphor-icons/react/dist/ssr";

export interface NavItem {
  href: string;
  label: string;
  icon: Icon;
  exact?: boolean;
}

export const publicNav = [
  { href: "/#temario", label: "Temario" },
  { href: "/#analizador", label: "Analizador" },
  { href: "/#planes", label: "Planes" },
  { href: "/#preguntas", label: "Preguntas" },
];

export const subscriberNav: NavItem[] = [
  { href: "/app", label: "Inicio", icon: House, exact: true },
  { href: "/app/cursos", label: "Mis cursos", icon: BookOpen },
  { href: "/app/biblioteca", label: "Descargas", icon: Books },
  { href: "/app/analizador", label: "Analizador", icon: MagnifyingGlass },
  { href: "/app/cuenta", label: "Mi cuenta", icon: UserCircle },
];
