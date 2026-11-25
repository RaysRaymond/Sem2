import TodoItem from "./TodoItem";

const TodoList = () => (
  <ul className="list-group">
    <TodoItem label="Task 1" isCompleted={true} />
    <TodoItem label="Task 2" isCompleted={false} />
    <TodoItem label="Task 3" isCompleted={false} />
  </ul>
);

export default TodoList;
