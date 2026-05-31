import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Task, TaskFilter } from '../types/task'

const STORAGE_KEY = 'taskmanager:tasks'

function isTask(value: unknown): value is Task {
  if (typeof value !== 'object' || value === null) return false
  const task = value as Record<string, unknown>
  return (
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    typeof task.completed === 'boolean' &&
    typeof task.createdAt === 'number'
  )
}

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(isTask)
  } catch {
    return []
  }
}

function saveTasks(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)
  const [filter, setFilter] = useState<TaskFilter>('all')

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const addTask = useCallback((title: string) => {
    const trimmed = title.trim()
    if (!trimmed) return

    setTasks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title: trimmed,
        completed: false,
        createdAt: Date.now(),
      },
    ])
  }, [])

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }, [])

  const updateTask = useCallback((id: string, title: string) => {
    const trimmed = title.trim()
    if (!trimmed) return

    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, title: trimmed } : task)),
    )
  }, [])

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }, [])

  const clearCompleted = useCallback(() => {
    setTasks((prev) => prev.filter((task) => !task.completed))
  }, [])

  const filteredTasks = useMemo(() => {
    const sorted = [...tasks].sort((a, b) => a.createdAt - b.createdAt)
    switch (filter) {
      case 'active':
        return sorted.filter((task) => !task.completed)
      case 'completed':
        return sorted.filter((task) => task.completed)
      default:
        return sorted
    }
  }, [tasks, filter])

  const activeCount = useMemo(
    () => tasks.filter((task) => !task.completed).length,
    [tasks],
  )

  const completedCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks],
  )

  const allCount = tasks.length

  return {
    tasks,
    filter,
    setFilter,
    filteredTasks,
    activeCount,
    completedCount,
    allCount,
    addTask,
    toggleTask,
    updateTask,
    deleteTask,
    clearCompleted,
  }
}
