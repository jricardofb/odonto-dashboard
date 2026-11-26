
import type { FastifyInstance, FastifyError } from 'fastify';
import { requireRole } from '../../plugins/auth.js';
import {
    createPacienteSchema, updatePacienteSchema, listPacientesQuery, idParam,
} from './schemas.js';
import * as service from './service.js';



export async function pacientesRoutes(app: FastifyInstance) {
    const staff = requireRole('ADMIN', 'DENTISTA', 'RECEPCAO');

    app.get('/pacientes', { preHandler: staff }, async (req) =>
        service.list(req.user.clinicId, listPacientesQuery.parse(req.query)));

    app.get('/pacientes/:id', { preHandler: staff }, async (req, reply) => {
        const { id } = idParam.parse(req.params);
        const p = await service.findById(req.user.clinicId, id);
        return p ?? reply.code(404).send({ error: 'Paciente não encontrado' });
    });

    app.post('/pacientes', { preHandler: staff }, async (req, reply) => {
        const data = createPacienteSchema.parse(req.body);
        return reply.code(201).send(await service.create(req.user.clinicId, req.user.sub, data));
    });

    app.patch('/pacientes/:id', { preHandler: staff }, async (req, reply) => {
        const { id } = idParam.parse(req.params);
        const p = await service.update(
            req.user.clinicId, req.user.sub, id, updatePacienteSchema.parse(req.body),
        );
        return p ?? reply.code(404).send({ error: 'Paciente não encontrado' });
    });

    app.delete('/pacientes/:id', { preHandler: requireRole('ADMIN') }, async (req, reply) => {
        const { id } = idParam.parse(req.params);
        const ok = await service.deactivate(req.user.clinicId, req.user.sub, id);
        return ok ? reply.code(204).send() : reply.code(404).send({ error: 'Paciente não encontrado' });
    });
    app.patch('/pacientes/:id/reativar', { preHandler: requireRole('ADMIN') }, async (req, reply) => {
            const { id } = idParam.parse(req.params);
            const ok = await service.reactivate(req.user.clinicId, req.user.sub, id);
            return ok ? reply.code(204).send() : reply.code(404).send({ error: 'Paciente não encontrado' });
    });
}
