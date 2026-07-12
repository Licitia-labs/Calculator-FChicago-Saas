# LicitIA · Calculadora de Valoración SaaS (Método First Chicago)

App web interactiva para valorar startups SaaS con el método **First Chicago**:
escenarios probabilísticos, descuento a valor presente, guía de múltiplos de mercado
(2025–2026), guardado de escenarios y exportación a PDF.

---

## 1) Requisitos

- [Node.js](https://nodejs.org/) 18 o superior (incluye `npm`).
- Una cuenta de [GitHub](https://github.com/).
- Una cuenta de [Vercel](https://vercel.com/) **o** [Netlify](https://www.netlify.com/) (plan gratuito).

## 2) Correr en tu computadora

```bash
npm install      # instala dependencias (una sola vez)
npm run dev      # abre el servidor local en http://localhost:5173
```

Para generar la versión de producción:

```bash
npm run build    # crea la carpeta /dist lista para publicar
npm run preview  # previsualiza esa versión de producción
```

## 3) Subir a GitHub

```bash
git init
git add .
git commit -m "LicitIA First Chicago - versión inicial"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/licitia-first-chicago.git
git push -u origin main
```

## 4) Publicar en un dominio

### Opción A · Vercel (recomendado)
1. Entra a vercel.com → **Add New… → Project**.
2. Importa tu repositorio de GitHub.
3. Vercel detecta Vite automáticamente. Deja los valores por defecto:
   - Build command: `npm run build`
   - Output directory: `dist`
4. **Deploy**. Te dará una URL pública. Luego conecta tu dominio (ej. `valora.licitia.com`)
   en *Project → Settings → Domains*.

### Opción B · Netlify
1. netlify.com → **Add new site → Import an existing project** → GitHub.
2. Build command: `npm run build` · Publish directory: `dist`.
3. **Deploy site** y conecta tu dominio.

## 5) Notas importantes

- **Guardado de escenarios:** esta versión usa `localStorage` del navegador
  (`src/storage.js`). Los escenarios se guardan en el dispositivo del usuario, sin servidor.
  Cuando quieras cuentas reales y sincronización en la nube, sustituye ese archivo por
  llamadas a un backend (por ejemplo **Supabase**) sin tocar `App.jsx`.

- **Muro de pago / suscripción:** para cobrar acceso, integra **Lemon Squeezy** (claves de
  licencia) o **Stripe**. Un patrón simple: publica la pantalla de bienvenida y el ejemplo
  de forma gratuita, y pon detrás del pago el guardar escenarios, el PDF con marca y los
  benchmarks.

- **Logo y marca:** el logotipo va incrustado en `src/App.jsx` como imagen embebida.
  Para cambiarlo, reemplaza la constante `LOGO`.

## Estructura

```
licitia-first-chicago/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx        # punto de entrada
    ├── App.jsx         # la aplicación completa
    ├── storage.js      # persistencia (localStorage)
    └── index.css       # reset básico
```

---

Herramienta educativa de modelado de valoración. No constituye asesoría financiera ni de inversión.
