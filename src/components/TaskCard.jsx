function TaskCard({
  task,
  column,
  handleDeleteTask,
  handleMoveTask,
  editingTaskId,
  editedText,
  setEditedText,
  handleStartEdit,
  handleSaveEdit,
}) {
  const isEditing = editingTaskId === task.id;

  return (
    <article className="task-card">
      {isEditing ? (
        <>
          <input
            type="text"
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
          />

          <button onClick={handleSaveEdit}>
            Save
          </button>
        </>
      ) : (
        <>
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

            <button onClick={() => handleStartEdit(task)}>
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() => handleDeleteTask(task.id, column)}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </article>
  );
}

export default TaskCard;