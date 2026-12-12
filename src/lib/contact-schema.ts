import { z } from "zod";

export const adviceGoal = "No estoy seguro, necesito asesoramiento.";
export const goalOptions = [
  "Crear una página web para mi negocio.",
  "Promocionar mis productos o servicios.",
  "Mostrar mis productos online.",
  "Mejorar mi página web actual.",
  "Tengo otra idea en mente.",
  adviceGoal,
] as const;

export const contactFields = ["name", "email", "business", "goal", "message"] as const;
export type ContactField = (typeof contactFields)[number];
export type ContactErrors = Partial<Record<ContactField, string>>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Ingresá tu nombre y apellido.").max(100, "Usá hasta 100 caracteres."),
  email: z.string().trim().min(1, "Ingresá tu correo electrónico.").max(254, "El correo es demasiado largo.")
    .pipe(z.email("Ingresá un correo electrónico válido.")),
  business: z.string().trim().max(120, "Usá hasta 120 caracteres.").optional(),
  goal: z.enum(goalOptions, { error: "Seleccioná una opción de la lista." }),
  message: z.string().trim().min(10, "Contanos un poco más, con al menos 10 caracteres.").max(3000, "Usá hasta 3000 caracteres."),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactResult =
  | { ok: true }
  | { ok: false; code: "invalid" | "unavailable" | "processing" | "provider"; errors?: ContactErrors };
