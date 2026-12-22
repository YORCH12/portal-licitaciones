// Usuario ficticio para las pantallas. No es una sesión y no autoriza nada.
import type { User } from "@/types/domain";

const demoUser: User = {
  id: "u1",
  name: "Mariana Ochoa Villaseñor",
  email: "mariana.ochoa@ejemplo.mx",
  role: "subscriber",
};

export async function getDemoUser(): Promise<User> {
  return demoUser;
}

// No guarda nada: la edición del perfil es simulada.
export async function updateProfile(input: {
  name: string;
  email: string;
}): Promise<{ ok: true }> {
  void input;
  return { ok: true };
}
