# Blogging App 📝

A full-stack Blogging Platform where **Admin can create and manage blogs**, and **Users can read blogs**.  
This project is built using the **MERN stack** with proper authentication and role-based access.

---

## 🚀 Features

### 👨‍💼 Admin Features
- Admin Login (fixed admin user)
- Create new blog posts
- Manage all blogs from admin panel
- Protected admin routes
- Add New Category

### 👤 User Features
- View all published blogs
- Read single blog details
- Responsive UI for desktop and mobile

---

## 🔐 Admin Authentication

- Admin login page is available at: http:/localhost5173/admin/login
- Admin routes are protected using **JWT authentication**
- Only authenticated admin can access blog management features

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/Devpatel224/Bloggin-App.git
cd Bloggin-App

cd server
npm install
nodemon

Create a .env file in server folder:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key


