# 🚀 راهنمای نصب و راه‌اندازی ZAPAS

## پیش‌نیازها

- Node.js 18+ ([دانلود](https://nodejs.org))
- PostgreSQL 14+ ([دانلود](https://www.postgresql.org/download/))
- Git

---

## ⚡ روش اول: راه‌اندازی سریع (توسعه)

### 1. کلون کردن پروژه

```bash
git clone <your-repo>
cd zapas
```

### 2. راه‌اندازی Backend

```bash
cd backend
npm install
```

**فایل `.env` بسازید:**

```bash
cp .env.example .env
```

**دیتابیس PostgreSQL بسازید:**

```sql
CREATE DATABASE zapas;
CREATE USER zapas_user WITH PASSWORD 'zapas_pass_2026';
GRANT ALL PRIVILEGES ON DATABASE zapas TO zapas_user;
```

**اجرای Backend:**

```bash
npm run start:dev
```

✅ Backend روی `http://localhost:3000` اجرا میشه

### 3. راه‌اندازی Frontend

**ترمینال جدید باز کنید:**

```bash
cd frontend
npm install
```

**فایل `.env` بسازید:**

```bash
cp .env.example .env
```

**اجرای Frontend:**

```bash
npm run dev
```

✅ Frontend روی `http://localhost:5173` اجرا میشه

### 4. تست کنید

1. مرورگر باز کنید: `http://localhost:5173`
2. ثبت‌نام کنید
3. چت رو تست کنید

---

## 🐳 روش دوم: Docker (توصیه‌شده برای Production)

### پیش‌نیاز

- Docker ([دانلود](https://www.docker.com/get-started))
- Docker Compose

### اجرا

```bash
# کپی فایل env
cp .env.example .env

# اجرا
docker-compose up -d

# لاگ‌ها رو ببینید
docker-compose logs -f
```

✅ سرویس‌ها:
- Frontend: `http://localhost`
- Backend API: `http://localhost:3000`
- PostgreSQL: `localhost:5432`
- Redis: `localhost:6379`

### توقف سرویس‌ها

```bash
docker-compose down
```

---

## 🌐 Deploy روی سرور (VPS ایرانی)

### مرحله ۱: آماده‌سازی سرور

```bash
# بروزرسانی سیستم
sudo apt update && sudo apt upgrade -y

# نصب Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# نصب Docker Compose
sudo apt install docker-compose -y
```

### مرحله ۲: کلون و اجرا

```bash
# کلون پروژه
git clone <your-repo>
cd zapas

# تنظیم env
cp .env.example .env
nano .env  # تنظیمات خودتون رو بنویسید

# اجرا
docker-compose up -d
```

### مرحله ۳: NGINX برای HTTPS

```nginx
server {
    listen 80;
    server_name your-domain.ir;

    location / {
        proxy_pass http://localhost:80;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 🔧 مشکلات متداول

### Backend اجرا نمیشه

```bash
# چک کنید PostgreSQL روشنه
sudo systemctl status postgresql

# چک کنید پورت ۳۰۰۰ آزاده
netstat -tulpn | grep 3000
```

### Frontend به Backend وصل نمیشه

`frontend/.env` رو چک کنید:

```env
VITE_API_URL=http://localhost:3000/api
VITE_WS_URL=http://localhost:3000
```

### WebSocket وصل نمیشه

CORS تو `backend/src/main.ts` رو چک کنید.

---

## 📱 PWA روی موبایل

1. مرورگر موبایل باز کنید
2. به آدرس سایت برید
3. منو → **Add to Home Screen**
4. حالا مثل اپ واقعی کار می‌کنه

---

## 🛠️ دستورات مفید

```bash
# Backend
cd backend
npm run start:dev    # Development
npm run build        # Build
npm run start:prod   # Production

# Frontend
cd frontend
npm run dev          # Development
npm run build        # Build برای Production
npm run preview      # پیش‌نمایش Build

# Docker
docker-compose up -d            # اجرا
docker-compose down             # توقف
docker-compose logs -f backend  # لاگ Backend
docker-compose restart          # ریستارت همه
```

---

## 💡 نکات

- برای Production حتماً `JWT_SECRET` رو تغییر بدید
- برای امنیت بیشتر از Firewall استفاده کنید
- لاگ‌ها رو چک کنید: `docker-compose logs -f`

---

**وصل شدی ✔️**
