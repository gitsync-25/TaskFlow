import { useState } from 'react';
import { PlusIcon } from '../components/Icons';
import { TaskList } from '../components/TaskList';

const STATUS_FILTERS = ['All', 'Pending', 'In Progress', 'Completed'];

export function AllTasks({ tasks, onOpenAddModal, onEditTask, onDeleteTask }) {
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredTasks =
    statusFilter === 'All'
      ? tasks
      : tasks.filter((task) => task.status === statusFilter);

  return (
    <>
      <header className="page-header">
        <div>
          <h1 className="page-title">All Tasks</h1>
          <p className="page-subtitle">
            Browse and filter all {tasks.length} tasks in your workspace.
          </p>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={onOpenAddModal}
        >
          <PlusIcon />
          <span>Add Task</span>
        </button>
      </header>

      <section className="panel-card" aria-label="All tasks list">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Task Directory</h2>
            <p className="panel-subtitle">
              Showing {filteredTasks.length}{' '}
              {filteredTasks.length === 1 ? 'task' : 'tasks'}
            </p>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter tasks by status">
            {STATUS_FILTERS.map((status) => (
              <button
                key={status}
                type="button"
                className={`filter-pill ${statusFilter === status ? 'active' : ''}`}
                onClick={() => setStatusFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <TaskList
          tasks={filteredTasks}
          onEditTask={onEditTask}
          onDeleteTask={onDeleteTask}
          emptyMessage={`No ${statusFilter.toLowerCase()} tasks found.`}
        />
      </section>
    </>
  );
}
