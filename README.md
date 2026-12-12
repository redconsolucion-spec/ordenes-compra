# Órdenes de compra

App web para hacer órdenes de compra a proveedores desde el celular: catálogo de productos sin duplicados, proveedores, historial con estados, impresión/PDF, Excel y respaldo en archivo `.json`.

- Los precios se manejan con IVA incluido; el total de la orden es la suma de las partidas.
- Los datos se guardan solo en el navegador de cada equipo (no en este repositorio ni en ningún servidor). Para no perderlos o pasarlos a otro equipo: **Ajustes → Compartir / Descargar respaldo** y luego **Restaurar** en el otro equipo.
- Funciona sin internet después de abrirla una vez (`sw.js`), y se puede instalar en la pantalla de inicio (`manifest.webmanifest`).

## Instalar en el celular

- **Android (Chrome):** abre la página → menú ⋮ → **Instalar app** o **Agregar a pantalla de inicio**.
- **iPhone (Safari):** abre la página → botón **Compartir** → **Agregar a pantalla de inicio**.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Toda la app (HTML, estilos y código) |
| `manifest.webmanifest` | Nombre, ícono y colores al instalarla |
| `sw.js` | Guarda la app para usarla sin internet. Al cambiar `index.html`, sube `CACHE` (`oc-v1` → `oc-v2`) |
| `icons/` | Íconos de la app |

## Cuentas por cobrar

La app de cobranza por ruta se mudó a su propio repo: [redconsolucion-spec/cobranza](https://github.com/redconsolucion-spec/cobranza) · https://redconsolucion-spec.github.io/cobranza/

`cobranza/` aquí solo redirige a la nueva dirección (y `cobranza/sw.js` da de baja el service worker anterior). Los datos no se pierden: las dos direcciones son el mismo sitio.
