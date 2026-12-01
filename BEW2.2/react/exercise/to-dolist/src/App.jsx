import TodoList from "./TodoList";
import AddTodoForm from "./AddTodoForm";

const [todos,  ] = [
  {
    id: 1,
    label: "Task 1",
    isCompleted: true
  },
  {
    id: 2,
    labe: "Task 2",
    isCompleted: false
  },
  {
    id: 3,
    label: "Task 3",
    isCompleted: false
  }
];

  const toggleIsCompleted = (clickedId) => {
    setTasks(
      todoList.map((todo) => {
        return task.id === id ? { ...task, isDone: !task.isDone } : task;
      }),
    );
  };

  const deleteTOdo = (clickedId) => {
    setTodos(
      todos.filter((todo) => {
        return todo.id !== clickedId
      })
    )
  }

  /*

const App = () => (
  <div
    className="card rounded shadow-sm"
    style={{ maxWidth: "500px", margin: "60px auto" }}
  >
    <div className="card-body">
      <h3 className="card-title mb-3">My Todo List</h3>
      <TodoList todoList={todos}
       toggleIsCompleted={}
      deleteTodoFromTodoList={deleteTodo}/>
      <div className="mt-4">
        <AddTodoForm addNewTodo={addNewTodo} />
      </div>
    </div>
  </div>
);

export default App;*/
