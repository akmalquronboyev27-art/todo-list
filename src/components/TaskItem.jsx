function formatDate(date) {
  return new Date(date).toLocaleString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    month: '2-digit',
    day: '2-digit',
    year: 'numeric',
  })
}

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  return (
    <div className="task-card">
      {/* Checkbox */}
      <button
        className={`task-checkbox ${task.done ? 'checked' : ''}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.done ? 'Mark incomplete' : 'Mark complete'}
      >
        {task.done && (
          <svg
            width="13"
            height="10"
            viewBox="0 0 13 10"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1.5 5L5 8.5L11.5 1.5"
              stroke="white"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {/* Info */}
      <div className="task-info">
        <p className={`task-name ${task.done ? 'done' : ''}`}>{task.title}</p>
        <p className="task-time">{formatDate(task.createdAt)}</p>
      </div>

      {/* Actions */}
      <div className="task-actions">
        <button
          className="icon-btn"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14H6L5 6" />
            <path d="M10 11v6M14 11v6" />
            <path d="M9 6V4h6v2" />
          </svg>
        </button>

        <button
          className="icon-btn"
          onClick={() => onEdit(task)}
          aria-label="Edit task"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
        </button>
      </div>
    </div>
  )
}
