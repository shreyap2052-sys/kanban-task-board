function AddTask({
  taskText,
  setTaskText,
  priority,
  setPriority,
   handleAddTask,
}) {
  return (
    <section className="add-task">
      <input
        type="text"
        placeholder="Enter a task..."
        value={taskText}
        onChange={(event) => setTaskText(event.target.value)}
      />

      <select
        value={priority}
        onChange={(event) => setPriority(event.target.value)}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <button onClick={handleAddTask}>Add Task</button>
    </section>
  );
}

export default AddTask;