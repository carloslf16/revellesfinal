import { z } from "zod";

// IRPH Lead Schema
export const insertIrphLeadSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  phone: z.string().min(9, "El teléfono debe tener al menos 9 dígitos"),
  email: z.string().email("Email inválido"),
  mortgageYear: z.string().optional(),
  indexType: z.string().optional(),
  fileName: z.string().optional(),
  filePath: z.string().optional(),
  rgpdConsent: z.string().refine((val) => val === 'true', {
    message: "Debe aceptar la política de privacidad"
  }),
});

export type InsertIrphLead = z.infer<typeof insertIrphLeadSchema>;

export interface IrphLead extends InsertIrphLead {
  id: string;
  createdAt: Date;
}
