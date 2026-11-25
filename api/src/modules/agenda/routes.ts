import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { db } from '../../prisma/db.js';
import { auth, type JwtUser } from '../../middlewares/auth.js';
import { Role, ApptStatus } from '../../types/contract-enums.js';

export async function agendaRoutes(app: FastifyInstance) {
  app.get('/agenda', { preHandler: auth() }, async (req) => {
    const u = req.user as JwtUser;
    const where: Record<string, unknown> = { clinicId: u.clinicId };
    if (u.role === Role.PACIENTE) where.pacienteId = u.sub;
    if (u.role === Role.DENTISTA) where.dentistaId = u.sub;

    return db.orm.public.Agendamento
      .where(where)
      //.orderBy({ inicio: 'asc' })
      .orderBy((a) => a.inicio.asc())
      .include('paciente')
      .include('dentista')
      .include('procedimento')
      .all();
  });

  app.post('/agenda', { preHandler: auth() }, async (req, rep) => {
    const u = req.user as JwtUser;
    const d = z.object({
      dentistaId: z.string().uuid(),
      procedimentoId: z.string().uuid(),
      inicio: z.coerce.date(),
      pacienteId: z.string().uuid().optional()
    }).parse(req.body);

    const proc = await db.orm.public.Procedimento
      .where({ id: d.procedimentoId, clinicId: u.clinicId })
      .first();

    if (!proc) {
      return rep.code(404).send({ erro: 'Procedimento não encontrado' });
    }

    const fim = new Date(d.inicio.getTime() + proc.duracaoMin * 60000);

    const conflito = await db.orm.public.Agendamento
      .where((a) => a.clinicId.eq(u.clinicId))
      .where((a) => a.dentistaId.eq(d.dentistaId))
      .where((a) => a.status.in([
        ApptStatus.AGENDADO,
        ApptStatus.CONFIRMADO,
        ApptStatus.CONCLUIDO,
        ApptStatus.FALTOU,
      ]))
      .where((a) => a.inicio.lt(fim))
      .where((a) => a.fim.gt(d.inicio))
      .first();

    if (conflito) {
      return rep.code(409).send({ erro: 'Horário indisponível' });
    }

    return db.orm.public.Agendamento.create({
      clinicId: u.clinicId,
      dentistaId: d.dentistaId,
      procedimentoId: proc.id,
      pacienteId: u.role === Role.PACIENTE ? u.sub : d.pacienteId!,
      inicio: d.inicio,
      fim
    });
  });
}
