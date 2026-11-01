
function TopicCard({ topic, isCompleted, onToggle }) {
  return (
    <article className={`topic-card ${isCompleted ? "completed" : ""}`}>
      <span className="topic-icon" aria-hidden="true">
        {topic.icon}
      </span>

      <h3>{topic.title}</h3>

      <p>{topic.description}</p>

      <button
        className="complete-button"
        onClick={() => onToggle(topic.id)}
        type="button"
      >
        {isCompleted ? "Completed ✓" : "Mark as Complete"}
      </button>
    </article>
  );
}

export default TopicCard;
