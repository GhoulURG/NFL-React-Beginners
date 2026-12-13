# NFL Learning Hub

NFL Learning Hub is a web application designed to help users learn about the National Football League (NFL), explore educational topics, and track their learning progress.

The application combines a React frontend with a Node.js/Express backend, MongoDB database, and JWT authentication to provide a functional and interactive learning experience.

## Live Application

**Deployed Website:** https://nfl-react-beginners.vercel.app/

**Frontend Repository:** https://github.com/GhoulURG/NFL-React-Beginners

**Backend Repository:** https://github.com/GhoulURG/Overwatch_Collegiate_Hub

**Project Plan:** [PROJECT_PLAN.md](./PROJECT_PLAN.md)

## Features

- **NFL Learning Topics:** Explore educational content about the NFL.
- **Topic Filtering:** Filter learning topics to find relevant information.
- **Learning Progress Tracking:** Track completed learning topics with a progress indicator.
- **Progress Persistence:** Learning progress is saved in the browser using localStorage.
- **User Registration:** Create an account using the registration system.
- **User Login:** Authenticate using registered account credentials.
- **Protected Dashboard:** Access protected application content after successfully logging in.
- **JWT Authentication:** Secure protected API requests using JSON Web Tokens.
- **Authorization:** Restrict administrator-only functionality to authorized users.

## Technologies Used

### Frontend
- React
- Vite
- JavaScript
- HTML
- CSS
- Fetch API
- Browser localStorage

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Tokens (jsonwebtoken)
- CORS
- dotenv

### Deployment and Services
- Vercel — Frontend hosting
- Render — Backend hosting
- MongoDB Atlas — Database hosting
- GitHub — Source code management

## Application Architecture

The application uses a frontend/backend architecture.

1. The React frontend displays NFL learning content and provides the user interface.
2. The frontend communicates with the Express backend through API requests.
3. The backend handles registration, login, authentication, and protected requests.
4. MongoDB Atlas stores registered user account information.
5. JWT authentication verifies users when they access protected backend endpoints.
6. Browser localStorage saves learning progress on the user's device.

**Important:** User accounts are stored in MongoDB. Learning progress is currently stored locally in the browser rather than in MongoDB.

## Installation and Setup

### Requirements

Before running the application locally, install:

- Node.js and npm
- Git
- MongoDB Atlas account or another MongoDB connection

### 1. Clone the Frontend Repository

```bash
git clone https://github.com/GhoulURG/NFL-React-Beginners.git
```

Navigate into the project:

```bash
cd NFL-React-Beginners
```

Install dependencies:

```bash
npm install
```

### 2. Configure the Frontend

Create a `.env` file in the frontend project root.

Add:

```env
VITE_API_URL=http://localhost:5001
```

This tells the frontend where to find the locally running backend.

### 3. Clone the Backend Repository

In a separate terminal:

```bash
git clone https://github.com/GhoulURG/Overwatch_Collegiate_Hub.git
```

Navigate into the backend directory:

```bash
cd Overwatch_Collegiate_Hub/backend
```

Install dependencies:

```bash
npm install
```

### 4. Configure the Backend

Create a `.env` file inside the backend directory.

Add the following variables using your own credentials:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
FRONTEND_URL=http://localhost:5173
```

Do not publish your `.env` file or share your database credentials or JWT secret.

### 5. Start the Backend

From the backend directory, run:

```bash
npm start
```

The backend should connect to MongoDB and start on:

```text
http://localhost:5001
```

### 6. Start the Frontend

From the frontend project directory, run:

```bash
npm run dev
```

Vite will provide a local development address, normally:

```text
http://localhost:5173
```

Open that address in your browser to use the application locally.

## API Endpoints

The backend provides authentication and protected application endpoints.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |
| GET | `/api/protected` | Access protected information |
| GET | `/api/protected/admin` | Access administrator-only information |

### Authentication

User passwords are hashed using bcryptjs before being stored.

After a successful login, the backend generates a JSON Web Token (JWT). The frontend uses the token when requesting protected resources.

Protected endpoints verify the token before allowing access.

## Testing

The application was tested locally and through its deployed environment.

The following functionality was verified:

| Test | Expected Result |
|---|---|
| Register a new account | Successful registration |
| Register an existing account | Registration rejected |
| Log in with valid credentials | Successful authentication |
| Log in with invalid credentials | HTTP 401 Unauthorized |
| Access protected endpoint with a valid token | HTTP 200 Success |
| Access protected endpoint without a token | HTTP 401 Unauthorized |
| Access administrator endpoint as a regular user | HTTP 403 Forbidden |
| Track learning progress | Progress updates correctly |
| Refresh learning topics | Progress remains saved in localStorage |
| Log out | Protected access is removed |
| Deployed frontend/backend connection | Successful API communication |

The deployed application was also tested to verify that registration, login, protected dashboard access, and logout work through the live website.

## Security

The application includes several security measures:

- Password hashing with bcryptjs.
- JWT-based authentication.
- Protected backend routes.
- Role-based authorization for administrator-only functionality.
- Environment variables for sensitive backend configuration.
- CORS configuration to allow requests from approved frontend origins.

Database credentials and authentication secrets should never be committed to the public repository.

## Future Improvements

Potential improvements for future development include:

- Saving individual learning progress in MongoDB.
- Adding more NFL educational topics.
- Expanding quizzes and interactive learning activities.
- Adding user profiles and account settings.
- Providing administrator tools for managing learning content.
- Adding additional automated application tests.

## Project Information

**Project:** NFL Learning Hub

**Course:** Application Development II

**Developer:** GhoulURG

**Purpose:** To demonstrate frontend development, backend/API integration, database functionality, authentication, application testing, and deployment.

---

