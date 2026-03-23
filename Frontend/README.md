# 🏋️ Gym Management Admin Panel (MERN Stack)

A full-featured **Gym Management System** built using the **MERN stack (MongoDB, Express, React, Node.js)** with **Role-Based Authentication (Admin & Manager)**.

---

# 🚀 Features

## 🔐 Authentication

- JWT आधारित login system
- Secure cookies
- Role-based access (Admin / Manager)

---

## 👑 Admin Access

- Full system control
- Manage users (create managers)
- CRUD operations on:
  - Members
  - Trainers
  - Plans
  - Payments
  - Attendance

---

## 🧑‍💼 Manager Access

- Limited control
- Can:
  - Add/Edit Members
  - Add Payments
  - Mark Attendance
- Cannot:
  - Manage plans
  - Delete critical data
  - Access user roles

---

# 📊 Modules

## 📈 Dashboard

- Total Members
- Total Trainers
- Total Revenue
- Daily Attendance

---

## 👥 Members

- Add Member
- View Members
- Delete Member
- Assign Plan

---

## 🏋️ Trainers

- Add Trainer
- View Trainers
- Delete Trainer

---

## 📦 Plans

- Create Plans (Admin only)
- Pricing & duration

---

## 💰 Payments

- Add payments
- Track revenue
- Member-wise records

---

## 📅 Attendance

- Mark daily attendance
- Track presence

---

# 🛠️ Tech Stack

## Frontend

- React (Vite)
- Tailwind CSS
- Axios
- React Router

## Backend

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- Cookie-based auth

---

# 📁 Project Structure

## Backend

backend/
│── config/
│── models/
│── routes/
│── controllers/
│── middleware/
│── server.js

---

## Frontend

src/
│── api/
│── components/
│── pages/
│── layouts/
│── routes/
│── context/
│── App.jsx

---

# ⚙️ Installation

## 1️⃣ Clone Repository

```bash
git clone <your-repo-link>
cd gym-admin-panel
2️⃣ Backend Setup
cd backend
npm install

Create .env file:

PORT=5050
MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret

Run server:

npm run dev
3️⃣ Frontend Setup
cd frontend
npm install
npm run dev
🔐 Role-Based Access
Feature	Admin	Manager
Dashboard	✅	✅
Members	CRUD	Add/Edit
Trainers	CRUD	Limited
Plans	CRUD	View Only
Payments	CRUD	Add/View
Attendance	Full	Full
User Control	✅	❌
📌 API Endpoints
Auth
POST /api/auth/register
POST /api/auth/login
GET /api/auth/profile
Members
GET /api/members
POST /api/members
DELETE /api/members/:id
Trainers
GET /api/trainers
POST /api/trainers
Plans
GET /api/plans
POST /api/plans
Payments
GET /api/payments
POST /api/payments
Attendance
GET /api/attendance
POST /api/attendance
Dashboard
GET /api/dashboard
```
