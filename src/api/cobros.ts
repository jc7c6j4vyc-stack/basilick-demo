export interface Cobro { id: string; envio: string; monto: number; estado: 'pendiente' | 'pagado' | 'rechazado'; }
// TODO: integrar pasarela y responder POST /cobros (falta) y códigos de error de rechazo
export function validarCobro(c: Partial<Cobro>) { if (!c.monto || c.monto <= 0) throw new Error('monto inválido'); }
