# رفيق الطالب - منصة الطالب الذكية

منصة ويب متكاملة تساعد الطلاب على تنظيم وقت الدراسة وإدارة مصروفاتهم الشخصية اعتمادًا على الأبحاث العلمية.

## 🚀 التشغيل السريع

### لنظام Windows:
1. تأكد من تثبيت **Node.js** و **MongoDB**
2. افتح موجه الأوامر (CMD) في مجلد المشروع
3. نفّذ الأمر التالي:
   ```cmd
   start.bat
   ```

### لنظام Linux/Mac:
1. تأكد من تثبيت **Node.js** و **MongoDB**
2. افتح الطرفية (Terminal) في مجلد المشروع
3. نفّذ الأوامر التالية:
   ```bash
   chmod +x start.sh
   ./start.sh
   ```

### التشغيل اليدوي:

#### 1. تشغيل Backend:
```bash
cd backend
npm install
npm run dev
```

#### 2. تشغيل Frontend (في نافذة جديدة):
```bash
cd frontend
npm install
npm run dev
```

ثم افتح المتصفح على: **http://localhost:5173**

---

## 📋 المتطلبات الأساسية

- **Node.js** (الإصدار 18 أو أحدث) - [تحميل من هنا](https://nodejs.org)
- **MongoDB** (محلي أو MongoDB Atlas) - [تحميل من هنا](https://www.mongodb.com/try/download/community)
- متصفح حديث (Chrome, Firefox, Edge)

---

## ⚙️ إعداد قاعدة البيانات

### خيار 1: MongoDB محلي
1. ثبّت MongoDB على جهازك
2. تأكد من تشغيل الخدمة:
   ```bash
   # Windows
   net start MongoDB
   
   # Linux
   sudo systemctl start mongod
   
   # Mac
   brew services start mongodb-community
   ```

### خيار 2: MongoDB Atlas (سحابي)
1. أنشئ حسابًا مجانيًا على [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. أنشئ Cluster جديد
3. احصل على رابط الاتصال (Connection String)
4. عدّل ملف `.env` في مجلد `backend`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/refiq-student
   ```

---

## 🔐 إعداد ملفات البيئة

### Backend (.env):
أنشئ ملف `.env` في مجلد `backend` بالمحتوى التالي:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/refiq-student
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env):
أنشئ ملف `.env` في مجلد `frontend` بالمحتوى التالي:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 📁 بنية المشروع

```
refiq-student/
├── backend/                 # واجهة الخلفية (Node.js + Express)
│   ├── config/             # إعدادات قاعدة البيانات
│   ├── controllers/        # منطق الأعمال
│   ├── middleware/         # Middleware للتحقق والأمان
│   ├── models/             # نماذج قاعدة البيانات
│   ├── routes/             # مسارات API
│   ├── utils/              # دوال مساعدة
│   ├── .env                # متغيرات البيئة
│   └── server.js           # نقطة الدخول الرئيسية
│
├── frontend/               # واجهة أمامية (React + Vite)
│   ├── public/            # الملفات الثابتة
│   ├── src/
│   │   ├── api/           # خدمات API
│   │   ├── components/    # مكونات React
│   │   ├── context/       # إدارة الحالة (Context API)
│   │   ├── hooks/         # Custom Hooks
│   │   ├── pages/         # صفحات التطبيق
│   │   ├── styles/        # ملفات CSS
│   │   ├── utils/         # دوال مساعدة
│   │   └── App.jsx        # المكون الرئيسي
│   ├── .env               # متغيرات البيئة
│   └── vite.config.js     # إعدادات Vite
│
├── start.bat              # سكريبت التشغيل لـ Windows
├── start.sh               # سكريبت التشغيل لـ Linux/Mac
└── README.md              # هذا الملف
```

---

## 🎯 المميزات الرئيسية

### 📚 إدارة الدراسة
- إنشاء مواد دراسية وتتبعها
- إضافة المهام مع تحديد الأولويات
- تقسيم المهام الكبيرة إلى مهام صغيرة
- تقويم أكاديمي متكامل
- أهداف يومية وأسبوعية وشهرية

### ⏱️ مؤقت التركيز الذكي
- Pomodoro Timer بأوضاع متعددة
- تتبع جلسات الدراسة
- إحصائيات مفصلة عن التركيز

### 💰 إدارة المصاريف
- تسجيل الدخل والمصروفات
- تصنيف المصروفات تلقائيًا
- تنبيهات عند تجاوز الميزانية
- تقارير شهرية مفصلة

### 🤖 مساعد ذكي
- اقتراح جدول دراسة أسبوعي
- نصائح لتحسين إدارة الوقت
- تحليل نمط المصروفات
- توصيات مالية مخصصة

### 📊 لوحة التحكم
- نظرة شاملة على التقدم الدراسي
- متابعة الميزانية المتبقية
- رسوم بيانية تفاعلية
- آخر النشاطات والتنبيهات

### 👤 إدارة الحسابات
- تسجيل دخول آمن (JWT)
- استعادة كلمة المرور
- تعديل الملف الشخصي
- رفع صورة شخصية

### 🔧 لوحة المدير
- إدارة المستخدمين
- إدارة النصائح والمحتوى
- إحصائيات المنصة

---

## 🌐 النشر (Deployment)

### نشر Frontend على Netlify/Vercel:

#### Netlify:
1. ادخل على [Netlify](https://netlify.com)
2. اربط مستودع GitHub
3. إعدادات البناء:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. أضف متغير البيئة: `VITE_API_URL`指向 رابط الـ Backend

#### Vercel:
1. ادخل على [Vercel](https://vercel.com)
2. استورد المشروع من GitHub
3. سيتم الكشف التلقائي عن إعدادات Vite
4. أضف متغير البيئة: `VITE_API_URL`

### نشر Backend على Render:

1. ادخل على [Render](https://render.com)
2. أنشئ Web Service جديد
3. اربط مستودع GitHub
4. الإعدادات:
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
5. أضف متغيرات البيئة:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `NODE_ENV=production`
   - `FRONTEND_URL` (رابط Frontend المنشور)

### نشر قاعدة البيانات على MongoDB Atlas:

1. أنشئ حسابًا على [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. أنشئ Cluster مجاني (M0)
3. اضبط Network Access للسماح بـ `0.0.0.0/0` (للنشر)
4. احصل على Connection String واستخدمه في `MONGODB_URI`

---

## 🔒 الأمان

- تشفير كلمات المرور باستخدام bcrypt
- مصادقة JWT للجلسات
- حماية المسارات الخاصة
- التحقق من صحة المدخلات
- استخدام Helmet لأمان HTTP
- Rate Limiting لمنع الهجمات

---

## 🛠️ التقنيات المستخدمة

### Frontend:
- React 18
- Vite
- Context API لإدارة الحالة
- Axios للطلبات HTTP
- Chart.js للرسوم البيانية
- تصميم Responsive مع دعم RTL

### Backend:
- Node.js
- Express.js
- MongoDB مع Mongoose
- JWT للمصادقة
- bcrypt للتشفير
- Helmet للأمان
- express-rate-limit

---

## 📝 ترخيص المشروع

هذا المشروع مفتوح المصدر ومتاح للاستخدام التعليمي والشخصي.

---

## 🤝 المساهمة

نرحب بمساهماتكم! يرجى فتح Issue أو Pull Request لأي تحسينات.

---

## 📞 الدعم

لأي استفسار أو مشكلة، يرجى فتح Issue في المستودع.

---

**تم تطويره بحب ❤️ لمساعدة الطلاب على النجاح**