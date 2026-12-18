import { z } from 'zod'


export const tarefaSchema = z.object({
    texto: z
        .string()
        .min(3, 'A tarefa deve ter pelo menos 3 caracteres')
        .max(50, 'Máximo de 50 caracteres')
});

export type TarefaSchema = z.infer<typeof tarefaSchema>;