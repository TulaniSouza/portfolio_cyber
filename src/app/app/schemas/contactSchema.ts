import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(3, "Nome muito curto"),
  email: z.string().email("E-mail inválido"),
  message: z.string().max(500, "Mensagem muito longa"),
});