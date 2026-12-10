import { Router } from 'express';
import type { ControladorEnvios } from '../controladores/ControladorEnvios.ts';

export function crearRutasEnvios(controlador: ControladorEnvios): Router {
  const router = Router();
  router.post('/envios', controlador.registrar);
  return router;
}