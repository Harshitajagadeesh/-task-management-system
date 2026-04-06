const User = require('../models/User');
const Task = require('../models/Task');

exports.getRegistrations = async (req, res) => {
  try {
    const users = await User.find({ role: 'employee' });
    res.json(users);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

exports.approveEmployee = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { approved: true }, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'Employee approved', user });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

exports.assignTask = async (req, res) => {
  try {
    const { title, description, assignedTo } = req.body;
    const task = new Task({ title, description, assignedTo });
    await task.save();
    res.status(201).json({ message: 'Task assigned', task });
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().populate('assignedTo', 'name email');
    res.json(tasks);
  } catch (err) { res.status(500).json({ message: 'Server error' }); }
};
