# NFL Learning Hub

## Project Overview

NFL Learning Hub is a beginner-friendly educational web application designed to help users learn the fundamentals of American football and the NFL.

Users can explore educational topics, track their learning progress, create accounts, and access a protected learning dashboard.

The project demonstrates frontend development, backend API integration, database connectivity, authentication, and responsive web design.

## Features

- Browse educational NFL learning topics.
- Filter topics by completion status.
- Mark topics as completed or incomplete.
- Track learning progress with a progress bar.
- Save learning progress using browser local storage.
- Register a new student account.
- Log in using email and password.
- Authenticate users using JSON Web Tokens (JWT).
- Access protected dashboard information.
- Log out of an authenticated session.

## Technologies Used

### Frontend
- React
- Vite
- JavaScript
- HTML
- CSS

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs

### Development Tools
- Visual Studio Code
- Git and GitHub
- Postman
- Google Chrome

## Project Structure

```text
NFL-React-Beginners/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── TopicCard.jsx
│   │   ├── TopicList.jsx
│   │   ├── FilterControls.jsx
│   │   ├── Footer.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── ProtectedDashboard.jsx
│   ├── data/
│   │   └── nflTopics.js
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   └── index.css
├── .env
├── PROJECT_PLAN.md
├── README.md
└── package.json
```

## Installation and Setup

### Requirements

- Node.js and npm
- Git
- MongoDB Atlas account
- Visual Studio Code

### 1. Clone the Frontend Repository

```bash
git clone https://github.com/GhoulURG/NFL-React-Beginners.git
cd NFL-React-Beginners
npm install
```

### 2. Configure the Frontend

Create a `.env` file in the frontend project directory:

```env
VITE_API_URL=http://localhost:5001
```

### 3. Configure the Backend

Clone the backend repository:

```bash
git clone https://github.com/GhoulURG/Overwatch_Collegiate_Hub.git
cd Overwatch_Collegiate_Hub/backend
npm install
```

Create a backend `.env` file containing your MongoDB connection string and JWT secret.

Do not publish your environment variables or credentials to GitHub.

### 4. Start the Backend

From the backend directory:

```bash
npm start
```

The backend runs on:

`http://localhost:5001`

### 5. Start the Frontend

Open a second terminal in the frontend directory:

```bash
npm run dev
```

Open the local application at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new account |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/protected` | Access protected information |
| GET | `/api/protected/admin` | Access administrator-only information |
| GET | `/api/games` | Retrieve game-related backend information |

## Authentication and Security

The application uses JSON Web Tokens to authenticate users.

Passwords are hashed using bcryptjs before being stored in MongoDB.

Protected endpoints require a valid authentication token. Administrator-only endpoints also verify the user's role.

## Learning Progress

Learning topics are stored in the frontend application.

Completed topics are saved using browser local storage, allowing progress to remain available after refreshing the page in the same browser.

Progress is currently browser-specific and is not synchronized between different devices or user accounts.

## Testing

The following functionality has been tested:

- Account registration.
- Duplicate account registration rejection.
- Successful login.
- Invalid login rejection.
- Protected endpoint access.
- Unauthorized endpoint rejection.
- Administrator authorization checks.
- Learning topic completion.
- Learning progress persistence after refreshing.
- Logout functionality.

## Future Improvements

Potential future improvements include:

- Store individual learning progress in MongoDB.
- Add interactive NFL knowledge quizzes.
- Track quiz scores.
- Add administrator tools for managing learning topics.
- Expand educational content.
- Deploy the frontend and backend for public access.

## Author

Developed as a final application project for Application Development II.

GitHub: [GhoulURG](https://github.com/GhoulURG)

Frontend Repository: [NFL-React-Beginners](https://github.com/GhoulURG/NFL-React-Beginners)

Backend Repository: [Overwatch_Collegiate_Hub](https://github.com/GhoulURG/Overwatch_Collegiate_Hub)