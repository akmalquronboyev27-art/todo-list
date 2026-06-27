import { useState } from 'react'
import './App.css'
import TaskItem from './components/TaskItem'
import Modal from './components/Modal'

const initialTasks = [
  {
    id: 1,
    title: 'Create a react project 🤙',
    done: false,
    createdAt: new Date('2022-01-06T05:23:00'),
  },
  {
    id: 2,
    title: 'Learn React 🖤',
    done: false,
    createdAt: new Date('2022-01-06T05:22:00'),
  },
  {
    id: 3,
    title: 'Create a Todo App 🧑‍💻',
    done: true,
    createdAt: new Date('2022-01-06T05:21:00'),
  },
]

export default function App() {
  const [tasks, setTasks] = useState(initialTasks)
  const [filter, setFilter] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [editTask, setEditTask] = useState(null)

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'complete') return t.done
    if (filter === 'incomplete') return !t.done
    return true
  })

  const openAddModal = () => {
    setEditTask(null)
    setModalOpen(true)
  }

  const openEditModal = (task) => {
    setEditTask(task)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditTask(null)
  }

  const handleSubmit = ({ title, done }) => {
    if (editTask) {
      setTasks((prev) =>
        prev.map((t) => (t.id === editTask.id ? { ...t, title, done } : t)),
      )
    } else {
      const newTask = {
        id: Date.now(),
        title,
        done,
        createdAt: new Date(),
      }
      setTasks((prev) => [newTask, ...prev])
    }
    closeModal()
  }

  const handleToggle = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    )
  }

  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className="app">
      <h1 className="app__title">TODO LIST</h1>

      <div className="app__controls">
        <button className="btn-add" onClick={openAddModal}>
          Add Task
        </button>

        <select
          className="filter-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="incomplete">Incomplete</option>
          <option value="complete">Complete</option>
        </select>
      </div>

      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="task-empty">No tasks found</p>
        ) : (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggle}
              onEdit={openEditModal}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>

      {modalOpen && (
        <Modal task={editTask} onClose={closeModal} onSubmit={handleSubmit} />
      )}
    </div>
  )
}
