import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import helmet from '@fastify/helmet';
import { authRoutes } from './modules/auth/routes.js';
import { agendaRoutes } from './modules/agenda/routes.js';
import { pacientesRoutes } from './modules/pacientes/routes.js';
import { ZodError } from 'zod';
import type { FastifyError } from 'fastify';



const app = Fastify({ logger: true });

app.get('/', async () => ({ status: 'ok' }));

await app.register(helmet);
await app.register(cors, {
    origin: [
        /\.lovable\.app$/,
        /\.lovableproject\.com$/,
        'http://localhost:5173',
        'http://localhost:3000',
        ...(process.env.WEB_URL ? [process.env.WEB_URL] : []),
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
});

await app.register(jwt, { secret: process.env.JWT_SECRET! });

app.setErrorHandler((err, req, reply) => {
    if (err instanceof ZodError || (err as any)?.name === 'ZodError') {
        const issues = (err as ZodError).issues;
        return reply.status(400).send({
            error: 'Dados inválidos',
            issues: issues.map((i) => ({ campo: i.path.join('.'), mensagem: i.message })),
        });
    }

    const fe = err as FastifyError;
    if (fe.statusCode && fe.statusCode < 500) {
        return reply.status(fe.statusCode).send({ error: fe.message });
    }

    req.log.error(err);
    return reply.status(500).send({ error: 'Erro interno' });
});


await app.register(authRoutes);
await app.register(agendaRoutes);
await app.register(pacientesRoutes);

await app.ready();
console.log(app.printRoutes());

await app.listen({ port: 3333, host: '0.0.0.0' });
