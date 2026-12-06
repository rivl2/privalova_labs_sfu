import { createContext, useContext, useState } from 'react';
import { K, load, save } from '../utils/storage';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => load(K.users, []));
  const [currentId, setCurrentId] = useState(() => load(K.current, null));
  const user = users.find((u) => u.id === currentId) || null;

  const saveUsers = (list) => {
    save(K.users, list);
    setUsers(list);
  };

  const login = (email, password) => {
    const found = users.find(
      (u) => u.email === email.trim().toLowerCase() && u.password === password
    );
    if (!found) return 'Неверный email или пароль';
    save(K.current, found.id);
    setCurrentId(found.id);
    return '';
  };

  const register = ({ name, email, phone, password, confirm }) => {
    email = email.trim().toLowerCase();
    if (!name.trim() || !email || !phone.trim() || !password || !confirm) return 'Заполните все поля';
    if (!/^\S+@\S+\.\S+$/.test(email)) return 'Некорректный email';
    if (password.length < 6) return 'Пароль должен быть не короче 6 символов';
    if (password !== confirm) return 'Пароли не совпадают';
    if (users.some((u) => u.email === email)) return 'Такой email уже зарегистрирован';

    const newUser = { id: Date.now(), name: name.trim(), email, phone: phone.trim(), password, role: 'user' };
    saveUsers([...users, newUser]);
    save(K.current, newUser.id);
    setCurrentId(newUser.id);
    return '';
  };

  const logout = () => {
    localStorage.removeItem(K.current);
    setCurrentId(null);
  };

  return (
    <AuthContext.Provider value={{ user, users, saveUsers, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
