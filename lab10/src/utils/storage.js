import { services as demoServices } from '../data/services';

// Ключи LocalStorage
export const K = {
  users: 'petcare_users',
  services: 'petcare_services',
  orders: 'petcare_orders',
  current: 'petcare_current_user',
};

// Чтение: при ошибке или отсутствии данных возвращаем значение по умолчанию
export function load(key, def) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? def;
  } catch {
    return def;
  }
}

export function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

const demoUsers = [
  { id: 1, name: 'Иван Пользователь', email: 'user@petcare.com', phone: '+7 900 111-22-33', password: 'user123', role: 'user' },
  { id: 2, name: 'Администратор', email: 'admin@petcare.com', phone: '+7 900 444-55-66', password: 'admin123', role: 'admin' },
];

// Демо-данные создаются только если данных нет (или они повреждены)
export function initStorage() {
  if (!Array.isArray(load(K.users, null))) save(K.users, demoUsers);
  if (!Array.isArray(load(K.orders, null))) save(K.orders, []);

  const services = load(K.services, null);
  // services без поля image — старый формат, его заменяем
  if (!Array.isArray(services) || services.some((s) => !('image' in s))) {
    save(K.services, demoServices);
  }
}
