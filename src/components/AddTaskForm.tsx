interface Props {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onAdd: () => void;
}

const AddTaskForm = ({ value, onChange, onAdd }: Props) => {
  return (
    <div className="add-form">
      <input type="text" value={value} onChange={onChange} placeholder="Your thoughts..."></input>
      <button onClick={onAdd}>Add</button>
    </div>
  );
};

export default AddTaskForm;