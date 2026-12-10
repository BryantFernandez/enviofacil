import type { Envio } from "../Envio.ts";

export interface EnvioGuardado {
    id: number;
    remitente: string;
    destinatario: string;
    direccionDestino: string;
    pesoKg: number;
    estado: string;
}

export interface RepositorioDeEnvios{
    guardar(envio: Envio): Promise<EnvioGuardado>;
}