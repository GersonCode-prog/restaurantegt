// ============================================================
//  DATOS DEL RESTAURANTE (localStorage, sin base de datos)
//  carta · recetas e inventario · mesas · cuentas y comandas ·
//  domicilio · reservas · caja · facturas · ventas históricas
// ============================================================

// ---------- Tipos ----------
export type Categoria = 'desayunos' | 'platos' | 'antojitos' | 'bebidas' | 'postres';
export type Unidad = 'kg' | 'lb' | 'L' | 'unidad';
export type EstadoComanda = 'Recibido' | 'En cocina' | 'Listo' | 'Entregado' | 'Cancelado';
export type TipoCuenta = 'Mesa' | 'Llevar' | 'Domicilio';
export type EstadoCuenta = 'Abierta' | 'Por cobrar' | 'Pagada' | 'Cancelada';
export type MetodoPago = 'Efectivo' | 'Tarjeta' | 'Transferencia';
export type RolPersonal = 'mesero' | 'cocina' | 'caja' | 'encargado';
export type EstadoReserva = 'Pendiente' | 'Confirmada' | 'Sentada' | 'Cancelada' | 'No llegó';
export type EstadoMesa = 'Libre' | 'Ocupada' | 'Por cobrar' | 'Reservada';

export interface Ingrediente { insumoId: string; cantidad: number; }
export interface Platillo { id: string; categoria: Categoria; nombre: string; descripcion: string; precio: number; disponible: boolean; receta: Ingrediente[]; }
export interface Insumo { id: string; nombre: string; unidad: Unidad; existencia: number; minimo: number; costo: number; }
export interface Movimiento { id: string; insumoId: string; tipo: 'Compra' | 'Consumo' | 'Ajuste' | 'Merma'; cantidad: number; fecha: string; nota: string; usuario: string; }
export interface Mesa { id: string; numero: number; zona: 'Salón' | 'Terraza' | 'Barra'; capacidad: number; col: number; fila: number; }
export interface Linea { platilloId: string; nombre: string; precio: number; cantidad: number; }
export interface Comanda { id: string; numero: number; cuentaId: string; lineas: Linea[]; nota: string; estado: EstadoComanda; creado: string; actualizado: string; consumido: boolean; }
export interface DatosFactura { nit: string; nombre: string; direccion: string; }
export interface Domicilio { direccion: string; referencia: string; zona: string; repartidor: string; estado: 'Preparando' | 'En camino' | 'Entregado'; salida: string | null; entrega: string | null; }
export interface Pago { metodo: MetodoPago; subtotal: number; descuento: number; propina: number; envio: number; total: number; recibido: number; partes: number; fecha: string; turnoId: string; cajero: string; }
export interface Cuenta {
  id: string; numero: number; tipo: TipoCuenta; mesaId: string | null; cliente: string; telefono: string; personas: number; mesero: string;
  estado: EstadoCuenta; abierta: string; cerrada: string | null; origen: 'Web' | 'Personal'; factura: DatosFactura; domicilio: Domicilio | null; pago: Pago | null; facturaId: string | null;
}
export interface Factura { id: string; serie: string; numero: number; cuentaId: string; cuentaNumero: number; fecha: string; nit: string; nombre: string; direccion: string; lineas: Linea[]; total: number; metodo: MetodoPago; emisor: string; anulada: boolean; }
export interface Turno { id: string; abre: string; cierra: string | null; usuario: string; fondo: number; contado: number | null; nota: string; }
export interface Reserva { id: string; nombre: string; telefono: string; personas: number; fecha: string; hora: string; mesaId: string | null; estado: EstadoReserva; nota: string; origen: 'Web' | 'Teléfono'; creada: string; }
export interface VentaDia { fecha: string; mesa: number; llevar: number; domicilio: number; cuentas: number; platillos: Record<string, number>; }
export interface CambioPrecio { id: string; platilloId: string; nombre: string; antes: number; despues: number; fecha: string; usuario: string; }
export interface Usuario { usuario: string; clave: string; nombre: string; rol: RolPersonal; }

// ---------- Datos fijos ----------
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
  whatsapp: '5500-7788',
  envio: 15,
  zonasEnvio: ['Zona 1', 'Zona 4', 'Zona 9', 'Zona 10', 'Zona 13'],
  horario: [
    { dias: 'Lunes a jueves', abre: '07:00', cierra: '21:00' },
    { dias: 'Viernes y sábado', abre: '07:00', cierra: '22:30' },
    { dias: 'Domingo', abre: '08:00', cierra: '16:00' },
  ],
};

export const REPARTIDORES = ['Kevin Ajú', 'Luis Coy', 'Brenda Tzul'];

export const USUARIOS: Usuario[] = [
  { usuario: 'mesero', clave: '12345', nombre: 'Josué Pérez', rol: 'mesero' },
  { usuario: 'cocina', clave: '12345', nombre: 'Rosa Xitumul', rol: 'cocina' },
  { usuario: 'caja', clave: '12345', nombre: 'Marta Cifuentes', rol: 'caja' },
  { usuario: 'encargado', clave: '12345', nombre: 'Andrés Monzón', rol: 'encargado' },
];

const INSUMOS: Omit<Insumo, 'existencia'>[] = [
  { id: 'i-pollo', nombre: 'Pollo', unidad: 'kg', minimo: 4, costo: 34 },
  { id: 'i-res', nombre: 'Carne de res', unidad: 'kg', minimo: 4, costo: 62 },
  { id: 'i-cerdo', nombre: 'Carne de cerdo', unidad: 'kg', minimo: 2, costo: 48 },
  { id: 'i-chunto', nombre: 'Chunto (pavo)', unidad: 'kg', minimo: 2, costo: 55 },
  { id: 'i-huevo', nombre: 'Huevos', unidad: 'unidad', minimo: 30, costo: 1.25 },
  { id: 'i-frijol', nombre: 'Frijol negro', unidad: 'lb', minimo: 8, costo: 7 },
  { id: 'i-arroz', nombre: 'Arroz', unidad: 'lb', minimo: 8, costo: 5 },
  { id: 'i-masa', nombre: 'Masa de maíz', unidad: 'lb', minimo: 10, costo: 4 },
  { id: 'i-platano', nombre: 'Plátano maduro', unidad: 'unidad', minimo: 15, costo: 2 },
  { id: 'i-tomate', nombre: 'Tomate', unidad: 'lb', minimo: 6, costo: 5 },
  { id: 'i-miltomate', nombre: 'Miltomate', unidad: 'lb', minimo: 3, costo: 6 },
  { id: 'i-semillas', nombre: 'Semillas para recado', unidad: 'lb', minimo: 2, costo: 22 },
  { id: 'i-aguacate', nombre: 'Aguacate', unidad: 'unidad', minimo: 12, costo: 5 },
  { id: 'i-queso', nombre: 'Queso fresco', unidad: 'lb', minimo: 3, costo: 24 },
  { id: 'i-crema', nombre: 'Crema', unidad: 'L', minimo: 2, costo: 30 },
  { id: 'i-leche', nombre: 'Leche', unidad: 'L', minimo: 6, costo: 11 },
  { id: 'i-cafe', nombre: 'Café molido', unidad: 'lb', minimo: 3, costo: 45 },
  { id: 'i-limon', nombre: 'Limón', unidad: 'unidad', minimo: 30, costo: 0.5 },
  { id: 'i-azucar', nombre: 'Azúcar', unidad: 'lb', minimo: 5, costo: 4.5 },
  { id: 'i-chocolate', nombre: 'Chocolate de mesa', unidad: 'lb', minimo: 2, costo: 28 },
  { id: 'i-pan', nombre: 'Pan para shuco', unidad: 'unidad', minimo: 15, costo: 1.5 },
  { id: 'i-salchicha', nombre: 'Salchicha', unidad: 'unidad', minimo: 15, costo: 3 },
  { id: 'i-harina', nombre: 'Harina', unidad: 'lb', minimo: 4, costo: 4 },
  { id: 'i-elote', nombre: 'Elote', unidad: 'unidad', minimo: 10, costo: 2.5 },
];
const EXISTENCIA: Record<string, number> = {
  'i-pollo': 14, 'i-res': 11, 'i-cerdo': 6, 'i-chunto': 0.6, 'i-huevo': 84, 'i-frijol': 22, 'i-arroz': 25, 'i-masa': 30, 'i-platano': 40, 'i-tomate': 14,
  'i-miltomate': 2.5, 'i-semillas': 5, 'i-aguacate': 9, 'i-queso': 7, 'i-crema': 4, 'i-leche': 12, 'i-cafe': 6, 'i-limon': 90, 'i-azucar': 18, 'i-chocolate': 3.5,
  'i-pan': 32, 'i-salchicha': 30, 'i-harina': 12, 'i-elote': 24,
};

const R = (...pares: [string, number][]): Ingrediente[] => pares.map(([insumoId, cantidad]) => ({ insumoId: `i-${insumoId}`, cantidad }));
const MENU: Omit<Platillo, 'id' | 'disponible'>[] = [
  { categoria: 'desayunos', nombre: 'Desayuno chapín', descripcion: 'Huevos, frijoles, plátanos, crema y queso.', precio: 48, receta: R(['huevo', 2], ['frijol', 0.25], ['platano', 1], ['crema', 0.05], ['queso', 0.1]) },
  { categoria: 'desayunos', nombre: 'Huevos rancheros', descripcion: 'Sobre tortilla, con salsa de tomate asado.', precio: 42, receta: R(['huevo', 2], ['tomate', 0.3], ['masa', 0.15]) },
  { categoria: 'desayunos', nombre: 'Panqueques con miel', descripcion: 'Tres, con miel y fruta.', precio: 38, receta: R(['harina', 0.3], ['huevo', 1], ['leche', 0.2]) },
  { categoria: 'desayunos', nombre: 'Mosh con canela', descripcion: 'Avena en leche con canela.', precio: 22, receta: R(['leche', 0.3], ['azucar', 0.05]) },
  { categoria: 'platos', nombre: 'Pepián de pollo', descripcion: 'Recado de semillas tostadas, arroz y tamalitos.', precio: 72, receta: R(['pollo', 0.35], ['semillas', 0.12], ['tomate', 0.25], ['arroz', 0.2], ['masa', 0.2]) },
  { categoria: 'platos', nombre: 'Jocón', descripcion: 'Pollo en salsa de miltomate y cilantro.', precio: 68, receta: R(['pollo', 0.35], ['miltomate', 0.3], ['arroz', 0.2]) },
  { categoria: 'platos', nombre: "Kak'ik", descripcion: 'Caldo rojo de chunto.', precio: 78, receta: R(['chunto', 0.35], ['tomate', 0.3], ['arroz', 0.2]) },
  { categoria: 'platos', nombre: 'Hilachas', descripcion: 'Res deshebrada en salsa de tomate.', precio: 65, receta: R(['res', 0.3], ['tomate', 0.3], ['arroz', 0.2]) },
  { categoria: 'platos', nombre: 'Churrasco chapín', descripcion: 'Carne asada, chirmol y guacamol.', precio: 95, receta: R(['res', 0.4], ['tomate', 0.15], ['aguacate', 0.5], ['frijol', 0.2]) },
  { categoria: 'antojitos', nombre: 'Tostadas de guacamol', descripcion: 'Tres, con cebolla y queso seco.', precio: 24, receta: R(['aguacate', 1], ['masa', 0.15], ['queso', 0.05]) },
  { categoria: 'antojitos', nombre: 'Chuchitos', descripcion: 'Dos, de cerdo, con salsa.', precio: 22, receta: R(['masa', 0.3], ['cerdo', 0.1], ['tomate', 0.1]) },
  { categoria: 'antojitos', nombre: 'Rellenitos de plátano', descripcion: 'Rellenos de frijol con chocolate.', precio: 20, receta: R(['platano', 2], ['frijol', 0.1], ['chocolate', 0.03]) },
  { categoria: 'antojitos', nombre: 'Shuco', descripcion: 'Salchicha, guacamol y repollo.', precio: 28, receta: R(['pan', 1], ['salchicha', 1], ['aguacate', 0.5]) },
  { categoria: 'bebidas', nombre: 'Atol de elote', descripcion: 'Caliente, de maíz tierno.', precio: 15, receta: R(['elote', 1], ['leche', 0.2], ['azucar', 0.04]) },
  { categoria: 'bebidas', nombre: 'Horchata', descripcion: 'De arroz y morro.', precio: 14, receta: R(['arroz', 0.08], ['azucar', 0.05]) },
  { categoria: 'bebidas', nombre: 'Café de altura', descripcion: 'Taza de tueste medio.', precio: 16, receta: R(['cafe', 0.03]) },
  { categoria: 'bebidas', nombre: 'Limonada con soda', descripcion: 'Limón recién exprimido.', precio: 18, receta: R(['limon', 3], ['azucar', 0.05]) },
  { categoria: 'postres', nombre: 'Mole de plátano', descripcion: 'En salsa de chocolate y semillas.', precio: 30, receta: R(['platano', 1], ['chocolate', 0.08], ['semillas', 0.03]) },
  { categoria: 'postres', nombre: 'Buñuelos', descripcion: 'En miel de canela y anís.', precio: 25, receta: R(['harina', 0.15], ['huevo', 1], ['azucar', 0.08]) },
  { categoria: 'postres', nombre: 'Tres leches', descripcion: 'Bizcocho húmedo con merengue.', precio: 28, receta: R(['harina', 0.1], ['leche', 0.15], ['huevo', 1]) },
];

export const menuBase = (): Platillo[] => MENU.map((p, i) => ({ ...p, id: `p${i + 1}`, disponible: true }));

const MESAS: Mesa[] = [
  { id: 'm1', numero: 1, zona: 'Salón', capacidad: 2, col: 1, fila: 1 }, { id: 'm2', numero: 2, zona: 'Salón', capacidad: 2, col: 2, fila: 1 },
  { id: 'm3', numero: 3, zona: 'Salón', capacidad: 4, col: 3, fila: 1 }, { id: 'm4', numero: 4, zona: 'Salón', capacidad: 4, col: 4, fila: 1 },
  { id: 'm5', numero: 5, zona: 'Salón', capacidad: 4, col: 1, fila: 2 }, { id: 'm6', numero: 6, zona: 'Salón', capacidad: 6, col: 2, fila: 2 },
  { id: 'm7', numero: 7, zona: 'Salón', capacidad: 6, col: 3, fila: 2 }, { id: 'm8', numero: 8, zona: 'Salón', capacidad: 8, col: 4, fila: 2 },
  { id: 'm9', numero: 9, zona: 'Terraza', capacidad: 4, col: 1, fila: 1 }, { id: 'm10', numero: 10, zona: 'Terraza', capacidad: 4, col: 2, fila: 1 },
  { id: 'm11', numero: 11, zona: 'Terraza', capacidad: 2, col: 3, fila: 1 }, { id: 'm12', numero: 12, zona: 'Barra', capacidad: 4, col: 1, fila: 1 },
];

// ---------- Almacenamiento ----------
const PREFIJO = 'rg_';
const VERSION = '4';
function leer<T>(clave: string, defecto: T): T {
  try { const v = localStorage.getItem(PREFIJO + clave); return v ? (JSON.parse(v) as T) : defecto; } catch { return defecto; }
}
function escribir(clave: string, valor: unknown) {
  localStorage.setItem(PREFIJO + clave, JSON.stringify(valor));
  document.dispatchEvent(new CustomEvent('rg:cambio', { detail: clave }));
}
const ahoraISO = () => new Date().toISOString();
const haceMin = (m: number) => new Date(Date.now() - m * 60000).toISOString();
export const fechaLocal = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const hoy = () => fechaLocal();
export const sumarDias = (f: string, n: number) => { const d = new Date(`${f}T12:00:00`); d.setDate(d.getDate() + n); return fechaLocal(d); };
export const esHoy = (iso: string) => fechaLocal(new Date(iso)) === hoy();
const nid = (p: string) => `${p}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

// ---------- Semilla de demostración ----------
function crearAzar(semilla: number) {
  let a = semilla;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

function sembrar() {
  const azar = crearAzar(20261215);
  const platillos = menuBase();
  const insumos: Insumo[] = INSUMOS.map((i) => ({ ...i, existencia: EXISTENCIA[i.id] }));
  const lin = (id: string, cantidad: number): Linea => { const p = platillos.find((x) => x.id === id)!; return { platilloId: id, nombre: p.nombre, precio: p.precio, cantidad }; };
  const turnoId = 't1';
  const apertura = new Date(); apertura.setHours(7, 0, 0, 0);
  const turnos: Turno[] = [{ id: turnoId, abre: (apertura < new Date() ? apertura : new Date(Date.now() - 3600000)).toISOString(), cierra: null, usuario: 'Marta Cifuentes', fondo: 500, contado: null, nota: '' }];

  const cuentas: Cuenta[] = []; const comandas: Comanda[] = []; const facturas: Factura[] = [];
  let numCuenta = 200; let numComanda = 500; let numFactura = 1000;
  const CF: DatosFactura = { nit: 'CF', nombre: 'Consumidor final', direccion: 'Ciudad' };
  const nueva = (c: Partial<Cuenta> & { tipo: TipoCuenta; min: number }, rondas: { lineas: Linea[]; estado: EstadoComanda; min: number; nota?: string }[]) => {
    const cuenta: Cuenta = {
      id: `c${++numCuenta}`, numero: numCuenta, tipo: c.tipo, mesaId: c.mesaId ?? null, cliente: c.cliente ?? '', telefono: c.telefono ?? '', personas: c.personas ?? 1,
      mesero: c.mesero ?? '', estado: c.estado ?? 'Abierta', abierta: haceMin(c.min), cerrada: null, origen: c.origen ?? 'Personal', factura: c.factura ?? CF,
      domicilio: c.domicilio ?? null, pago: null, facturaId: null,
    };
    cuentas.push(cuenta);
    rondas.forEach((r) => comandas.push({ id: `k${++numComanda}`, numero: numComanda, cuentaId: cuenta.id, lineas: r.lineas, nota: r.nota ?? '', estado: r.estado, creado: haceMin(r.min), actualizado: haceMin(Math.max(0, r.min - 6)), consumido: r.estado !== 'Recibido' }));
    return cuenta;
  };
  const pagar = (c: Cuenta, metodo: MetodoPago, propina: number, min: number, facturar?: DatosFactura) => {
    const subtotal = comandas.filter((k) => k.cuentaId === c.id).reduce((s, k) => s + k.lineas.reduce((a, l) => a + l.precio * l.cantidad, 0), 0);
    const envio = c.tipo === 'Domicilio' ? RESTAURANTE.envio : 0;
    c.estado = 'Pagada'; c.cerrada = haceMin(min);
    c.pago = { metodo, subtotal, descuento: 0, propina, envio, total: subtotal + propina + envio, recibido: subtotal + propina + envio, partes: 1, fecha: haceMin(min), turnoId, cajero: 'Marta Cifuentes' };
    if (facturar) {
      const lineas = comandas.filter((k) => k.cuentaId === c.id).flatMap((k) => k.lineas);
      const f: Factura = { id: `f${++numFactura}`, serie: 'A', numero: numFactura, cuentaId: c.id, cuentaNumero: c.numero, fecha: haceMin(min), ...facturar, lineas, total: subtotal + envio, metodo, emisor: 'Marta Cifuentes', anulada: false };
      facturas.push(f); c.facturaId = f.id; c.factura = facturar;
    }
  };

  // Cuentas ya cobradas hoy
  const mesasPagadas: [string, number, string[], MetodoPago, DatosFactura | undefined][] = [
    ['m3', 260, ['p1', 'p1', 'p16', 'p16'], 'Tarjeta', { nit: '5263870-7', nombre: 'Familia Ajú Coc', direccion: 'Ciudad' }],
    ['m5', 230, ['p2', 'p4', 'p15'], 'Efectivo', undefined],
    ['m1', 180, ['p5', 'p6', 'p17', 'p17', 'p20'], 'Tarjeta', { nit: '3489201-K', nombre: 'Comercial El Roble, S. A. (ficticia)', direccion: '20 calle 15-30, zona 10' }],
    ['m9', 150, ['p9', 'p9', 'p13', 'p15', 'p15', 'p18'], 'Efectivo', undefined],
    ['m4', 120, ['p8', 'p10', 'p11', 'p16'], 'Transferencia', { nit: '7716521-7', nombre: 'Lucía Paz', direccion: '5a. calle 2-10, zona 1' }],
  ];
  mesasPagadas.forEach(([mesa, min, ids, metodo, fac]) => {
    const conteo = ids.reduce<Record<string, number>>((a, id) => ({ ...a, [id]: (a[id] ?? 0) + 1 }), {});
    const c = nueva({ tipo: 'Mesa', mesaId: mesa, personas: 2 + Math.floor(azar() * 3), mesero: 'Josué Pérez', min }, [{ lineas: Object.entries(conteo).map(([id, n]) => lin(id, n)), estado: 'Entregado', min: min - 5 }]);
    pagar(c, metodo, Math.round(c.personas * 6), min - 55, fac);
  });
  const llevarPagado = nueva({ tipo: 'Llevar', cliente: 'Don Julio', telefono: '5521-3344', min: 200, origen: 'Web' }, [{ lineas: [lin('p13', 2), lin('p17', 1)], estado: 'Entregado', min: 200 }]);
  pagar(llevarPagado, 'Efectivo', 0, 170);
  const domPagado = nueva({ tipo: 'Domicilio', cliente: 'Sofía Morales', telefono: '4412-9087', min: 210, origen: 'Web', domicilio: { direccion: '12 calle 4-55, zona 10', referencia: 'Edificio azul, apto. 3B', zona: 'Zona 10', repartidor: 'Kevin Ajú', estado: 'Entregado', salida: haceMin(180), entrega: haceMin(160) } }, [{ lineas: [lin('p5', 2), lin('p14', 2)], estado: 'Entregado', min: 210 }]);
  pagar(domPagado, 'Efectivo', 10, 160);

  // Salón en servicio
  nueva({ tipo: 'Mesa', mesaId: 'm2', personas: 2, mesero: 'Josué Pérez', min: 38 }, [
    { lineas: [lin('p10', 1), lin('p17', 2)], estado: 'Entregado', min: 36 }, { lineas: [lin('p9', 1), lin('p6', 1)], estado: 'En cocina', min: 14, nota: 'Churrasco término medio' }]);
  nueva({ tipo: 'Mesa', mesaId: 'm6', personas: 5, mesero: 'Josué Pérez', min: 22 }, [{ lineas: [lin('p5', 3), lin('p8', 2), lin('p15', 5)], estado: 'Recibido', min: 2, nota: 'Una sin chile' }]);
  nueva({ tipo: 'Mesa', mesaId: 'm10', personas: 3, mesero: 'Ana Gómez', min: 30 }, [{ lineas: [lin('p11', 2), lin('p12', 2), lin('p16', 3)], estado: 'Listo', min: 12 }]);
  nueva({ tipo: 'Mesa', mesaId: 'm7', personas: 4, mesero: 'Ana Gómez', min: 75, estado: 'Por cobrar' }, [{ lineas: [lin('p5', 2), lin('p6', 2), lin('p14', 4), lin('p20', 2)], estado: 'Entregado', min: 70 }]);
  nueva({ tipo: 'Mesa', mesaId: 'm12', personas: 1, mesero: 'Ana Gómez', min: 9 }, [{ lineas: [lin('p16', 1), lin('p19', 1)], estado: 'Recibido', min: 1 }]);
  // Para llevar
  nueva({ tipo: 'Llevar', cliente: 'Pedro Chávez', telefono: '5598-1200', min: 16, origen: 'Web', factura: { nit: '4521873-0', nombre: 'Pedro Chávez', direccion: 'Ciudad' } }, [{ lineas: [lin('p5', 1), lin('p12', 2)], estado: 'Listo', min: 16, nota: 'Paso a recoger en 10 minutos' }]);
  nueva({ tipo: 'Llevar', cliente: 'Kevin Reyes', telefono: '3312-4410', min: 4, origen: 'Web' }, [{ lineas: [lin('p13', 3)], estado: 'Recibido', min: 4 }]);
  // A domicilio
  nueva({ tipo: 'Domicilio', cliente: 'Lucía Hernández', telefono: '5577-0021', min: 34, origen: 'Web', domicilio: { direccion: '3a. avenida 10-12, zona 9', referencia: 'Portón negro', zona: 'Zona 9', repartidor: 'Luis Coy', estado: 'En camino', salida: haceMin(8), entrega: null } },
    [{ lineas: [lin('p7', 1), lin('p9', 1), lin('p17', 2)], estado: 'Entregado', min: 34 }]);
  nueva({ tipo: 'Domicilio', cliente: 'Carlos Méndez', telefono: '4120-8899', min: 19, origen: 'Web', domicilio: { direccion: '6a. calle 1-30, zona 1', referencia: 'Frente al parque', zona: 'Zona 1', repartidor: '', estado: 'Preparando', salida: null, entrega: null } },
    [{ lineas: [lin('p1', 2), lin('p16', 2)], estado: 'Listo', min: 19 }]);
  nueva({ tipo: 'Domicilio', cliente: 'Andrea López', telefono: '5011-7733', min: 6, origen: 'Web', domicilio: { direccion: '18 calle 8-40, zona 13', referencia: 'Casa esquinera', zona: 'Zona 13', repartidor: '', estado: 'Preparando', salida: null, entrega: null } },
    [{ lineas: [lin('p6', 2), lin('p11', 2), lin('p14', 2)], estado: 'En cocina', min: 6 }]);

  // Reservas
  const ahora = new Date(); const enMin = (m: number) => { const d = new Date(ahora.getTime() + m * 60000); return `${String(d.getHours()).padStart(2, '0')}:${String(Math.floor(d.getMinutes() / 15) * 15).padStart(2, '0')}`; };
  const H = hoy();
  const reservas: Reserva[] = [
    { id: 'r1', nombre: 'Familia Ramírez', telefono: '5544-1100', personas: 6, fecha: H, hora: enMin(40), mesaId: 'm8', estado: 'Confirmada', nota: 'Cumpleaños, llevan pastel', origen: 'Teléfono', creada: haceMin(60 * 26) },
    { id: 'r2', nombre: 'Mariela Juárez', telefono: '4433-2211', personas: 2, fecha: H, hora: enMin(120), mesaId: 'm11', estado: 'Confirmada', nota: 'Terraza si se puede', origen: 'Web', creada: haceMin(60 * 5) },
    { id: 'r3', nombre: 'Óscar Toledo', telefono: '5123-0098', personas: 4, fecha: H, hora: enMin(180), mesaId: null, estado: 'Pendiente', nota: '', origen: 'Web', creada: haceMin(50) },
    { id: 'r4', nombre: 'Equipo de ventas', telefono: '2233-4455', personas: 8, fecha: sumarDias(H, 1), hora: '13:00', mesaId: 'm8', estado: 'Confirmada', nota: 'Almuerzo de trabajo, factura a empresa', origen: 'Teléfono', creada: haceMin(60 * 30) },
    { id: 'r5', nombre: 'Héctor Paz', telefono: '5566-7788', personas: 2, fecha: sumarDias(H, 1), hora: '19:30', mesaId: null, estado: 'Pendiente', nota: 'Aniversario', origen: 'Web', creada: haceMin(25) },
    { id: 'r6', nombre: 'Gabriela Castillo', telefono: '4011-2233', personas: 4, fecha: sumarDias(H, 2), hora: '12:30', mesaId: 'm3', estado: 'Confirmada', nota: '', origen: 'Web', creada: haceMin(60 * 8) },
  ];

  // Ventas de los últimos 30 días (resumen diario)
  const ventas: VentaDia[] = [];
  for (let d = 30; d >= 1; d--) {
    const f = sumarDias(H, -d); const dow = new Date(`${f}T12:00:00`).getDay();
    const factor = dow === 0 ? 0.8 : dow === 5 || dow === 6 ? 1.45 : dow === 1 ? 0.75 : 1;
    const conteos: Record<string, number> = {};
    let mesa = 0, llevar = 0, domicilio = 0;
    platillos.forEach((p, i) => {
      const base = [9, 5, 4, 3, 14, 9, 5, 7, 8, 8, 9, 6, 7, 10, 11, 16, 9, 5, 4, 6][i];
      const n = Math.max(0, Math.round(base * 0.4 * factor * (0.7 + azar() * 0.6)));
      conteos[p.id] = n;
      const monto = n * p.precio; const r = azar();
      if (r < 0.62) mesa += monto; else if (r < 0.82) llevar += monto; else domicilio += monto;
    });
    ventas.push({ fecha: f, mesa, llevar, domicilio, cuentas: Math.round((mesa + llevar + domicilio) / 140), platillos: conteos });
  }
  const cambios: CambioPrecio[] = [
    { id: 'cp1', platilloId: 'p9', nombre: 'Churrasco chapín', antes: 89, despues: 95, fecha: haceMin(60 * 24 * 6), usuario: 'Andrés Monzón' },
    { id: 'cp2', platilloId: 'p16', nombre: 'Café de altura', antes: 15, despues: 16, fecha: haceMin(60 * 24 * 3), usuario: 'Andrés Monzón' },
  ];
  const movimientos: Movimiento[] = [
    { id: 'mv1', insumoId: 'i-pollo', tipo: 'Compra', cantidad: 10, fecha: haceMin(60 * 5), nota: 'Avícola San Juan, factura 4471', usuario: 'Andrés Monzón' },
    { id: 'mv2', insumoId: 'i-aguacate', tipo: 'Merma', cantidad: -3, fecha: haceMin(60 * 3), nota: 'Muy maduros', usuario: 'Rosa Xitumul' },
    { id: 'mv3', insumoId: 'i-masa', tipo: 'Compra', cantidad: 20, fecha: haceMin(60 * 6), nota: 'Molino La Esperanza', usuario: 'Andrés Monzón' },
  ];

  escribir('platillos', platillos); escribir('insumos', insumos); escribir('movimientos', movimientos); escribir('mesas', MESAS);
  escribir('cuentas', cuentas); escribir('comandas', comandas); escribir('facturas', facturas); escribir('turnos', turnos);
  escribir('reservas', reservas); escribir('ventas', ventas); escribir('cambios', cambios);
  localStorage.setItem(PREFIJO + 'version', VERSION);
}

const borrarDatos = () => Object.keys(localStorage).filter((k) => k.startsWith(PREFIJO) && k !== PREFIJO + 'sesion').forEach((k) => localStorage.removeItem(k));
export function asegurar() { if (localStorage.getItem(PREFIJO + 'version') !== VERSION) { borrarDatos(); sembrar(); } }
export function restablecer() { borrarDatos(); sembrar(); }

// ---------- Lectura y escritura ----------
const col = <T,>(k: string) => () => { asegurar(); return leer<T[]>(k, []); };
export const platillos = col<Platillo>('platillos');
export const insumos = col<Insumo>('insumos');
export const movimientos = col<Movimiento>('movimientos');
export const mesas = col<Mesa>('mesas');
export const cuentas = col<Cuenta>('cuentas');
export const comandas = col<Comanda>('comandas');
export const facturas = col<Factura>('facturas');
export const turnos = col<Turno>('turnos');
export const reservas = col<Reserva>('reservas');
export const ventas = col<VentaDia>('ventas');
export const cambios = col<CambioPrecio>('cambios');
export const guardarPlatillos = (l: Platillo[]) => escribir('platillos', l);
export const guardarInsumos = (l: Insumo[]) => escribir('insumos', l);
export const guardarMovimientos = (l: Movimiento[]) => escribir('movimientos', l);
export const guardarCuentas = (l: Cuenta[]) => escribir('cuentas', l);
export const guardarComandas = (l: Comanda[]) => escribir('comandas', l);
export const guardarFacturas = (l: Factura[]) => escribir('facturas', l);
export const guardarTurnos = (l: Turno[]) => escribir('turnos', l);
export const guardarReservas = (l: Reserva[]) => escribir('reservas', l);
export const guardarCambios = (l: CambioPrecio[]) => escribir('cambios', l);
const actualizar = <T extends { id: string }>(lista: T[], id: string, cambio: Partial<T>) => lista.map((x) => (x.id === id ? { ...x, ...cambio } : x));

// ---------- Cálculos ----------
export const totalLineas = (l: Linea[]) => l.reduce((s, x) => s + x.precio * x.cantidad, 0);
export const comandasDe = (cuentaId: string) => comandas().filter((k) => k.cuentaId === cuentaId).sort((a, b) => a.creado.localeCompare(b.creado));
export const lineasCuenta = (cuentaId: string): Linea[] => {
  const mapa = new Map<string, Linea>();
  comandasDe(cuentaId).filter((k) => k.estado !== 'Cancelado').flatMap((k) => k.lineas).forEach((l) => {
    const k = `${l.platilloId}|${l.precio}`; const e = mapa.get(k); if (e) e.cantidad += l.cantidad; else mapa.set(k, { ...l });
  });
  return [...mapa.values()];
};
export const subtotalCuenta = (cuentaId: string) => totalLineas(lineasCuenta(cuentaId));
export const envioDe = (c: Cuenta) => (c.tipo === 'Domicilio' ? RESTAURANTE.envio : 0);

// Un platillo está disponible si el encargado lo deja activo y hay insumos para al menos uno
export function alcanza(p: Platillo, lista = insumos(), cantidad = 1) {
  return p.receta.every((r) => (lista.find((i) => i.id === r.insumoId)?.existencia ?? 0) >= r.cantidad * cantidad);
}
export const disponible = (p: Platillo, lista = insumos()) => p.disponible && alcanza(p, lista);
export const bajoMinimo = (lista = insumos()) => lista.filter((i) => i.existencia <= i.minimo);
export const costoPlatillo = (p: Platillo, lista = insumos()) => p.receta.reduce((s, r) => s + (lista.find((i) => i.id === r.insumoId)?.costo ?? 0) * r.cantidad, 0);

export function estadoMesa(m: Mesa, listaCuentas = cuentas(), listaReservas = reservas()): { estado: EstadoMesa; cuenta?: Cuenta; reserva?: Reserva } {
  const c = listaCuentas.find((x) => x.mesaId === m.id && (x.estado === 'Abierta' || x.estado === 'Por cobrar'));
  if (c) return { estado: c.estado === 'Por cobrar' ? 'Por cobrar' : 'Ocupada', cuenta: c };
  const ahora = new Date(); const minAhora = ahora.getHours() * 60 + ahora.getMinutes();
  const r = listaReservas.find((x) => x.mesaId === m.id && x.fecha === hoy() && x.estado === 'Confirmada' && Math.abs(Number(x.hora.slice(0, 2)) * 60 + Number(x.hora.slice(3)) - minAhora) <= 90);
  if (r) return { estado: 'Reservada', reserva: r };
  return { estado: 'Libre' };
}

export const turnoAbierto = () => turnos().find((t) => !t.cierra) ?? null;

// ---------- Acciones de cuentas y comandas ----------
export function abrirCuenta(datos: Partial<Cuenta> & { tipo: TipoCuenta }): Cuenta {
  const lista = cuentas();
  const c: Cuenta = {
    id: nid('c'), numero: lista.reduce((m, x) => Math.max(m, x.numero), 200) + 1, tipo: datos.tipo, mesaId: datos.mesaId ?? null, cliente: datos.cliente ?? '', telefono: datos.telefono ?? '',
    personas: datos.personas ?? 1, mesero: datos.mesero ?? '', estado: 'Abierta', abierta: ahoraISO(), cerrada: null, origen: datos.origen ?? 'Personal',
    factura: datos.factura ?? { nit: 'CF', nombre: 'Consumidor final', direccion: 'Ciudad' }, domicilio: datos.domicilio ?? null, pago: null, facturaId: null,
  };
  guardarCuentas([...lista, c]);
  return c;
}

export function enviarComanda(cuentaId: string, lineas: Linea[], nota = ''): Comanda {
  const lista = comandas();
  const k: Comanda = { id: nid('k'), numero: lista.reduce((m, x) => Math.max(m, x.numero), 500) + 1, cuentaId, lineas, nota, estado: 'Recibido', creado: ahoraISO(), actualizado: ahoraISO(), consumido: false };
  guardarComandas([...lista, k]);
  return k;
}

// Al empezar a cocinar se descuentan los insumos de la receta
function consumir(k: Comanda, usuario: string) {
  const ps = platillos(); let inv = insumos(); const movs: Movimiento[] = [];
  k.lineas.forEach((l) => {
    ps.find((p) => p.id === l.platilloId)?.receta.forEach((r) => {
      const cant = Math.round(r.cantidad * l.cantidad * 1000) / 1000;
      inv = inv.map((i) => (i.id === r.insumoId ? { ...i, existencia: Math.max(0, Math.round((i.existencia - cant) * 1000) / 1000) } : i));
      movs.push({ id: nid('mv'), insumoId: r.insumoId, tipo: 'Consumo', cantidad: -cant, fecha: ahoraISO(), nota: `Comanda ${k.numero}: ${l.cantidad} × ${l.nombre}`, usuario });
    });
  });
  guardarInsumos(inv); guardarMovimientos([...movs, ...movimientos()].slice(0, 400));
}

export function cambiarComanda(id: string, estado: EstadoComanda, usuario = 'Cocina') {
  const k = comandas().find((x) => x.id === id); if (!k) return;
  const toca = estado === 'En cocina' && !k.consumido;
  guardarComandas(actualizar(comandas(), id, { estado, actualizado: ahoraISO(), consumido: k.consumido || toca }));
  if (toca) consumir(k, usuario);
  // Para llevar: cuando todo está entregado, queda por cobrar
  const c = cuentas().find((x) => x.id === k.cuentaId);
  if (c && c.tipo === 'Llevar' && c.estado === 'Abierta' && comandasDe(c.id).every((x) => x.estado === 'Entregado' || x.estado === 'Cancelado')) guardarCuentas(actualizar(cuentas(), c.id, { estado: 'Por cobrar' }));
  if (c && c.estado !== 'Pagada' && comandasDe(c.id).every((x) => x.estado === 'Cancelado')) guardarCuentas(actualizar(cuentas(), c.id, { estado: 'Cancelada', cerrada: ahoraISO() }));
}

export const pedirCuenta = (cuentaId: string) => guardarCuentas(actualizar(cuentas(), cuentaId, { estado: 'Por cobrar' }));
export const cancelarCuenta = (cuentaId: string) => {
  guardarComandas(comandas().map((k) => (k.cuentaId === cuentaId && k.estado === 'Recibido' ? { ...k, estado: 'Cancelado' as const } : k)));
  guardarCuentas(actualizar(cuentas(), cuentaId, { estado: 'Cancelada', cerrada: ahoraISO() }));
};
export const actualizarCuenta = (id: string, cambio: Partial<Cuenta>) => guardarCuentas(actualizar(cuentas(), id, cambio));

export function moverDomicilio(cuentaId: string, cambio: Partial<Domicilio>) {
  const c = cuentas().find((x) => x.id === cuentaId); if (!c?.domicilio) return;
  const d = { ...c.domicilio, ...cambio };
  if (cambio.estado === 'En camino') d.salida = ahoraISO();
  if (cambio.estado === 'Entregado') d.entrega = ahoraISO();
  guardarCuentas(actualizar(cuentas(), cuentaId, { domicilio: d, estado: cambio.estado === 'Entregado' && c.estado === 'Abierta' ? 'Por cobrar' : c.estado }));
  if (cambio.estado === 'En camino') comandasDe(cuentaId).filter((k) => k.estado === 'Listo').forEach((k) => cambiarComanda(k.id, 'Entregado'));
}

// Pedido hecho por el cliente desde la página
export function pedidoWeb(datos: { tipo: TipoCuenta; cliente: string; telefono: string; domicilio?: Domicilio; lineas: Linea[]; nota: string; factura: DatosFactura }) {
  const c = abrirCuenta({ tipo: datos.tipo, cliente: datos.cliente, telefono: datos.telefono, origen: 'Web', domicilio: datos.domicilio ?? null, factura: datos.factura, personas: 1 });
  const k = enviarComanda(c.id, datos.lineas, datos.nota);
  return { cuenta: c, comanda: k };
}

// ---------- Caja ----------
export function abrirTurno(fondo: number, usuario: string) {
  const t: Turno = { id: nid('t'), abre: ahoraISO(), cierra: null, usuario, fondo, contado: null, nota: '' };
  guardarTurnos([t, ...turnos()]); return t;
}
export const ventasTurno = (t: Turno) => cuentas().filter((c) => c.pago?.turnoId === t.id);
export const efectivoTurno = (t: Turno) => ventasTurno(t).filter((c) => c.pago!.metodo === 'Efectivo').reduce((s, c) => s + c.pago!.total, 0);
export function cerrarTurno(contado: number, nota: string) {
  const t = turnoAbierto(); if (!t) return null;
  const cerrado = { ...t, cierra: ahoraISO(), contado, nota };
  guardarTurnos(actualizar(turnos(), t.id, cerrado));
  return cerrado;
}

export function cobrarCuenta(cuentaId: string, datos: { metodo: MetodoPago; descuento: number; propina: number; recibido: number; partes: number; cajero: string; factura: DatosFactura | null }) {
  const t = turnoAbierto(); if (!t) throw new Error('Abra la caja antes de cobrar.');
  const c = cuentas().find((x) => x.id === cuentaId)!;
  const subtotal = subtotalCuenta(cuentaId); const envio = envioDe(c);
  const total = subtotal - datos.descuento + datos.propina + envio;
  const pago: Pago = { metodo: datos.metodo, subtotal, descuento: datos.descuento, propina: datos.propina, envio, total, recibido: datos.recibido || total, partes: datos.partes, fecha: ahoraISO(), turnoId: t.id, cajero: datos.cajero };
  let facturaId: string | null = null;
  if (datos.factura) {
    const lista = facturas();
    const lineas = lineasCuenta(cuentaId).concat(envio ? [{ platilloId: 'envio', nombre: 'Envío a domicilio', precio: envio, cantidad: 1 }] : []);
    if (datos.descuento) lineas.push({ platilloId: 'descuento', nombre: 'Descuento', precio: -datos.descuento, cantidad: 1 });
    const f: Factura = { id: nid('f'), serie: 'A', numero: lista.reduce((m, x) => Math.max(m, x.numero), 1000) + 1, cuentaId, cuentaNumero: c.numero, fecha: ahoraISO(), nit: formatoNit(datos.factura.nit), nombre: datos.factura.nombre.trim() || 'Consumidor final', direccion: datos.factura.direccion.trim() || 'Ciudad', lineas, total: subtotal - datos.descuento + envio, metodo: datos.metodo, emisor: datos.cajero, anulada: false };
    guardarFacturas([f, ...lista]); facturaId = f.id;
  }
  guardarCuentas(actualizar(cuentas(), cuentaId, { estado: 'Pagada', cerrada: ahoraISO(), pago, facturaId, factura: datos.factura ?? c.factura }));
  comandasDe(cuentaId).filter((k) => k.estado === 'Listo').forEach((k) => cambiarComanda(k.id, 'Entregado'));
  return { pago, facturaId };
}

export function anularFactura(id: string) {
  const f = facturas().find((x) => x.id === id);
  guardarFacturas(actualizar(facturas(), id, { anulada: true }));
  if (f) guardarCuentas(actualizar(cuentas(), f.cuentaId, { facturaId: null }));
}

// ---------- Inventario ----------
export function movimientoInventario(insumoId: string, tipo: Movimiento['tipo'], cant: number, nota: string, usuario: string) {
  const anterior = insumos().find((i) => i.id === insumoId)!;
  const nueva = Math.max(0, Math.round((tipo === 'Ajuste' ? cant : anterior.existencia + cant) * 1000) / 1000);
  guardarInsumos(actualizar(insumos(), insumoId, { existencia: nueva }));
  guardarMovimientos([{ id: nid('mv'), insumoId, tipo, cantidad: Math.round((nueva - anterior.existencia) * 1000) / 1000, fecha: ahoraISO(), nota, usuario }, ...movimientos()].slice(0, 400));
}

// ---------- Reservas ----------
export function crearReserva(r: Omit<Reserva, 'id' | 'creada' | 'estado' | 'mesaId'> & { mesaId?: string | null; estado?: EstadoReserva }) {
  const nueva: Reserva = { ...r, id: nid('r'), creada: ahoraISO(), estado: r.estado ?? 'Pendiente', mesaId: r.mesaId ?? null };
  guardarReservas([...reservas(), nueva]); return nueva;
}
export const actualizarReserva = (id: string, cambio: Partial<Reserva>) => guardarReservas(actualizar(reservas(), id, cambio));

// ---------- Reportes ----------
export interface ResumenDia { fecha: string; total: number; mesa: number; llevar: number; domicilio: number; cuentas: number; platillos: Record<string, number>; }
export function resumenHoy(): ResumenDia {
  const pagadas = cuentas().filter((c) => c.pago && esHoy(c.pago.fecha));
  const r: ResumenDia = { fecha: hoy(), total: 0, mesa: 0, llevar: 0, domicilio: 0, cuentas: pagadas.length, platillos: {} };
  pagadas.forEach((c) => {
    const neto = c.pago!.subtotal - c.pago!.descuento;
    r.total += neto; if (c.tipo === 'Mesa') r.mesa += neto; else if (c.tipo === 'Llevar') r.llevar += neto; else r.domicilio += neto;
    lineasCuenta(c.id).forEach((l) => { r.platillos[l.platilloId] = (r.platillos[l.platilloId] ?? 0) + l.cantidad; });
  });
  return r;
}
export function historial(dias: number): ResumenDia[] {
  const v = ventas().map((x) => ({ fecha: x.fecha, total: x.mesa + x.llevar + x.domicilio, mesa: x.mesa, llevar: x.llevar, domicilio: x.domicilio, cuentas: x.cuentas, platillos: x.platillos }));
  return [...v, resumenHoy()].slice(-dias);
}

// ---------- NIT ----------
export const normalizarNit = (t: string) => t.toUpperCase().replace(/[^0-9K]/g, '');
export function nitValido(texto: string) {
  const t = texto.trim().toUpperCase();
  if (t === 'CF' || t === 'C/F') return true;
  const n = normalizarNit(t);
  if (n.length < 2 || !/^\d+[0-9K]$/.test(n)) return false;
  const cuerpo = n.slice(0, -1); let suma = 0;
  for (let i = 0; i < cuerpo.length; i++) suma += Number(cuerpo[i]) * (cuerpo.length + 1 - i);
  const r = (11 - (suma % 11)) % 11;
  return (r === 10 ? 'K' : String(r)) === n.slice(-1);
}
export function formatoNit(texto: string) {
  const t = texto.trim().toUpperCase();
  if (!t || t === 'CF' || t === 'C/F') return 'CF';
  const n = normalizarNit(t); return `${n.slice(0, -1)}-${n.slice(-1)}`;
}
export const ivaIncluido = (total: number) => Math.round((total - total / 1.12) * 100) / 100;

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

export function alCambiar(fn: () => void) {
  let pendiente = false;
  const programar = () => { if (pendiente) return; pendiente = true; setTimeout(() => { pendiente = false; fn(); }, 0); };
  document.addEventListener('rg:cambio', programar);
  addEventListener('storage', (e) => { if (e.key?.startsWith(PREFIJO)) programar(); });
}

// ---------- Formato ----------
export const quetzales = (n: number) => `${n < 0 ? '−' : ''}Q${Math.abs(n).toLocaleString('es-GT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const quetzalesCortos = (n: number) => (n >= 1000 ? `Q${(n / 1000).toLocaleString('es-GT', { maximumFractionDigits: 1 })} mil` : `Q${Math.round(n)}`);
export const escapar = (t: string) => t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
export const minutosDesde = (iso: string) => Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
export const hora = (iso: string) => new Date(iso).toLocaleTimeString('es-GT', { hour: '2-digit', minute: '2-digit', hour12: false });
export const cantidad = (n: number, u: Unidad) => `${n.toLocaleString('es-GT', { maximumFractionDigits: u === 'unidad' ? 0 : 2 })} ${u === 'unidad' ? (n === 1 ? 'unidad' : 'unidades') : u}`;
export const ruta = (c: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${c}`;
