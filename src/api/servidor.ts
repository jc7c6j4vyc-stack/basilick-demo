// API de pagos del portal de Ruta Norte
import express from 'express';
import { crearCobro, estadoCobro, ErrorCobro } from './cobros';

export const app = express();

app.use(express.json());

app.post('/cobros', (req, res) => {
  try {
    return res.status(201).json(crearCobro(req.body));
  } catch (error) {
    if (error instanceof ErrorCobro) {
      return res.status(error.estadoHttp).json({
        codigo: error.codigo,
        mensaje: error.message,
      });
    }

    return res.status(500).json({
      codigo: 'ERROR_INTERNO',
      mensaje: 'No se pudo crear el cobro.',
    });
  }
});

app.get('/cobros/:id/estado', (req, res) => {
  const cobro = estadoCobro(req.params.id);
  if (!cobro) {
    return res.status(404).json({
      codigo: 'COBRO_NO_ENCONTRADO',
      mensaje: 'No existe el cobro solicitado.',
    });
  }
  return res.json({ id: cobro.id, estado: cobro.estado });
});
