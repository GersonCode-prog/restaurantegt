# Mesa Pacaya

Sistema de demostración para un restaurante guatemalteco ficticio, hecho con [Astro](https://astro.build). Tiene una página pública para pedir y reservar, y un sistema completo para el personal: salón, cocina, caja, domicilio, reservas, inventario, carta y reportes.

**Sitio:** https://gersoncode-prog.github.io/restaurantegt/

## Página pública

- Plato del día como portada, con su precio en grande y un botón para agregarlo.
- La carta por secciones, con foto por sección y búsqueda en la barra de arriba. Lo que se queda sin insumos aparece como agotado solo.
- Pedido para llevar o a domicilio (envío de Q15 a cinco zonas), con NIT o CF para la factura y validación del dígito verificador.
- Seguimiento del pedido en vivo: recibido, en cocina, en camino o listo para recoger, entregado.
- Reservaciones con fecha, hora y número de personas; el cliente ve cuando el restaurante la confirma.

## Sistema del personal (`/personal/`)

| Usuario | Contraseña | Entra a |
| --- | --- | --- |
| `mesero` | `12345` | Salón, cocina, reservas |
| `cocina` | `12345` | Cocina, domicilio, inventario |
| `caja` | `12345` | Caja, salón, domicilio, reservas |
| `encargado` | `12345` | Todo, más reportes y carta |

- **Salón:** plano de las 12 mesas (libre, ocupada, por cobrar, reservada). El mesero abre la mesa, toma el pedido por rondas, lo manda a cocina y pide la cuenta.
- **Cocina:** tablero de comandas por empezar, en el fuego y listas, con minutos de espera y alerta pasados 15 minutos.
- **Caja:** apertura con fondo, cobro con descuento, propina, cuenta dividida y vuelto, factura con NIT, lista de facturas con anulación, y cierre con cuadre de efectivo.
- **Domicilio:** asignar repartidor, marcar salida y entrega.
- **Reservas:** agenda de 7 días, confirmar, asignar mesa, sentar, no llegó.
- **Inventario:** existencias con mínimos, compras, mermas y conteos; cada receta descuenta sus insumos cuando la cocina empieza la comanda.
- **Carta y precios:** precios, ajustes por porcentaje, disponibilidad, recetas con costo y margen, platillos nuevos e historial de cambios.
- **Reportes:** ventas de hoy, 7 y 30 días, ticket promedio, venta por tipo, lo más pedido, caja del turno y lo que hay que comprar.

## Aviso

Todo es ficticio y se guarda en el `localStorage` del navegador, sin base de datos. Las contraseñas de demostración están en texto plano en el código. Las facturas son de demostración: **no son FEL ni tienen validez ante la SAT**. El botón "Reiniciar demostración" en Carta y precios devuelve los datos de ejemplo.

Fotos de Wikimedia Commons, con sus créditos al pie de la página.

## Correr en local

```bash
npm install
npm run dev
```
