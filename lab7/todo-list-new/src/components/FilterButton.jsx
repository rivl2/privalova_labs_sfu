
const FILTER_LABELS = {
  All: 'Все',
  Active: 'Активные',
  Completed: 'Выполненные'
};

function FilterButton({ name, isPressed, setFilter }) {
  return (
    <button
      type="button"
      className={`filter-button ${isPressed ? 'selected' : ''}`}
      aria-pressed={isPressed}
      onClick={() => setFilter(name)}
    >
      {FILTER_LABELS[name]}
    </button>
  );
}

export default FilterButton;
