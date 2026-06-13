import StudySession from '../models/StudySession.js';

export const getSessions = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    let query = { user: req.user._id };

    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const sessions = await StudySession.find(query)
      .populate('subject', 'name color')
      .sort({ date: -1 });

    res.json({
      success: true,
      count: sessions.length,
      data: sessions
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const getSessionStats = async (req, res) => {
  try {
    const today = new Date();
    const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
    
    const weekSessions = await StudySession.aggregate([
      {
        $match: {
          user: req.user._id,
          completed: true,
          date: { $gte: startOfWeek }
        }
      },
      {
        $group: {
          _id: null,
          totalMinutes: { $sum: '$duration' },
          sessionCount: { $sum: 1 }
        }
      }
    ]);

    const monthStart = new Date(new Date().setDate(1));
    const monthSessions = await StudySession.aggregate([
      {
        $match: {
          user: req.user._id,
          completed: true,
          date: { $gte: monthStart }
        }
      },
      {
        $group: {
          _id: null,
          totalMinutes: { $sum: '$duration' },
          sessionCount: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        week: weekSessions[0] || { totalMinutes: 0, sessionCount: 0 },
        month: monthSessions[0] || { totalMinutes: 0, sessionCount: 0 }
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const createSession = async (req, res) => {
  try {
    req.body.user = req.user._id;
    
    const session = await StudySession.create(req.body);

    res.status(201).json({
      success: true,
      data: session
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const completeSession = async (req, res) => {
  try {
    const session = await StudySession.findOne({ _id: req.params.id, user: req.user._id });

    if (!session) {
      return res.status(404).json({ success: false, message: 'الجلسة غير موجودة' });
    }

    session.completed = true;
    await session.save();

    res.json({
      success: true,
      data: session
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const deleteSession = async (req, res) => {
  try {
    const session = await StudySession.findOne({ _id: req.params.id, user: req.user._id });

    if (!session) {
      return res.status(404).json({ success: false, message: 'الجلسة غير موجودة' });
    }

    await session.deleteOne();

    res.json({
      success: true,
      message: 'تم حذف الجلسة بنجاح'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};
