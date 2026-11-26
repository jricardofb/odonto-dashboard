import type { FastifyReply, FastifyRequest } from 'fastify';

export type Role = 'ADMIN' | 'DENTISTA' | 'RECEPCAO' | 'PACIENTE';
export type JwtUser = { sub: string; clinicId: string; role: Role };

declare module '@fastify/jwt' {
  interface FastifyJWT { user: JwtUser }
}

export const requireRole = (...roles: Role[]) =>
  async (req: FastifyRequest, reply: FastifyReply) => {
    try {
      await req.jwtVerify();
    } catch {
      return reply.code(401).send({ error: 'Não autenticado' });
    }
    if (roles.length && !roles.includes(req.user.role)) {
      return reply.code(403).send({ error: 'Sem permissão' });
    }
  };
