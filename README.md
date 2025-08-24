# 🧠 React GPT – Frontend (Vite + React + Tailwind)

Frontend en React + TypeScript (Vite) para consumir tu backend de NestGPT. Incluye páginas para:

Audio → Texto (transcripción)

Texto → Audio (TTS)

Traducción

Corrección ortográfica

Pros & Cons (sin streaming)

Pros & Cons (Streaming)

Generación / Variación de Imágenes

Assistant (UI de chat)


# 🚀 Stack

React 18 + TypeScript

Vite

Tailwind CSS + PostCSS

React Router

Arquitectura core/presentation con use-cases y interfaces
# 📁 Estructura (resumen)
```
src/
├─ core/
│  └─ use-cases/
│     ├─ assistant/
│     │  ├─ audio-to-text.use-case.ts
│     │  ├─ image-variation.use-case.ts
│     │  ├─ orthography.use-case.ts
│     │  ├─ pros-cons-discusser.use-case.ts
│     │  ├─ pros-cons-discusser-stream.use-case.ts
│     │  ├─ text-to-audio.use-case.ts
│     │  └─ translate-text.use-case.ts
│     └─ index.ts
│
├─ interfaces/
│  ├─ assistant.response.ts
│  ├─ audio-to-text.response.ts
│  ├─ orthography.response.ts
│  ├─ pros-cons-discusser.response.ts
│  ├─ translate.response.ts
│  └─ index.ts
│
├─ presentation/
│  ├─ components/
│  │  ├─ chat-bubbles/
│  │  ├─ chat-input-boxes/
│  │  ├─ loaders/
│  │  └─ sidebar/
│  ├─ layouts/
│  └─ pages/
│     ├─ assistant/
│     │  ├─ audio-to-text/
│     │  ├─ image-generation/
│     │  ├─ orthography/
│     │  ├─ pros-cons/
│     │  ├─ pros-cons-stream/
│     │  ├─ text-to-audio/
│     │  └─ translate/
│     └─ index.ts
│
├─ router/
│  └─ index.ts
│
├─ ReactGPT.tsx
├─ main.tsx
└─ template/

```
core/use-cases: funciones puras que llaman al backend (fetch/axios) y devuelven modelos tipados.

interfaces: contratos de respuesta del backend.

presentation: páginas y componentes UI desacoplados de la infraestructura.

router: registro de rutas y navegación.
# 🔐 Variables de entorno
Crea ```.env``` o usa ```.env.template``` como base

# 📦 Instalación & Scripts
```
# instalar deps
npm install

# correr en dev
npm run dev

# build prod
npm run build

# preview del build
npm run preview

# lint (si está configurado)
npm run lint

```