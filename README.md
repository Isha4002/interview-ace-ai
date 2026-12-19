# 🚀 InterviewAce AI
### Your Personal AI-Powered Interview Preparation Platform

<p align="center">
  <b>Prepare Smarter. Practice Better. Crack Your Dream Job.</b>
</p>

<p align="center">
  <a href="https://interview-ace-ai1.vercel.app/">Live Demo</a> •
  <a href="https://github.com/Isha4002/interview-ace-ai">GitHub Repository</a>
</p>

---

## 📌 Overview

**InterviewAce AI** is a full-stack, AI-powered interview preparation platform designed to help students and job seekers prepare for technical interviews through an integrated learning experience.

The platform brings together AI-powered interview preparation, Data Structures and Algorithms (DSA) practice, technical quizzes, and AI-based resume analysis.

It combines modern frontend technologies, RESTful backend services, MongoDB, Google's Gemini AI, and an online code execution service to provide an interactive interview preparation environment.

## ✨ Key Features

### 🤖 1. AI-Powered Interview Preparation
- Generate interview questions using Google Gemini AI.
- Practice technical interview topics.
- Get AI-assisted preparation and guidance.
- Improve technical knowledge and interview confidence.

### 💻 2. DSA Practice & Online Code Editor
- Practice curated Data Structures and Algorithms problems.
- Browse coding questions and their difficulty levels.
- Integrated **Monaco Editor** for writing code.
- Supports Java, Python, C++, and JavaScript.
- Execute code using the Judge0 API.
- Provide custom input and view execution output.
- Submit solutions and view test-case results.
- Track solved problems and coding progress.

### 📝 3. Technical Quiz Module
- Attempt topic-based technical quizzes.
- Test knowledge of computer science concepts.
- Track quiz performance.
- Review results to identify improvement areas.

### 📄 4. AI Resume Analyzer
- Analyze resumes with AI assistance.
- Receive suggestions for improving resume content.
- Identify weak sections and improvement opportunities.
- Improve resume presentation for job applications.

### 📊 5. User Dashboard
- Centralized preparation dashboard.
- Access different interview preparation modules.
- Track learning and DSA progress.
- Monitor preparation activities.

### 🔐 6. Authentication & Security
- User registration and login.
- JWT-based authentication.
- Protected application routes.
- Secure password handling through backend authentication logic.

---

## 🛠️ Complete Technology Stack

### Frontend Development

| Technology | Purpose |
|---|---|
| React.js | Component-based user interface |
| JavaScript (ES6+) | Frontend application logic |
| Vite | Development server and build tool |
| Tailwind CSS | Responsive UI styling |
| React Router DOM | Client-side navigation and routing |
| Axios | HTTP requests and API integration |
| Monaco Editor | Interactive coding environment |
| Recharts | Data visualization and charts |
| React Icons | Icons and interface elements |
| HTML5 | Application structure |
| CSS3 | Custom styling |

### Backend Development

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework and REST APIs |
| JavaScript | Backend application logic |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object data modeling |
| JSON Web Token (JWT) | Authentication and authorization |
| dotenv | Environment variable management |
| CORS | Cross-origin resource sharing |
| REST API | Frontend-backend communication |

### Artificial Intelligence & External APIs

| Technology | Purpose |
|---|---|
| Google Gemini API | AI-powered interview and resume features |
| `@google/generative-ai` | Gemini API integration for Node.js |
| Judge0 API | Online code compilation and execution |

### Development Tools & Deployment

| Technology | Purpose |
|---|---|
| Git | Version control |
| GitHub | Source code management |
| Visual Studio Code | Development environment |
| npm | Package management |
| Vercel | Frontend hosting and deployment |
| Render | Backend hosting and deployment |
| MongoDB Atlas | Cloud database hosting |

---

## 🏗️ System Architecture

InterviewAce AI follows a full-stack client-server architecture.

```text
              USER
                |
                v
       REACT + VITE FRONTEND
                |
       React Router / Axios
                |
                v
        EXPRESS REST API
                |
       +--------+---------+
       |        |         |
       v        v         v
   MongoDB   Gemini API  Judge0 API
       |        |         |
       v        v         v
   User Data  AI Output  Code Execution
       |        |         |
       +--------+---------+
                |
                v
        RESPONSE TO FRONTEND
                |
                v
          USER DASHBOARD
```

### How It Works

1. Users interact with the React frontend.
2. Axios sends requests to the Express backend.
3. JWT authentication protects authorized API endpoints.
4. Mongoose communicates with MongoDB to manage application data.
5. Gemini generates AI-powered content for supported features.
6. Judge0 handles coding execution requests.
7. The backend returns results to the frontend for display.

---

## 📂 Project Structure

```text
InterviewAce-AI/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   │
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── public/
│
├── src/
│   ├── api/
│   │   └── api.js
│   │
│   ├── components/
│   │
│   ├── data/
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Practice.jsx
│   │   ├── ProblemDetails.jsx
│   │   ├── QuizAttempt.jsx
│   │   └── ...
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── ...
│
├── .env.example
├── package.json
├── package-lock.json
├── vercel.json
└── README.md
```

---

## ⚙️ Getting Started

Follow these steps to run InterviewAce AI locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- MongoDB Atlas account or a local MongoDB instance
- Google Gemini API key
- Judge0 API credentials, if required by your backend configuration

### 1. Clone the Repository

```bash
git clone https://github.com/Isha4002/interview-ace-ai.git

cd interview-ace-ai
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend

npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Create a `.env` file in the project root for the frontend:

```env
VITE_API_URL=http://localhost:5000/api
```

Add any additional credentials required by your configured Judge0 integration.

**Important:** Never commit actual API keys, database credentials, or secret values to GitHub.

### 5. Start the Backend Server

From the backend directory:

```bash
npm start
```

The backend will run at:

```text
http://localhost:5000
```

### 6. Start the Frontend Server

Open another terminal in the project root:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

---

## 🌐 Deployment

The application is deployed using separate frontend and backend hosting services.

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

### Live Application

**Frontend:** https://interview-ace-ai1.vercel.app/

**Backend:** https://interview-ace-ai-backend-94kb.onrender.com/

### Frontend Environment Variable

Configure this variable in Vercel:

```env
VITE_API_URL=https://interview-ace-ai-backend-94kb.onrender.com/api
```

Configure the backend environment variables in Render.

---

## 🔑 Important Technical Implementations

- **Component-Based Architecture:** Reusable React components for maintainable frontend development.
- **RESTful API Integration:** Communication between frontend and backend using Axios and Express.
- **JWT Authentication:** Token-based authentication for protected routes.
- **Database Modeling:** MongoDB schemas managed through Mongoose.
- **AI Integration:** Google Gemini API for intelligent content generation.
- **Online Code Execution:** Judge0 API integration for running programming solutions.
- **Dynamic Code Editor:** Monaco Editor with multiple programming language support.
- **Deployment:** Separate production deployments for frontend and backend.

---

## 🔮 Future Enhancements

- Personalized AI-generated mock interview sessions.
- More company-specific coding questions.
- Detailed DSA performance analytics.
- Advanced resume scoring and ATS optimization.
- Personalized learning recommendations.
- Interview performance tracking and reports.

---

## 👩‍💻 Author

**Isha Pal**

B.Tech – Information Technology

- GitHub: https://github.com/Isha4002
- LinkedIn: Add your LinkedIn profile URL

---

## ⭐ Support

If you find InterviewAce AI useful, consider giving this repository a ⭐ on GitHub.

**Built with ❤️ to make interview preparation smarter and more accessible.**
