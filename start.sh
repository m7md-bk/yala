#!/bin/bash

echo "=========================================="
echo "جاري تشغيل مشروع 'رفيق الطالب'..."
echo "=========================================="

echo "[1/4] التحقق من تثبيت Node.js..."
if ! command -v node &> /dev/null; then
    echo "خطأ: لم يتم العثور على Node.js!"
    echo "يرجى تثبيت Node.js ثم إعادة التشغيل."
    exit 1
fi
echo "تم العثور على Node.js بنجاح: $(node --version)"

echo "[2/4] تثبيت مكتبات الواجهة الخلفية (Backend)..."
cd backend || exit 1
npm install
if [ $? -ne 0 ]; then
    echo "حدث خطأ أثناء تثبيت مكتبات Backend."
    exit 1
fi

echo "[3/4] تثبيت مكتبات الواجهة الأمامية (Frontend)..."
cd ../frontend || exit 1
npm install
if [ $? -ne 0 ]; then
    echo "حدث خطأ أثناء تثبيت مكتبات Frontend."
    exit 1
fi

echo "[4/4] بدء تشغيل الخوادم..."
echo "- سيتم تشغيل Backend على المنفذ 5000"
echo "- سيتم تشغيل Frontend على المنفذ 5173"
echo "=========================================="
echo "ملاحظة: تأكد من أن MongoDB يعمل على جهازك!"
echo "=========================================="

# تشغيل Backend في الخلفية
cd ../backend
echo "جاري تشغيل Backend..."
npm run dev > ../backend.log 2>&1 &
BACKEND_PID=$!
echo "تم تشغيل Backend (PID: $BACKEND_PID)"

# انتظار قليلاً لضمان تشغيل Backend
sleep 3

# تشغيل Frontend في الخلفية
cd ../frontend
echo "جاري تشغيل Frontend..."
npm run dev > ../frontend.log 2>&1 &
FRONTEND_PID=$!
echo "تم تشغيل Frontend (PID: $FRONTEND_PID)"

echo ""
echo "=========================================="
echo "تم تشغيل المشروع بنجاح!"
echo "افتح المتصفح على: http://localhost:5173"
echo ""
echo "لإيقاف الخوادم، اضغط Ctrl+C ثم نفّذ:"
echo "kill $BACKEND_PID $FRONTEND_PID"
echo "=========================================="
echo ""

# الانتظار وإظهار السجلات عند الضغط على Ctrl+C
wait