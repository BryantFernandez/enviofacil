import express from 'express';
import { RepositorioEnviosArchivo } from './infraestructura/adaptadores/RepositorioEnviosArchivo.ts';
import { RegistrarEnvio } from './aplicacion/RegistrarEnvio.ts';
import { ControladorEnvios } from './infraestructura/http/controladores/ControladorEnvios.ts';
import { crearRutasEnvios } from './infraestructura/http/rutas/rutasEnvios.ts';

const puerto = 3000;

// El main elige qué adaptador cumple la interfaz: por ahora, el archivo JSON.
const repositorio = new RepositorioEnviosArchivo('datos/envios.json');
const casoDeUso = new RegistrarEnvio(repositorio);
const controlador = new ControladorEnvios(casoDeUso);

const app = express();
app.use(express.json());
app.use(crearRutasEnvios(controlador));

app.listen(puerto, () => {
  console.log(`Servidor escuchando en http://localhost:${puerto}`);
});