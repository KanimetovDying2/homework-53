import { useState } from "react";
import type { ITask } from "./components/types.ts";
import "./App.css";
import AddTaskForm from "./components/AddTaskForm";
import Task from "./components/Task";

function App() {
  const [tasks, setTasks] = useState<ITask[]>([
    { id: "001", text: "Rip off leg", isComplete: false },
    { id: "002", text: "Cut off hand", isComplete: false },
    { id: "003", text: "Behead me", isComplete: false },
  ]);

  const [currentTask, setCurrentTask] = useState<string>("");

  const removeTask = (id: string) => {
    setTasks(tasks.filter(item => item.id !== id));
  };

  const onChangeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTask(event.target.value)
  }

  return (
  <div className="container">
    <AddTaskForm
    value={currentTask}
    onChange={onChangeInput}
    onAdd={() => {}}
    />
    
    {tasks.map((item) => (
      <Task
        key={item.id}
        task={item}
        onRemove={removeTask}
      />
    ))}
  </div>
);
}

export default App;
