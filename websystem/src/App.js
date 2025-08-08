import React, { useState, useEffect } from 'react';
import TodoItem from './TodoItem';
import AddTodoForm from './AddTodoForm';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [nextId, setNextId] = useState(1);

  // Load from localStorage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    const savedNextId = localStorage.getItem('nextId');

    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    } else {
      // Default todos
      setTodos([
        { id: 1, text: 'Learn React basics', category: 'Study', priority: 'High', completed: false },
        { id: 2, text: 'Build a TODO app', category: 'Work', priority: 'Medium', completed: false },
        { id: 3, text: 'Master React hooks', category: 'Study', priority: 'Low', completed: false }
      ]);
      setNextId(4);
    }

    if (savedNextId) {
      setNextId(parseInt(savedNextId));
    }
  }, []);

  // Save todos to localStorage when they change
  useEffect(() => {
    if (todos.length > 0) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos]);

  // Save nextId
  useEffect(() => {
    localStorage.setItem('nextId', nextId.toString());
  }, [nextId]);

  // Add new todo
  const addTodo = (text, category, priority) => {
    const newTodo = {
      id: nextId,
      text,
      category,
      priority,
      completed: false
    };
    setTodos([...todos, newTodo]);
    setNextId(nextId + 1);
  };

  // Toggle completed
  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Edit
  const editTodo = (id, newText, newCategory, newPriority) => {
    setTodos(
      todos.map(todo =>
        todo.id === id
          ? { ...todo, text: newText, category: newCategory, priority: newPriority }
          : todo
      )
    );
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>My TODO App</h1>
      </header>

      <main>
        {/* Updated form to handle category & priority */}
        <AddTodoForm onAddTodo={addTodo} />

        {todos.length === 0 ? (
          <p className="no-todos">No TODOs yet. Add one above!</p>
        ) : (
          <ul className="todo-list">
            {todos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo} // <-- added edit handler
              />
            ))}
          </ul>
        )}

        <div className="todo-stats">
          <p>
            Total: {todos.length} | Completed: {todos.filter(t => t.completed).length}
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
