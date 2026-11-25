import type { FastifyReply, FastifyRequest } from 'fastify';
import type { Role } from '../types/contract-enums.js';


export type JwtUser = {
  sub: string;
  clinicId: string;
  role: Role;   // antes provavelmente era string ou um enum inexistente
};

export const auth = (...roles: Role[]) =>
  async (req: FastifyRequest, rep: FastifyReply) => {
    try {
      await req.jwtVerify();
      const u = req.user as JwtUser;
      if (roles.length && !roles.includes(u.role))
        return rep.code(403).send({ erro: 'Sem permissão' });
    } catch {
      return rep.code(401).send({ erro: 'Não autenticado' });
    }
  };
