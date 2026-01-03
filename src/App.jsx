import { useEffect, useState } from "react";

const API_URL = "https://todo-backend-xf12.onrender.com/api/todo"; // adjust PORT

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const loadTodos = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setTodos(data);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const addTodo = async () => {
    if (!title) return;

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title })
    });

    setTitle("");
    loadTodos();
  };

  const toggleTodo = async (todo) => {
    await fetch(`${API_URL}/${todo.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isCompleted: !todo.isCompleted })
    });

    loadTodos();
  };

  const deleteTodo = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    loadTodos();
  };

  return (
    <div style={{
      maxWidth: 420,
      margin: "40px auto",
      padding: 20,
      fontFamily: "Arial"
    }}>
      <h2>To-Do App</h2>

      <div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task"
          style={{ padding: 8, width: "70%" }}
        />
        <button onClick={addTodo} style={{ padding: 8 }}>
          Add
        </button>
      </div>

      <ul style={{ padding: 0 }}>
        {todos.map(todo => (
          <li key={todo.id}
              style={{
                listStyle: "none",
                marginTop: 10,
                display: "flex",
                justifyContent: "space-between"
              }}>
            <span
              onClick={() => toggleTodo(todo)}
              style={{
                cursor: "pointer",
                textDecoration: todo.isCompleted ? "line-through" : "none"
              }}
            >
              {todo.title}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
