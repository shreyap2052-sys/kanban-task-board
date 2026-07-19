function TaskCard({
  task,
  column,
  handleDeleteTask,
  handleMoveTask,
}) {
  return (
    <article className="task-card">
      <h3>{task.text}</h3>

      <span className={`priority ${task.priority.toLowerCase()}`}>
        {task.priority} Priority
      </span>

      <div className="task-actions">
        {column !== "todo" && (
          <button onClick={() => handleMoveTask(task, column, "left")}>
            ←
          </button>
        )}

        {column !== "done" && (
          <button onClick={() => handleMoveTask(task, column, "right")}>
            →
          </button>
        )}

        <button
          className="delete-btn"
          onClick={() => handleDeleteTask(task.id, column)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskCard;