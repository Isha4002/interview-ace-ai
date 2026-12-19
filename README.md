# InterviewAce AI 🚀
### Your AI-Powered Interview Preparation Platform

InterviewAce AI is an all-in-one interview preparation platform designed to help students and job seekers prepare for technical interviews. It combines AI-powered interview preparation, DSA practice, quizzes, and resume analysis in one place.

🌐 **Live Demo:** https://interview-ace-ai1.vercel.app/  
💻 **GitHub Repository:** https://github.com/Isha4002/interview-ace-ai

---

## ✨ Features

### 🤖 AI Interview Preparation
- Practice technical interview questions with AI assistance.
- Generate interview questions based on relevant topics.
- Improve technical knowledge and interview readiness.

### 💻 DSA Practice
- Practice Data Structures and Algorithms problems.
- Solve coding questions using an integrated Monaco code editor.
- Support for Java, Python, C++, and JavaScript.
- Run code against custom input.
- Submit solutions and view test results.
- Track solved problems.

### 📝 Quiz Module
- Attempt technical quizzes.
- Test your knowledge across different subjects.
- Review your quiz performance.

### 📄 AI Resume Analyzer
- Analyze resumes using AI.
- Get feedback and suggestions to improve your resume.
- Identify areas for improvement.

### 🔐 Authentication
- User registration and login.
- JWT-based authentication.
- Protected routes for authenticated users.

### 📊 User Dashboard
- Access interview preparation features.
- Track learning and problem-solving progress.
- Navigate between different preparation modules.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Code Editor | Monaco Editor |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| AI Integration | Google Gemini API |
| Authentication | JWT |
| Code Execution | Judge0 API |
| Deployment | Vercel, Render |

---

## 📁 Project Structure

```text
InterviewAce-AI/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── src/
│   ├── api/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
│
├── public/
├── .env.example
├── package.json
├── vercel.json
└── README.md
```

---

## ⚙️ Installation and Setup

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

Create a `.env` file inside the `backend` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Configure the frontend API URL using a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:5000/api
```

Add any additional API credentials required by your backend integrations. Never commit real API keys or secrets to GitHub.

### 5. Start the Backend

From the `backend` directory:

```bash
npm start
```

### 6. Start the Frontend

Open another terminal in the project root:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

---

## 🌍 Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

**Live Application:** https://interview-ace-ai1.vercel.app/

Set the following frontend environment variable in Vercel:

```env
VITE_API_URL=https://interview-ace-ai-backend-94kb.onrender.com/api
```

Configure backend environment variables in Render before deployment.

---

## 🔮 Future Improvements

- Personalized AI interview feedback.
- More DSA problems and topic-wise progress tracking.
- Advanced coding analytics.
- Improved resume scoring and recommendations.
- Interview performance reports.

---

## 👩‍💻 Author

**Isha Pal**

B.Tech – Information Technology

- GitHub: https://github.com/Isha4002
- LinkedIn: [Add your LinkedIn profile URL]

---

⭐ If you find this project useful, consider giving it a star!
