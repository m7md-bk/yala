import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Tip from './models/Tip.js';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected...');

    // Clear existing data
    await User.deleteMany({});
    await Tip.deleteMany({});
    console.log('Data cleared...');

    // Create admin user
    const adminUser = await User.create({
      name: 'مدير النظام',
      email: 'admin@student.com',
      password: 'admin123',
      role: 'admin'
    });
    console.log('Admin user created...');

    // Create sample tips
    const tips = [
      {
        title: 'تقنية بومودورو لزيادة الإنتاجية',
        content: 'تقنية بومودورو تعتمد على تقسيم وقت العمل إلى فترات زمنية مدتها 25 دقيقة تفصلها فترات راحة قصيرة. هذه التقنية تساعد على الحفاظ على التركيز وتقليل التعب الذهني.',
        category: 'إدارة الوقت',
        source: 'Francesco Cirillo',
        order: 1
      },
      {
        title: 'قاعدة الـ 2 دقيقة',
        content: 'إذا كانت المهمة تستغرق أقل من دقيقتين لإنجازها، فقم بها فوراً. هذه القاعدة البسيطة تساعد على منع تراكم المهام الصغيرة وتقليل التوتر.',
        category: 'مكافحة التسويف',
        source: 'David Allen - Getting Things Done',
        order: 2
      },
      {
        title: 'تحديد الأولويات باستخدام مصفوفة أيزنهاور',
        content: 'صنف مهامك إلى أربع فئات: عاجل ومهم، مهم غير عاجل، عاجل غير مهم، غير عاجل وغير مهم. ركز على المهام المهمة غير العاجلة لمنع تحولها إلى أزمات.',
        category: 'إدارة الوقت',
        source: 'Dwight D. Eisenhower',
        order: 3
      },
      {
        title: 'التخلص من المشتتات الرقمية',
        content: 'أغلق إشعارات الهاتف والتطبيقات أثناء الدراسة.研究表明 أن كل مشتت يحتاج إلى حوالي 23 دقيقة للعودة إلى التركيز الكامل بعد انقطاعه.',
        category: 'تحسين التركيز',
        source: 'University of California',
        order: 4
      },
      {
        title: 'ميزانية الطالب الذكية',
        content: 'اتبع قاعدة 50/30/20: 50% للاحتياجات الأساسية، 30% للرغبات، 20% للادخار والطوارئ. هذه القاعدة تساعد على إدارة المصروفات بشكل متوازن.',
        category: 'الثقافة المالية',
        source: 'Elizabeth Warren',
        order: 5
      },
      {
        title: 'تتبع المصروفات اليومية',
        content: 'سجل كل مصروف صغير تقوم به. الدراسات تظهر أن الأشخاص الذين يتتبعون مصروفاتهم يوفرون بنسبة 10-15% أكثر من غيرهم.',
        category: 'الثقافة المالية',
        source: 'Financial Behavior Research',
        order: 6
      },
      {
        title: 'تقنية التكرار المتباعد',
        content: 'راجع المعلومات على فترات متباعدة (يوم، 3 أيام، أسبوع، شهر). هذه التقنية تزيد من الاحتفاظ بالمعلومات بنسبة تصل إلى 80%.',
        category: 'تحسين التركيز',
        source: 'Hermann Ebbinghaus',
        order: 7
      },
      {
        title: 'بيئة الدراسة المثالية',
        content: 'اختر مكاناً هادئاً وجيد الإضاءة للدراسة. الإضاءة الطبيعية تحسن الأداء الدراسي بنسبة 20% وفقاً للدراسات.',
        category: 'تحسين التركيز',
        source: 'Cornell University',
        order: 8
      }
    ];

    await Tip.insertMany(tips);
    console.log('Tips created...');

    console.log('✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
