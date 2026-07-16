import TaskCard from "./TaskCard";

function Column({ title }) {
  return (
    <section className="column">
      <h2>{title}</h2>

      {title === "To Do" ? (
        <TaskCard />
      ) : (
        <div className="empty-state">
          No tasks yet.
        </div>
      )}
    </section>
  );
}

export default Column;