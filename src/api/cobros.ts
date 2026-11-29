
import { randomUUID } from 'node:crypto';

export interface Cobro {
  id: string;
  envio: string;
  monto: number;
  estado: 'pendiente' | 'pagado' | 'rechazado';
}

const cobros = new Map<string, Cobro>();

export interface SolicitudCobro {
  envio: string;
  monto: number;
  simular_rechazo?: boolean;
}

export type CodigoErrorCobro =
  | 'SOLICITUD_INVALIDA'
  | 'ENVIO_REQUERIDO'
  | 'MONTO_INVALIDO'
  | 'PAGO_RECHAZADO';

export class ErrorCobro extends Error {
  constructor(
    public readonly codigo: CodigoErrorCobro,
    public readonly estadoHttp: 400 | 402,
    mensaje: string,
  ) {
    super(mensaje);
    this.name = 'ErrorCobro';
  }
}

export function validarCobro(valor: unknown): asserts valor is SolicitudCobro {
  if (!valor || typeof valor !== 'object') {
    throw new ErrorCobro('SOLICITUD_INVALIDA', 400, 'La solicitud no es válida.');
  }

  const cobro = valor as Partial<SolicitudCobro>;

  if (typeof cobro.envio !== 'string' || !cobro.envio.trim()) {
    throw new ErrorCobro('ENVIO_REQUERIDO', 400, 'El envío es obligatorio.');
  }

  if (typeof cobro.monto !== 'number' || !Number.isFinite(cobro.monto) || cobro.monto <= 0) {
    throw new ErrorCobro('MONTO_INVALIDO', 400, 'El monto debe ser mayor que cero.');
  }

  if (cobro.simular_rechazo !== undefined && typeof cobro.simular_rechazo !== 'boolean') {
    throw new ErrorCobro('SOLICITUD_INVALIDA', 400, 'El indicador de rechazo debe ser booleano.');
  }
}

export function crearCobro(valor: unknown): Cobro {
  validarCobro(valor);

  if (valor.simular_rechazo) {
    throw new ErrorCobro('PAGO_RECHAZADO', 402, 'El pago fue rechazado por la pasarela simulada.');
  }

  const cobro: Cobro = {
    id: randomUUID(),
    envio: valor.envio.trim(),
    monto: valor.monto,
    estado: 'pendiente',
  };

  cobros.set(cobro.id, cobro);
  return cobro;
}

export function estadoCobro(id: string): Cobro | undefined {
  return cobros.get(id);
}
