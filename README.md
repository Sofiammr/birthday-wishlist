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
  "id": "libros-titulo-del-libro",
  "name": "Título del libro",
  "category": "libros",
  "subcategory": "Fantasía · Nombre de la saga",
  "author": "Nombre de la autora",
  "description": "Edición en español de tapa blanda.",
  "image": "./img/placeholder.png"
}
```

Usa un `id` único y el mismo valor de `category` que el identificador de la categoría que contiene el regalo. Usa el mismo `subcategory` para reunir libros del mismo género o saga. Agrega una entrada por versión cuando quieras distinguir ediciones de un mismo álbum.

Incluye `author`, `artist`, `version`, `size` y `description` cuando correspondan. Usa `imageAlt` para identificar portadas y `./img/placeholder.png` mientras no tengas una imagen específica. Las rutas de imágenes son relativas a la raíz del proyecto. El campo opcional `url` acepta el enlace HTTP o HTTPS de una tienda.

## Vista local y GitHub Pages

Ejecuta `python -m http.server 8000` desde la raíz y visita `http://localhost:8000/`. El catálogo se carga por HTTP, así que abrir el HTML como archivo local impide la carga del JSON.

Para publicarlo en GitHub Pages, usa como fuente la rama que contiene el proyecto y la carpeta raíz (`/`). El sitio se sirve directamente desde `index.html`. Bootstrap y Quicksand se cargan desde CDN.
