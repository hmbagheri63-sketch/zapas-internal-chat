# ⚡ راهنمای شروع سریع ZAPAS

> برای کسایی که می‌خوان سریع شروع کنن

---

## 🎯 مراحل (۵ دقیقه)

### ۱. نصب PostgreSQL

**Windows:**
1. [دانلود PostgreSQL](https://www.postgresql.org/download/windows/)
2. نصب کنید (پسورد: `postgres`)
3. pgAdmin باز کنید
4. یه دیتابیس به اسم `zapas` بسازید

**Linux/Mac:**
```bash
# Ubuntu/Debian
sudo apt install postgresql postgresql-contrib

# Mac
brew install postgresql

# دیتابیس بسازید
sudo -u postgres psql
CREATE DATABASE zapas;
CREATE USER zapas_user WITH PASSWORD 'zapas_pass_2026';
GRANT ALL PRIVILEGES ON DATABASE zapas TO zapas_user;
\q
```

---

### ۲. Backend اجرا کنید

```bash
cd backend
npm install
```

**فایل `.env` بسازید:**

```
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=zapas
DATABASE_USER=zapas_user
DATABASE_PASSWORD=zapas_pass_2026
REDIS_HOST=localhost
REDIS_PORT=6379
JWT_SECRET=zapas_secret_2026
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**اجرا:**

```bash
npm run start:dev
```

✅ اگه دیدید `ZAPAS Backend Started ✔️` یعنی درسته!

---

### ۳. Frontend اجرا کنید

**ترمینال جدید:**

```bash
cd frontend
npm install
```

**فایل `.env` بسازید:**

```
VITE_API_URL=http://localhost:3000/api
VITE_WS_URL=http://localhost:3000
```

**اجرا:**

```bash
npm run dev
```

✅ برید `http://localhost:5173`

---

## 🎮 تست کنید

### کاربر ۱
1. ثبت‌نام: `ali` / `123456` / `علی`
2. صبر کنید تا وارد بشید

### کاربر ۲
1. یه ترمینال دیگه باز کنید یا Incognito window
2. ثبت‌نام: `sara` / `123456` / `سارا`

### چت کنید
1. کاربر ۱ رو کلیک کنید
2. پیام بفرستید
3. ببینید realtime کار می‌کنه! 🎉

---

## ❗ مشکلات متداول

### Backend اجرا نمیشه؟

```bash
# چک کنید PostgreSQL روشنه
# Windows: Services → PostgreSQL
# Linux: sudo systemctl status postgresql

# پورت ۳۰۰۰ گیره؟
netstat -ano | findstr :3000  # Windows
lsof -i :3000                 # Mac/Linux
```

### Frontend به Backend وصل نمیشه؟

- Backend اجراست؟ برید `http://localhost:3000/api`
- `.env` درسته؟
- CORS: چک کنید `backend/src/main.ts`

### دیتابیس connect نمیشه؟

- PostgreSQL روشنه؟
- Username/Password درسته؟
- دیتابیس `zapas` ساختید؟

---

## 🐳 سریع‌تر: با Docker

اگه Docker دارید:

```bash
# کپی env
cp .env.example .env

# اجرا (اولین بار کمی طول می‌کشه)
docker-compose up -d

# چک کنید
docker-compose ps
```

✅ برید `http://localhost`

---

## 📂 ساختار پروژه

```
zapas/
├── backend/        # NestJS API
├── frontend/       # Vue 3 PWA
├── docker-compose.yml
├── README.md
├── INSTALL.md     # راهنمای کامل نصب
└── API.md         # مستندات API
```

---

## 🚀 بعدش چی؟

- برای دیپلوی روی سرور: [INSTALL.md](INSTALL.md)
- برای یادگیری API: [API.md](API.md)
- برای فهم معماری: [ARCHITECTURE.md](ARCHITECTURE.md)

---

## 🎨 UI رو عوض کنید

**رنگ‌ها:** `frontend/tailwind.config.js`

```js
colors: {
  zapas: {
    dark: '#111827',    // پس‌زمینه
    gray: '#1f2937',    // کارت‌ها
    light: '#374151',   // بوردر
    green: '#10b981',   // اصلی
    text: '#f3f4f6'     // متن
  }
}
```

**لوگو:** `frontend/public/`

---

## 💡 نکات سریع

- Backend port: `3000`
- Frontend port: `5173`
- WebSocket: همون پورت Backend
- Hot reload: هر دو فعاله
- Database: auto-sync در development

---

**وصل شدی ✔️**  
اگه کار گیر کرد، zapas هست.
