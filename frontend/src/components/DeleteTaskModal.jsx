import { useState } from 'react';
import { CloseIcon } from './Icons';

export function DeleteTaskModal({ task, onClose, onConfirmDelete }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState('');

  if (!task) return null;

  const handleClose = () => {
    if (isDeleting) return;
    setError('');
    onClose();
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    setError('');

    try {
      await onConfirmDelete(task);
    } catch (err) {
      const serverMessage = err.response?.data?.message;
      setError(
        serverMessage ||
          'Failed to delete task. Please make sure the backend server is running.'
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-task-title"
      onClick={handleClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="delete-task-title" className="modal-title">
            Delete Task
          </h2>
          <button
            type="button"
            className="modal-close"
            onClick={handleClose}
            disabled={isDeleting}
            aria-label="Close modal"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="modal-form">
          {error && (
            <div className="form-error" role="alert">
              {error}
            </div>
          )}

          <p className="modal-body-text">
            Are you sure you want to delete{' '}
            <strong>{task.title}</strong>? This action cannot be undone.
          </p>

          <div className="modal-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={handleClose}
              disabled={isDeleting}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn-danger"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? 'Deleting...' : 'Delete Task'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
