# Portfolio · Carla Florencia García

Web estática (HTML, CSS y JavaScript, sin dependencias) con el mismo sistema visual que Creativos Argentina.

## Links para mandar en cada postulación

Dirección: https://carlaflorenciagarcia.github.io/ (repositorio `carlaflorenciagarcia.github.io` en tu cuenta personal de GitHub).

| Perfil | Español | Inglés |
| --- | --- | --- |
| Todo | `https://carlaflorenciagarcia.github.io/` | `https://carlaflorenciagarcia.github.io/en/` |
| Product Design | `https://carlaflorenciagarcia.github.io/product/` | `https://carlaflorenciagarcia.github.io/en/product/` |
| Diseño gráfico | `https://carlaflorenciagarcia.github.io/graphic/` | `https://carlaflorenciagarcia.github.io/en/graphic/` |
| Project Management | `https://carlaflorenciagarcia.github.io/pm/` | `https://carlaflorenciagarcia.github.io/en/pm/` |

Cada caso de estudio también tiene link propio, por ejemplo `https://carlaflorenciagarcia.github.io/?view=product&lang=en#p/crm-interno`.
En la web, el botón con el ícono de link (al lado del selector de perfil) copia el link de la vista que estás mirando.

El botón "CV" descarga el CV que corresponde al perfil y al idioma (carpeta `assets/`). Son copias para la web: sin teléfono y con el link al portfolio de ese perfil. Los originales siguen en la carpeta CVs.

## Cómo editar textos

Todo el contenido está en `assets/data.js`, en español (`es`) y en inglés (`en`):

- `views`: título, bajada, números, proceso, "sobre mí" y habilidades de cada perfil, y el orden de los proyectos.
- `projects`: cada caso de estudio (resumen, secciones, números, galería y links).
- `experience` y `education`: siempre en orden cronológico inverso.

## Cómo verla en tu compu

```bash
cd portfolio && python3 -m http.server 8000
```

Después abrí http://localhost:8000

## Cómo publicarla gratis en GitHub Pages

1. Creá un repositorio nuevo en GitHub (por ejemplo `portfolio`) y subí el contenido de esta carpeta.
2. En el repositorio: Settings → Pages → Source: "Deploy from a branch", rama `main`, carpeta `/ (root)`.
3. En un minuto queda en `https://TU-USUARIO.github.io/portfolio/`.
4. Con la dirección final, cambiá en `index.html` y en las carpetas de links cortos el `og:image` a la URL completa (por ejemplo `https://TU-USUARIO.github.io/portfolio/assets/og-image.png`) para que LinkedIn muestre la imagen al compartir.

Si más adelante comprás un dominio propio, GitHub Pages lo acepta desde la misma pantalla de Settings → Pages.
