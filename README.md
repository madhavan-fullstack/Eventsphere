# 🚀 EventSphere  
### Smart Role-Based College Event Management System

EventSphere is a web-based event management platform designed for colleges to centralize event communication between students and faculty.

It provides a structured, role-based dashboard where:
- Students can explore and register for events
- Faculty can create and manage events

---

## 🎯 Problem Statement

In many colleges:
- Event updates are scattered across WhatsApp groups
- Students miss important announcements
- Faculty struggle to track participation
- There is no centralized event dashboard

EventSphere solves this by creating a unified digital platform.

---

## 🏗️ Application Architecture

EventSphere follows a simple component-based architecture using React.


---

## 🧠 System Design

### 1️⃣ Role-Based Authentication (Frontend Simulation)
- User selects role (Student / Faculty)
- Based on role, dashboard renders dynamically
- Managed using React useState

### 2️⃣ Conditional Rendering
App renders different UI:
- Student Dashboard
- Faculty Dashboard

### 3️⃣ State Management
React Hooks:
- `useState()` for role management
- `useState()` for login state

---

## 👥 User Roles & Features

### 🎓 Student Dashboard
- View upcoming events
- Browse notifications
- Track registered events

### 👨‍🏫 Faculty Dashboard
- View created events
- Manage event listings
- Access event data

---

## ✨ Key Features

- 🔐 Role-Based Login
- 📊 Dynamic Dashboard
- 📅 Event Display Section
- 🔔 Notification Tab
- 🎨 Clean & Responsive UI
- ⚡ Fast Rendering (React SPA)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|----------|
| React.js   | Frontend Framework |
| CSS        | Styling |
| JavaScript | Logic & State Management |
| VS Code    | Development |

---

## ▶️ How to Run the Project

1. Install Node.js
2. Clone the repository

```bash
git clone <your-repo-link>
cd eventapp
npm install
npm start
