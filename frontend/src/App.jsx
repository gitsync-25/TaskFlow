import { useEffect, useState } from 'react';
import './App.css';
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from './api/taskService';
import { AddTaskModal } from './components/AddTaskModal';
import { DeleteTaskModal } from './components/DeleteTaskModal';
import { LogoIcon, MenuIcon } from './components/Icons';
import { Sidebar } from './components/Sidebar';
import { AllTasks } from './pages/AllTasks';
import { Dashboard } from './pages/Dashboard';

const fetchTaskList = async () => {
  const response = await getTasks();
  return Array.isArray(response) ? response : response?.data || [];
};

const getErrorMessage = (err) =>
  err.response?.data?.message ||
  'Unable to load tasks right now. Please make sure the backend server is running.';

const getTaskId = (task) => task._id || task.id;

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [activePage, setActivePage] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  useEffect(() => {
    let ignore = false;

    const loadInitialTasks = async () => {
      try {
        const fetchedTasks = await fetchTaskList();
        if (!ignore) {
          setTasks(fetchedTasks);
          setError('');
        }
      } catch (err) {
        if (!ignore) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    loadInitialTasks();

    return () => {
      ignore = true;
    };
  }, []);

  const handleRetry = async () => {
    setIsLoading(true);
    setError('');
    try {
      const fetchedTasks = await fetchTaskList();
      setTasks(fetchedTasks);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  const openAddModal = () => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const closeTaskModal = () => {
    setIsTaskModalOpen(false);
    setEditingTask(null);
  };

  const handleSaveTask = async (taskData) => {
    if (editingTask) {
      const targetId = getTaskId(editingTask);
      const response = await updateTask(targetId, taskData);
      const updatedTask = response?.data ?? response;
      setTasks((prev) =>
        prev.map((task) => (getTaskId(task) === targetId ? updatedTask : task))
      );
    } else {
      const response = await createTask(taskData);
      const createdTask = response?.data ?? response;
      setTasks((prev) => [createdTask, ...prev]);
    }
    closeTaskModal();
  };

  const handleConfirmDelete = async (task) => {
    const targetId = getTaskId(task);
    await deleteTask(targetId);
    setTasks((prev) => prev.filter((item) => getTaskId(item) !== targetId));
    setDeletingTask(null);
  };

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onSelectPage={setActivePage}
        totalTasks={tasks.length}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="main-wrapper">
        <div className="mobile-topbar">
          <div className="mobile-brand">
            <span className="mobile-brand-dot">
              <LogoIcon size={16} />
            </span>
            <span>TaskFlow</span>
          </div>

          <button
            type="button"
            className="menu-btn"
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Open navigation menu"
          >
            <MenuIcon />
          </button>
        </div>

        <main className="main-content">
          {error && (
            <div className="error-banner" role="alert">
              <span className="error-banner-text">{error}</span>
              <button
                type="button"
                className="btn-secondary"
                onClick={handleRetry}
              >
                Retry
              </button>
            </div>
          )}

          {isLoading ? (
            <div className="loading-card" role="status" aria-live="polite">
              <div className="spinner" aria-hidden="true" />
              <span>Loading tasks from server...</span>
            </div>
          ) : activePage === 'dashboard' ? (
            <Dashboard
              tasks={tasks}
              onOpenAddModal={openAddModal}
              onEditTask={openEditModal}
              onDeleteTask={setDeletingTask}
              onViewAllTasks={() => setActivePage('tasks')}
            />
          ) : (
            <AllTasks
              tasks={tasks}
              onOpenAddModal={openAddModal}
              onEditTask={openEditModal}
              onDeleteTask={setDeletingTask}
            />
          )}
        </main>
      </div>

      <AddTaskModal
        key={editingTask ? getTaskId(editingTask) : 'new'}
        isOpen={isTaskModalOpen}
        initialTask={editingTask}
        onClose={closeTaskModal}
        onAddTask={handleSaveTask}
      />

      <DeleteTaskModal
        key={deletingTask ? getTaskId(deletingTask) : 'none'}
        task={deletingTask}
        onClose={() => setDeletingTask(null)}
        onConfirmDelete={handleConfirmDelete}
      />
    </div>
  );
}

export default App;
