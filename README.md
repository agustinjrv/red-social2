🚀 Angular – Challenge Técnico
Web App – Red Social Básica

Aplicación web tipo red social desarrollada con Angular 18, utilizando Signals Store, Tailwind CSS 4, arquitectura basada en Atomic Design y soporte para SSR (Angular Universal).

El codigo se desarrollo de forma tal que sea escalable

Deploy público:
👉 https://insta-social-3jgg2dd2e-agustinjrvs-projects.vercel.app/login

📌 Tecnologías Utilizadas

Angular 18

Standalone Components

Angular Universal (SSR)

Signals Store (estado global)

Tailwind CSS 4

Storybook

TypeScript estricto

Vercel (deploy)

🧠 Arquitectura

La aplicación está organizada siguiendo Atomic Design:

Se utiiza signals para manejo de datos

Persistencia de datos en localstorage

🖥 SSR y CSR

Se implementó Angular Universal para habilitar SSR.

La aplicación:

Renderiza vía SSR en el primer request

Mantiene CSR para interacciones dinámicas

Las rutas principales (/login y /feed) soportan SSR.

📚 Storybook

Se documentaron los siguientes componentes:

PostCard

Spinner

Ejecutar Storybook:

npm run storybook

Build de Storybook:

npm run build-storybook
⚙️ Instalación

Clonar el repositorio

git clone https://github.com/agustinjrv/red-social
cd social-app

npm install
🚀 Ejecución en modo desarrollo (CSR)
npm run start

App disponible en:

http://localhost:4200
🌍 Ejecución en modo SSR

Build:

npm run build:ssr

Servidor SSR:

npm run serve:ssr:social-app

URL pública:
👉 https://insta-social-3jgg2dd2e-agustinjrvs-projects.vercel.app/login

📌 Notas
La autenticación es completamente simulada.
Persistencia implementada únicamente en el frontend.

✔ Login con validaciones
✔ OAuth mock
✔ Feed funcional
✔ Persistencia local
✔ SSR habilitado
✔ Atomic Design
✔ Storybook
✔ Deploy público
