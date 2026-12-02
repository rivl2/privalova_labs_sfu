
import { useState } from 'react';

function TodoForm({ addTask }) {
  const [name, setName] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) return;

    addTask(trimmedName);
    setName('');
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <label htmlFor="new-todo">Новая задача</label>

      <div className="form-row">
        <input
          id="new-todo"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Что нужно сделать?"
          className="todo-input"
          required
        />

        <button type="submit" className="add-button">
          + Добавить
        </button>
      </div>
    </form>
  );
}

export default TodoForm;
