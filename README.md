# Descubre Iquitos

Guía turística de Iquitos y la Amazonía peruana, convertida en **PWA instalable**.

## Contenido

- Páginas: inicio, hospedajes, artesanías, museos, lugares turísticos, restaurantes, actividades, transporte/servicios, mapa, login, registro, perfil, favoritos y administración.
- Buscador y filtros con orden por precio/valoración.
- Descripciones emergentes al pasar el cursor o enfocar cada imagen.
- Favicon en todas las pestañas.
- PWA: `manifest.json`, `sw.js` (caché sin conexión), `offline.html` e iconos adaptables.

## Ejecutar en local

Cualquier servidor estático sirve. Por ejemplo:

```bash
python -m http.server 8000
```

Luego abre `http://localhost:8000`.

> El service worker solo se activa con `http://localhost` o `https://`. Abrir los HTML con `file://` no permite instalar la PWA.

## Desplegar en Netlify

1. Crea un repositorio en GitHub y sube este proyecto.
2. En Netlify: **Add new site → Import an existing project → GitHub** y selecciona el repositorio.
3. Build command: **vacío**. Publish directory: **`.`** (raíz del repo).
4. Deploy. Netlify provee HTTPS, necesario para instalar la PWA.

## Instalar en el celular

- **Android (Chrome):** menú ⋮ → **Instalar app** / **Añadir a pantalla de inicio**.
- **iPhone (Safari):** Compartir → **Añadir a pantalla de inicio**.
