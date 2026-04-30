import type {ITask} from "./types";

interface Props {
    task: ITask;
    onRemove: (id: string) => void
}

const Task = ({task, onRemove}: Props) => {
    return <div className="mother">
        <b>{task.text}</b>
        <button onClick={() => onRemove(task.id)}>Delete</button>
    </div>
}

export default Task;