import bcrypt from 'bcryptjs';
import { db } from './db.js';

async function main() {
  const { Clinic, User, Procedimento } = db.orm.public;

  // Para não duplicar se o seed rodar de novo
  const existe = await User.where({ email: 'admin@odonto.com' }).first();
  if (existe) {
    console.log('Seed já aplicado.');
    return;
  }

  const clinic = await Clinic.create({
    nome: 'Clínica Odonto Rio Verde',
    cnpj: '00.000.000/0001-00',
    telefone: '(64) 99999-0000',
  });

  const senhaHash = await bcrypt.hash('123456', 10);

  await User.create({
    clinicId: clinic.id,
    nome: 'Administrador',
    email: 'admin@odonto.com',
    senhaHash,
    role: 'ADMIN',
  });

  await User.create({
    clinicId: clinic.id,
    nome: 'Dra. Ana Souza',
    email: 'dentista@odonto.com',
    senhaHash,
    role: 'DENTISTA',
    cro: 'CRO-GO 12345',
  });

  await User.create({
    clinicId: clinic.id,
    nome: 'Recepção',
    email: 'recepcao@odonto.com',
    senhaHash,
    role: 'RECEPCAO',
  });

  // valor é numeric(10,2); se o tipo reclamar, troque a string por número
  const procedimentos = [
    { nome: 'Consulta de avaliação', valor: '100.00', duracaoMin: 30 },
    { nome: 'Limpeza (profilaxia)', valor: '180.00', duracaoMin: 45 },
    { nome: 'Restauração em resina', valor: '250.00', duracaoMin: 60 },
    { nome: 'Extração simples', valor: '300.00', duracaoMin: 60 },
    { nome: 'Clareamento', valor: '900.00', duracaoMin: 90 },
  ];
  for (const p of procedimentos) {
    await Procedimento.create({ clinicId: clinic.id, ...p });
  }

  console.log('Seed concluído.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => db.close());
