
import TopicCard from "./TopicCard";

function TopicList({ topics, completedTopics, onToggle }) {
  if (topics.length === 0) {
    return <p className="empty-message">No topics match this filter.</p>;
  }

  return (
    <div className="topic-grid">
      {topics.map((topic) => (
        <TopicCard
          key={topic.id}
          topic={topic}
          isCompleted={completedTopics.includes(topic.id)}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}

export default TopicList;
