
import { useEffect, useState } from 'react';

import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import FilterButton from './components/FilterButton';

import './App.css';

const FILTER_MAP = {
  All: () => true,
  Active: (task) => !task.completed,
  Completed: (task) => task.completed
};

const FILTER_NAMES = Object.keys(FILTER_MAP);

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem('todo-tasks');
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error('Ошибка загрузки задач:', error);
      return [];
    }
  });

  const [filter, setFilter] = useState('All');

  useEffect(() => {
    localStorage.setItem('todo-tasks', JSON.stringify(tasks));
  }, [tasks]);

  function addTask(name) {
    const newTask = {
      id: crypto.randomUUID(),
      name,
      completed: false
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

  function toggleTaskCompleted(id) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  }

  function editTask(id, newName) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, name: newName }
          : task
      )
    );
  }

  const filteredTasks = tasks.filter(FILTER_MAP[filter]);

  const activeCount = tasks.filter(
    (task) => !task.completed
  ).length;

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const filterButtons = FILTER_NAMES.map((name) => (
    <FilterButton
      key={name}
      name={name}
      isPressed={filter === name}
      setFilter={setFilter}
    />
  ));

  return (
    <main className="app">
      <header className="app-header">
        <div className="header-icon" aria-hidden="true">
          ✓
        </div>

        <h1>Мои задачи</h1>
        <p>Планируй, выполняй, достигай!</p>
      </header>

      <section className="todo-container" aria-label="Список задач">
        <TodoForm addTask={addTask} />

        <section className="filter-section">
          <h2>Мои дела</h2>

          <div
            className="filter-buttons"
            aria-label="Фильтры задач"
          >
            {filterButtons}
          </div>
        </section>

        <TodoList
          tasks={filteredTasks}
          toggleTaskCompleted={toggleTaskCompleted}
          deleteTask={deleteTask}
          editTask={editTask}
        />

        {filteredTasks.length === 0 && (
          <div className="empty-state" role="status">
            <div className="empty-icon" aria-hidden="true">
              ✦
            </div>

            <p>
              {tasks.length === 0
                ? 'Пока нет задач. Добавь свою первую!'
                : 'В этой категории пока нет задач.'}
            </p>
          </div>
        )}

        <footer className="todo-footer">
          <span>Осталось: {activeCount}</span>
          <span>Выполнено: {completedCount}</span>
        </footer>
      </section>

      <p className="app-note">
        Маленькие шаги ведут к большим результатам
      </p>
    </main>
  );
}

export default App;
