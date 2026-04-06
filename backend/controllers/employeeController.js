const Task = require('../models/Task');

// View assigned tasks
exports.getTasks = async (req, res) => {
  const tasks = await Task.find({ assignedTo: req.user.id });
  res.json(tasks);
};

// Update task status
exports.updateTaskStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const task = await Task.findOneAndUpdate(
    { _id: id, assignedTo: req.user.id },
    { status },
    { new: true }
  );
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json({ message: 'Task status updated', task });
};
