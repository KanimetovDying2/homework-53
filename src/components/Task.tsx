import type { ITask } from "./types";

interface Props {
  task: ITask;
  onRemove: (id: string) => void;
  onToggle: (id: string) => void;
}

const Task = ({ task, onRemove, onToggle }: Props) => {
  return (
    <div className="task-item">
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.isComplete}
          onChange={() => onToggle(task.id)}
        />
        <span className={`task-text ${task.isComplete ? "completed" : ""}`}>
          {task.text}
        </span>
      </div>
      <button onClick={() => onRemove(task.id)}>Delete</button>
    </div>
  );
};

export default Task;
