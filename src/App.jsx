import { useState } from "react";
import Header from "./components/Header";
import AddTask from "./components/AddTask";
import Column from "./components/Column";

function App() {
const [taskText, setTaskText] = useState("");
const [priority, setPriority] = useState("Medium");

const [todoTasks, setTodoTasks] = useState([]);
const [progressTasks, setProgressTasks] = useState([]);
const [doneTasks, setDoneTasks] = useState([]);

function handleAddTask() {
  const trimmedTask = taskText.trim();

  if (trimmedTask === "") {
    return;
  }

  const newTask = {
    id: Date.now(),
    text: trimmedTask,
    priority: priority,
  };

  setTodoTasks([...todoTasks, newTask]);

  setTaskText("");
  setPriority("Medium");
}
  return (
    <>
      <Header />
      <AddTask  
       taskText={taskText}
       setTaskText={setTaskText}
      priority={priority}
       setPriority={setPriority}
        handleAddTask={handleAddTask}
      />

      <main className="board">
         <Column title="To Do" tasks={todoTasks} />
  <Column title="In Progress" tasks={progressTasks} />
  <Column title="Done" tasks={doneTasks} />

      </main>
    </>
  );
}
export default App;