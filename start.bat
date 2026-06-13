@echo off
echo ==========================================
echo جاري تشغيل مشروع "رفيق الطالب"...
echo ==========================================

echo [1/4] التحقق من تثبيت Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo خطأ: لم يتم العثور على Node.js!
    echo يرجى تثبيت Node.js من https://nodejs.org ثم إعادة التشغيل.
    pause
    exit /b
)
echo تم العثور على Node.js بنجاح.

echo [2/4] تثبيت مكتبات الواجهة الخلفية (Backend)...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo حدث خطأ أثناء تثبيت مكتبات Backend.
    pause
    exit /b
)

echo [3/4] تثبيت مكتبات الواجهة الأمامية (Frontend)...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo حدث خطأ أثناء تثبيت مكتبات Frontend.
    pause
    exit /b
)

echo [4/4] بدء تشغيل الخوادم...
echo - سيتم تشغيل Backend على端口 5000
echo - سيتم تشغيل Frontend على端口 5173
echo ==========================================
echo ملاحظة: تأكد من أن MongoDB يعمل على جهازك!
echo ==========================================

cd ..\backend
start "Refiq Backend" cmd /k "npm run dev"

timeout /t 3 /nobreak >nul

cd ..\frontend
start "Refiq Frontend" cmd /k "npm run dev"

echo.
echo تم تشغيل المشروع بنجاح!
echo افتح المتصفح على: http://localhost:5173
echo.
pause