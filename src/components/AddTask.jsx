function AddTask() {
  return (
    
  <section className="add-task">
      <input
        type="text"
        placeholder="Enter a task..."
      />

      <select>
        <option>Medium</option>
         <option>High</option>
        <option>Low</option>
      </select>

      <button>Add Task</button>
    </section>
  );
}


export default AddTask;