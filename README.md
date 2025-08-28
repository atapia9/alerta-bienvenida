# Alerta de Bienvenida — Paquete mínimo listo para Git

Este proyecto muestra una alerta al cargar la página con el mensaje:

> **¡Bienvenida y bienvenido a nuestro sitio web!**

## Estructura
```
.
├── index.html
├── script.js
├── style.css
├── .gitignore
├── .editorconfig
└── .github/
    └── workflows/
        └── deploy.yml
```

## Uso local
1. Abre `index.html` en tu navegador (doble clic) o sirve el directorio con cualquier servidor estático.
   - Ejemplo (Python): `python -m http.server 8080`
2. Al cargar, verás una alerta con el mensaje solicitado.

## Desplegar en GitHub (Git)
1. Crea un repositorio vacío en tu cuenta (por ejemplo en GitHub).
2. En tu terminal, dentro de este proyecto:
   ```bash
   git init
   git add .
   git commit -m "feat: alerta de bienvenida"
   git branch -M main
   git remote add origin <URL_DE_TU_REPO>
   git push -u origin main
   ```

### GitHub Pages (opcional)
Este repo incluye un *workflow* para publicar en **GitHub Pages** automáticamente al hacer `push` a `main`.

1. En GitHub, ve a **Settings → Pages** y asegúrate de que el **Source** esté configurado como **GitHub Actions**.
2. El *workflow* `.github/workflows/deploy.yml` sube el contenido estático y lo despliega.
3. Tras el primer *push*, revisa la pestaña **Actions**. Cuando termine, tu sitio quedará disponible en la URL que muestra el job de despliegue.

## Personalización
- Cambia el mensaje de la alerta editando `script.js`.
- Ajusta estilos en `style.css` (paleta, tipografías, etc.).

## Licencia
MIT