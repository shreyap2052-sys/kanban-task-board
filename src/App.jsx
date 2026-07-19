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

  function handleDeleteTask(taskId, column) {
    if (column === "todo") {
      setTodoTasks(todoTasks.filter((task) => task.id !== taskId));
    }

    if (column === "progress") {
      setProgressTasks(progressTasks.filter((task) => task.id !== taskId));
    }

    if (column === "done") {
      setDoneTasks(doneTasks.filter((task) => task.id !== taskId));
    }
  }

  function handleMoveTask(task, column, direction) {
  if (column === "todo" && direction === "right") {
    setTodoTasks(todoTasks.filter((item) => item.id !== task.id));
    setProgressTasks([...progressTasks, task]);
  }

  if (column === "progress") {
    if (direction === "left") {
      setProgressTasks(progressTasks.filter((item) => item.id !== task.id));
      setTodoTasks([...todoTasks, task]);
    }

    if (direction === "right") {
      setProgressTasks(progressTasks.filter((item) => item.id !== task.id));
      setDoneTasks([...doneTasks, task]);
    }
  }

  if (column === "done" && direction === "left") {
    setDoneTasks(doneTasks.filter((item) => item.id !== task.id));
    setProgressTasks([...progressTasks, task]);
  }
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
        <Column
          title="To Do"
          tasks={todoTasks}
          column="todo"
          handleDeleteTask={handleDeleteTask}
          handleMoveTask={handleMoveTask}
        />

        <Column
          title="In Progress"
          tasks={progressTasks}
          column="progress"
          handleDeleteTask={handleDeleteTask}
          handleMoveTask={handleMoveTask}
        />

        <Column
          title="Done"
          tasks={doneTasks}
          column="done"
          handleDeleteTask={handleDeleteTask}
          handleMoveTask={handleMoveTask}
        />
      </main>
    </>
  );
}

export default App;