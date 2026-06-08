# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack
- React 18 + Vite (build tool, dev server)
- Tailwind CSS v3
- LocalStorage (persistence key: `"todos"`, no backend)

## Commands
```bash
npm run dev      # dev server → http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview production build
```

## Architecture
Single-page app, one view, no routing.

- `src/hooks/useLocalStorage.js` — generic localStorage sync hook (lazy init to avoid flicker, writes via `useEffect`)
- `src/hooks/useTodos.js` — all todo state and mutations (`addTodo`, `toggleTodo`, `deleteTodo`, `clearCompleted`), calls `useLocalStorage`
- `src/App.jsx` — root; owns `filter` state (`"all" | "active" | "completed"`), derives `filteredTodos` inline
- `src/components/` — `TodoInput`, `TodoFilter`, `TodoList`, `TodoItem`, `TodoFooter`

## Data Model
```js
{ id: string, text: string, completed: boolean, createdAt: number }
```
Filter state is in-memory only (not persisted). IDs use `crypto.randomUUID()`.

## Conventions
- All components functional, hooks only
- Tailwind for all styling — no CSS modules, no styled-components
- No context, no Redux — props max 2 levels deep
