import { z } from "zod";

export const ticketSchema = z.object({
    title: z.string().min(3, "El titulo debe tener al menos 3 caracteres"),
    description: z.string().optional(),
    status: z.enum(["TODO", "IN_PROGRESS", "DONE", "REJECTED"]),
    assignedTo: z.string("El usuario debe ser un tipo texto").min(3, "El usuario debe tener al menos 3 caracteres"),
})