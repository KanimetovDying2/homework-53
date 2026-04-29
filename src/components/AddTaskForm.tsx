interface Props {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onAdd: () => void;
}

const AddTaskForm = ({ value, onChange, onAdd }: Props) => {
  return (
    <div className="mother">
      <input type="text" value={value} onChange={onChange} placeholder="Ваши мысли..."></input>
      <button onClick={onAdd}>Добавить</button>
    </div>
  );
};
