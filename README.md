# 🤖 AI-Powered Student Assistant (MERN + AI Integration)

## 📌 Overview
This project is a MERN stack web application that integrates an AI model API.
Users can input a question, select a task mode, and receive an AI-generated response.

## 🚀 Features
- Text input area
- Task mode dropdown
- AI response display
- Loading indicator
- Structured prompt engineering
- Secure API key handling

## 🛠 Tech Stack
Frontend: React, Axios
Backend: Node.js, Express, Axios, Dotenv, CORS
AI API: OpenAI Chat Completion API

## 📂 Project Structure

AI-Student-Assistant-MERN/
│
├── client/
│   ├── App.js
│   ├── package.json
│
├── server/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│
└── README.md

## ⚙️ Setup Instructions

### Backend
cd server
npm install
Create a .env file and add your API key:
OPENAI_API_KEY=your_actual_api_key
npm start

### Frontend
cd client
npm install
npm start

App runs at:
http://localhost:3000

## 🔐 Security
- API keys are stored in environment variables
- .env file is not committed
