// src/types/role.ts
export const Role = {
  ADMIN: 'ADMIN',
  DENTISTA: 'DENTISTA',
  RECEPCAO: 'RECEPCAO',
} as const;

export type Role = (typeof Role)[keyof typeof Role];
