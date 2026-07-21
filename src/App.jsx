import { useEffect, useState } from "react";
import Header from "./components/Header";
import AddTask from "./components/AddTask";
import Column from "./components/Column";

function App() {
  const [taskText, setTaskText] = useState("");
  const [priority, setPriority] = useState("Medium");

  const [todoTasks, setTodoTasks] = useState([]);
  const [progressTasks, setProgressTasks] = useState([]);
  const [doneTasks, setDoneTasks] = useState([]);

  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editedText, setEditedText] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
  const savedBoard = localStorage.getItem("kanbanBoard");

  if (savedBoard) {
    const board = JSON.parse(savedBoard);

    setTodoTasks(board.todoTasks || []);
    setProgressTasks(board.progressTasks || []);
    setDoneTasks(board.doneTasks || []);
  }
}, []);

useEffect(() => {
  const board = {
    todoTasks,
    progressTasks,
    doneTasks,
  };

  localStorage.setItem("kanbanBoard", JSON.stringify(board));
}, [todoTasks, progressTasks, doneTasks]);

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

  function handleStartEdit(task) {
  setEditingTaskId(task.id);
  setEditedText(task.text);
}

 function handleSaveEdit() {
  if (editedText.trim() === "") return;

  setTodoTasks(
    todoTasks.map((task) =>
      task.id === editingTaskId
        ? { ...task, text: editedText }
        : task
    )
  );

  setProgressTasks(
    progressTasks.map((task) =>
      task.id === editingTaskId
        ? { ...task, text: editedText }
        : task
    )
  );

  setDoneTasks(
    doneTasks.map((task) =>
      task.id === editingTaskId
        ? { ...task, text: editedText }
        : task
    )
  );

  setEditingTaskId(null);
  setEditedText("");
}

const filteredTodo = todoTasks.filter((task) =>
  task.text.toLowerCase().includes(searchTerm.toLowerCase())
);

const filteredProgress = progressTasks.filter((task) =>
  task.text.toLowerCase().includes(searchTerm.toLowerCase())
);

const filteredDone = doneTasks.filter((task) =>
  task.text.toLowerCase().includes(searchTerm.toLowerCase())
);


  return (
    <>
      <Header 
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      
      />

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
          tasks={filteredTodo}
          column="todo"
          handleDeleteTask={handleDeleteTask}
          handleMoveTask={handleMoveTask}
          editingTaskId={editingTaskId}
          editedText={editedText}
          setEditedText={setEditedText}
          handleStartEdit={handleStartEdit}
          handleSaveEdit={handleSaveEdit}
        />

        <Column
          title="In Progress"
          tasks={filteredProgress}
          column="progress"
          handleDeleteTask={handleDeleteTask}
          handleMoveTask={handleMoveTask}
          editingTaskId={editingTaskId}
          editedText={editedText}
          setEditedText={setEditedText}
          handleStartEdit={handleStartEdit}
          handleSaveEdit={handleSaveEdit}
        />

        <Column
          title="Done"
          tasks={filteredDone}
          column="done"
          handleDeleteTask={handleDeleteTask}
          handleMoveTask={handleMoveTask}
          editingTaskId={editingTaskId}
          editedText={editedText}
          setEditedText={setEditedText}
          handleStartEdit={handleStartEdit}
          handleSaveEdit={handleSaveEdit}
        />
      </main>
    </>
  );
}

export default App;