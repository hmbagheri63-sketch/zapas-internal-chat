# 📖 مستندات API - ZAPAS

Base URL: `http://localhost:3000/api`

---

## 🔐 Authentication

### ثبت‌نام

```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "ali_hosseini",
  "password": "123456",
  "displayName": "علی حسینی"
}
```

**Response:**

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid",
    "username": "ali_hosseini",
    "displayName": "علی حسینی",
    "status": "offline"
  }
}
```

### ورود

```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "ali_hosseini",
  "password": "123456"
}
```

**Response:** مثل ثبت‌نام

---

## 👤 Users

### اطلاعات کاربر فعلی

```http
GET /api/users/me
Authorization: Bearer <token>
```

### لیست همه کاربران

```http
GET /api/users
Authorization: Bearer <token>
```

**Response:**

```json
[
  {
    "id": "uuid",
    "username": "ali_hosseini",
    "displayName": "علی حسینی",
    "status": "online",
    "lastSeen": "2026-01-13T10:30:00Z"
  }
]
```

---

## 💬 Messages

### دریافت مکالمه با یک کاربر

```http
GET /api/messages/conversation/:userId
Authorization: Bearer <token>
```

**Response:**

```json
[
  {
    "id": "uuid",
    "content": "سلام، چطوری؟",
    "type": "text",
    "senderId": "uuid",
    "recipientId": "uuid",
    "createdAt": "2026-01-13T10:30:00Z"
  }
]
```

### دریافت پیام‌های گروه

```http
GET /api/messages/group/:groupId
Authorization: Bearer <token>
```

### جستجوی پیام

```http
GET /api/messages/search?q=سلام
Authorization: Bearer <token>
```

---

## 👥 Groups

### ساخت گروه

```http
POST /api/groups
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "تیم توسعه",
  "description": "گروه تیم برنامه‌نویسی"
}
```

### گروه‌های من

```http
GET /api/groups/my
Authorization: Bearer <token>
```

---

## 🔌 WebSocket Events

### اتصال

```javascript
import { io } from 'socket.io-client'

const socket = io('http://localhost:3000', {
  query: { userId: 'your-user-id' }
})
```

### ارسال پیام

```javascript
socket.emit('message:send', {
  content: 'سلام',
  recipientId: 'recipient-uuid',  // برای چت ۱ به ۱
  type: 'text'
})
```

### ارسال پیام گروهی

```javascript
socket.emit('message:send', {
  content: 'سلام گروه',
  groupId: 'group-uuid',
  type: 'text'
})
```

### دریافت پیام جدید

```javascript
socket.on('message:new', (message) => {
  console.log('پیام جدید:', message)
})
```

### وضعیت کاربران

```javascript
socket.on('user:status', (data) => {
  console.log(`کاربر ${data.userId} الان ${data.status}`)
})
```

### در حال تایپ

```javascript
// ارسال
socket.emit('message:typing', {
  recipientId: 'recipient-uuid'
})

// دریافت
socket.on('user:typing', (data) => {
  console.log(`${data.userId} در حال تایپ...`)
})
```

### پیوستن به گروه

```javascript
socket.emit('group:join', {
  groupId: 'group-uuid'
})
```

### خروج از گروه

```javascript
socket.emit('group:leave', {
  groupId: 'group-uuid'
})
```

---

## 🔒 Authentication در Headers

همه درخواست‌ها (به جز `/auth/*`) نیاز به توکن دارن:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## ❌ Error Responses

```json
{
  "statusCode": 401,
  "message": "کاربر یا رمز اشتباهه",
  "error": "Unauthorized"
}
```

**کدهای خطا:**

- `400` - درخواست اشتباه
- `401` - احراز هویت نشده
- `404` - پیدا نشد
- `500` - خطای سرور

---

## 📊 Rate Limiting

- حداکثر ۱۰۰ درخواست در دقیقه
- حداکثر ۵۰ پیام در دقیقه

---

## 🧪 تست با cURL

### ثبت‌نام

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "test_user",
    "password": "123456",
    "displayName": "کاربر تست"
  }'
```

### دریافت لیست کاربران

```bash
curl http://localhost:3000/api/users \
  -H "Authorization: Bearer YOUR_TOKEN"
```

---

**پیامت رفت ✔️**
