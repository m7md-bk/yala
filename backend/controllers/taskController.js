import StudyTask from '../models/StudyTask.js';

export const getTasks = async (req, res) => {
  try {
    const { status, subject, priority } = req.query;
    let query = { user: req.user._id };

    if (status) query.status = status;
    if (subject) query.subject = subject;
    if (priority) query.priority = priority;

    const tasks = await StudyTask.find(query)
      .populate('subject', 'name color')
      .sort({ dueDate: 1 });

    res.json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const getTask = async (req, res) => {
  try {
    const task = await StudyTask.findOne({ _id: req.params.id, user: req.user._id })
      .populate('subject', 'name color');

    if (!task) {
      return res.status(404).json({ success: false, message: 'المهمة غير موجودة' });
    }

    res.json({
      success: true,
      data: task
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const createTask = async (req, res) => {
  try {
    req.body.user = req.user._id;
    
    const task = await StudyTask.create(req.body);

    const populatedTask = await StudyTask.findById(task._id)
      .populate('subject', 'name color');

    res.status(201).json({
      success: true,
      data: populatedTask
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    let task = await StudyTask.findOne({ _id: req.params.id, user: req.user._id });

    if (!task) {
      return res.status(404).json({ success: false, message: 'المهمة غير موجودة' });
    }

    if (req.body.status === 'completed' && !task.completedAt) {
      req.body.completedAt = new Date();
    }

    task = await StudyTask.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('subject', 'name color');

    res.json({
      success: true,
      data: task
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const task = await StudyTask.findOne({ _id: req.params.id, user: req.user._id });

    if (!task) {
      return res.status(404).json({ success: false, message: 'المهمة غير موجودة' });
    }

    await task.deleteOne();

    res.json({
      success: true,
      message: 'تم حذف المهمة بنجاح'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const completeSubtask = async (req, res) => {
  try {
    const { subtaskIndex } = req.body;
    const task = await StudyTask.findOne({ _id: req.params.id, user: req.user._id });

    if (!task) {
      return res.status(404).json({ success: false, message: 'المهمة غير موجودة' });
    }

    if (!task.subtasks[subtaskIndex]) {
      return res.status(404).json({ success: false, message: 'المهمة الفرعية غير موجودة' });
    }

    task.subtasks[subtaskIndex].completed = !task.subtasks[subtaskIndex].completed;
    await task.save();

    const updatedTask = await StudyTask.findById(task._id)
      .populate('subject', 'name color');

    res.json({
      success: true,
      data: updatedTask
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};
