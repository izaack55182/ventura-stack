# Codenity Stack — Documentación Técnica

> React Router v7 · Cloudflare Pages · Bun · Tailwind CSS v4 · shadcn/ui

---

## Stack Tecnológico

| Capa           | Tecnología                                    |
| -------------- | --------------------------------------------- |
| **Runtime**    | Bun (local + CI)                              |
| **Framework**  | React Router v7 (SSR)                         |
| **Hosting**    | Cloudflare Pages + Workers                    |
| **Build**      | Vite 7 + `@cloudflare/vite-plugin`            |
| **Estilos**    | Tailwind CSS v4 + shadcn/ui + MagicUI         |
| **Lenguaje**   | TypeScript 5.9                                |
| **Validación** | Zod                                           |
| **Animaciones**| Framer Motion + View Transition API           |

---

## Estructura del Proyecto

```
codenity-stack/
├── app/
│   ├── root.tsx              # Layout raíz, tema, meta tags
│   ├── routes.ts             # Router central (importa features)
│   ├── entry.server.tsx      # SSR entry point
│   │
│   ├── features/             # ★ Módulos de negocio
│   │   ├── marketing/        #   Landing page, home
│   │   ├── auth/             #   Login, registro
│   │   └── erp/              #   Dashboard, settings, users, inventory
│   │
│   ├── layouts/              # Layouts compartidos
│   │   ├── public-header.tsx  #   Header con Dock + navegación + tema
│   │   └── public-layout.tsx  #   Wrapper con header + children
│   │
│   ├── components/           # Componentes globales reutilizables
│   │   ├── ui/               #   shadcn/ui + MagicUI (genéricos)
│   │   └── color-scheme-switch.tsx  # Toggle de tema
│   │
│   ├── lib/                  # Utilidades compartidas
│   │   ├── utils.ts          #   cn() helper (shadcn)
│   │   ├── theme.server.ts   #   Cookie de tema (server-only)
│   │   ├── client-hints.tsx  #   Client hints del navegador
│   │   └── request-info.ts   #   Utilidades de request
│   │
│   ├── hooks/                # Custom hooks
│   └── styles/               # CSS global
│       ├── tailwind.css      #   Tokens, temas, View Transition CSS
│       └── font.css          #   Tipografía (Plus Jakarta)
│
├── functions/                # Cloudflare Pages Functions
│   └── [[path]].ts           #   Catch-all handler
│
├── public/                   # Archivos estáticos
│   ├── favicons/
│   ├── fonts/
│   └── images/
│
├── vite.config.ts            # Configuración de Vite
├── tsconfig.json             # TypeScript config
├── wrangler.jsonc            # Cloudflare Worker config
└── package.json
```

---

## Arquitectura Modular (Features)

Cada feature es un módulo independiente con sus propias rutas, componentes y lógica.

### Estructura de una Feature

```
features/
└── [feature-name]/
    ├── routes.tsx            # Definición de rutas del módulo
    ├── components/           # Componentes exclusivos de la feature
    │   ├── layout.tsx        #   Layout específico de la feature
    │   ├── dashboard.tsx     #   Páginas/rutas
    │   └── ...
    └── [sub-feature]/        # Sub-módulos opcionales
        ├── routes/
        └── components/
```

### Registro de Rutas

Cada feature exporta un array de rutas que se compone en `routes.ts`:

```typescript
// app/routes.ts
import { marketingRoutes } from "./features/marketing/routes";
import { authRoutes } from "./features/auth/routes";
import { erpRoutes } from "./features/erp/routes";

export default [
    ...marketingRoutes,
    ...authRoutes,
    ...erpRoutes,
] satisfies RouteConfig;
```

### Ejemplo: Feature Auth

```typescript
// app/features/auth/routes.tsx
import { layout, route } from '@react-router/dev/routes'

export const authRoutes = [
    layout('features/auth/components/layout.tsx', [
        route('login', 'features/auth/components/login.tsx'),
        route('register', 'features/auth/components/register.tsx'),
    ]),
]
```

### Agregar una nueva Feature

1. Crear `app/features/[nombre]/routes.tsx`
2. Crear `app/features/[nombre]/components/`
3. Importar y spread en `app/routes.ts`

---

## Cloudflare Pages

### Arquitectura de Despliegue

```
[Browser] → Cloudflare CDN (static) → Cloudflare Worker (SSR)
                  │                          │
            build/client/            functions/[[path]].ts
            (HTML, CSS, JS)          (Server-side rendering)
```

### Configuración de Vite

```typescript
// vite.config.ts — EL ORDEN DE PLUGINS ES CRÍTICO
export default defineConfig({
    plugins: [
        tailwindcss(),
        reactRouter(),    // ← DEBE ir ANTES de cloudflare()
        cloudflare(),     // ← DESPUÉS de reactRouter()
        tsconfigPaths(),
    ],
});
```

> **⚠️ Importante:** Si `cloudflare()` va antes de `reactRouter()`, el dev server produce errores 404.

### Comandos

| Comando              | Uso                                        |
| -------------------- | ------------------------------------------ |
| `bun run dev`        | Servidor de desarrollo local               |
| `bun run build`      | Build de producción                        |
| `bun run preview`    | Build + preview con Wrangler               |
| `bun run deploy`     | Build + deploy manual a Cloudflare Pages   |

### CI/CD con GitHub Actions

El deploy se gestiona mediante GitHub Actions (`.github/workflows/deploy.yml`):

```
git push main → GitHub Actions:
  ┌─────────────────────────┐      ┌──────────────────────────┐
  │ ✅ CI (siempre)          │      │ 🚀 CD (solo en main)     │
  │  • Checkout              │ ───→ │  • Download artifact     │
  │  • Setup Bun             │      │  • wrangler pages deploy │
  │  • bun install           │      └──────────────────────────┘
  │  • Typecheck             │
  │  • Build                 │
  │  • Upload artifact       │
  └─────────────────────────┘
```

- **Pull Requests** → Solo ejecuta CI (typecheck + build), sin deploy
- **Push a main** → CI + deploy automático a Cloudflare Pages
- Los resultados se ven en la pestaña **Actions** de GitHub

**Secrets requeridos** (configurar en GitHub → Settings → Secrets → Actions):
- `CLOUDFLARE_API_TOKEN` — Token con permisos Cloudflare Pages: Edit
- `CLOUDFLARE_ACCOUNT_ID` — Account ID de Cloudflare

### Server Entry Point

```typescript
// functions/[[path]].ts — Catch-all para SSR
import { createPagesFunctionHandler } from "@react-router/cloudflare";

export const onRequest = createPagesFunctionHandler({
    getLoadContext: (ctx) => ({ cloudflare: ctx }),
});
```

---

## Sistema de Temas (Dark/Light)

### Flujo Completo

```
┌─────────────┐    Cookie     ┌──────────────┐   Client Hints   ┌──────────────┐
│ theme.server │ ←────────── │  root.tsx     │ ←────────────── │  Navegador   │
│   .ts        │   "theme-pref" │  loader()    │   prefers-color  │              │
└──────────────┘              └──────┬───────┘   -scheme          └──────────────┘
                                     │
                              theme: "light" | "dark"
                                     │
                              ┌──────▼───────┐
                              │ <html        │  ← Clase "dark" o vacío
                              │  class={theme}│
                              └──────┬───────┘
                                     │
                              ┌──────▼───────┐
                              │ public-header │  ← useRouteLoaderData("root")
                              │  .tsx         │
                              └──────┬───────┘
                                     │
                              ┌──────▼───────┐
                              │ ColorScheme   │  ← Optimistic UI con fetcher
                              │ Switch        │
                              └──────┬───────┘
                                     │ onClick
                              ┌──────▼───────┐
                              │ AnimatedTheme │  ← View Transition API
                              │ Toggler       │     clip-path circular
                              └──────┬───────┘
                                     │ fetcher.submit({ theme })
                              ┌──────▼───────┐
                              │ root.tsx      │  ← Valida con Zod
                              │  action()     │     Set-Cookie
                              └──────────────┘
```

### Componentes del Sistema

| Archivo                          | Responsabilidad                                    |
| -------------------------------- | -------------------------------------------------- |
| `lib/theme.server.ts`            | Cookie `theme-pref` (leer/escribir, 1 año)         |
| `lib/client-hints.tsx`           | Detecta `prefers-color-scheme` del navegador        |
| `root.tsx` loader                | Resuelve tema: cookie > client hints > "light"      |
| `root.tsx` action                | Valida con Zod y escribe cookie                     |
| `root.tsx` Layout                | Aplica `class="dark"` al `<html>`                   |
| `components/color-scheme-switch` | Optimistic UI + fetcher.submit                      |
| `components/ui/animated-theme-toggler` | Animación View Transition con clip-path circular |

### Paleta de Colores (OKLCH)

Definida en `styles/tailwind.css` usando **OKLCH** para mayor consistencia perceptual:

- **Light:** Fondo blanco puro `oklch(1 0 0)`, texto negro suave `oklch(0.1 0 0)`
- **Dark:** Fondo oscuro `oklch(0.1 0 0)`, texto blanco suave `oklch(0.98 0 0)`
- **Sistema monocromático** con acentos semánticos (destructive en rojo desaturado)

### Animación del Toggle

La animación usa la **View Transition API** nativa:

1. `document.startViewTransition()` captura el estado "antes"
2. `flushSync()` aplica el cambio del tema síncronamente
3. `clip-path: circle()` expande desde el botón hacia las esquinas
4. Duración: 500ms con curva `cubic-bezier(0.4, 0, 0.2, 1)`

CSS requerido en `tailwind.css`:
```css
::view-transition-old(root),
::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}
::view-transition-new(root) {
  z-index: 9999;
}
```

---

## UI & Componentes

### Stack de UI

- **shadcn/ui** — Componentes base (Button, Separator, Tooltip, etc.)
- **MagicUI** — Componentes animados (Dock)
- **Lucide React** — Iconografía
- **Framer Motion** — Animaciones complejas
- **CVA** (class-variance-authority) — Variantes de componentes

### Alias de importación

```json
// tsconfig.json
"paths": {
    "@/*": ["./app/*"]
}
```

Uso: `import { Button } from "@/components/ui/button"`

### Configuración shadcn

Definida en `components.json` — utilidades en `@/lib/utils`, componentes en `@/components/ui`.

---

## Desarrollo Local

### Requisitos

- **Bun** (runtime y package manager)
- **Node.js** ≥ 18 (para Wrangler compatibility)

### Inicio rápido

```bash
# Instalar dependencias
bun install

# Desarrollo local
bun run dev

# Type checking
bun run typecheck

# Preview con Wrangler (simula Cloudflare)
bun run preview
```

### Notas importantes

- **No usar npm** — El proyecto usa exclusivamente Bun (`bun.lock`)
- `package-lock.json` está en `.gitignore`
- El type generation de React Router se ejecuta con `react-router typegen`
- Los tipos generados se guardan en `.react-router/types/`
