import Expense from '../models/Expense.js';
import User from '../models/User.js';

export const getExpenses = async (req, res) => {
  try {
    const { category, startDate, endDate } = req.query;
    let query = { user: req.user._id };

    if (category) query.category = category;
    
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const expenses = await Expense.find(query).sort({ date: -1 });

    res.json({
      success: true,
      count: expenses.length,
      data: expenses
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const getExpenseStats = async (req, res) => {
  try {
    const monthStart = new Date(new Date().setDate(1));
    
    const user = await User.findById(req.user._id);
    const monthlyLimit = user.budget.monthlyLimit || 0;
    const monthlyIncome = user.budget.monthlyIncome || 0;

    const expensesByCategory = await Expense.aggregate([
      {
        $match: {
          user: req.user._id,
          date: { $gte: monthStart }
        }
      },
      {
        $group: {
          _id: '$category',
          total: { $sum: '$amount' }
        }
      }
    ]);

    const totalExpenses = await Expense.aggregate([
      {
        $match: {
          user: req.user._id,
          date: { $gte: monthStart }
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$amount' }
        }
      }
    ]);

    const total = totalExpenses[0]?.total || 0;
    const remaining = monthlyLimit - total;

    res.json({
      success: true,
      data: {
        monthlyIncome,
        monthlyLimit,
        totalExpenses: total,
        remaining,
        byCategory: expensesByCategory,
        isOverBudget: total > monthlyLimit
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const createExpense = async (req, res) => {
  try {
    req.body.user = req.user._id;
    
    const expense = await Expense.create(req.body);

    res.status(201).json({
      success: true,
      data: expense
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const updateExpense = async (req, res) => {
  try {
    let expense = await Expense.findOne({ _id: req.params.id, user: req.user._id });

    if (!expense) {
      return res.status(404).json({ success: false, message: 'المصروف غير موجود' });
    }

    expense = await Expense.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      data: expense
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOne({ _id: req.params.id, user: req.user._id });

    if (!expense) {
      return res.status(404).json({ success: false, message: 'المصروف غير موجود' });
    }

    await expense.deleteOne();

    res.json({
      success: true,
      message: 'تم حذف المصروف بنجاح'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};
