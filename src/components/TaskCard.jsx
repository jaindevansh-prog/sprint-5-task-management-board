function TaskCard({
  task,
  onMove,
  onBack,
  onDelete,
  showMove,
  showBack,
}) {
  return (
    <div className={`task ${task.priority.toLowerCase()}`}>
      <h4>{task.text}</h4>

      <span className="priority">
        {task.priority}
      </span>

      <div className="buttons">

        {showBack && (
          <button onClick={onBack}>
            ← Back
          </button>
        )}

        {showMove && (
          <button onClick={onMove}>
            Move →
          </button>
        )}

        <button
          className="delete"
          onClick={onDelete}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default TaskCard;