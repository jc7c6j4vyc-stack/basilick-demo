export function ListaEnvios({ envios }) { return <ul>{envios.map(e => <li key={e.id}>{e.guia}</li>)}</ul>; }
export const total = (envios) => envios.reduce((s, e) => s + e.monto, 0);
