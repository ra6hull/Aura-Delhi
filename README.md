# 🏨 Aura Delhi — Hotel Management System

<div align="center">

![Aura Delhi](https://img.shields.io/badge/Aura%20Delhi-Hotel%20Management-gold?style=for-the-badge&logo=hotel&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)

> A full-stack hotel management web application for **Aura Delhi** — featuring room bookings, restaurant reservations, event management, guest feedback, and real-time communication.

</div>

---

## ✨ Features

- 🔐 **Authentication** — Secure login & registration with Supabase Auth + email alerts
- 🛏️ **Room Booking** — Browse, book rooms with check-in/check-out scheduling & availability checks
- 🍽️ **Restaurant** — View restaurant menu and make dining reservations
- 🎉 **Events** — Explore and book hotel events & banquet services
- 💬 **Guest Feedback** — Submit reviews, queries, and ratings stored in Supabase
- 📧 **Email Notifications** — Auto-emails to guests and admin on bookings, registrations & feedback
- ⚡ **Real-time** — Socket.io powered live availability updates

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React 18 + TypeScript | UI Framework |
| Vite | Build Tool |
| Tailwind CSS | Styling |
| React Router DOM | Client-side Routing |

### Backend
| Technology | Purpose |
|---|---|
| Node.js + Express | REST API Server |
| TypeScript | Type Safety |
| Socket.io | Real-time Communication |
| Nodemailer | Email Notifications |
| Supabase | Database + Auth |

---

## 📁 Project Structure

```
Aura-Delhi/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   └── FeedbackSection.tsx
│   │   ├── pages/
│   │   │   ├── Home.tsx
│   │   │   ├── Rooms.tsx
│   │   │   ├── Restaurant.tsx
│   │   │   ├── Events.tsx
│   │   │   └── Auth.tsx
│   │   ├── App.tsx
│   │   └── index.css
│   └── package.json
│
├── server/                  # Express + TypeScript backend
│   ├── src/
│   │   ├── config/
│   │   │   └── supabase.ts
│   │   ├── utils/
│   │   │   └── mailer.ts
│   │   └── index.ts
│   └── package.json
│
├── package.json             # Root workspace (concurrently)
└── .gitignore
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js `v18+`
- npm `v9+`
- A [Supabase](https://supabase.com) account

### 1. Clone the Repository

```bash
git clone https://github.com/ra6hull/Aura-Delhi.git
cd Aura-Delhi
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install client dependencies
npm install --prefix client

# Install server dependencies
npm install --prefix server
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server/` directory:

```env
# Supabase
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key

# Email (Nodemailer / Gmail)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password
ADMIN_EMAIL=admin@yourdomain.com

# Server
PORT=5001
```

> ⚠️ Never commit your `.env` file. It is already excluded via `.gitignore`.

### 4. Set Up Supabase Tables

Run the following SQL in your **Supabase SQL Editor**:

```sql
-- Bookings table
create table bookings (
  id uuid default gen_random_uuid() primary key,
  item_name text,
  price numeric,
  booking_date text,
  checkout_date text,
  user_email text,
  created_at timestamp default now()
);

-- Feedback table
create table feedback (
  id uuid default gen_random_uuid() primary key,
  user_name text,
  user_email text,
  message text,
  type text,
  rating numeric default 0,
  created_at timestamp default now()
);
```

### 5. Run the Development Server

```bash
npm run dev
```

This starts both frontend and backend concurrently:
- 🌐 **Client** → `http://localhost:5173`
- 🔌 **Server** → `http://localhost:5001`

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Login with email & password |
| `POST` | `/api/bookings` | Create a new room/service booking |
| `POST` | `/api/feedback` | Submit guest feedback or query |

---

## 📸 Pages Overview

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with hotel highlights |
| Rooms | `/rooms` | Browse & book available rooms |
| Restaurant | `/restaurant` | Dining menu & reservations |
| Events | `/events` | Events & banquet bookings |
| Auth | `/auth` | Login & Registration |

---

## 👤 Author

**Abhinav** — [@ra6hull](https://github.com/ra6hull)

---

## 📄 License

This project is open source and available under the [ISC License](LICENSE).
