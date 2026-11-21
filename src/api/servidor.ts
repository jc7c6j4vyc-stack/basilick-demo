// API de pagos del portal de Ruta Norte
import express from 'express';
export const app = express();
app.get('/cobros/:id/estado', async (req, res) => res.json(await estadoCobro(req.params.id)));
