# NFL Learning Hub — Final Application Plan

## 1. Problem Statement and Target User

The NFL Learning Hub is a web application designed to help students and beginner football fans learn about the National Football League. Users can browse educational topics, filter available lessons, track their learning progress, and access protected learning content by logging in.

The primary target users are students and beginners who want an organized and accessible way to learn about the NFL, its rules, teams, history, and terminology.

The application will use a React frontend and an existing Node.js/Express backend with MongoDB for user authentication and protected API access.

## 2. MVP Features and Stretch Goals

### Minimum Viable Product (MVP)

1. **NFL Learning Topics:** Display educational NFL topics in an organized interface.
2. **Topic Filtering:** Allow users to filter topics by category or completion status.
3. **Learning Progress:** Allow users to mark topics as completed and retain their progress using browser storage.
4. **User Authentication:** Allow users to log in using an existing account. The backend will verify credentials and return a JWT.
5. **Protected Learning Dashboard:** Require authentication to access a protected view. The dashboard will retrieve and display information from the backend API.

### Stretch Goals

- Add account registration directly through the frontend.
- Add additional NFL quizzes and knowledge checks.
- Track quiz scores and learning statistics.
- Add administrator functionality for managing learning topics.
- Improve the application with additional styling and responsive layouts.

Stretch goals will only be attempted after the MVP is working and tested.

## 3. User Stories

### User Story 1: Browse NFL Learning Topics

As a student, I want to browse NFL learning topics so that I can learn about professional football at my own pace.

**Acceptance Criteria:**
- The application displays a list of available NFL learning topics.
- Each topic displays a title and description.
- Users can filter topics by available categories.
- Users can view all topics again after clearing their filters.

### User Story 2: Track Learning Progress

As a student, I want to mark learning topics as completed so that I can keep track of what I have learned.

**Acceptance Criteria:**
- Users can mark an individual topic as completed or incomplete.
- The application updates the displayed progress when a topic is changed.
- Completion progress is saved using browser local storage.
- Progress remains available after refreshing the page in the same browser.

### User Story 3: Log In to the Application

As a registered user, I want to log in with my email and password so that I can access protected learning features.

**Acceptance Criteria:**
- The login form accepts an email and password.
- Both fields must be completed before submitting.
- Valid credentials return a successful response from the backend with a JWT.
- Invalid credentials display an appropriate error message.
- The application displays a logged-in state after successful authentication.
- Passwords are never stored in browser local storage or exposed in frontend code.

### User Story 4: Access Protected Learning Content

As a logged-in student, I want to access a protected learning dashboard so that I can view information available only to authenticated users.

**Acceptance Criteria:**
- The dashboard sends a request to the protected backend endpoint.
- The request includes the JWT in its Authorization header.
- A valid token allows access and displays the API response.
- A missing, invalid, or expired token produces a 401 response.
- An authenticated user without the required permissions receives a 403 response when accessing the administrator-only endpoint.
- Logged-out users cannot access the protected dashboard.
- Users can log out and return to the public application.

## 4. Data Model

The application will use the following main data entities.

### User

Stored in MongoDB through the backend.

| Field | Type | Description |
|---|---|---|
| _id | ObjectId | Unique user identifier |
| username | String | User's display name |
| email | String | User's login email |
| password | String | Hashed password |
| role | String | User permission level, such as user or admin |

Passwords will be hashed using bcrypt before being stored. JWTs will be used to authenticate protected requests.

### NFL Learning Topic

Stored as application data in the React frontend.

| Field | Type | Description |
|---|---|---|
| id | Number/String | Unique topic identifier |
| title | String | Topic title |
| description | String | Topic explanation |
| category | String | Topic category |

### Learning Progress

Stored in browser local storage for the MVP.

| Field | Type | Description |
|---|---|---|
| topicId | Number/String | ID of the completed topic |
| completed | Boolean | Whether the topic is completed |

### Relationships

- A user account represents an authenticated application user.
- NFL learning topics are available to all users.
- Learning progress records correspond to individual NFL learning topics.
- The MVP will store learning progress in the browser rather than adding a new backend database feature.

## 5. Views, Routes, and User Flow

### Main Views

| View | Route | Purpose |
|---|---|---|
| Home / Learning Topics | `/` | Displays NFL learning topics and filters |
| Login | `/login` | Allows registered users to authenticate |
| Protected Dashboard | `/dashboard` | Displays protected content retrieved from the backend |
| Administrator Endpoint | `/api/protected/admin` | Backend-only endpoint used to verify authorization |

### Main User Flow

1. A user opens the NFL Learning Hub home page.
2. The user browses NFL topics and filters the available lessons.
3. The user marks topics as completed and tracks their progress.
4. The user navigates to the login page.
5. The user enters valid account credentials.
6. The backend verifies the credentials and returns a JWT.
7. The frontend uses the JWT to request protected dashboard information.
8. The user views the protected content.
9. The user logs out and returns to the public application.

## 6. API Endpoints

The application will use the existing Overwatch Collegiate Hub backend as its API and authentication server.

**Backend base URL (local development):** `http://localhost:5001`

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/signup` | Public | Creates a user account |
| POST | `/api/auth/login` | Public | Authenticates a user and returns a JWT |
| GET | `/api/protected` | Authenticated | Returns protected learning dashboard information |
| GET | `/api/protected/admin` | Admin only | Tests role-based authorization |
| GET | `/api/games` | Public | Preserves the existing Overwatch backend functionality |

The frontend will send the JWT using the `Authorization: Bearer <token>` header when requesting protected information.

The backend will return:
- **200:** Request successful.
- **401:** Authentication is missing, invalid, or expired.
- **403:** The authenticated user does not have permission.
- **500:** An unexpected server error occurred.

## 7. Milestones and Risks

### Development Milestones

**Milestone 1: Project Planning and Setup**
- Create `PROJECT_PLAN.md`.
- Verify the React frontend and Express backend run correctly.
- Confirm the frontend can communicate with the backend.

**Milestone 2: NFL Learning Features**
- Verify the learning topics display correctly.
- Complete topic filtering.
- Implement topic completion and local storage persistence.

**Milestone 3: Authentication**
- Verify backend registration and login endpoints.
- Test valid and invalid login credentials.
- Confirm JWT generation and authentication middleware work correctly.

**Milestone 4: Frontend and Backend Integration**
- Connect the login form to the backend.
- Display logged-in and logged-out states.
- Implement the protected dashboard.
- Add logout functionality.
- Test 401 and 403 responses.

**Milestone 5: Testing, Documentation, and Deployment**
- Test the complete user flow.
- Inspect API requests using the browser Network panel.
- Update project documentation and README files.
- Capture required screenshots.
- Prepare the application for deployment and final submission.

### Technical and Scope Risks

**Risk 1: Frontend and backend communication problems**

The React frontend and Express backend run on separate development ports, which can cause CORS or connection errors.

*Mitigation:* Configure the backend to allow the frontend development origin and use a consistent API base URL through the frontend environment configuration.

**Risk 2: Authentication and JWT errors**

Invalid tokens, expired sessions, or missing Authorization headers could prevent users from accessing protected content.

*Mitigation:* Test valid and invalid credentials, verify JWT middleware, and handle 401 and 403 responses separately in the frontend.

**Risk 3: Expanding the application beyond the available time**

Additional quizzes, administrator tools, and other features could make the project too large to finish.

*Mitigation:* Complete the five MVP features before attempting any stretch goals.

**Risk 4: Accidentally exposing private credentials**

Database connection strings and JWT signing secrets must not be included in the public frontend repository.

*Mitigation:* Store private backend credentials in an ignored backend `.env` file and keep frontend environment variables limited to public configuration, such as the API URL.

## 8. Final Project Architecture

The final application will use two existing repositories:

- **Frontend:** NFL Learning Hub — React and Vite.
- **Backend:** Overwatch Collegiate Hub — Node.js, Express, MongoDB, and JWT authentication.

The NFL Learning Hub will be the primary application presented to users. The Overwatch Collegiate Hub backend will provide authentication and protected API functionality while retaining its existing game-related endpoint.

The goal is to complete a functional, secure, and documented NFL learning application without introducing unnecessary features or replacing the work completed in previous assignments.

## 9. Final Implementation and Deployment Status

The NFL Learning Hub has been completed and deployed.

### Deployment

- Frontend: https://nfl-react-beginners.vercel.app/
- Frontend hosting: Vercel
- Backend hosting: Render
- Database: MongoDB Atlas

### Completed Functionality

- NFL learning topics and filtering.
- Learning progress tracking with browser localStorage.
- User registration and login.
- Password hashing and JWT authentication.
- Protected dashboard access.
- Administrator authorization.
- Logout functionality.
- Frontend and backend deployment.
- Production CORS configuration.

### Final Testing

The application was tested locally and through its deployed environment.

Registration, login, protected dashboard access, authorization responses, logout, and frontend/backend communication were verified.