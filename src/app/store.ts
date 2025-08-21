import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../app/authslice';
import postReducer from '../app/postSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    posts: postReducer,  
  },
});

// Types for use throughout the app

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
