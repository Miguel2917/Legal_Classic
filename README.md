# Opus Libre — Sitio Legal Multilingüe (`Legal_Classic`)

Repositorio independiente de documentos legales públicos para **Opus Libre** (app principal: [ClasiccApp](https://github.com/Miguel2917/ClasiccApp)).

- **Repositorio:** https://github.com/Miguel2917/Legal_Classic.git
- **GitHub Pages (producción):** https://miguel2917.github.io/Legal_Classic/
- **Ramas:**
  - `main`: rama por defecto (producción — cada push dispara el workflow `.github/workflows/deploy-pages.yml`).
  - `develop`: rama de trabajo para borradores y revisiones antes de fusionar a `main`.

## Idiomas soportados (Fase 1)
- `es` — Español
- `en` — English
- `pt` — Português
- `ja` — 日本語
- `ko` — 한국어

El selector (`assets/legal.js`) resuelve el idioma en este orden:
1. Parámetro de URL `?lang=es|en|pt|ja|ko`
2. Preferencia guardada en `localStorage` (`opus_libre_legal_lang`)
3. Idioma del navegador (`navigator.language`)
4. Fallback por defecto: `es`

## Activación de GitHub Pages
En GitHub → **`Settings → Pages → Build and deployment → Source`**: seleccionar **`GitHub Actions`**.  
El workflow [deploy-pages.yml](.github/workflows/deploy-pages.yml) empaqueta únicamente `index.html`, `privacy.html`, `terms.html`, `dmca.html`, `.nojekyll` y `assets/` dentro de `_site/`.

## URLs para Google Play Console y Huawei AppGallery Connect

| Documento | Español | Inglés | Portugués | Japonés | Coreano |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Centro Legal | `https://miguel2917.github.io/Legal_Classic/?lang=es` | `?lang=en` | `?lang=pt` | `?lang=ja` | `?lang=ko` |
| Privacidad | `https://miguel2917.github.io/Legal_Classic/privacy.html?lang=es` | `.../privacy.html?lang=en` | `.../privacy.html?lang=pt` | `.../privacy.html?lang=ja` | `.../privacy.html?lang=ko` |
| Términos | `https://miguel2917.github.io/Legal_Classic/terms.html?lang=es` | `.../terms.html?lang=en` | `.../terms.html?lang=pt` | `.../terms.html?lang=ja` | `.../terms.html?lang=ko` |
| DMCA / Licencias | `https://miguel2917.github.io/Legal_Classic/dmca.html?lang=es` | `.../dmca.html?lang=en` | `.../dmca.html?lang=pt` | `.../dmca.html?lang=ja` | `.../dmca.html?lang=ko` |

> Recuerda reemplazar `derechos@opuslibre.example` y el nombre placeholder `Opus Libre` por tus datos reales antes de enviar las builds a revisión.
