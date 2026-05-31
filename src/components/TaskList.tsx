import type { Task } from '../types/task'
import { TaskItem } from './TaskItem'

type TaskListProps = {
  tasks: Task[]
  filter: 'all' | 'active' | 'completed'
  onToggle: (id: string) => void
  onUpdate: (id: string, title: string) => void
  onDelete: (id: string) => void
}

const emptyMessages: Record<TaskListProps['filter'], string> = {
  all: 'No tasks yet. Add one above!',
  active: 'No active tasks. Nice work!',
  completed: 'No completed tasks yet.',
}

export function TaskList({
  tasks,
  filter,
  onToggle,
  onUpdate,
  onDelete,
}: TaskListProps) {
  if (tasks.length === 0) {
    return <p className="task-list__empty">{emptyMessages[filter]}</p>
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
