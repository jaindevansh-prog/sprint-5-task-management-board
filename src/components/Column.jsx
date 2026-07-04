function Column({
  title,
  tasks,
  moveTask,
  deleteTask,
  backTask,
  showMove,
  showBack,
}) {
  return (
    <div className="column">
      <h2>{title}</h2>

      {tasks.length === 0 ? (
        <p className="no-task">
          🔍 No tasks found
        </p>
      ) : (
        tasks.map((item, index) => (
          <div className="task-card" key={index}>
            <h3>{item.text}</h3>

            <span className={`priority ${item.priority.toLowerCase()}`}>
              {item.priority}
            </span>

            <div className="task-buttons">
              {showBack && (
                <button
                  className="back-btn"
                  onClick={() => backTask(index)}
                >
                  ← Back
                </button>
              )}

              {showMove && (
                <button
                  className="move-btn"
                  onClick={() => moveTask(index)}
                >
                  Move →
                </button>
              )}

              <button
                className="delete-btn"
                onClick={() => deleteTask(index)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Column;