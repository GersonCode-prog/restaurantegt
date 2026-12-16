// ============================================================
//  PANTALLAS DEL PERSONAL: acceso, avisos y ventanas
// ============================================================
import { sesion, entrar, salir, USUARIOS, escapar, ruta, type RolPersonal, type Usuario } from './datos';

const NOMBRE_ROL: Record<RolPersonal, string> = { cocina: 'Cocina', caja: 'Caja', encargado: 'Encargado' };

export function aviso(texto: string) {
  const caja = document.getElementById('toasts')!;
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = texto;
  caja.append(t); setTimeout(() => t.remove(), 3600);
}

export function ventana(titulo: string, cuerpo: string, pie: string) {
  const d = document.createElement('dialog');
  d.setAttribute('aria-labelledby', 'dlg-titulo');
  d.innerHTML = `<div class="dlg__cab"><h2 id="dlg-titulo">${titulo}</h2><button type="button" class="btn btn--quiet" data-cerrar>Cerrar</button></div>
    <div class="dlg__cuerpo">${cuerpo}</div>${pie ? `<div class="dlg__pie">${pie}</div>` : ''}`;
  document.body.append(d);
  d.addEventListener('close', () => d.remove());
  d.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('[data-cerrar]')) d.close(); });
  d.showModal();
  return d;
}

export function confirmar(titulo: string, texto: string, accion: string): Promise<boolean> {
  return new Promise((res) => {
    const d = ventana(titulo, `<p>${texto}</p>`, `<button type="button" class="btn" data-cerrar>Volver</button><button type="button" class="btn btn--danger" data-si>${accion}</button>`);
    let si = false;
    d.querySelector('[data-si]')!.addEventListener('click', () => { si = true; d.close(); });
    d.addEventListener('close', () => res(si));
  });
}

function pintarIngreso(vista: HTMLElement, titulo: string, alEntrar: () => void) {
  vista.innerHTML = `<section class="hoja ingreso" aria-labelledby="titulo-ingreso">
    <h1 id="titulo-ingreso">${titulo}</h1>
    <p class="muted" style="margin-top:var(--space-2xs)">Solo para el personal de Mesa Pacaya.</p>
    <form id="form-ingreso" novalidate>
      <div class="campo"><label for="usuario-in">Usuario</label><input class="control" id="usuario-in" autocomplete="username" autocapitalize="none" required /></div>
      <div class="campo"><label for="clave-in">Contraseña</label><input class="control" id="clave-in" type="password" autocomplete="current-password" required /></div>
      <p class="error" id="error-ingreso" role="alert" hidden></p>
      <button type="submit" class="btn btn--primary">Entrar</button>
    </form>
    <div class="demo"><p class="muted">Cuentas de demostración, contraseña 12345</p>
      <table><tbody>${USUARIOS.map((u) => `<tr><td class="mono">${u.usuario}</td><td>${NOMBRE_ROL[u.rol]}</td><td><button type="button" class="btn btn--quiet" data-usar="${u.usuario}">Usar</button></td></tr>`).join('')}</tbody></table></div>
  </section>`;
  const f = vista.querySelector<HTMLFormElement>('#form-ingreso')!;
  const u = vista.querySelector<HTMLInputElement>('#usuario-in')!; const c = vista.querySelector<HTMLInputElement>('#clave-in')!;
  vista.querySelectorAll<HTMLElement>('[data-usar]').forEach((b) => b.addEventListener('click', () => { u.value = b.dataset.usar!; c.value = '12345'; f.querySelector<HTMLButtonElement>('button[type="submit"]')!.focus(); }));
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (entrar(u.value, c.value)) { alEntrar(); return; }
    const err = vista.querySelector<HTMLElement>('#error-ingreso')!;
    err.textContent = 'Usuario o contraseña incorrectos.'; err.hidden = false;
    u.setAttribute('aria-invalid', 'true'); c.setAttribute('aria-invalid', 'true'); c.select();
  });
  u.focus();
}

export function montarPanel(titulo: string, roles: RolPersonal[], render: (vista: HTMLElement, usuario: Usuario) => void) {
  const vista = document.getElementById('vista')!;
  const arrancar = () => {
    const u = sesion();
    const caja = document.getElementById('usuario')!;
    document.getElementById('pestana-precios')!.hidden = !!u && u.rol !== 'encargado';
    if (!u) { caja.hidden = true; pintarIngreso(vista, titulo, arrancar); return; }
    caja.hidden = false;
    document.getElementById('usuario-nombre')!.textContent = `${u.nombre}, ${NOMBRE_ROL[u.rol].toLowerCase()}`;
    if (!roles.includes(u.rol)) {
      vista.innerHTML = `<section class="hoja ingreso"><h1>Sin acceso</h1><p style="margin-top:var(--space-sm)">El usuario de ${escapar(NOMBRE_ROL[u.rol].toLowerCase())} no puede cambiar precios. Pida al encargado que lo haga.</p>
        <p style="margin-top:var(--space-lg)"><a class="btn btn--primary" href="${ruta('/pedidos')}">Ir a pedidos</a></p></section>`;
      return;
    }
    render(vista, u);
  };
  document.getElementById('salir')!.addEventListener('click', () => { salir(); arrancar(); });
  arrancar();
}
