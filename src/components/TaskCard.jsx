function TaskCard({ task }) {
  return (
    <article className="task-card">
      <h3>{task.text}</h3>

      <span className={`priority ${task.priority.toLowerCase()}`}>
        {task.priority} Priority
      </span>
    </article>
  );
}

export default TaskCard;