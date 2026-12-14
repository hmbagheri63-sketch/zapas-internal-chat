#!/bin/bash

echo "═══════════════════════════════════════"
echo "  ZAPAS Development Setup Script"
echo "═══════════════════════════════════════"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js یافت نشد. لطفاً نصب کنید: https://nodejs.org"
    exit 1
fi

echo "✅ Node.js $(node -v)"

# Check PostgreSQL
if ! command -v psql &> /dev/null; then
    echo "⚠️  PostgreSQL یافت نشد. لطفاً نصب کنید."
else
    echo "✅ PostgreSQL موجود است"
fi

echo ""
echo "📦 نصب Dependencies..."
echo ""

# Backend
echo "🔧 Backend..."
cd backend
npm install
echo ""

# Frontend
echo "🎨 Frontend..."
cd ../frontend
npm install
cd ..

echo ""
echo "═══════════════════════════════════════"
echo "✅ نصب تکمیل شد!"
echo ""
echo "📝 مراحل بعدی:"
echo "1. فایل .env در backend بسازید (از .env.example)"
echo "2. فایل .env در frontend بسازید (از .env.example)"
echo "3. دیتابیس PostgreSQL بسازید: zapas"
echo "4. Backend: cd backend && npm run start:dev"
echo "5. Frontend: cd frontend && npm run dev"
echo ""
echo "🎉 وصل شدی!"
echo "═══════════════════════════════════════"
