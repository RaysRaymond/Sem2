import { useState, useEffect } from "react";

const API_URL = "http://localhost:3001/todos";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    const fetchTodos = async () => {
      const res = await fetch(API_URL);
      const data = await res.json();
      setTodos(data);
    };
    fetchTodos();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTask.trim() }),
    });
    const created = await res.json();
    setTodos((prev) => [...prev, created]);
    setNewTask("");
  };

  const handleToggle = async (todo) => {
    const res = await fetch(`${API_URL}/${todo.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !todo.completed }),
    });
    const updated = await res.json();
    setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
  };

  const handleDelete = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div
      className="card rounded shadow-sm"
      style={{ maxWidth: "500px", margin: "60px auto" }}
    >
      <div className="card-body">
        <h3 className="card-title mb-3">My Todo List</h3>
        <ul className="list-group">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <button
                  className={`btn btn-sm ${todo.completed ? "btn-success" : "btn-light"}`}
                  onClick={() => handleToggle(todo)}
                >
                  <i
                    className={`bi ${todo.completed ? "bi-check-square" : "bi-square"}`}
                  />
                </button>
                <span
                  className={`ms-2 ${todo.completed ? "text-decoration-line-through" : ""}`}
                >
                  {todo.title}
                </span>
              </div>
              <div>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(todo.id)}
                >
                  <i className="bi bi-trash" />
                </button>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-4">
          <form
            className="d-flex justify-content-between align-items-center"
            onSubmit={handleAdd}
          >
            <input
              type="text"
              className="form-control"
              placeholder="Add new item..."
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              required
            />
            <button
              type="submit"
              className="btn btn-primary btn-sm rounded ms-2"
            >
              Add
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default App;
