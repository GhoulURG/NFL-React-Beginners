
import { useState } from "react";

import "./App.css";

import nflTopics from "./data/nflTopics";

import Header from "./components/Header";
import TopicList from "./components/TopicList";
import FilterControls from "./components/FilterControls";
import Footer from "./components/Footer";

function App() {
  // Track completed learning topics.
  const [completedTopics, setCompletedTopics] = useState([]);

  // Track the selected topic filter.
  const [currentFilter, setCurrentFilter] = useState("all");

  // Mark a topic complete or undo completion.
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

  const progressPercentage = Math.round(
    (completedCount / nflTopics.length) * 100
  );

  // Filter topics based on their completion status.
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
        {/* Welcome Section */}
        <section className="welcome-section">
          <p className="section-label">WELCOME, FOOTBALL FANS</p>

          <h2>Learn the Game, One Play at a Time</h2>

          <p>
            Work through the learning topics below and mark each
            one as complete when you understand it.
          </p>
        </section>

        {/* Learning Progress Section */}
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
            ></div>
          </div>

          <p className="progress-percentage">
            {progressPercentage}% Complete
          </p>
        </section>

        {/* NFL Topics Section */}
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
      </main>

      <Footer />
    </div>
  );
}

export default App;
