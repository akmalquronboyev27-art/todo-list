import { useState } from 'react'

export default function Modal({ task, onClose, onSubmit }) {
  const [title, setTitle] = useState(task?.title ?? '')
  const [status, setStatus] = useState(task?.done ? 'complete' : 'incomplete')

  const handleSubmit = () => {
    if (!title.trim()) return
    onSubmit({ title: title.trim(), done: status === 'complete' })
  }

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div className="overlay" onClick={handleOverlayClick}>
      <div className="modal" role="dialog" aria-modal="true">
        {/* Close button */}
        <button className="modal__close" onClick={onClose} aria-label="Close">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <h2 className="modal__title">{task ? 'Edit Task' : 'Add Task'}</h2>

        {/* Title input */}
        <label className="form-label" htmlFor="task-title">
          Title
        </label>
        <input
          id="task-title"
          className="form-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder="Enter task title..."
          autoFocus
        />

        {/* Status select */}
        <label className="form-label" htmlFor="task-status">
          Status
        </label>
        <select
          id="task-status"
          className="form-select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="incomplete">Incomplete</option>
          <option value="complete">Complete</option>
        </select>

        {/* Actions */}
        <div className="modal__actions">
          <button className="btn-submit" onClick={handleSubmit}>
            {task ? 'Save' : 'Add Task'}
          </button>
          <button className="btn-cancel" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
