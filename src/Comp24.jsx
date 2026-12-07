
import React, { useState } from "react";

// Memoized Todo List component
const TodoList = React.memo(function TodoList({ todos }) {

  console.log("TodoList rendered");

  return (
    <div>
      <h3>My Tasks</h3>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
          </li>
        ))}
      </ul>
    </div>
  );
});

// Main component
function Comp24() {

  const [input, setInput] = useState("");

  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React" },
    { id: 2, text: "Practice JavaScript" }
  ]);

  // Add new todo
  function addTodo() {

    if (input.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: input
    };

    setTodos([...todos, newTodo]);

    setInput("");
  }

  return (
    <div>
      <h1>Todo List App</h1>

      <input
        type="text"
        placeholder="Enter a task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={addTodo}>
        Add Task
      </button>

      <hr />

      <TodoList todos={todos} />

    </div>
  );
}

export default Comp24;
