export function ListaEnvios({ envios }) { return <ul>{envios.map(e => <li key={e.id}>{e.guia}</li>)}</ul>; }
