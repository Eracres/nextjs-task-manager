# Task Manager Pro

Demo pública de gestión de tareas construida con Next.js y TypeScript. No requiere registro: las tareas se guardan localmente en el navegador mediante `localStorage`.

**Demo:** https://nextjs-task-manager-eight.vercel.app

## Funcionalidades

- CRUD completo de tareas
- Persistencia local en el navegador
- Tareas de ejemplo en la primera visita
- Filtros por estado: todas, pendientes y completadas
- Drag and drop con ratón o teclado
- Dashboard con total, completadas, pendientes y progreso
- Tema claro/oscuro persistente
- Edición con Enter/Escape, confirmaciones y toasts

## Stack

- Next.js 16 y React 19
- TypeScript
- Tailwind CSS 4
- dnd-kit
- Framer Motion
- Lucide React

## Desarrollo local

Requisitos: Node.js 20 o superior y npm.

```bash
npm install
npm run dev
```

Abre http://localhost:3000 en el navegador. No necesitas variables de entorno.

## Comprobaciones

```bash
npm run lint
npm run typecheck
npm run build
```

## Estructura

```text
app/         Rutas y páginas
components/  Componentes de interfaz
types/       Tipos TypeScript
```
