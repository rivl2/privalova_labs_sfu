
import { useEffect, useRef, useState } from 'react';

function Todo({
  todo,
  toggleTaskCompleted,
  deleteTask,
  editTask
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(todo.name);

  const editFieldRef = useRef(null);
  const editButtonRef = useRef(null);

  useEffect(() => {
    if (isEditing) {
      editFieldRef.current?.focus();
    }
  }, [isEditing]);

  function handleEditSubmit(event) {
    event.preventDefault();

    const trimmedName = newName.trim();

    if (!trimmedName) return;

    editTask(todo.id, trimmedName);
    setIsEditing(false);
  }

  function handleCancel() {
    setNewName(todo.name);
    setIsEditing(false);
    editButtonRef.current?.focus();
  }

  if (isEditing) {
    return (
      <li className="todo-list-item">
        <form onSubmit={handleEditSubmit} className="edit-form">
          <label htmlFor={`edit-${todo.id}`}>
            Новое название задачи
          </label>

          <input
            id={`edit-${todo.id}`}
            ref={editFieldRef}
            type="text"
            value={newName}
            onChange={(event) => setNewName(event.target.value)}
            className="todo-input"
            required
          />

          <div className="todo-actions">
            <button type="submit" className="save-button">
              Сохранить
            </button>

            <button
              type="button"
              onClick={handleCancel}
              className="cancel-button"
            >
              Отмена
            </button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className="todo-list-item">
      <div className="todo-item">
        <div className="todo-content">
          <input
            type="checkbox"
            id={`todo-${todo.id}`}
            checked={todo.completed}
            onChange={() => toggleTaskCompleted(todo.id)}
          />

          <label
            htmlFor={`todo-${todo.id}`}
            className={todo.completed ? 'completed' : ''}
          >
            {todo.name}
          </label>
        </div>

        <div className="todo-actions">
          <button
            ref={editButtonRef}
            type="button"
            className="edit-button"
            disabled={todo.completed}
            onClick={() => {
              setNewName(todo.name);
              setIsEditing(true);
            }}
            aria-label={`Изменить задачу: ${todo.name}`}
          >
            Изменить
          </button>

          <button
            type="button"
            className="delete-button"
            onClick={() => deleteTask(todo.id)}
            aria-label={`Удалить задачу: ${todo.name}`}
          >
            Удалить
          </button>
        </div>
      </div>
    </li>
  );
}

export default Todo;
