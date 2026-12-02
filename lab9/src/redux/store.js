
import { configureStore } from '@reduxjs/toolkit';

import productsReducer from './productsSlice';
import postsReducer from './postsSlice';

const savedState = localStorage.getItem('reduxState');

const store = configureStore({
  reducer: {
    products: productsReducer,
    posts: postsReducer
  },

  preloadedState: savedState
    ? JSON.parse(savedState)
    : undefined
});

// Сохраняем состояние в localStorage
store.subscribe(() => {
  localStorage.setItem(
    'reduxState',
    JSON.stringify(store.getState())
  );
});

export default store;
