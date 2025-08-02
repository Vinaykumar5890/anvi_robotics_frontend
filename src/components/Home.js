import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "bootstrap/dist/css/bootstrap.min.css";

function Home() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(storedTodos);
  }, []);

  const saveToStorage = (items) => {
    localStorage.setItem("todos", JSON.stringify(items));
  };

  const addTodo = () => {
    if (!title || !desc) return;
    const newTodo = { id: uuidv4(), title, desc };
    const updated = [...todos, newTodo];
    setTodos(updated);
    saveToStorage(updated);
    setTitle("");
    setDesc("");
  };

  const deleteTodo = (id) => {
    const updated = todos.filter((todo) => todo.id !== id);
    setTodos(updated);
    saveToStorage(updated);
  };

  const editTodo = (todo) => {
    setTitle(todo.title);
    setDesc(todo.desc);
    setEditId(todo.id);
  };

  const updateTodo = () => {
    const updated = todos.map((todo) =>
      todo.id === editId ? { ...todo, title, desc } : todo
    );
    setTodos(updated);
    saveToStorage(updated);
    setTitle("");
    setDesc("");
    setEditId(null);
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "/login";
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Welcome, {localStorage.getItem("username")}</h3>
        <button className="btn btn-outline-danger" onClick={logout}>
          Logout
        </button>
      </div>

      <div className="card p-4 mb-4 shadow">
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <input 
            className="form-control"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Enter task description"
          />
        </div>
        {editId ? (
          <button className="btn btn-success" onClick={updateTodo}>
            Update
          </button>
        ) : (
          <button className="btn btn-primary" onClick={addTodo}>
            Add
          </button>
        )}
      </div>

      <div className="row">
        { todos.length === 0 && <h1 className="col-12 text-center text-dark font-Roboto font-bold">No Task </h1>}
        {todos.map((todo) => (
          <div className="col-md-6 col-lg-12  col-12" key={todo.id}>
            <div className="card mb-3 shadow">
              <div className="card-body">
                <h5 className="card-title">{todo.title}</h5>
                <p className="card-text">{todo.desc}</p>
                <button
                  className="btn btn-sm btn-warning me-2 hover:bg-yellow-500"
                  onClick={() => editTodo(todo)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-danger hover:bg-red-500"
                  onClick={() => deleteTodo(todo.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
