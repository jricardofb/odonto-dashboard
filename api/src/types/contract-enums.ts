// Valores dos enums extraídos do contract.prisma / contract.json
// Importe estes enums onde for comparar ou atribuir valores tipados do contrato

export const Role = {
  ADMIN: 'ADMIN',
  DENTISTA: 'DENTISTA',
  RECEPCAO: 'RECEPCAO',
  PACIENTE: 'PACIENTE',
} as const;
export type Role = (typeof Role)[keyof typeof Role];

export const ApptStatus = {
  AGENDADO: 'AGENDADO',
  CONFIRMADO: 'CONFIRMADO',
  CONCLUIDO: 'CONCLUIDO',
  CANCELADO: 'CANCELADO',
  FALTOU: 'FALTOU',
} as const;
export type ApptStatus = (typeof ApptStatus)[keyof typeof ApptStatus];

export const PayStatus = {
  PENDENTE: 'PENDENTE',
  PAGO: 'PAGO',
  VENCIDO: 'VENCIDO',
  CANCELADO: 'CANCELADO',
} as const;
export type PayStatus = (typeof PayStatus)[keyof typeof PayStatus];
