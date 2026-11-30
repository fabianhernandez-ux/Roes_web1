# Roes & Co. — Sitio Web

Sitio informativo de Roes & Co. (Inversiones con Plusvalía) construido en HTML, CSS y JavaScript puros, sin build step ni dependencias.

## Estructura

```
roes-co-site/
├── index.html                      # Home (completo)
├── nosotros.html                   # Placeholder "Próximamente"
├── modelo-de-inversion.html        # Placeholder "Próximamente"
├── entorno.html                    # Placeholder "Próximamente"
├── contacto.html                   # Placeholder "Próximamente"
├── assets/
│   ├── css/styles.css              # Sistema de diseño completo
│   ├── js/main.js                  # Nav, menú móvil, reveals
│   └── images/
│       ├── hero-sunset-cenote.jpg
│       ├── bungalow-jungle.jpg
│       ├── cenote-turquoise.jpg
│       ├── jungle-sunset-vista.jpg
│       ├── yoga-platform.jpg
│       └── logos/
│           ├── roes-co.png
│           └── lativa.png
└── README.md
```

## Deploy en Vercel

### Opción A — Vercel CLI

```bash
npm i -g vercel
cd roes-co-site
vercel
```

Acepta las opciones por defecto. Vercel detecta que es un sitio estático y lo publica.

### Opción B — Vercel Dashboard (sin CLI)

1. Entra a [vercel.com/new](https://vercel.com/new).
2. Arrastra la carpeta `roes-co-site/` (o el `.zip` descomprimido).
3. Click en **Deploy**. Listo.

### Opción C — Cloudflare Pages

1. Entra a [pages.cloudflare.com](https://pages.cloudflare.com).
2. **Upload assets** → arrastra la carpeta.
3. Deploy.

## Desarrollo local

Cualquier servidor estático funciona. Por ejemplo:

```bash
cd roes-co-site
python3 -m http.server 8000
# abre http://localhost:8000
```

O con Node:

```bash
npx serve
```

## Notas de contenido

- Teléfono WhatsApp: `+52 984 128 4346` (del brochure).
- Email: `irodriguez@inversionesconplusvalia.com.mx` (del brochure).
- Las cifras del Home (100K m², 70 lotes, 20 años, 4 etapas) están basadas en el brochure de Lativa — validar.
- Las páginas internas muestran un banner "Próximamente" con diferente imagen cada una.
- Enlaces a Aviso de privacidad y Términos apuntan a `#` — pendiente agregar.

## Tecnología

- HTML5 semántico
- CSS personalizado con variables (sin frameworks)
- JavaScript vanilla (sin librerías)
- Google Fonts: Cormorant Garamond + Inter
- Responsive mobile-first
- Accesibilidad: respeto a `prefers-reduced-motion`, roles ARIA, navegación por teclado

---

© 2026 Roes & Co.
