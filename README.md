# Task Manager Pro

Aplicación fullstack de gestión de tareas construida con Next.js, TypeScript y Supabase. Incluye autenticación, API propia con Route Handlers, persistencia por usuario, drag and drop, dashboard de métricas y tema claro/oscuro.

**Demo:** https://nextjs-task-manager-eight.vercel.app

## Funcionalidades

- Registro e inicio de sesión con Supabase Auth
- CRUD completo de tareas por usuario
- Filtros por estado: todas, pendientes y completadas
- Drag and drop con guardado del orden
- Dashboard con total, completadas, pendientes y progreso
- Tema claro/oscuro persistente
- Edición con Enter/Escape, confirmaciones y toasts
- API REST propia con Route Handlers

## Stack

- Next.js 16 y React 19
- TypeScript
- Tailwind CSS 4
- Supabase Auth y PostgreSQL
- dnd-kit
- Framer Motion
- Lucide React

## Desarrollo local

Requisitos: Node.js 20 o superior, npm y un proyecto de Supabase.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Configura en `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

La tabla `tasks` debe incluir, como mínimo, `id`, `title`, `completed`, `created_at`, `position` y `user_id`. Activa Row Level Security y limita cada operación a filas cuyo `user_id` coincida con `auth.uid()`.

## Comprobaciones

```bash
npm run lint
npm run typecheck
npm run build
```

## Estructura

```text
app/         Rutas, páginas y Route Handlers
components/  Componentes de interfaz
types/       Tipos TypeScript
utils/       Clientes de Supabase
```
