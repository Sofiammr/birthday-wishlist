# Sofi's Birthday Wishlist

Lista de regalos para el cumpleaños 21 de Sofi. Usa HTML5, CSS3, JavaScript y Bootstrap 5.

## Archivos

| Ruta | Contenido |
| --- | --- |
| `index.html` | Bienvenida, buscador y plantilla de tarjeta |
| `css/styles.css` | Paleta, fondo gingham, ilustración y estilos responsivos |
| `js/script.js` | Carga del catálogo, navegación y búsqueda |
| `data/gifts.json` | Categorías y regalos |
| `img/` | Imágenes de los regalos |

## Actualizar los regalos

Agrega cada regalo al arreglo `gifts` de su categoría en `data/gifts.json`. Por ejemplo:

```json
{
  "name": "Título del libro",
  "description": "Edición en español de tapa blanda.",
  "group": "Fantasía · Nombre de la saga",
  "image": "./img/portada.jpg",
  "imageAlt": "Portada de la edición en español",
  "url": "https://example.com/libro"
}
```

`name` y `description` dan contenido a la tarjeta. `group`, `image`, `imageAlt` y `url` son opcionales. Usa el mismo `group` para reunir libros del mismo género o saga. Las rutas de imágenes locales parten de la raíz del sitio. Los enlaces de tienda deben ser URLs HTTP o HTTPS.

## Vista local y GitHub Pages

Ejecuta `python -m http.server 8000` desde la raíz y visita `http://localhost:8000/`. El catálogo se carga por HTTP, así que abrir el HTML como archivo local impide la carga del JSON.

Para publicarlo en GitHub Pages, usa como fuente la rama que contiene el proyecto y la carpeta raíz (`/`). El sitio se sirve directamente desde `index.html`. Bootstrap y Quicksand se cargan desde CDN.
