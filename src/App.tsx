import { TaskFilter } from './components/TaskFilter'
import { TaskInput } from './components/TaskInput'
import { TaskList } from './components/TaskList'
import { useTasks } from './hooks/useTasks'

function App() {
  const {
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
  } = useTasks()

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Task Manager</h1>
        <p className="app__subtitle">Keep track of what matters</p>
      </header>

      <main className="app__main">
        <TaskInput onAdd={addTask} />
        <TaskFilter
          filter={filter}
          allCount={allCount}
          activeCount={activeCount}
          completedCount={completedCount}
          onFilterChange={setFilter}
          onClearCompleted={clearCompleted}
        />
        <TaskList
          tasks={filteredTasks}
          filter={filter}
          onToggle={toggleTask}
          onUpdate={updateTask}
          onDelete={deleteTask}
        />
      </main>

      <footer className="app__footer">
        {activeCount === 1
          ? '1 item left'
          : `${activeCount} items left`}
      </footer>
    </div>
  )
}

export default App
