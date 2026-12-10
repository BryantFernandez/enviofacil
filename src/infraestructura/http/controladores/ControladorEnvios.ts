import type { Request, Response } from 'express';
import type { RegistrarEnvio } from '../../../aplicacion/RegistrarEnvio.ts';

export class ControladorEnvios {
  private readonly registrarEnvio: RegistrarEnvio;

  constructor(registrarEnvio: RegistrarEnvio) {
    this.registrarEnvio = registrarEnvio;
  }

  registrar = async (req: Request, res: Response): Promise<void> => {
    try {
      const creado = await this.registrarEnvio.ejecutar(req.body);
      res.status(201).json(creado);
    } catch (error) {
      const mensaje = error instanceof Error ? error.message : 'Error al registrar el envío.';
      res.status(400).json({ mensaje });
    }
  };
}
