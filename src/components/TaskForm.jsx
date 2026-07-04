function TaskForm({
  task,
  setTask,
  priority,
  setPriority,
  addTask,
  search,
  setSearch,
}) {
  return (
    <>
      <div className="search-bar">
        <input
          type="text"
          placeholder="🔍 Search Tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <button onClick={addTask}>
          Add Task
        </button>
      </div>
    </>
  );
}

export default TaskForm;