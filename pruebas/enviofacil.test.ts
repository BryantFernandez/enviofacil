// TDD parcial de EnvíoFácil en TypeScript: pruebas T1 a T7.
// Se corre con: node --test pruebas/enviofacil.test.ts
// Nota: T6 y T7 cargan el caso de uso y el adaptador con import dinámico,
// para que en la Parte 2 las pruebas del dominio (T1 a T5) puedan correr
// aunque esas piezas todavía no existan.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Envio } from '../src/dominio/Envio.ts';

const datosValidos = {
  remitente: 'Paloma',
  destinatario: 'Ana',
  direccionDestino: 'Calle 10, Felipe Carrillo Puerto',
  pesoKg: 2.5,
};

test('T1 · HU-01 CA1 y R3: un envío válido nace con estado registrado', () => {
  const envio = new Envio(datosValidos);
  assert.equal(envio.estado, 'registrado');
  assert.equal(envio.destinatario, 'Ana');
});

test('T2 · HU-01 CA2 y R1: sin destinatario, la entidad lo rechaza', () => {
  assert.throws(() => new Envio({ ...datosValidos, destinatario: '' }), /remitente, destinatario/);
});

test('T3 · HU-01 CA2 y R1: sin dirección de destino, la entidad lo rechaza', () => {
  assert.throws(() => new Envio({ ...datosValidos, direccionDestino: '' }), /dirección de destino/);
});

test('T4 · HU-01 CA3 y R2: con peso cero, la entidad lo rechaza', () => {
  assert.throws(() => new Envio({ ...datosValidos, pesoKg: 0 }), /peso/);
});

test('T5 · R2: con peso negativo, la entidad lo rechaza', () => {
  assert.throws(() => new Envio({ ...datosValidos, pesoKg: -3 }), /peso/);
});

test('T6 · HU-01 CA1 y contrato 201: el caso de uso registra y devuelve el identificador', async () => {
  const { RegistrarEnvio } = await import('../src/aplicacion/RegistrarEnvio.ts');
  const { RepositorioEnviosArchivo } = await import('../src/infraestructura/adaptadores/RepositorioEnviosArchivo.ts');
  const dir = await mkdtemp(join(tmpdir(), 'enviofacil-'));
  const repo = new RepositorioEnviosArchivo(join(dir, 'envios.json'));
  const casoDeUso = new RegistrarEnvio(repo);
  const creado = await casoDeUso.ejecutar(datosValidos);
  assert.ok(creado.id);
  assert.equal(creado.estado, 'registrado');
});

test('T7 · Contrato y arquitectura: lo registrado queda en el archivo JSON y se puede leer', async () => {
  const { RegistrarEnvio } = await import('../src/aplicacion/RegistrarEnvio.ts');
  const { RepositorioEnviosArchivo } = await import('../src/infraestructura/adaptadores/RepositorioEnviosArchivo.ts');
  const dir = await mkdtemp(join(tmpdir(), 'enviofacil-'));
  const ruta = join(dir, 'envios.json');
  const repo = new RepositorioEnviosArchivo(ruta);
  const casoDeUso = new RegistrarEnvio(repo);
  await casoDeUso.ejecutar(datosValidos);
  const guardados = JSON.parse(await readFile(ruta, 'utf-8'));
  assert.equal(guardados.length, 1);
  assert.equal(guardados[0].destinatario, 'Ana');
  assert.equal(guardados[0].pesoKg, 2.5);
});