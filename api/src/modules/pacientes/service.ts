import bcrypt from 'bcryptjs';
import { randomBytes, randomUUID } from 'node:crypto';
import { db } from '../../prisma/db.js';
import type { CreatePaciente, UpdatePaciente, ListPacientes } from './schemas.js';
import { HttpError } from '../../lib/http-error.js';

const { User, AuditLog } = db.orm.public;

// Remove chaves com valor undefined
const clean = <T extends object>(o: T) =>
    Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as {
        [K in keyof T]: Exclude<T[K], undefined>;
    };

// Remove campos sensíveis
type UserRow = Awaited<ReturnType<typeof User.create>>;
const toDTO = ({ senhaHash, asaasCustomerId, cro, ...rest }: UserRow) => rest;

const audit = (clinicId: string, userId: string, acao: string, registroId: string) =>
    AuditLog.create({ clinicId, userId, acao, entidade: 'Paciente', registroId });

const basePaciente = (clinicId: string) => ({ clinicId, role: 'PACIENTE' as const });

export async function list(clinicId: string, q: ListPacientes) {
    let query = User.where(basePaciente(clinicId));
    if (q.ativo) query = query.where({ ativo: q.ativo === 'true' });
    if (q.q) {
        const termo = `%${q.q}%`;
        const digitos = q.q.replace(/\D/g, ''); // ← esta linha declara digitos
        query = query.where((u, t) =>
            t.fns.or(
                u.nome.ilike(termo),
                u.email.ilike(termo),
                ...(digitos ? [u.cpf.ilike(`%${digitos}%`)] : []),
            ),
        );
    }

    const [rows, agg] = await Promise.all([
        query
            .orderBy((u) => u.nome.asc())
            .offset((q.page - 1) * q.pageSize)
            .limit(q.pageSize)
            .all(),
        query.aggregate((a) => ({ total: a.count() })),
    ]);

    return {
        data: rows.map(toDTO),
        total: Number(agg.total),
        page: q.page,
        pageSize: q.pageSize,
    };
}

export async function findById(clinicId: string, id: string) {
    const p = await User.where({ ...basePaciente(clinicId), id }).first();
    return p ? toDTO(p) : null;
}

export async function create(clinicId: string, actorId: string, data: CreatePaciente) {
    if (await User.where({ email: data.email }).first()) {
        throw new HttpError(409, 'Email já cadastrado');
    }
    const { aceiteLgpd, ...rest } = data;
    const senhaHash = await bcrypt.hash(randomBytes(16).toString('hex'), 10);

    const p = await User.create({
        ...clean(rest),
        id: randomUUID(),
        clinicId,
        role: 'PACIENTE',
        senhaHash,
        aceiteLgpd: aceiteLgpd ? new Date() : null,
    });
    await audit(clinicId, actorId, 'CREATE', p.id);
    return toDTO(p);
}

export async function update(clinicId: string, actorId: string, id: string, data: UpdatePaciente) {
    const atual = await User.where({ ...basePaciente(clinicId), id }).first();
    if (!atual) return null;

    if (data.email && data.email !== atual.email && await User.where({ email: data.email }).first()) {
        throw new HttpError(409, 'Email já cadastrado');
    }
    const { aceiteLgpd, ...rest } = data;
    const p = await User.where({ ...basePaciente(clinicId), id }).update({
        ...clean(rest),
        ...(aceiteLgpd !== undefined && {
            aceiteLgpd: aceiteLgpd ? (atual.aceiteLgpd ?? new Date()) : null,
        }),
    });
    await audit(clinicId, actorId, 'UPDATE', id);
    return p ? toDTO(p) : null;
}

export async function deactivate(clinicId: string, actorId: string, id: string) {
    const atual = await User.where({ ...basePaciente(clinicId), id }).first();
    if (!atual) return false;
    await User.where({ ...basePaciente(clinicId), id }).update({ ativo: false });
    await audit(clinicId, actorId, 'DEACTIVATE', id);
    return true;

}
export async function reactivate(clinicId: string, actorId: string, id: string) {
    const atual = await User.where({ ...basePaciente(clinicId), id }).first();
    if (!atual) return false;
    await User.where({ ...basePaciente(clinicId), id }).update({ ativo: true });
    await audit(clinicId, actorId, 'REACTIVATE', id);
    return true;
}

