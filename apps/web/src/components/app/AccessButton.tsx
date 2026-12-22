// @boundary: client (motivo: eventos)
// Acceso y alta simulados: las pantallas reales llegan en T15.
"use client";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

const actions = {
  signIn: {
    label: "Ingresar",
    title: "El acceso aún no está disponible",
    description: "Las cuentas se habilitarán más adelante.",
  },
  subscribe: {
    label: "Suscribirme",
    title: "Suscripción simulada",
    description: "Todavía no hay registro ni cobros.",
  },
} as const;

type AccessButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  "children" | "onClick"
> & {
  action: keyof typeof actions;
  onClick?: () => void;
};

export function AccessButton({ action, onClick, ...props }: AccessButtonProps) {
  const { label, title, description } = actions[action];
  return (
    <Button
      {...props}
      onClick={() => {
        toast(title, { description });
        onClick?.();
      }}
    >
      {label}
    </Button>
  );
}
