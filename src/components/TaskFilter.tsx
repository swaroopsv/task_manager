import type { TaskFilter as Filter } from '../types/task'

type TaskFilterProps = {
  filter: Filter
  allCount: number
  activeCount: number
  completedCount: number
  onFilterChange: (filter: Filter) => void
  onClearCompleted: () => void
}

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
]

export function TaskFilter({
  filter,
  allCount,
  activeCount,
  completedCount,
  onFilterChange,
  onClearCompleted,
}: TaskFilterProps) {
  const counts: Record<Filter, number> = {
    all: allCount,
    active: activeCount,
    completed: completedCount,
  }

  return (
    <div className="task-filter">
      <div className="task-filter__tabs" role="tablist" aria-label="Filter tasks">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={filter === value}
            className={`task-filter__tab ${filter === value ? 'task-filter__tab--active' : ''}`}
            onClick={() => onFilterChange(value)}
          >
            {label} ({counts[value]})
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button
          type="button"
          className="task-filter__clear"
          onClick={onClearCompleted}
        >
          Clear completed
        </button>
      )}
    </div>
  )
}
