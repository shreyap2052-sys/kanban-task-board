import Header from "./components/Header";
import AddTask from "./components/AddTask";
import Column from "./components/Column";

function App() {
  return (
    <>
      <Header />
      <AddTask />

      <main className="board">
        <Column title="To Do" />
        <Column title="In Progress" />
        <Column title="Done" />
      </main>
    </>
  );
}
export default App;