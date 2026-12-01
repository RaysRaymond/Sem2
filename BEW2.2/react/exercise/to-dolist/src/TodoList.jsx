import TodoItem from "./TodoItem";

const TodoList = () => (
  <ul className="list-group">
    <TodoItem label="Task 1" isCompleted={true} />
    <TodoItem label="Task 2" isCompleted={false} />
    <TodoItem label="Task 3" isCompleted={false} />
    {TodoList.map((task, index))}
  </ul>
);
 
export default function TodoList({todoList, toggleIsCompleted}) {
  return(
    <ul className="list-group">
      {todoList.map((task,index) => (
        <TodoItem key={index} {...index}
      toggleIsCompletedFromTodoItem={toggleIsCompleted}/>
      ))}
    </ul>
  );
}