import { CloseIcon, DashboardIcon, LogoIcon, TasksIcon } from './Icons';

export function Sidebar({ activePage, onSelectPage, totalTasks, isOpen, onClose }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
    { id: 'tasks', label: 'All Tasks', icon: <TasksIcon />, badge: totalTasks },
  ];

  const handleNavigate = (pageId) => {
    onSelectPage(pageId);
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-top">
          <div className="brand">
            <div className="brand-logo">
              <LogoIcon size={20} />
            </div>
            <div>
              <div className="brand-name">TaskFlow</div>
              <div className="brand-tagline">Smart Task Manager</div>
            </div>
          </div>

          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-section-label">Workspace</div>
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${activePage === item.id ? 'active' : ''}`}
              onClick={() => handleNavigate(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span className="nav-badge">{item.badge}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-footer-title">Workspace Preview</div>
          <p className="sidebar-footer-text">
            Showing sample tasks. Backend API integration will be connected next.
          </p>
        </div>
      </aside>
    </>
  );
}
