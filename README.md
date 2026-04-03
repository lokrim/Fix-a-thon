# Team Productivity Platform - Fixathon Edition

Welcome to the ultimate MERN Stack debugging challenge!

This is a **Team Productivity Platform** that features authentication, task management, workspaces, notifications, and an admin dashboard. However, the codebase is intentionally riddled with **50+ bugs, architectural flaws, security issues, and performance bottlenecks**.

Your goal is to identify, fix, and refactor the code to make it production-ready.

## Tech Stack
- MongoDB & Mongoose
- Express.js
- React.js (Vite)
- Node.js
- JWT Authentication

## Prerequisites
- Node.js installed
- MongoDB installed and running locally

## Environment Variables

You will need to create `.env` files.

### Backend `.env`
Create a file at `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/prod
JWT_SECRET=this-is-a-bad-secret
REACT_APP_API_URL=http://localhost:5000/api
NODE_ENV=production

```

### Frontend `.env`
Create a file at `frontend/.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_API_SECRET_KEY=123456
```

## Running the Application

### 1. Start the Backend
```bash
cd backend
npm install
npm run dev
```

### 2. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```

## Challenge Instructions
You might find issues ranging from small UI quirks all the way up to system-crashing backend security holes. Treat this like an audit of a struggling startup's MVP codebase. 

Good luck hunting!
