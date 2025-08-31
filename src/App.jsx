import { useState } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import Column from "./Column";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  // Handle drag end
  const onDragEnd = (result) => {
  const { destination, source, draggableId } = result;
  if (!destination) return;

  // Cannot move task out of Completed
  if (source.droppableId === "completed" && destination.droppableId !== "completed") {
    return;
  }

  // Update the task by id
  const updatedTasks = tasks.map((task) => {
    if (task.id.toString() === draggableId) {
      return { ...task, status: destination.droppableId };
    }
    return task;
  });

  setTasks(updatedTasks);
};


  // Add new task
  const addTask = () => {
    if (newTask.trim() === "") return;
    const newId = tasks.length + 1;
    setTasks([...tasks, { id: newId, title: newTask, status: "pending" }]);
    setNewTask("");
  };

  // Progress calculation
  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const progress = tasks.length ? (completedCount / tasks.length) * 100 : 0;

  return (
    <div className="app">
      <h1>TO-DO App</h1>

      <div className="task-input">
       
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter the task"
        />
        <button onClick={addTask}>Add</button>
      </div>

      <p>{progress.toFixed(0)}% Completed</p>

      {/* Board */}
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="board">
          <Column
            title="Pending"
            status="pending"
            tasks={tasks.filter((t) => t.status === "pending")}
          />
          <Column
            title="On Progress"
            status="onProgress"
            tasks={tasks.filter((t) => t.status === "onProgress")}
          />
          <Column
            title="On Halt"
            status="onHalt"
            tasks={tasks.filter((t) => t.status === "onHalt")}
          />
          <Column
            title="Completed"
            status="completed"
            tasks={tasks.filter((t) => t.status === "completed")}
          />
        </div>
      </DragDropContext>
    </div>
  );
}

export default App;
