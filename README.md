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

## Cuentas por cobrar (`cobranza/`)

App aparte para la cobranza de clientes de ruta: clientes, rutas con cobrador y orden de visita, cargos y abonos, antigüedad de saldos, hoja de cobro y recordatorio por WhatsApp (enlace `wa.me`). Se abre en `cobranza/` dentro de este mismo sitio y se instala como app aparte, con su propio ícono (botón **Instalar app** arriba, o el menú del navegador).

- Los datos se guardan solo en el navegador de cada equipo (clave `cxc_pdv`), separados de los de órdenes de compra. Respáldalos con **F9 Copiar CSV**.
- Teclas: Esc limpiar filtros · F1 buscar · F2 cliente nuevo · F3 abono · F4 cargo · F5 recordatorio · F6 rutas · F7 elegir ruta · F8 hoja de cobro · F9 CSV · F10 editar cliente.

| Archivo | Qué es |
|---|---|
| `cobranza/index.html` | Toda la app de cobranza (HTML, estilos y código) |
| `cobranza/manifest.webmanifest` | Nombre, ícono y colores al instalarla |
| `cobranza/sw.js` | La guarda para usarla sin internet. Al cambiar `cobranza/index.html`, sube `CACHE` (`cxc-v1` → `cxc-v2`) |
| `cobranza/icons/` | Íconos de la app de cobranza |
