import { useRef, useState } from "react";

const AddTodoForm = ({ onAdd }) => {
  const [label, setLabel] = useState("");
  const [isShaking, setIsShaking] = useState(false);
  const inputRef = useRef(null);

  const handleChange = (event) => setLabel(event.target.value);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = label.trim();
    if (!trimmed) {
      setIsShaking(true);
      return;
    }
    onAdd(trimmed);
    setLabel("");
    inputRef.current.focus();
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        className={`todo-input ${isShaking ? "shake" : ""}`}
        placeholder="Add a new task…"
        value={label}
        onChange={handleChange}
        onAnimationEnd={() => setIsShaking(false)}
        maxLength={90}
        aria-label="New task"
        autoFocus
        required
      />
      <button type="submit" className="todo-add">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
        Add
      </button>
    </form>
  );
};

export default AddTodoForm;