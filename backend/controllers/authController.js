import User from '../models/User.js';
import Subject from '../models/Subject.js';
import StudyTask from '../models/StudyTask.js';
import Expense from '../models/Expense.js';
import Tip from '../models/Tip.js';
import { generateToken } from '../utils/tokenUtil.js';

export const register = async (req, res) => {
  try {
    const { name, email, password, monthlyIncome, monthlyLimit } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'المستخدم موجود بالفعل' });
    }

    const user = await User.create({
      name,
      email,
      password,
      budget: {
        monthlyIncome: monthlyIncome || 0,
        monthlyLimit: monthlyLimit || 0
      }
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        studyGoals: user.studyGoals,
        budget: user.budget,
        token
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'الرجاء إدخال البريد الإلكتروني وكلمة المرور' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'بيانات الدخول غير صحيحة' });
    }

    if (!user.isActive) {
      return res.status(403).json({ success: false, message: 'الحساب معطل' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'بيانات الدخول غير صحيحة' });
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        studyGoals: user.studyGoals,
        budget: user.budget,
        token
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { name, avatar, studyGoals, budget } = req.body;

    const user = await User.findById(req.user._id);

    if (user) {
      user.name = name || user.name;
      user.avatar = avatar !== undefined ? avatar : user.avatar;
      
      if (studyGoals) {
        user.studyGoals = {
          daily: studyGoals.daily || user.studyGoals.daily,
          weekly: studyGoals.weekly || user.studyGoals.weekly,
          monthly: studyGoals.monthly || user.studyGoals.monthly
        };
      }

      if (budget) {
        user.budget = {
          monthlyIncome: budget.monthlyIncome !== undefined ? budget.monthlyIncome : user.budget.monthlyIncome,
          monthlyLimit: budget.monthlyLimit !== undefined ? budget.monthlyLimit : user.budget.monthlyLimit
        };
      }

      const updatedUser = await user.save();

      res.json({
        success: true,
        data: updatedUser
      });
    } else {
      res.status(404).json({ success: false, message: 'المستخدم غير موجود' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id).select('+password');

    if (!await user.matchPassword(currentPassword)) {
      return res.status(401).json({ success: false, message: 'كلمة المرور الحالية غير صحيحة' });
    }

    user.password = newPassword;
    await user.save();

    res.json({
      success: true,
      message: 'تم تغيير كلمة المرور بنجاح'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};
