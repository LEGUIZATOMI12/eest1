# Escuela Técnica N° 1 de Ingeniero White — Prototipo Web

Sitio web institucional prototipo para la **Escuela Técnica N° 1 de Ingeniero White**, Bahía Blanca, Argentina.

## Contenido

- Hero con presentación institucional
- Sobre la escuela (misión, visión, historia)
- Especialidades técnicas: Electromecánica, Construcciones, Electrónica, Informática, Química
- Vida escolar
- Noticias
- Formulario de contacto
- Diseño responsive en tonos azul institucional, blanco y dorado

## Cómo abrir localmente

### Opción 1 — Abrir directamente en el navegador

1. Navegá a la carpeta del proyecto.
2. Hacé doble clic en `index.html` o arrastralo a una ventana del navegador.

> Funciona sin servidor, aunque algunos navegadores pueden restringir ciertas funciones con archivos locales.

### Opción 2 — Servidor local con Python (recomendado)

```bash
cd C:\Users\NOSOTROS\Projects\et1-ing-white
python -m http.server 8080
```

Abrí en el navegador: **http://localhost:8080**

### Opción 3 — Servidor local con Node.js

```bash
cd C:\Users\NOSOTROS\Projects\et1-ing-white
npx serve .
```

Seguí la URL que muestra la terminal (por ejemplo `http://localhost:3000`).

### Opción 4 — Extensión Live Server (VS Code / Cursor)

1. Abrí la carpeta del proyecto en el editor.
2. Clic derecho en `index.html` → **Open with Live Server**.

## Estructura de archivos

```
et1-ing-white/
├── index.html      # Página principal
├── styles.css      # Estilos institucionales
├── script.js       # Navegación móvil, scroll, formulario
├── assets/
│   └── logo.svg    # Logo placeholder (escudo institucional)
└── README.md
```

## Notas

- Este es un **prototipo estático** sin backend. El formulario de contacto muestra un mensaje de confirmación simulado.
- Los datos de contacto y noticias son ficticios con fines demostrativos.
