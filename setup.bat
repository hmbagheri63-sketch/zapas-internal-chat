@echo off
echo ═══════════════════════════════════════
echo   ZAPAS Development Setup Script
echo ═══════════════════════════════════════
echo.

:: Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js یافت نشد. لطفاً نصب کنید: https://nodejs.org
    pause
    exit /b 1
)

echo ✅ Node.js نصب شده
node -v
echo.

echo 📦 نصب Dependencies...
echo.

:: Backend
echo 🔧 Backend...
cd backend
call npm install
cd ..
echo.

:: Frontend
echo 🎨 Frontend...
cd frontend
call npm install
cd ..
echo.

echo ═══════════════════════════════════════
echo ✅ نصب تکمیل شد!
echo.
echo 📝 مراحل بعدی:
echo 1. فایل .env در backend بسازید (از .env.example)
echo 2. فایل .env در frontend بسازید (از .env.example)
echo 3. دیتابیس PostgreSQL بسازید: zapas
echo 4. Backend: cd backend ^&^& npm run start:dev
echo 5. Frontend: cd frontend ^&^& npm run dev
echo.
echo 🎉 وصل شدی!
echo ═══════════════════════════════════════
pause
