# ZAPAS | زاپاس
> ارتباط داخلی، بدون ادا

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Status](https://img.shields.io/badge/status-MVP-orange.svg)

## 🎯 چیه؟

**zapas** یه چت داخلی زاپاس برای سازمانه.  
نه شبکه اجتماعی، نه پیام‌رسان عمومی، نه جایگزین تلگرام.

> «وقتی هیچی نیست، zapas هست.»

---

## 🧩 فلسفه

zapas قرار نیست خفن‌ترین چت دنیا باشه؛  
قراره وقتی کار گیره، کارو راه بندازه.

---

## ⚙️ معماری

```
zapas/
├── backend/          # NestJS + WebSocket
├── frontend/         # Vue 3 + PWA
├── database/         # PostgreSQL Schema
└── docker/           # Docker Compose
```

### تکنولوژی‌ها

**Frontend:**
- Vue 3 + Vite
- Tailwind CSS
- PWA (Progressive Web App)
- Socket.io Client

**Backend:**
- Node.js + NestJS
- Socket.io (WebSocket)
- JWT Authentication
- TypeORM

**Database:**
- PostgreSQL (اصلی)
- Redis (cache & online status)

**Deploy:**
- Docker + Docker Compose
- VPS ایرانی
- NGINX

---

## 🚀 امکانات (MVP)

✅ چت ۱ به ۱  
✅ گروه‌های سازمانی  
✅ ارسال متن + ایموجی  
✅ وضعیت آنلاین/آفلاین  
✅ PWA (نصب روی موبایل)  
✅ اعلان‌های داخلی  
✅ جستجوی پیام  
✅ پین پیام مهم  

---

## 📦 نصب و راه‌اندازی

### پیش‌نیاز
- Node.js 18+
- PostgreSQL 14+
- Redis
- Docker (اختیاری)

### راه‌اندازی سریع

```bash
# Backend
cd backend
npm install
npm run start:dev

# Frontend
cd frontend
npm install
npm run dev
```

### Docker (توصیه‌شده)

```bash
docker-compose up -d
```

---

## 🎨 UI/UX

- ساده و خونسرد
- تم روشن/تیره
- بدون شلوغی
- رنگ‌های خنثی (خاکستری، سبز تیره)

**لحن پیام‌ها:**
- «وصل شدی ✔️»
- «پیامت رفت»
- «فعلاً کسی آنلاین نیست»
- «اگه کار گیر کرد، زاپاس هست»

---

## 🔐 امنیت

- HTTPS
- JWT Token
- Rate Limiting
- لاگ فعالیت
- عدم ذخیره دائمی فایل‌ها
- فقط IP داخلی

---

## 📊 ظرفیت

- تا ۱۰۰۰ کاربر همزمان
- ۳۰ روز آرشیو پیام
- حالت کم‌مصرف

---

## 🛠️ توسعه

```bash
# Backend tests
cd backend
npm run test

# Frontend build
cd frontend
npm run build
```

---

## 📝 مجوز

Internal Use Only - سازمانی

---

## 💬 پشتیبانی

این یه ابزار زاپاسه، نه شاهکار.  
ولی کار رو راه می‌ندازه.

**zapas | همیشه یه راه هست**
