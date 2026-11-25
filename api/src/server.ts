import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from '@fastify/jwt';
import helmet from '@fastify/helmet';
import { authRoutes } from './modules/auth/routes.js';
import { agendaRoutes } from './modules/agenda/routes.js';

const app = Fastify({ logger: true });
app.get('/', async () => ({ status: 'ok' }))
app.register(helmet);
app.register(cors, { origin: process.env.WEB_URL ?? 'http://localhost:3000' });
app.register(jwt, { secret: process.env.JWT_SECRET! });

app.register(authRoutes);
app.register(agendaRoutes);

app.listen({ port: 3333, host: '0.0.0.0' });
