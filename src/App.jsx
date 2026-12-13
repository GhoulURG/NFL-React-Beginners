
import { useEffect, useState } from "react";

import "./App.css";

import nflTopics from "./data/nflTopics";
import { loginUser, signupUser } from "./services/api";

import Header from "./components/Header";
import TopicList from "./components/TopicList";
import FilterControls from "./components/FilterControls";
import Footer from "./components/Footer";
import Login from "./components/Login";
import Register from "./components/Register";
import ProtectedDashboard from "./components/ProtectedDashboard";

function App() {
  // Restore saved learning progress.
  const [completedTopics, setCompletedTopics] = useState(() => {
    try {
      const savedProgress = localStorage.getItem("nflCompletedTopics");
      return savedProgress ? JSON.parse(savedProgress) : [];
    } catch (error) {
      console.error("Unable to load learning progress:", error);
      return [];
    }
  });

  const [currentFilter, setCurrentFilter] = useState("all");

  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  // Save learning progress whenever it changes.
  useEffect(() => {
    try {
      localStorage.setItem(
        "nflCompletedTopics",
        JSON.stringify(completedTopics)
      );
    } catch (error) {
      console.error("Unable to save learning progress:", error);
    }
  }, [completedTopics]);

  // Log in an existing student.
  async function handleLogin(email, password) {
    const result = await loginUser(email, password);

    if (!result.token) {
      throw new Error("The backend did not return an authentication token.");
    }

    setToken(result.token);
    setUser(result.user || { email });
    setShowLogin(false);
    setShowRegister(false);
  }

  // Register a student and automatically log them in.
  async function handleRegister(username, email, password) {
    await signupUser(username, email, password);

    const result = await loginUser(email, password);

    if (!result.token) {
      throw new Error(
        "Your account was created, but automatic login failed. Please log in."
      );
    }

    setToken(result.token);
    setUser(result.user || { username, email });
    setShowLogin(false);
    setShowRegister(false);
  }

  // Log out the current student.
  function handleLogout() {
    setToken(null);
    setUser(null);
    setShowLogin(false);
    setShowRegister(false);
  }

  // Toggle a topic's completion status.
  function toggleTopic(topicId) {
    setCompletedTopics((previousTopics) => {
      if (previousTopics.includes(topicId)) {
        return previousTopics.filter((id) => id !== topicId);
      }

      return [...previousTopics, topicId];
    });
  }

  // Calculate learning progress.
  const completedCount = completedTopics.length;
  const remainingCount = nflTopics.length - completedCount;

  const progressPercentage =
    nflTopics.length > 0
      ? Math.round((completedCount / nflTopics.length) * 100)
      : 0;

  // Apply topic filters.
  const filteredTopics = nflTopics.filter((topic) => {
    if (currentFilter === "completed") {
      return completedTopics.includes(topic.id);
    }

    if (currentFilter === "incomplete") {
      return !completedTopics.includes(topic.id);
    }

    return true;
  });

  return (
    <div className="app">
      <Header />

      <main>
        <div className="auth-bar">
          {token ? (
            <>
              <span className="logged-in-label">
                Logged in as {user?.username || user?.email}
              </span>

              <button onClick={handleLogout} type="button">
                Log Out
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  setShowLogin(!showLogin);
                  setShowRegister(false);
                }}
              >
                {showLogin ? "Close Login" : "Log In"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowRegister(!showRegister);
                  setShowLogin(false);
                }}
              >
                {showRegister ? "Close Registration" : "Register"}
              </button>
            </>
          )}
        </div>

        {token ? (
          <ProtectedDashboard
            token={token}
            user={user}
            onLogout={handleLogout}
          />
        ) : showLogin ? (
          <Login
            onLogin={handleLogin}
            onSwitchToRegister={() => {
              setShowLogin(false);
              setShowRegister(true);
            }}
          />
        ) : showRegister ? (
          <Register
            onRegister={handleRegister}
            onSwitchToLogin={() => {
              setShowRegister(false);
              setShowLogin(true);
            }}
          />
        ) : (
          <>
            <section className="welcome-section">
              <p className="section-label">
                WELCOME, FOOTBALL FANS
              </p>

              <h2>Learn the Game, One Play at a Time</h2>

              <p>
                Work through the learning topics below and mark
                each one as complete when you understand it.
              </p>

              <p className="login-required">
                Log in or register to access your protected NFL dashboard.
              </p>
            </section>

            <section className="progress-section">
              <h2>Your Learning Progress</h2>

              <div className="progress-information">
                <p>
                  Completed: <strong>{completedCount}</strong> of{" "}
                  <strong>{nflTopics.length}</strong>
                </p>

                <p>
                  Remaining: <strong>{remainingCount}</strong>
                </p>
              </div>

              <div
                className="progress-bar"
                role="progressbar"
                aria-label="Learning progress"
                aria-valuenow={progressPercentage}
                aria-valuemin="0"
                aria-valuemax="100"
              >
                <div
                  className="progress-fill"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>

              <p className="progress-percentage">
                {progressPercentage}% Complete
              </p>
            </section>

            <section className="topics-section">
              <h2>Explore NFL Learning Topics</h2>

              <p className="section-intro">
                Select a filter and track the topics you have learned.
              </p>

              <FilterControls
                currentFilter={currentFilter}
                onFilterChange={setCurrentFilter}
              />

              <TopicList
                topics={filteredTopics}
                completedTopics={completedTopics}
                onToggle={toggleTopic}
              />
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
