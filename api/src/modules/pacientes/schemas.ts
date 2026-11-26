import { z } from 'zod';

// Remove tudo que não é dígito. String vazia vira undefined.
const soDigitos = (v: unknown) => {
  if (typeof v !== 'string') return v;
  const d = v.replace(/\D/g, '');
  return d === '' ? undefined : d;
};

const cpf = z.preprocess(
  soDigitos,
  z.string().regex(/^\d{11}$/, 'CPF deve ter 11 dígitos')
);

const telefone = z.preprocess(
  soDigitos,
  z.string().regex(/^\d{10,11}$/, 'Telefone deve ter 10 ou 11 dígitos (com DDD)')
);

export const createPacienteSchema = z.object({
  nome: z.string().trim().min(2),
  email: z.email(),
  cpf: cpf.optional(),
  telefone: telefone.optional(),
  dataNascimento: z.coerce.date().optional(),
  aceiteLgpd: z.boolean().default(false),
});

export const updatePacienteSchema = createPacienteSchema.partial();

export const listPacientesQuery = z.object({
  q: z.string().optional(), // busca por nome, CPF ou email
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  ativo: z.enum(['true', 'false']).optional(),
});

export const idParam = z.object({ id: z.uuid() });

export type CreatePaciente = z.infer<typeof createPacienteSchema>;
export type UpdatePaciente = z.infer<typeof updatePacienteSchema>;
export type ListPacientes = z.infer<typeof listPacientesQuery>;
