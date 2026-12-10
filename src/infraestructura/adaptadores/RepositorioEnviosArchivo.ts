import { readFile, writeFile } from 'node:fs/promises';
import type { Envio } from '../../dominio/Envio.ts';
import type { EnvioGuardado, RepositorioDeEnvios } from '../../dominio/puertos/RepositorioDeEnvios.ts';
import { env } from 'node:process';

export class RepositorioEnviosArchivo implements RepositorioDeEnvios
{
    private readonly rutaArchivo: string;

    constructor(rutaArchivo: string) {
        this.rutaArchivo = rutaArchivo;
    }
    async guardar(envio: Envio): Promise<EnvioGuardado> {
        const envios = await this.leerTodos();
        const guardado: EnvioGuardado = {
            id: envios.length +1, 
            remitente: envio.remitente,
            destinatario: envio.destinatario,
            direccionDestino: envio.direccionDestino,
            pesoKg: envio.pesoKg,
            estado: envio.estado,
        };
        envios.push(guardado);
        await writeFile(this.rutaArchivo, JSON.stringify(envios, null, 2));

        return guardado;
    }
    async leerTodos(): Promise<EnvioGuardado[]> {
        try {
            const contenido = await readFile(this.rutaArchivo, 'utf-8');
            return JSON.parse(contenido) as EnvioGuardado[];
        } catch {
            return [];
        }
    }
}