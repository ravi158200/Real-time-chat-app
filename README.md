# Nexus Chat - Real-time Messaging Platform

A premium, full-stack real-time chat application built with React, Node.js, Mongoose, and Socket.io.

## ✨ Features
- **Real-time Messaging**: Instant communication powered by Socket.io.
- **Message History**: Persistent messages stored in MongoDB and loaded on entry.
- **Full Auth System**: Secure JWT-based authentication with bcrypt hashing.
- **Modern UI**: Glossmorphic design with smooth Framer Motion animations.
- **Universal Themes**: High-contrast, accessibility-aware Light and Dark modes.
- **Dynamic Avatars**: Automatic avatar generation for every new user.

## 🚀 Setup & Installation

### 1. Backend Setup
```bash
cd backend
npm install
npm run dev
```
*Runs on [http://localhost:5001](http://localhost:5001)*

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*Runs on [http://localhost:5173](http://localhost:5173)*

## 📂 Architecture
- `backend/models/Message.js`: Stores chat content and sender metadata.
- `frontend/src/pages/Chat.jsx`: Main interface with real-time socket listeners.
- `frontend/src/index.css`: Centralized design tokens and theme variables.
