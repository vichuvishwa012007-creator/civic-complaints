# 🏛️ CivicDesk — Online Complaint Registration & Management System

A professional full-stack web application for citizens to report and track urban civic issues.

---

## 🚀 QUICK START (Run on Your Computer)

### Step 1 — Install Node.js
Download from: https://nodejs.org (choose LTS version)

### Step 2 — Open terminal/Git Bash inside the project folder

```bash
cd civic-complaints
cd backend
npm install
```

### Step 3 — Start the server

```bash
node server.js
```

### Step 4 — Open your browser
Go to: **http://localhost:5000**

---

## 🔐 Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@civic.com | admin123 |
| Citizen | john@example.com | john123 |

---

## 🌐 DEPLOY ON RENDER (Free — Step by Step)

### Step 1 — Push to GitHub

```bash
# Inside project root folder (civic-complaints/)
git init
git add .
git commit -m "Initial commit - CivicDesk"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

### Step 2 — Deploy on Render

1. Go to https://render.com and sign up (free)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub account → select your repo
4. Fill in these settings:
   - **Name**: civic-complaints (or any name)
   - **Root Directory**: (leave empty)
   - **Runtime**: Node
   - **Build Command**: `cd backend && npm install`
   - **Start Command**: `node backend/server.js`
   - **Instance Type**: Free
5. Click **"Create Web Service"**
6. Wait ~3 minutes for deployment
7. Your app is live at: `https://your-app-name.onrender.com`

---

## 📁 Project Structure

```
civic-complaints/
├── backend/
│   ├── server.js          ← Main server
│   ├── package.json       ← Dependencies
│   ├── routes/
│   │   ├── auth.js        ← Login/Register APIs
│   │   └── complaints.js  ← Complaint CRUD APIs
│   ├── models/
│   │   └── store.js       ← In-memory data store
│   └── middleware/
│       └── auth.js        ← JWT authentication
├── frontend/
│   └── public/
│       └── index.html     ← Complete frontend UI
├── package.json           ← Root config for Render
├── .gitignore
└── README.md
```

---

## ✨ Features

- **Citizen Portal**: Register, login, submit and track complaints
- **Admin Dashboard**: Manage all complaints, update statuses, delete
- **Categories**: Street Lights, Water Supply, Drainage, Roads, Garbage, Parks
- **Priority Levels**: Low, Medium, High, Critical
- **Status Tracking**: Pending → In Progress → Resolved/Rejected
- **Activity Timeline**: Full audit trail for each complaint
- **No Database Needed**: Uses in-memory storage (perfect for free hosting)

---

## 🔑 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| GET | /api/complaints | Get complaints |
| POST | /api/complaints | Submit complaint |
| PATCH | /api/complaints/:id/status | Update status (admin) |
| DELETE | /api/complaints/:id | Delete (admin) |
