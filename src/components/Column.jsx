import TaskCard from "./TaskCard";

function Column({
  title,
  tasks,
  column,
  handleDeleteTask,
  handleMoveTask,
  editingTaskId,
  editedText,
  setEditedText,
  handleStartEdit,
  handleSaveEdit,
}) {
  return (
    <section className="column">
      <h2>{title}</h2>

      {tasks.length === 0 ? (
        <div className="empty-state">
          No tasks yet.
        </div>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            column={column}
            handleDeleteTask={handleDeleteTask}
            handleMoveTask={handleMoveTask}
            editingTaskId={editingTaskId}
            editedText={editedText}
            setEditedText={setEditedText}
            handleStartEdit={handleStartEdit}
            handleSaveEdit={handleSaveEdit}
          />
        ))
      )}
    </section>
  );
}

export default Column;