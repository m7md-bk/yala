import AIRecommendation from '../models/AIRecommendation.js';
import Subject from '../models/Subject.js';
import StudyTask from '../models/StudyTask.js';
import Expense from '../models/Expense.js';
import User from '../models/User.js';

// نظام توصيات يعتمد على قواعد منطقية
export const getRecommendations = async (req, res) => {
  try {
    const recommendations = [];
    const user = await User.findById(req.user._id);
    
    // الحصول على بيانات المستخدم
    const subjects = await Subject.find({ user: req.user._id });
    const pendingTasks = await StudyTask.find({ 
      user: req.user._id, 
      status: { $ne: 'completed' } 
    }).populate('subject');
    const expenses = await Expense.find({ 
      user: req.user._id,
      date: { $gte: new Date(new Date().setDate(1)) }
    });

    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const monthlyLimit = user.budget.monthlyLimit || 0;

    // 1. توصيات جدول الدراسة
    if (subjects.length > 0 && pendingTasks.length > 0) {
      const tasksBySubject = {};
      pendingTasks.forEach(task => {
        const subjectName = task.subject?.name || 'مادة';
        if (!tasksBySubject[subjectName]) {
          tasksBySubject[subjectName] = [];
        }
        tasksBySubject[subjectName].push(task);
      });

      const weeklySchedule = [];
      const days = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
      
      Object.keys(tasksBySubject).forEach((subject, index) => {
        const dayIndex = index % 5; // توزيع على 5 أيام دراسية
        weeklySchedule.push({
          day: days[dayIndex],
          subject,
          tasks: tasksBySubject[subject].length,
          priority: tasksBySubject[subject].some(t => t.priority === 'عالية') ? 'عالية' : 'متوسطة'
        });
      });

      recommendations.push({
        type: 'study-schedule',
        title: 'جدول الدراسة المقترح لهذا الأسبوع',
        content: `بناءً على موادك ومهامك المعلقة، نقترح توزيع الدراسة على ${Object.keys(tasksBySubject).length} مواد هذا الأسبوع.`,
        data: { schedule: weeklySchedule }
      });
    }

    // 2. توصيات إدارة الوقت
    const highPriorityTasks = pendingTasks.filter(t => t.priority === 'عالية');
    if (highPriorityTasks.length > 0) {
      recommendations.push({
        type: 'time-management',
        title: 'ركز على المهام عالية الأولوية',
        content: `لديك ${highPriorityTasks.length} مهام عالية الأولوية معلقة. ننصحك بالبدء بها باستخدام تقنية Pomodoro لزيادة التركيز.`,
        data: { taskCount: highPriorityTasks.length }
      });
    }

    // 3. توصيات مالية
    if (monthlyLimit > 0) {
      const spendingPercentage = (totalExpenses / monthlyLimit) * 100;
      
      if (spendingPercentage > 80) {
        recommendations.push({
          type: 'finance-advice',
          title: 'تنبيه: اقتربت من تجاوز الميزانية',
          content: `لقد صرفت ${Math.round(spendingPercentage)}% من ميزانيتك الشهرية. حاول تقليل المصروفات غير الضرورية لبقية الشهر.`,
          data: { percentage: Math.round(spendingPercentage), remaining: monthlyLimit - totalExpenses }
        });
      } else if (spendingPercentage > 50) {
        recommendations.push({
          type: 'finance-advice',
          title: 'متابعة الميزانية',
          content: `أداؤك المالي جيد حتى الآن. لقد صرفت ${Math.round(spendingPercentage)}% من ميزانيتك في منتصف الشهر تقريباً.`,
          data: { percentage: Math.round(spendingPercentage) }
        });
      }
    }

    // 4. توصيات توزيع الميزانية
    const expensesByCategory = {};
    expenses.forEach(exp => {
      if (!expensesByCategory[exp.category]) {
        expensesByCategory[exp.category] = 0;
      }
      expensesByCategory[exp.category] += exp.amount;
    });

    if (Object.keys(expensesByCategory).length > 0) {
      const maxCategory = Object.entries(expensesByCategory)
        .sort((a, b) => b[1] - a[1])[0];
      
      if (maxCategory && maxCategory[1] > totalExpenses * 0.4) {
        recommendations.push({
          type: 'budget-allocation',
          title: 'اقتراح لتحسين توزيع الميزانية',
          content: `نلاحظ أن ${maxCategory[0]} يشكل نسبة كبيرة من مصروفاتك (${Math.round((maxCategory[1]/totalExpenses)*100)}%). فكر في تقليل هذا البند أو البحث عن بدائل أقل تكلفة.`,
          data: { category: maxCategory[0], amount: maxCategory[1], percentage: Math.round((maxCategory[1]/totalExpenses)*100) }
        });
      }
    }

    // حفظ التوصيات إذا كانت جديدة
    if (recommendations.length > 0) {
      for (const rec of recommendations) {
        await AIRecommendation.findOneAndUpdate(
          { 
            user: req.user._id, 
            type: rec.type,
            title: rec.title 
          },
          {
            user: req.user._id,
            ...rec,
            isRead: false
          },
          { upsert: true }
        );
      }
    }

    res.json({
      success: true,
      count: recommendations.length,
      data: recommendations
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const markRecommendationAsRead = async (req, res) => {
  try {
    const recommendation = await AIRecommendation.findOne({ 
      _id: req.params.id, 
      user: req.user._id 
    });

    if (!recommendation) {
      return res.status(404).json({ success: false, message: 'التوصية غير موجودة' });
    }

    recommendation.isRead = true;
    await recommendation.save();

    res.json({
      success: true,
      message: 'تم وضع علامة كمقروءة'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

export const getUserRecommendations = async (req, res) => {
  try {
    const recommendations = await AIRecommendation.find({ 
      user: req.user._id 
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: recommendations.length,
      data: recommendations
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};
