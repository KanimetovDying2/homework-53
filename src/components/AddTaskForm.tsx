interface Props {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onAdd: () => void;
}

const AddTaskForm = ({ value, onChange, onAdd }: Props) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      onAdd();
    }
  };
  return (
    <div className="add-form">
      <input
        type="text"
        value={value}
        onChange={onChange}
        onKeyDown={handleKeyDown}
        placeholder="Your thoughts..."
      ></input>
      <button onClick={onAdd}>Add</button>
    </div>
  );
};

export default AddTaskForm;
