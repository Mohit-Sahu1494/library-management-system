import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import booksReducer from './slices/booksSlice';
import seatsReducer from './slices/seatsSlice';
import notificationsReducer from './slices/notificationsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    books: booksReducer,
    seats: seatsReducer,
    notifications: notificationsReducer,
  },
});
