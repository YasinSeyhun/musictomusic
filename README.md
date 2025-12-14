# 🎵 Music Transfer App

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![React](https://img.shields.io/badge/Frontend-React-blue.svg)
![Node.js](https://img.shields.io/badge/Backend-Node.js-green.svg)
![Docker](https://img.shields.io/badge/Deploy-Docker-2496ED.svg)

A modern, secure web application to seamlessly transfer your music playlists between **Spotify**, **YouTube Music**, **Apple Music**, **SoundCloud**, and **Deezer**.

---

## 📑 Table of Contents
- [Features](#-features)
- [How It Works](#-how-it-works)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Docker Setup (Recommended)](#option-1-using-docker-recommended)
  - [Manual Setup](#option-2-manual-setup)
- [Troubleshooting](#-troubleshooting)
- [Security & Privacy](#-security--privacy)
- [License](#-license)

---

## ✨ Features

- **Modern UI**: Beautiful, responsive interface built with React and TailwindCSS.
- **Secure**: Privacy-first architecture. API keys are stored **locally** in your browser.
- **Cross-Platform**: Supports major streaming platforms.
- **Real-time Progress**: Visual transfer progress with success/failure stats.
- **Dockerized**: One-command deployment with Docker Compose.

---

## 🛠 How It Works

This application acts as a bridge between your music services. 
1. **Connect Spotify**: Authenticate to fetch your existing playlists.
2. **Select Playlists**: Choose which playlists or liked songs to transfer.
3. **Choose Destination**: Connect to the destination service (e.g., YouTube Music).
4. **Transfer**: The app searches for each song on the destination platform and adds it to a new playlist.

---

## 📂 Project Structure

```bash
.
├── backend/                # Express.js API Server
│   ├── config/             # Configuration
│   ├── controllers/        # Platform-specific logic
│   ├── routes/             # API Endpoints
│   └── app.js              # Entry point
├── frontend/               # React Application
│   ├── src/
│   │   ├── components/     # UI Components
│   │   ├── services/       # API Service Functions
│   │   └── App.js          # Main Component
└── docker-compose.yml      # Docker Orchestration
```

---

## 🚀 Getting Started

### Prerequisites
- **Docker Desktop** (Recommended)
- OR **Node.js** (v18+) & **npm**

### Option 1: Using Docker (Recommended)
This is the easiest way to run the application.

1. **Clone the repository** (if you haven't already).
2. **Start the services**:
   ```bash
   docker-compose up --build
   ```
3. **Access the App**:
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - Backend: [http://localhost:3001](http://localhost:3001)

### Option 2: Manual Setup

#### Backend
```bash
cd backend
npm install
npm start
# Server runs on http://localhost:3001
```

#### Frontend
```bash
cd frontend
npm install
npm start
# App runs on http://localhost:3000
```

---

## 🔧 Troubleshooting

| Issue | Possible Solution |
|-------|-------------------|
| **Invalid Redirect URI** | Ensure your Spotify/Google app settings have `http://localhost:3000/callback` added as a Redirect URI. |
| **Network Error / CORS** | Make sure the Backend is running on port `3001` and the Frontend can reach it. |
| **Quota Exceeded** | YouTube API has daily quotas. If you hit limits, try again the next day or request a quota increase. |
| **"SkipCount" Error** | Resolved in latest update (v1.1). Ensure you've pulled the latest changes. |

---

## 🔒 Security & Privacy

We take your privacy seriously.
- **Client-Side Storage**: Your API credentials (Client IDs/Secrets) are stored in `localStorage` on your own device.
- **No Database**: We do not save your keys or playlist data to any external database.
- **Direct Transfer**: Transfers happen directly through authenticated API calls initiated by you.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
