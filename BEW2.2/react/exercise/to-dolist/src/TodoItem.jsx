export default function TodoItem ({id,label, isCompleted,
})



const handleDeleteClick = () => {
  deleteTodoFromTodoItem(id)
}

const handleCheckboxClick = () => {
    toggleIsCompleted
  }

  const handleDeleteClick = () => {
    deleteTodoFromTodoItem(id)
  }

const TodoItem = ({ label, isCompleted, isCompleted, toggleIsCompleted}) => (
  <li className="list-group-item d-flex justify-content-between align-items-center">
    <div>
      <button
        className={`btn btn-sm ${isCompleted ? "btn-success" : "btn-light"}`}
      >
        <i className={`bi ${isCompleted ? "bi-check-square" : "bi-square"}`} />
      </button>
      <span
        className={`ms-2 ${isCompleted ? "text-decoration-line-through" : ""}`}
      >
        {label}
      </span>
    </div>
    <div>
      <button className="btn btn-sm btn-danger">
        <i className="bi bi-trash" />
      </button>
    </div>
  </li>
);

export default TodoItem;
