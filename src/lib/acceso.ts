// Pantallas del personal y qué roles entran a cada una
import type { RolPersonal } from './datos';

export type Pagina = 'panel' | 'salon' | 'cocina' | 'caja' | 'domicilio' | 'reservas' | 'inventario' | 'carta';

export const PAGINAS: { id: Pagina; nombre: string; roles: RolPersonal[] }[] = [
  { id: 'panel', nombre: 'Reportes', roles: ['encargado'] },
  { id: 'salon', nombre: 'Salón', roles: ['mesero', 'caja', 'encargado'] },
  { id: 'cocina', nombre: 'Cocina', roles: ['cocina', 'mesero', 'encargado'] },
  { id: 'caja', nombre: 'Caja', roles: ['caja', 'encargado'] },
  { id: 'domicilio', nombre: 'Domicilio', roles: ['caja', 'cocina', 'encargado'] },
  { id: 'reservas', nombre: 'Reservas', roles: ['mesero', 'caja', 'encargado'] },
  { id: 'inventario', nombre: 'Inventario', roles: ['cocina', 'encargado'] },
  { id: 'carta', nombre: 'Carta y precios', roles: ['encargado'] },
];

export const INICIO: Record<RolPersonal, Pagina> = { mesero: 'salon', cocina: 'cocina', caja: 'caja', encargado: 'panel' };
export const NOMBRE_ROL: Record<RolPersonal, string> = { mesero: 'Mesero', cocina: 'Cocina', caja: 'Caja', encargado: 'Encargado' };
