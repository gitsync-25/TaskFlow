const mongoose = require('mongoose');
const Task = require('../models/Task');

const ALLOWED_UPDATE_FIELDS = ['title', 'description', 'priority', 'status'];

/**
 * Send a consistent error JSON response for Mongoose validation, CastError, or server failures.
 */
const handleError = (res, error) => {
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((err) => err.message);
    return res.status(400).json({
      success: false,
      message: messages.join(', '),
    });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid task ID format',
    });
  }

  console.error('Task controller error:', error);

  return res.status(500).json({
    success: false,
    message: 'Server error',
  });
};

/**
 * Check whether an ID is a valid MongoDB ObjectId; sends HTTP 400 if invalid.
 */
const ensureValidId = (id, res) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400).json({
      success: false,
      message: 'Invalid task ID format',
    });
    return false;
  }
  return true;
};

/**
 * @desc    Create a new task
 * @route   POST /api/tasks
 */
const createTask = async (req, res) => {
  try {
    const { title, description, priority, status } = req.body || {};

    const task = await Task.create({
      title,
      description,
      priority,
      status,
    });

    return res.status(201).json({
      success: true,
      data: task,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

/**
 * @desc    Get all tasks
 * @route   GET /api/tasks
 */
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

/**
 * @desc    Get a single task by ID
 * @route   GET /api/tasks/:id
 */
const getTaskById = async (req, res) => {
  try {
    if (!ensureValidId(req.params.id, res)) return;

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

/**
 * @desc    Update a task by ID
 * @route   PUT /api/tasks/:id
 */
const updateTask = async (req, res) => {
  try {
    if (!ensureValidId(req.params.id, res)) return;

    // Pick only allowed task fields so partial updates don't overwrite missing fields with undefined
    const body = req.body || {};
    const updates = {};
    for (const field of ALLOWED_UPDATE_FIELDS) {
      if (body[field] !== undefined) {
        updates[field] = body[field];
      }
    }

    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    return handleError(res, error);
  }
};

/**
 * @desc    Delete a task by ID
 * @route   DELETE /api/tasks/:id
 */
const deleteTask = async (req, res) => {
  try {
    if (!ensureValidId(req.params.id, res)) return;

    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    return handleError(res, error);
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
