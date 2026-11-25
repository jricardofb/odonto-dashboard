#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/4b36d60eb93dae6d8bca9a6b24409f4dd2079cd35a87a81f0d005006ac4fa1af/contract';
import endContract from '../../snapshots/4b36d60eb93dae6d8bca9a6b24409f4dd2079cd35a87a81f0d005006ac4fa1af/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'Agendamento',
        columns: [
          col('clinicId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('dentistaId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('fim', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('inicio', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('lembreteEnviado', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('observacoes', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('pacienteId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('procedimentoId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', {
            notNull: true,
            default: lit('AGENDADO'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Agendamento_status_check_cbbd006a',
            sql`"status" IN ('AGENDADO', 'CONFIRMADO', 'CONCLUIDO', 'CANCELADO', 'FALTOU')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'AuditLog',
        columns: [
          col('acao', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('clinicId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('entidade', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'BIGSERIAL', { notNull: true, codecRef: { codecId: 'pg/int8@1' } }),
          col('registroId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('userId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Clinic',
        columns: [
          col('asaasApiKey', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('cnpj', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('nome', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('telefone', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('waPhoneId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Dente',
        columns: [
          col('clinicId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('condicao', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('face', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('numero', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('pacienteId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('tratamento', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Despesa',
        columns: [
          col('categoria', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('clinicId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('data', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('descricao', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('valor', 'numeric(10,2)', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'MensagemWhatsapp',
        columns: [
          col('clinicId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('conteudo', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('direcao', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('pacienteId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('status', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Pagamento',
        columns: [
          col('agendamentoId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('asaasId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('clinicId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('linkPagamento', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('metodo', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('pacienteId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('pagoEm', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('status', 'text', {
            notNull: true,
            default: lit('PENDENTE'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('valor', 'numeric(10,2)', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
          col('vencimento', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'Pagamento_status_check_3a366a15',
            sql`"status" IN ('PENDENTE', 'PAGO', 'VENCIDO', 'CANCELADO')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'Procedimento',
        columns: [
          col('clinicId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('duracaoMin', 'int4', {
            notNull: true,
            default: lit(30),
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('nome', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('valor', 'numeric(10,2)', {
            notNull: true,
            codecRef: { codecId: 'pg/numeric@1', typeParams: { precision: 10, scale: 2 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'Prontuario',
        columns: [
          col('agendamentoId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('anamnese', 'json', { codecRef: { codecId: 'pg/json@1' } }),
          col('clinicId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('dentistaId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('evolucao', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('pacienteId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'User',
        columns: [
          col('aceiteLgpd', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('asaasCustomerId', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('ativo', 'bool', {
            notNull: true,
            default: lit(true),
            codecRef: { codecId: 'pg/bool@1' },
          }),
          col('clinicId', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('cpf', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('cro', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('dataNascimento', 'timestamptz(3)', {
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('nome', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('role', 'text', {
            notNull: true,
            default: lit('PACIENTE'),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('senhaHash', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('telefone', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'User_role_check_7e340403',
            sql`"role" IN ('ADMIN', 'DENTISTA', 'RECEPCAO', 'PACIENTE')`,
          ),
        ],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Dente',
        constraint: 'Dente_pacienteId_numero_face_key',
        columns: ['pacienteId', 'numero', 'face'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Pagamento',
        constraint: 'Pagamento_asaasId_key',
        columns: ['asaasId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Prontuario',
        constraint: 'Prontuario_agendamentoId_key',
        columns: ['agendamentoId'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_email_key',
        columns: ['email'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Agendamento',
        index: 'Agendamento_clinicId_idx_8f933800',
        columns: ['clinicId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Agendamento',
        index: 'Agendamento_clinicId_inicio_idx_81ff82e1',
        columns: ['clinicId', 'inicio'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Agendamento',
        index: 'Agendamento_dentistaId_idx_6dc43982',
        columns: ['dentistaId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Agendamento',
        index: 'Agendamento_dentistaId_inicio_idx_c29374d3',
        columns: ['dentistaId', 'inicio'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Agendamento',
        index: 'Agendamento_pacienteId_idx_8734dc3f',
        columns: ['pacienteId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Agendamento',
        index: 'Agendamento_procedimentoId_idx_97323821',
        columns: ['procedimentoId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Dente',
        index: 'Dente_pacienteId_idx_8734dc3f',
        columns: ['pacienteId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Despesa',
        index: 'Despesa_clinicId_idx_8f933800',
        columns: ['clinicId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Pagamento',
        index: 'Pagamento_agendamentoId_idx_b943086d',
        columns: ['agendamentoId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Pagamento',
        index: 'Pagamento_clinicId_idx_8f933800',
        columns: ['clinicId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Pagamento',
        index: 'Pagamento_clinicId_status_idx_eed4d443',
        columns: ['clinicId', 'status'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Pagamento',
        index: 'Pagamento_pacienteId_idx_8734dc3f',
        columns: ['pacienteId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Procedimento',
        index: 'Procedimento_clinicId_idx_8f933800',
        columns: ['clinicId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Prontuario',
        index: 'Prontuario_pacienteId_idx_8734dc3f',
        columns: ['pacienteId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'User',
        index: 'User_clinicId_idx_8f933800',
        columns: ['clinicId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'User',
        index: 'User_clinicId_role_idx_fc4cb4bd',
        columns: ['clinicId', 'role'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Agendamento',
        foreignKey: {
          name: 'Agendamento_clinicId_fkey',
          columns: ['clinicId'],
          references: { schema: 'public', table: 'Clinic', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Agendamento',
        foreignKey: {
          name: 'Agendamento_pacienteId_fkey',
          columns: ['pacienteId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Agendamento',
        foreignKey: {
          name: 'Agendamento_dentistaId_fkey',
          columns: ['dentistaId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Agendamento',
        foreignKey: {
          name: 'Agendamento_procedimentoId_fkey',
          columns: ['procedimentoId'],
          references: { schema: 'public', table: 'Procedimento', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Dente',
        foreignKey: {
          name: 'Dente_pacienteId_fkey',
          columns: ['pacienteId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Despesa',
        foreignKey: {
          name: 'Despesa_clinicId_fkey',
          columns: ['clinicId'],
          references: { schema: 'public', table: 'Clinic', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Pagamento',
        foreignKey: {
          name: 'Pagamento_clinicId_fkey',
          columns: ['clinicId'],
          references: { schema: 'public', table: 'Clinic', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Pagamento',
        foreignKey: {
          name: 'Pagamento_pacienteId_fkey',
          columns: ['pacienteId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Pagamento',
        foreignKey: {
          name: 'Pagamento_agendamentoId_fkey',
          columns: ['agendamentoId'],
          references: { schema: 'public', table: 'Agendamento', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Procedimento',
        foreignKey: {
          name: 'Procedimento_clinicId_fkey',
          columns: ['clinicId'],
          references: { schema: 'public', table: 'Clinic', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Prontuario',
        foreignKey: {
          name: 'Prontuario_pacienteId_fkey',
          columns: ['pacienteId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Prontuario',
        foreignKey: {
          name: 'Prontuario_agendamentoId_fkey',
          columns: ['agendamentoId'],
          references: { schema: 'public', table: 'Agendamento', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'User',
        foreignKey: {
          name: 'User_clinicId_fkey',
          columns: ['clinicId'],
          references: { schema: 'public', table: 'Clinic', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
