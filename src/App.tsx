import { useState, useEffect } from "react";
import type { ITask } from "./components/types.ts";
import AddTaskForm from "./components/AddTaskForm";
import Task from "./components/Task";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState<ITask[]>(() => {
    const saved = localStorage.getItem("todo_tasks");
    return saved
      ? JSON.parse(saved)
      : [
          { id: "001", text: "Rip off leg", isComplete: false },
          { id: "002", text: "Cut off hand", isComplete: false },
          { id: "003", text: "Behead me", isComplete: false },
        ];
  });

  const [currentTask, setCurrentTask] = useState<string>("");

  useEffect(() => {
    localStorage.setItem("todo_tasks", JSON.stringify(tasks));
  }, [tasks]);

  const removeTask = (id: string) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  const onChangeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTask(event.target.value);
  };

  const toggleTask = (id: string) => {
    const updatedTasks = tasks.map((item) =>
      item.id === id ? { ...item, isComplete: !item.isComplete } : item,
    );
    updatedTasks.sort((a, b) => Number(a.isComplete) - Number(b.isComplete));
    setTasks(updatedTasks);
  };

  const addTask = () => {
    if (currentTask.trim() === "") return;
    const newTask = {
      id: Date.now().toString(),
      text: currentTask,
      isComplete: false,
    };
    setTasks([newTask, ...tasks]);
    setCurrentTask("");
  };

  return (
    <div className="container">
      <AddTaskForm
        value={currentTask}
        onChange={onChangeInput}
        onAdd={addTask}
      />

      {tasks.map((item) => (
        <Task
          key={item.id}
          task={item}
          onRemove={removeTask}
          onToggle={toggleTask}
        />
      ))}
    </div>
  );
}

export default App;
