# Task Manager

A simple task management application built with React, TypeScript, and Vite. Tasks are stored in the browser using `localStorage` — no backend required.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (included with Node.js)

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Features

- Add, complete, edit, and delete tasks
- Filter by All, Active, or Completed
- Clear all completed tasks at once
- Tasks persist across page refreshes (localStorage)
- Keyboard shortcuts: Enter to add/save, Escape to cancel edit

## Project structure

```
src/
├── components/   # UI components
├── hooks/        # useTasks state + persistence
├── types/        # TypeScript types
├── App.tsx       # Main layout
└── main.tsx      # Entry point
```
