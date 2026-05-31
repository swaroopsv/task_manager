import { type KeyboardEvent, useEffect, useRef, useState } from 'react'
import type { Task } from '../types/task'

type TaskItemProps = {
  task: Task
  onToggle: (id: string) => void
  onUpdate: (id: string, title: string) => void
  onDelete: (id: string) => void
}

export function TaskItem({ task, onToggle, onUpdate, onDelete }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(task.title)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [isEditing])

  const startEditing = () => {
    setEditValue(task.title)
    setIsEditing(true)
  }

  const cancelEditing = () => {
    setEditValue(task.title)
    setIsEditing(false)
  }

  const saveEditing = () => {
    const trimmed = editValue.trim()
    if (!trimmed) {
      onDelete(task.id)
    } else if (trimmed !== task.title) {
      onUpdate(task.id, trimmed)
    }
    setIsEditing(false)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      saveEditing()
    } else if (event.key === 'Escape') {
      cancelEditing()
    }
  }

  return (
    <li className={`task-item ${task.completed ? 'task-item--completed' : ''}`}>
      <input
        id={`task-${task.id}`}
        type="checkbox"
        className="task-item__checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />
      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          className="task-item__edit"
          value={editValue}
          onChange={(event) => setEditValue(event.target.value)}
          onBlur={saveEditing}
          onKeyDown={handleKeyDown}
          aria-label="Edit task title"
        />
      ) : (
        <label
          htmlFor={`task-${task.id}`}
          className="task-item__title"
          onDoubleClick={startEditing}
        >
          {task.title}
        </label>
      )}
      <div className="task-item__actions">
        {!isEditing && (
          <button
            type="button"
            className="task-item__button"
            onClick={startEditing}
            aria-label={`Edit task: ${task.title}`}
          >
            Edit
          </button>
        )}
        <button
          type="button"
          className="task-item__button task-item__button--delete"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete task: ${task.title}`}
        >
          Delete
        </button>
      </div>
    </li>
  )
}
