export interface DatosDeEnvio {
  remitente: string;
  destinatario: string;
  direccionDestino: string;
  pesoKg: number;
}

export type EstadoEnvio = 'registrado';

export class Envio {
  readonly remitente: string;
  readonly destinatario: string;
  readonly direccionDestino: string;
  readonly pesoKg: number;
  readonly estado: EstadoEnvio;

  constructor(datos: DatosDeEnvio) {
    if (!datos.remitente || !datos.destinatario || !datos.direccionDestino) {
      throw new Error('El envío necesita remitente, destinatario y dirección de destino.');
    }
    if (!(datos.pesoKg > 0)) {
      throw new Error('El peso debe ser mayor que cero.');
    }
    this.remitente = datos.remitente;
    this.destinatario = datos.destinatario;
    this.direccionDestino = datos.direccionDestino;
    this.pesoKg = datos.pesoKg;
    this.estado = 'registrado';
  }
}