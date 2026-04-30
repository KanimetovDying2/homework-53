import type { ITask } from "./types";

interface Props {
  task: ITask;
  onRemove: (id: string) => void;
  onToggle: (id: string) => void;
}

const Task = ({ task, onRemove, onToggle }: Props) => {
  return (
    <div className="container">
      <span className={`task-text ${task.isComplete ? "completed" : ""}`}>
        {task.text}
      </span>
      <input
        type="checkbox"
        checked={task.isComplete}
        onChange={() => onToggle(task.id)}
      />
      <button onClick={() => onRemove(task.id)}>Delete</button>
    </div>
  );
};

export default Task;
