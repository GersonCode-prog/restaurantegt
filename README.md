# Mesa Pacaya — restaurante con Astro

Sistema de un restaurante guatemalteco **ficticio** con tres pantallas conectadas: la **carta** donde el cliente pide, los **pedidos** de cocina y caja con **facturación**, y los **precios** de la carta. Funciona sin base de datos: todo se guarda en el navegador.

**Demo:** https://gersoncode-prog.github.io/restaurantegt/

## Las tres pantallas

| Pantalla | Ruta | Qué hace |
| --- | --- | --- |
| Carta | `/` | Plato del día, carta por categorías con precios, la **comanda** que se arma al elegir, datos para factura (NIT validado o CF) y seguimiento del pedido en vivo. |
| Pedidos | `/pedidos` | Cola con minutos de espera: Recibido → En cocina → Listo → Entregado. Caja y encargado **facturan** (serie, número, NIT, IVA incluido, forma de pago), reimprimen y anulan. |
| Precios | `/precios` | Cambiar precios uno por uno o por categoría (±%), marcar platillos agotados, agregar platillos e historial de cambios. |

Abre la carta en una pestaña y Pedidos en otra: los pedidos llegan solos y el cliente ve cómo avanza el suyo.

## Usuarios del personal

Contraseña de todos: **`12345`**

| Usuario | Puede |
| --- | --- |
| `cocina` | Mover pedidos en la cola |
| `caja` | Mover pedidos y facturar |
| `encargado` | Todo, incluidos los precios y anular facturas |

## Facturas

- El NIT se valida con su dígito verificador (módulo 11, `K` incluido). `CF` para consumidor final.
- La factura muestra el IVA incluido (12 %) y se puede imprimir.
- ⚠️ Son **documentos de demostración**. No son facturas electrónicas (FEL) ni tienen validez ante la SAT.

## Correrlo en tu computadora

Necesitas [Node.js](https://nodejs.org) 22.23 o más reciente.

```bash
npm install
npm run dev
```

Abre **http://localhost:4321/restaurantegt/**. En Windows, si PowerShell bloquea `npm`, usa `npm.cmd`.

## Estructura

```text
src/
├── pages/
│   ├── index.astro      # La carta y la comanda
│   ├── pedidos.astro    # Cola de cocina, caja y facturas
│   └── precios.astro    # Precios y disponibilidad
├── layouts/             # Base (fuentes) y Panel (barra del personal)
├── lib/
│   ├── datos.ts         # Carta, pedidos, facturas, NIT, sesión (localStorage)
│   └── panel.ts         # Ingreso del personal, ventanas y avisos
└── styles/              # tokens.css, base.css, menu.css, panel.css
```

## Diseño

Hecho con la skill **Hallmark** (tema *Almanac*): papel gris pizarra, tinta azul casi negra, un solo acento magenta, reglas finas, esquinas rectas y precios en IBM Plex Mono alineados como una carta impresa. Las fuentes (Hanken Grotesk, Newsreader, IBM Plex Mono) se sirven desde el propio sitio.

La foto del salón es de [Wilfredor](https://commons.wikimedia.org/wiki/File:Restaurant_in_Place_D%27Youville,_Quebec_City.jpg) (CC0, Wikimedia Commons); cámbiala por una foto de tu restaurante en `src/pages/index.astro`.

## Datos

- Todo vive en el `localStorage` del navegador; cada visitante tiene su propia copia.
- **Precios → Restablecer todo** vuelve a los datos iniciales.
- Las contraseñas de demostración no van cifradas: para usarlo de verdad hace falta un servidor con base de datos.

Hecho con [Astro](https://astro.build) por [Gerson Batún](https://github.com/GersonCode-prog).
