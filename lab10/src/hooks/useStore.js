import { useState } from 'react';
import { load, save } from '../utils/storage';

// Список из LocalStorage: при изменении сразу сохраняется
export function useStore(key) {
  const [items, setItems] = useState(() => load(key, []));

  const update = (list) => {
    save(key, list);
    setItems(list);
  };

  return [items, update];
}
