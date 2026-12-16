// ============================================================
//  DATOS DEL RESTAURANTE (localStorage, sin base de datos)
//  menú · pedidos · cambios de precio · sesión del personal
// ============================================================

export type Categoria = 'desayunos' | 'platos' | 'antojitos' | 'bebidas' | 'postres';
export type EstadoPedido = 'Recibido' | 'En cocina' | 'Listo' | 'Entregado' | 'Cancelado';

export interface Platillo { id: string; categoria: Categoria; nombre: string; descripcion: string; precio: number; disponible: boolean; }
export interface Linea { platilloId: string; nombre: string; precio: number; cantidad: number; }
export interface DatosFactura { nit: string; nombre: string; direccion: string; }
export interface Pedido { id: string; numero: number; cliente: string; entrega: string; nota: string; lineas: Linea[]; total: number; estado: EstadoPedido; creado: string; actualizado: string; factura: DatosFactura; facturaId: string | null; }
export type MetodoPago = 'Efectivo' | 'Tarjeta' | 'Transferencia';
export interface Factura { id: string; serie: string; numero: number; pedidoId: string; pedidoNumero: number; fecha: string; nit: string; nombre: string; direccion: string; lineas: Linea[]; total: number; metodo: MetodoPago; emisor: string; anulada: boolean; }
export interface CambioPrecio { id: string; platilloId: string; nombre: string; antes: number; despues: number; fecha: string; usuario: string; }
export type RolPersonal = 'cocina' | 'caja' | 'encargado';
export interface Usuario { usuario: string; clave: string; nombre: string; rol: RolPersonal; }

export const CATEGORIAS: { id: Categoria; nombre: string; horario: string }[] = [
  { id: 'desayunos', nombre: 'Desayunos', horario: 'Hasta las 11:30' },
  { id: 'platos', nombre: 'Platos fuertes', horario: 'Desde las 12:00' },
  { id: 'antojitos', nombre: 'Antojitos', horario: 'Todo el día' },
  { id: 'bebidas', nombre: 'Bebidas', horario: 'Todo el día' },
  { id: 'postres', nombre: 'Postres', horario: 'Todo el día' },
];

export const RESTAURANTE = {
  nombre: 'Mesa Pacaya',
  razonSocial: 'Mesa Pacaya, Sociedad Anónima (ficticia)',
  nit: '1234567-9',
  direccion: '7a. avenida 3-20, zona 4, Ciudad de Guatemala',
  telefono: '2200-7788',
  horario: [
    { dias: 'Lunes a jueves', abre: '07:00', cierra: '21:00' },
    { dias: 'Viernes y sábado', abre: '07:00', cierra: '22:30' },
    { dias: 'Domingo', abre: '08:00', cierra: '16:00' },
  ],
};

// Usuarios de demostración del personal (contraseña 12345)
export const USUARIOS: Usuario[] = [
  { usuario: 'cocina', clave: '12345', nombre: 'Rosa Xitumul', rol: 'cocina' },
  { usuario: 'caja', clave: '12345', nombre: 'Marta Cifuentes', rol: 'caja' },
  { usuario: 'encargado', clave: '12345', nombre: 'Andrés Monzón', rol: 'encargado' },
];

const MENU: Omit<Platillo, 'id' | 'disponible'>[] = [
  { categoria: 'desayunos', nombre: 'Desayuno chapín', descripcion: 'Huevos, frijoles, plátanos, crema y queso.', precio: 48 },
  { categoria: 'desayunos', nombre: 'Huevos rancheros', descripcion: 'Sobre tortilla, con salsa de tomate asado.', precio: 42 },
  { categoria: 'desayunos', nombre: 'Panqueques con miel', descripcion: 'Tres, con miel y fruta.', precio: 38 },
  { categoria: 'desayunos', nombre: 'Mosh con canela', descripcion: 'Avena en leche con canela.', precio: 22 },
  { categoria: 'platos', nombre: 'Pepián de pollo', descripcion: 'Recado de semillas tostadas, arroz y tamalitos.', precio: 72 },
  { categoria: 'platos', nombre: 'Jocón', descripcion: 'Pollo en salsa de miltomate y cilantro.', precio: 68 },
  { categoria: 'platos', nombre: "Kak'ik", descripcion: 'Caldo rojo de chunto.', precio: 78 },
  { categoria: 'platos', nombre: 'Hilachas', descripcion: 'Res deshebrada en salsa de tomate.', precio: 65 },
  { categoria: 'platos', nombre: 'Churrasco chapín', descripcion: 'Carne asada, chirmol y guacamol.', precio: 95 },
  { categoria: 'antojitos', nombre: 'Tostadas de guacamol', descripcion: 'Tres, con cebolla y queso seco.', precio: 24 },
  { categoria: 'antojitos', nombre: 'Chuchitos', descripcion: 'Dos, de cerdo, con salsa.', precio: 22 },
  { categoria: 'antojitos', nombre: 'Rellenitos de plátano', descripcion: 'Rellenos de frijol con chocolate.', precio: 20 },
  { categoria: 'antojitos', nombre: 'Shuco', descripcion: 'Salchicha, guacamol y repollo.', precio: 28 },
  { categoria: 'bebidas', nombre: 'Atol de elote', descripcion: 'Caliente, de maíz tierno.', precio: 15 },
  { categoria: 'bebidas', nombre: 'Horchata', descripcion: 'De arroz y morro.', precio: 14 },
  { categoria: 'bebidas', nombre: 'Café de altura', descripcion: 'Taza de tueste medio.', precio: 16 },
  { categoria: 'bebidas', nombre: 'Limonada con soda', descripcion: 'Limón recién exprimido.', precio: 18 },
  { categoria: 'postres', nombre: 'Mole de plátano', descripcion: 'En salsa de chocolate y semillas.', precio: 30 },
  { categoria: 'postres', nombre: 'Buñuelos', descripcion: 'En miel de canela y anís.', precio: 25 },
  { categoria: 'postres', nombre: 'Tres leches', descripcion: 'Bizcocho húmedo con merengue.', precio: 28 },
];

const PREFIJO = 'rg_';
const VERSION = '2';

function leer<T>(clave: string, defecto: T): T {
  try { const v = localStorage.getItem(PREFIJO + clave); return v ? (JSON.parse(v) as T) : defecto; } catch { return defecto; }
}
function escribir(clave: string, valor: unknown) {
  localStorage.setItem(PREFIJO + clave, JSON.stringify(valor));
  document.dispatchEvent(new CustomEvent('rg:cambio', { detail: clave }));
}

const hoyISO = () => new Date().toISOString();
const haceMin = (m: number) => new Date(Date.now() - m * 60000).toISOString();

// Carta inicial (también se usa para pintar la página sin JavaScript)
export const menuBase = (): Platillo[] => MENU.map((p, i) => ({ ...p, id: `p${i + 1}`, disponible: i !== 6 }));

// Datos de demostración: menú, pedidos de hoy y algunos cambios de precio
function sembrar() {
  const platillos = menuBase();
  const lin = (id: string, cantidad: number): Linea => { const p = platillos.find((x) => x.id === id)!; return { platilloId: id, nombre: p.nombre, precio: p.precio, cantidad }; };
  const base: [string, string, string, Linea[], EstadoPedido, number][] = [
    ['Familia Ajú', 'Mesa 4', '', [lin('p5', 2), lin('p15', 2), lin('p18', 1)], 'Entregado', 190],
    ['Carlos', 'Para llevar', 'Sin cebolla', [lin('p13', 2), lin('p17', 1)], 'Entregado', 160],
    ['Lucía', 'Mesa 2', '', [lin('p1', 1), lin('p16', 1)], 'Entregado', 140],
    ['Mesa 7', 'Mesa 7', 'Cumpleaños, una vela en el postre', [lin('p9', 2), lin('p6', 1), lin('p20', 3)], 'Entregado', 95],
    ['Don Julio', 'Para llevar', '', [lin('p8', 1), lin('p11', 2)], 'Entregado', 70],
    ['Ana', 'Mesa 1', '', [lin('p10', 1), lin('p14', 2)], 'Listo', 9],
    ['Pedro', 'Para llevar', 'Paso a recoger 13:30', [lin('p5', 1), lin('p12', 1)], 'Listo', 6],
    ['Mesa 5', 'Mesa 5', '', [lin('p9', 1), lin('p6', 1), lin('p17', 2)], 'En cocina', 14],
    ['Sofía', 'Mesa 3', 'Término medio', [lin('p9', 1), lin('p16', 1)], 'En cocina', 8],
    ['Kevin', 'Para llevar', '', [lin('p13', 3)], 'Recibido', 3],
    ['Mesa 6', 'Mesa 6', 'Una sin chile', [lin('p8', 2), lin('p19', 2)], 'Recibido', 1],
  ];
  const nits: DatosFactura[] = [
    { nit: '5263870-7', nombre: 'Familia Ajú Coc', direccion: 'Ciudad' }, { nit: 'CF', nombre: 'Consumidor final', direccion: 'Ciudad' },
    { nit: '7716521-7', nombre: 'Lucía Paz', direccion: '5a. calle 2-10, zona 1' }, { nit: '3489201-K', nombre: 'Comercial El Roble, S. A. (ficticia)', direccion: '20 calle 15-30, zona 10' },
    { nit: 'CF', nombre: 'Consumidor final', direccion: 'Ciudad' },
  ];
  const pedidos: Pedido[] = base.map(([cliente, entrega, nota, lineas, estado, min], i) => ({
    id: `o${i + 1}`, numero: 101 + i, cliente, entrega, nota, lineas, total: lineas.reduce((s, l) => s + l.precio * l.cantidad, 0),
    estado, creado: haceMin(min), actualizado: haceMin(Math.max(0, min - 5)),
    factura: nits[i] ?? { nit: 'CF', nombre: cliente, direccion: 'Ciudad' }, facturaId: null,
  }));
  // Los primeros cuatro pedidos entregados ya están facturados
  const facturas: Factura[] = pedidos.slice(0, 4).map((p, i) => {
    const f: Factura = { id: `f${i + 1}`, serie: 'A', numero: 1001 + i, pedidoId: p.id, pedidoNumero: p.numero, fecha: haceMin(base[i][5] - 30), nit: p.factura.nit, nombre: p.factura.nombre, direccion: p.factura.direccion, lineas: p.lineas, total: p.total, metodo: (['Tarjeta', 'Efectivo', 'Tarjeta', 'Transferencia'] as MetodoPago[])[i], emisor: 'Marta Cifuentes', anulada: false };
    p.facturaId = f.id;
    return f;
  });
  pedidos.reverse();
  const cambios: CambioPrecio[] = [
    { id: 'c1', platilloId: 'p9', nombre: 'Churrasco chapín', antes: 89, despues: 95, fecha: haceMin(60 * 24 * 6), usuario: 'Andrés Monzón' },
    { id: 'c2', platilloId: 'p16', nombre: 'Café de altura', antes: 15, despues: 16, fecha: haceMin(60 * 24 * 3), usuario: 'Andrés Monzón' },
  ];
  escribir('platillos', platillos); escribir('pedidos', pedidos); escribir('cambios', cambios); escribir('facturas', facturas);
  localStorage.setItem(PREFIJO + 'version', VERSION);
}

export function asegurar() {
  if (localStorage.getItem(PREFIJO + 'version') !== VERSION) sembrar();
}
export function restablecer() {
  Object.keys(localStorage).filter((k) => k.startsWith(PREFIJO) && k !== PREFIJO + 'sesion').forEach((k) => localStorage.removeItem(k));
  sembrar();
}

export const platillos = () => { asegurar(); return leer<Platillo[]>('platillos', []); };
export const guardarPlatillos = (l: Platillo[]) => escribir('platillos', l);
export const pedidos = () => { asegurar(); return leer<Pedido[]>('pedidos', []); };
export const guardarPedidos = (l: Pedido[]) => escribir('pedidos', l);
export const cambios = () => { asegurar(); return leer<CambioPrecio[]>('cambios', []); };
export const guardarCambios = (l: CambioPrecio[]) => escribir('cambios', l);

export function crearPedido(datos: { cliente: string; entrega: string; nota: string; lineas: Linea[]; factura: DatosFactura }): Pedido {
  const lista = pedidos();
  const numero = lista.reduce((m, p) => Math.max(m, p.numero), 100) + 1;
  const p: Pedido = { id: `o${Date.now()}`, numero, ...datos, total: datos.lineas.reduce((s, l) => s + l.precio * l.cantidad, 0), estado: 'Recibido', creado: hoyISO(), actualizado: hoyISO(), facturaId: null };
  guardarPedidos([p, ...lista]);
  return p;
}

export function cambiarEstado(id: string, estado: EstadoPedido) {
  guardarPedidos(pedidos().map((p) => (p.id === id ? { ...p, estado, actualizado: hoyISO() } : p)));
}

// ---------- Facturas ----------
export const facturas = () => { asegurar(); return leer<Factura[]>('facturas', []); };
export const guardarFacturas = (l: Factura[]) => escribir('facturas', l);

// Valida un NIT guatemalteco con su dígito verificador (módulo 11). "CF" = consumidor final.
export function normalizarNit(texto: string) { return texto.toUpperCase().replace(/[^0-9K]/g, '') ; }
export function nitValido(texto: string) {
  const t = texto.trim().toUpperCase();
  if (t === 'CF' || t === 'C/F') return true;
  const n = normalizarNit(t);
  if (n.length < 2 || !/^\d+[0-9K]$/.test(n)) return false;
  const cuerpo = n.slice(0, -1); const dv = n.slice(-1);
  let suma = 0;
  for (let i = 0; i < cuerpo.length; i++) suma += Number(cuerpo[i]) * (cuerpo.length + 1 - i);
  const r = (11 - (suma % 11)) % 11;
  return (r === 10 ? 'K' : String(r)) === dv;
}
export function formatoNit(texto: string) {
  const t = texto.trim().toUpperCase();
  if (t === 'CF' || t === 'C/F') return 'CF';
  const n = normalizarNit(t); return `${n.slice(0, -1)}-${n.slice(-1)}`;
}
export const ivaIncluido = (total: number) => Math.round((total - total / 1.12) * 100) / 100;

export function emitirFactura(pedidoId: string, datos: DatosFactura, metodo: MetodoPago, emisor: string): Factura {
  const lista = facturas();
  const p = pedidos().find((x) => x.id === pedidoId)!;
  const f: Factura = { id: `f${Date.now()}`, serie: 'A', numero: lista.reduce((m, x) => Math.max(m, x.numero), 1000) + 1, pedidoId, pedidoNumero: p.numero, fecha: hoyISO(),
    nit: formatoNit(datos.nit), nombre: datos.nombre.trim() || 'Consumidor final', direccion: datos.direccion.trim() || 'Ciudad', lineas: p.lineas, total: p.total, metodo, emisor, anulada: false };
  guardarFacturas([f, ...lista]);
  guardarPedidos(pedidos().map((x) => (x.id === pedidoId ? { ...x, facturaId: f.id, factura: { nit: f.nit, nombre: f.nombre, direccion: f.direccion } } : x)));
  return f;
}
export function anularFactura(id: string) {
  const f = facturas().find((x) => x.id === id);
  guardarFacturas(facturas().map((x) => (x.id === id ? { ...x, anulada: true } : x)));
  if (f) guardarPedidos(pedidos().map((x) => (x.id === f.pedidoId ? { ...x, facturaId: null } : x)));
}

// ---------- Sesión del personal ----------
export function sesion(): Usuario | null {
  try { const u = JSON.parse(sessionStorage.getItem(PREFIJO + 'sesion') || 'null'); return USUARIOS.find((x) => x.usuario === u) ?? null; } catch { return null; }
}
export function entrar(usuario: string, clave: string): Usuario | null {
  const u = USUARIOS.find((x) => x.usuario === usuario.trim().toLowerCase() && x.clave === clave);
  if (u) sessionStorage.setItem(PREFIJO + 'sesion', JSON.stringify(u.usuario));
  return u ?? null;
}
export const salir = () => sessionStorage.removeItem(PREFIJO + 'sesion');

// Avisa cuando otra pestaña cambia los datos (menú ↔ cocina en vivo)
export function alCambiar(fn: () => void) {
  document.addEventListener('rg:cambio', fn);
  addEventListener('storage', (e) => { if (e.key?.startsWith(PREFIJO)) fn(); });
}

// ---------- Formato ----------
export const quetzales = (n: number) => `Q${n.toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const escapar = (t: string) => t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
export const minutosDesde = (iso: string) => Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
export const hora = (iso: string) => new Date(iso).toLocaleTimeString('es-GT', { hour: '2-digit', minute: '2-digit', hour12: false });
export const ruta = (c: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${c}`;
