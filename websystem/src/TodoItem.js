import React, { useState } from 'react';

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editCategory, setEditCategory] = useState(todo.category || '');
  const [editPriority, setEditPriority] = useState(todo.priority || 'Medium');

  const handleSave = () => {
    if (!editText.trim()) return;
    onEdit(todo.id, editText, editCategory, editPriority);
    setIsEditing(false);
  };

  return (
    <li className={`todo-item priority-${todo.priority?.toLowerCase()}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />

      {isEditing ? (
        <>
          {/* Edit Text */}
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />

          {/* Edit Category */}
          <select
            value={editCategory}
            onChange={(e) => setEditCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Study">Study</option>
          </select>

          {/* Edit Priority */}
          <select
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value)}
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <button onClick={handleSave} className="save-btn">Save</button>
        </>
      ) : (
        <>
          <span className={todo.completed ? 'completed' : ''}>
            {todo.text}
          </span>
          <span className="category">[{todo.category || 'No Category'}]</span>
          <span className="priority">({todo.priority || 'Medium'})</span>

          <button onClick={() => setIsEditing(true)} className="edit-btn">
            Edit
          </button>
          <button onClick={() => onDelete(todo.id)} className="delete-btn">
            Delete
          </button>
        </>
      )}
    </li>
  );
}

export default TodoItem;



