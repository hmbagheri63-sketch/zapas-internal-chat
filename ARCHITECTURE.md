# 🏗️ معماری فنی ZAPAS

## نمای کلی (Architecture Overview)

```
┌─────────────────────────────────────────────────────┐
│                    CLIENT (PWA)                     │
│   Vue 3 + Vite + Tailwind + Socket.io Client      │
└─────────────────┬───────────────────────────────────┘
                  │
        ┌─────────▼──────────┐
        │   NGINX (Reverse   │
        │      Proxy)        │
        └─────────┬──────────┘
                  │
        ┌─────────▼──────────┐
        │  Backend (NestJS)  │
        │  - REST API        │
        │  - WebSocket       │
        │  - JWT Auth        │
        └─────┬──────┬───────┘
              │      │
     ┌────────▼──┐ ┌─▼────────┐
     │PostgreSQL│ │  Redis    │
     │(Messages)│ │(Sessions) │
     └──────────┘ └───────────┘
```

---

## 🎨 Frontend Architecture

### Tech Stack
- **Framework:** Vue 3 (Composition API)
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **State:** Pinia
- **Routing:** Vue Router
- **HTTP:** Axios
- **WebSocket:** Socket.io Client
- **PWA:** vite-plugin-pwa

### Folder Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── assets/          # Images, fonts
│   ├── components/      # Reusable components
│   ├── views/           # Pages
│   │   ├── Login.vue
│   │   ├── Home.vue
│   │   └── Chat.vue
│   ├── stores/          # Pinia stores
│   │   ├── auth.js
│   │   └── chat.js
│   ├── services/        # API & Socket
│   │   ├── api.js
│   │   └── socket.js
│   ├── router/          # Vue Router
│   │   └── index.js
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

### State Management (Pinia)

**Auth Store:**
- `user` - اطلاعات کاربر فعلی
- `token` - JWT Token
- `login()` - ورود
- `register()` - ثبت‌نام
- `logout()` - خروج

**Chat Store:**
- `messages` - لیست پیام‌ها
- `conversations` - مکالمات
- `sendMessage()` - ارسال پیام
- `onNewMessage()` - دریافت پیام جدید

---

## 🧠 Backend Architecture

### Tech Stack
- **Framework:** NestJS
- **ORM:** TypeORM
- **Database:** PostgreSQL
- **Cache:** Redis
- **Auth:** JWT + Passport
- **WebSocket:** Socket.io
- **Validation:** class-validator

### Folder Structure

```
backend/
├── src/
│   ├── auth/              # Authentication
│   │   ├── auth.module.ts
│   │   ├── auth.service.ts
│   │   ├── auth.controller.ts
│   │   ├── jwt.strategy.ts
│   │   └── local.strategy.ts
│   ├── users/             # Users management
│   │   ├── users.module.ts
│   │   ├── users.service.ts
│   │   ├── users.controller.ts
│   │   └── user.entity.ts
│   ├── messages/          # Messages
│   │   ├── messages.module.ts
│   │   ├── messages.service.ts
│   │   ├── messages.controller.ts
│   │   └── message.entity.ts
│   ├── groups/            # Groups
│   │   ├── groups.module.ts
│   │   ├── groups.service.ts
│   │   ├── groups.controller.ts
│   │   └── group.entity.ts
│   ├── chat/              # WebSocket Gateway
│   │   ├── chat.module.ts
│   │   └── chat.gateway.ts
│   ├── app.module.ts
│   └── main.ts
├── Dockerfile
└── package.json
```

---

## 💾 Database Schema

### Users Table

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  display_name VARCHAR(100) NOT NULL,
  avatar VARCHAR(255),
  bio TEXT,
  status VARCHAR(20) DEFAULT 'offline',
  last_seen TIMESTAMP,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Messages Table

```sql
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content TEXT NOT NULL,
  type VARCHAR(20) DEFAULT 'text',
  sender_id UUID REFERENCES users(id),
  recipient_id UUID REFERENCES users(id),
  group_id UUID REFERENCES groups(id),
  file_url VARCHAR(255),
  is_pinned BOOLEAN DEFAULT false,
  is_deleted BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Groups Table

```sql
CREATE TABLE groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  description TEXT,
  avatar VARCHAR(255),
  creator_id UUID REFERENCES users(id),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Group Members (Many-to-Many)

```sql
CREATE TABLE group_members (
  group_id UUID REFERENCES groups(id),
  user_id UUID REFERENCES users(id),
  joined_at TIMESTAMP DEFAULT NOW(),
  PRIMARY KEY (group_id, user_id)
);
```

---

## 🔌 WebSocket Flow

### Connection

```
Client                          Server
  │                               │
  ├──── connect(userId) ────────►│
  │                               ├─► Store userId → socketId
  │                               ├─► Update status: online
  │                               ├─► Broadcast: user:status
  │◄──── connected ──────────────┤
```

### Send Message (1-to-1)

```
Client A                  Server                  Client B
  │                         │                         │
  ├─ message:send ─────────►│                         │
  │                         ├─► Save to DB            │
  │                         ├─────── message:new ────►│
  │◄─── message:new ────────┤                         │
```

### Group Message

```
Client                    Server                  Group Members
  │                         │                         │
  ├─ message:send ─────────►│                         │
  │   (groupId)             ├─► Save to DB            │
  │                         ├─► Broadcast to room     │
  │                         ├───── message:new ──────►│
  │◄──── message:new ───────┤                         │
```

---

## 🔐 Security

### JWT Authentication

1. کاربر لاگین می‌کنه
2. سرور JWT Token صادر می‌کنه (۷ روز اعتبار)
3. Client توکن رو در `localStorage` ذخیره می‌کنه
4. هر درخواست با `Authorization: Bearer <token>` ارسال میشه
5. سرور توکن رو validate می‌کنه

### Password Hashing

```javascript
import * as bcrypt from 'bcrypt';

// Hash
const hash = await bcrypt.hash(password, 10);

// Verify
const isValid = await bcrypt.compare(password, hash);
```

### Rate Limiting

- ۱۰۰ درخواست / دقیقه برای API
- ۵۰ پیام / دقیقه برای چت

---

## 📊 Performance Optimizations

### Frontend

- **Lazy Loading:** Routes با `() => import()`
- **PWA Caching:** Static assets cache میشن
- **Virtual Scroll:** برای لیست بلند پیام‌ها
- **Debounce:** برای typing indicator

### Backend

- **Redis Caching:** برای session ها و online status
- **Database Indexing:** روی `senderId`, `recipientId`, `createdAt`
- **Connection Pooling:** PostgreSQL pool
- **Message Pagination:** ۵۰ پیام در هر صفحه

### Database Indexes

```sql
CREATE INDEX idx_messages_sender ON messages(sender_id);
CREATE INDEX idx_messages_recipient ON messages(recipient_id);
CREATE INDEX idx_messages_group ON messages(group_id);
CREATE INDEX idx_messages_created ON messages(created_at);
```

---

## 🚀 Deployment Architecture

### Production Setup

```
Internet
   │
   ▼
[NGINX] ───► SSL/TLS
   │
   ├──► Frontend (Static Files)
   │
   └──► Backend API + WebSocket
         │
         ├──► PostgreSQL (Persistent)
         │
         └──► Redis (Cache)
```

### Docker Compose Services

- `postgres` - Database
- `redis` - Cache
- `backend` - NestJS API
- `frontend` - Nginx serving Vue build

---

## 🔄 Data Flow Examples

### User Login Flow

1. User وارد username/password می‌کنه
2. Frontend → `POST /api/auth/login`
3. Backend توکن JWT برمی‌گردونه
4. Frontend توکن رو ذخیره می‌کنه
5. Frontend WebSocket رو با userId وصل می‌کنه
6. Backend status رو `online` می‌کنه
7. همه clients از online شدن مطلع میشن

### Real-time Message Flow

1. User A پیام می‌نویسه
2. Frontend → `socket.emit('message:send', data)`
3. Backend پیام رو در DB ذخیره می‌کنه
4. Backend پیام رو به User B ارسال می‌کنه: `socket.to(recipientSocketId).emit('message:new', message)`
5. User B پیام رو دریافت می‌کنه

---

## 📱 PWA Features

- ✅ نصب روی صفحه اصلی موبایل
- ✅ کار آفلاین (با محدودیت)
- ✅ Push Notifications (آینده)
- ✅ Background Sync (آینده)

---

**کارت راه افتاد ✔️**
