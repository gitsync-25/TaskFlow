import { EditIcon, TrashIcon } from './Icons';
import { PriorityBadge, StatusBadge } from './StatusBadge';

const formatDate = (value) => {
  if (!value) return '—';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

function TaskActions({ task, onEditTask, onDeleteTask }) {
  return (
    <div className="task-actions">
      <button
        type="button"
        className="action-btn action-btn--edit"
        onClick={() => onEditTask(task)}
        aria-label={`Edit ${task.title}`}
      >
        <EditIcon />
        <span>Edit</span>
      </button>
      <button
        type="button"
        className="action-btn action-btn--delete"
        onClick={() => onDeleteTask(task)}
        aria-label={`Delete ${task.title}`}
      >
        <TrashIcon />
        <span>Delete</span>
      </button>
    </div>
  );
}

export function TaskList({
  tasks,
  onEditTask,
  onDeleteTask,
  emptyMessage = 'No tasks to display.',
}) {
  if (tasks.length === 0) {
    return <div className="empty-state">{emptyMessage}</div>;
  }

  return (
    <>
      <div className="table-wrapper">
        <table className="tasks-table">
          <thead>
            <tr>
              <th>Task</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => (
              <tr key={task._id || task.id}>
                <td>
                  <div className="task-title-cell">{task.title}</div>
                  {task.description && (
                    <div className="task-desc-cell">{task.description}</div>
                  )}
                </td>
                <td>
                  <PriorityBadge priority={task.priority} />
                </td>
                <td>
                  <StatusBadge status={task.status} />
                </td>
                <td className="task-date-cell">{formatDate(task.createdAt)}</td>
                <td>
                  <TaskActions
                    task={task}
                    onEditTask={onEditTask}
                    onDeleteTask={onDeleteTask}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mobile-task-list">
        {tasks.map((task) => (
          <div key={task._id || task.id} className="mobile-task-item">
            <div>
              <div className="task-title-cell">{task.title}</div>
              {task.description && (
                <div className="task-desc-cell">{task.description}</div>
              )}
            </div>
            <div className="mobile-task-meta">
              <div className="mobile-task-badges">
                <PriorityBadge priority={task.priority} />
                <StatusBadge status={task.status} />
              </div>
              <span className="task-date-cell">{formatDate(task.createdAt)}</span>
            </div>
            <TaskActions
              task={task}
              onEditTask={onEditTask}
              onDeleteTask={onDeleteTask}
            />
          </div>
        ))}
      </div>
    </>
  );
}
