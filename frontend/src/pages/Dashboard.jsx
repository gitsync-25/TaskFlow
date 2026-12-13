import {
  CheckCircleIcon,
  ClockIcon,
  LayersIcon,
  PlusIcon,
  ProgressIcon,
} from '../components/Icons';
import { StatCard } from '../components/StatCard';
import { TaskList } from '../components/TaskList';

export function Dashboard({
  tasks,
  onOpenAddModal,
  onEditTask,
  onDeleteTask,
  onViewAllTasks,
}) {
  const totalCount = tasks.length;
  const pendingCount = tasks.filter((t) => t.status === 'Pending').length;
  const inProgressCount = tasks.filter((t) => t.status === 'In Progress').length;
  const completedCount = tasks.filter((t) => t.status === 'Completed').length;

  const recentTasks = tasks.slice(0, 5);

  return (
    <>
      <header className="page-header">
        <div>
          <h1 className="page-title">Welcome back to TaskFlow</h1>
          <p className="page-subtitle">
            Here is an overview of your current workload and recent task updates.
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

      <section className="stats-grid" aria-label="Task statistics">
        <StatCard
          label="Total Tasks"
          value={totalCount}
          helper="All workspace tasks"
          tone="indigo"
          icon={<LayersIcon />}
        />
        <StatCard
          label="Pending"
          value={pendingCount}
          helper="Waiting to start"
          tone="orange"
          icon={<ClockIcon />}
        />
        <StatCard
          label="In Progress"
          value={inProgressCount}
          helper="Currently active"
          tone="blue"
          icon={<ProgressIcon />}
        />
        <StatCard
          label="Completed"
          value={completedCount}
          helper="Finished tasks"
          tone="green"
          icon={<CheckCircleIcon />}
        />
      </section>

      <section className="panel-card" aria-label="Recent tasks">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Recent Tasks</h2>
            <p className="panel-subtitle">
              Latest {recentTasks.length} of {totalCount} tasks
            </p>
          </div>

          <button
            type="button"
            className="btn-link"
            onClick={onViewAllTasks}
          >
            View all tasks →
          </button>
        </div>

        <TaskList
          tasks={recentTasks}
          onEditTask={onEditTask}
          onDeleteTask={onDeleteTask}
          emptyMessage="No recent tasks yet. Click Add Task to create your first one."
        />
      </section>
    </>
  );
}
