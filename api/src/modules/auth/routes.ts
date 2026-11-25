import type { FastifyInstance } from 'fastify';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { db } from '../../prisma/db.js';

export async function authRoutes(app: FastifyInstance) {
  app.post('/auth/login', async (req, rep) => {
    const { email, senha } = z.object({
      email: z.string().email(),
      senha: z.string().min(6),
    }).parse(req.body);

    const user = await db.orm.public.User.where({ email }).first();

    if (!user || !(await bcrypt.compare(senha, user.senhaHash))) {
      return rep.code(401).send({ erro: 'Credenciais inválidas' });
    }

    const token = app.jwt.sign({
      sub: user.id,
      role: user.role,
      clinicId: user.clinicId,
    });

    return { token };
  });
}
