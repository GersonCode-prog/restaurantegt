// ============================================================
//  PANTALLAS DEL PERSONAL: acceso, menú lateral, avisos,
//  ventanas, factura imprimible y piezas compartidas
// ============================================================
import {
  sesion, entrar, salir, USUARIOS, escapar, ruta, alCambiar, comandas, cuentas, reservas, bajoMinimo, hoy,
  quetzales, ivaIncluido, hora, RESTAURANTE, nitValido, type Usuario, type Factura,
} from './datos';
import { PAGINAS, INICIO, NOMBRE_ROL, type Pagina } from './acceso';

export const $ = <T extends HTMLElement = HTMLElement>(sel: string, raiz: ParentNode = document) => raiz.querySelector<T>(sel)!;
export const $$ = <T extends HTMLElement = HTMLElement>(sel: string, raiz: ParentNode = document) => [...raiz.querySelectorAll<T>(sel)];

export function aviso(texto: string, tipo: 'ok' | 'alerta' = 'ok') {
  const caja = document.getElementById('toasts')!;
  const t = document.createElement('div'); t.className = `toast toast--${tipo}`; t.textContent = texto;
  caja.append(t); setTimeout(() => t.remove(), 4200);
}

export function ventana(titulo: string, cuerpo: string, pie = '', ancho: 'normal' | 'ancho' = 'normal') {
  const d = document.createElement('dialog');
  d.className = `dlg dlg--${ancho}`;
  d.setAttribute('aria-labelledby', 'dlg-titulo');
  d.innerHTML = `<div class="dlg__cab"><h2 id="dlg-titulo">${titulo}</h2><button type="button" class="btn btn--sm" data-cerrar>Cerrar</button></div>
    <div class="dlg__cuerpo">${cuerpo}</div>${pie ? `<div class="dlg__pie">${pie}</div>` : ''}`;
  document.body.append(d);
  d.addEventListener('close', () => d.remove());
  d.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('[data-cerrar]')) d.close(); });
  d.showModal();
  return d;
}

export function confirmar(titulo: string, texto: string, accion: string): Promise<boolean> {
  return new Promise((res) => {
    const d = ventana(titulo, `<p>${texto}</p>`, `<button type="button" class="btn" data-cerrar>Volver</button><button type="button" class="btn btn--peligro" data-si>${accion}</button>`);
    let si = false;
    d.querySelector('[data-si]')!.addEventListener('click', () => { si = true; d.close(); });
    d.addEventListener('close', () => res(si));
  });
}

// Campo de NIT que se valida mientras se escribe
export function vigilarNit(input: HTMLInputElement, error: HTMLElement) {
  const revisar = (mostrar: boolean) => {
    const ok = nitValido(input.value || 'CF');
    if (ok || !mostrar) { error.hidden = true; input.removeAttribute('aria-invalid'); }
    else { error.textContent = 'Ese NIT no es válido. Revise el dígito verificador o escriba CF.'; error.hidden = false; input.setAttribute('aria-invalid', 'true'); }
    return ok;
  };
  input.addEventListener('input', () => revisar(false));
  input.addEventListener('blur', () => revisar(true));
  return () => revisar(true);
}

export function htmlFactura(f: Factura) {
  const iva = ivaIncluido(f.total);
  return `<article class="factura${f.anulada ? ' factura--anulada' : ''}" aria-label="Factura ${f.serie}-${f.numero}">
    <header class="factura__cab">
      <div><p class="factura__marca">${RESTAURANTE.nombre}</p><p>${RESTAURANTE.razonSocial}</p><p>NIT ${RESTAURANTE.nit}</p><p>${RESTAURANTE.direccion}</p></div>
      <div class="factura__num"><p>Factura de demostración</p><p class="factura__serie">${f.serie}-${f.numero}</p><p>${new Date(f.fecha).toLocaleDateString('es-GT')} ${hora(f.fecha)}</p></div>
    </header>
    <dl class="factura__cliente"><div><dt>NIT</dt><dd>${escapar(f.nit)}</dd></div><div><dt>Nombre</dt><dd>${escapar(f.nombre)}</dd></div><div><dt>Dirección</dt><dd>${escapar(f.direccion)}</dd></div></dl>
    <table class="factura__lineas"><thead><tr><th scope="col">Cant.</th><th scope="col">Descripción</th><th scope="col" class="num">Precio</th><th scope="col" class="num">Total</th></tr></thead>
      <tbody>${f.lineas.map((l) => `<tr><td class="num">${l.cantidad}</td><td>${escapar(l.nombre)}</td><td class="num">${quetzales(l.precio)}</td><td class="num">${quetzales(l.precio * l.cantidad)}</td></tr>`).join('')}</tbody>
      <tfoot><tr><td colspan="3">IVA incluido (12%)</td><td class="num">${quetzales(iva)}</td></tr><tr class="factura__total"><td colspan="3">Total</td><td class="num">${quetzales(f.total)}</td></tr></tfoot></table>
    <p class="factura__pie">Pagado con ${f.metodo.toLowerCase()}, emitida por ${escapar(f.emisor)}, cuenta ${f.cuentaNumero}.${f.anulada ? ' <strong>Anulada.</strong>' : ''}</p>
    <p class="factura__aviso">Documento de demostración. No es una factura electrónica FEL ni tiene validez ante la SAT.</p>
  </article>`;
}

export function verFactura(f: Factura) {
  const d = ventana(`Factura ${f.serie}-${f.numero}`, htmlFactura(f), `<button type="button" class="btn" data-cerrar>Cerrar</button><button type="button" class="btn btn--primario" data-imprimir>Imprimir</button>`, 'ancho');
  d.querySelector('[data-imprimir]')!.addEventListener('click', () => { document.body.classList.add('imprimiendo'); print(); document.body.classList.remove('imprimiendo'); });
}

export const chip = (texto: string) => `<span class="chip chip--${texto.toLowerCase().replace(/[^a-záéíóúñ]+/g, '-')}">${escapar(texto)}</span>`;
export const vacio = (titulo: string, texto: string) => `<div class="vacio"><p class="vacio__titulo">${titulo}</p><p>${texto}</p></div>`;

// ---------- Acceso ----------
function pintarIngreso(vista: HTMLElement, alEntrar: () => void) {
  vista.innerHTML = `<section class="ingreso" aria-labelledby="titulo-ingreso">
    <h1 id="titulo-ingreso">Entrada del personal.</h1>
    <form id="form-ingreso" class="well" novalidate>
      <div class="campo"><label for="usuario-in">Usuario</label><input class="control" id="usuario-in" autocomplete="username" autocapitalize="none" required /></div>
      <div class="campo"><label for="clave-in">Contraseña</label><input class="control" id="clave-in" type="password" autocomplete="current-password" required /></div>
      <p class="error" id="error-ingreso" role="alert" hidden></p>
      <button type="submit" class="btn btn--primario">Entrar</button>
    </form>
    <div class="demo"><p>Cuentas de demostración, contraseña 12345.</p>
      <ul>${USUARIOS.map((u) => `<li><button type="button" class="demo__usar" data-usar="${u.usuario}"><strong>${NOMBRE_ROL[u.rol]}</strong><span>${u.nombre}, usuario ${u.usuario}</span></button></li>`).join('')}</ul></div>
  </section>`;
  const f = $<HTMLFormElement>('#form-ingreso', vista);
  const u = $<HTMLInputElement>('#usuario-in', vista); const c = $<HTMLInputElement>('#clave-in', vista);
  $$('[data-usar]', vista).forEach((b) => b.addEventListener('click', () => { u.value = b.dataset.usar!; c.value = '12345'; f.requestSubmit(); }));
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (entrar(u.value, c.value)) { alEntrar(); return; }
    const err = $('#error-ingreso', vista);
    err.textContent = 'Usuario o contraseña incorrectos.'; err.hidden = false;
    u.setAttribute('aria-invalid', 'true'); c.setAttribute('aria-invalid', 'true'); c.select();
  });
  u.focus();
}

function contar() {
  const ks = comandas(); const cs = cuentas();
  const n: Partial<Record<Pagina, number>> = {
    cocina: ks.filter((k) => k.estado === 'Recibido' || k.estado === 'En cocina').length,
    caja: cs.filter((c) => c.estado === 'Por cobrar').length,
    domicilio: cs.filter((c) => c.tipo === 'Domicilio' && c.estado !== 'Cancelada' && c.domicilio?.estado === 'Preparando' && !c.domicilio.repartidor).length,
    reservas: reservas().filter((r) => r.estado === 'Pendiente' && r.fecha >= hoy()).length,
    inventario: bajoMinimo().length,
  };
  $$('[data-cuenta]').forEach((b) => {
    const v = n[b.dataset.cuenta as Pagina] ?? 0;
    b.hidden = !v; b.textContent = String(v);
    b.setAttribute('aria-label', `${v} pendientes`);
  });
}

export function montarApp(pagina: Pagina | null, render: (vista: HTMLElement, u: Usuario) => void) {
  const vista = document.getElementById('vista')!;
  const boton = $('#abrir-menu'); const nav = $('#menu-personal');
  boton.addEventListener('click', () => { const abierto = boton.getAttribute('aria-expanded') === 'true'; boton.setAttribute('aria-expanded', String(!abierto)); nav.classList.toggle('abierto', !abierto); });
  const arrancar = () => {
    const u = sesion();
    $$('[data-roles]').forEach((li) => { li.hidden = !u || !li.dataset.roles!.split(' ').includes(u.rol); });
    $('#usuario').hidden = !u;
    if (!u) { pintarIngreso(vista, arrancar); return; }
    $('#usuario-nombre').textContent = u.nombre; $('#usuario-rol').textContent = NOMBRE_ROL[u.rol];
    contar();
    if (!pagina) { location.replace(ruta(`/personal/${INICIO[u.rol]}`)); return; }
    const info = PAGINAS.find((p) => p.id === pagina)!;
    if (!info.roles.includes(u.rol)) {
      const inicio = PAGINAS.find((p) => p.id === INICIO[u.rol])!;
      vista.innerHTML = `<section class="ingreso"><h1>Sin acceso.</h1><p>El usuario de ${NOMBRE_ROL[u.rol].toLowerCase()} no entra a ${info.nombre.toLowerCase()}.</p>
        <p><a class="btn btn--primario" href="${ruta(`/personal/${inicio.id}`)}">Ir a ${inicio.nombre.toLowerCase()}</a></p></section>`;
      return;
    }
    render(vista, u);
  };
  $('#salir').addEventListener('click', () => { salir(); arrancar(); });
  alCambiar(contar);
  arrancar();
}
