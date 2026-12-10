import { Envio } from "../dominio/Envio.ts";
import type { DatosDeEnvio } from "../dominio/Envio.ts";
import type { EnvioGuardado, RepositorioDeEnvios } from "../dominio/puertos/RepositorioDeEnvios.ts";

export class RegistrarEnvio {
    private readonly repositorio: RepositorioDeEnvios;

    constructor(repositorio: RepositorioDeEnvios) {
        this.repositorio = repositorio;
    }

    async ejecutar(datos: DatosDeEnvio): Promise<EnvioGuardado> {
        const envio = new Envio(datos);
        return this.repositorio.guardar(envio);
    }
}