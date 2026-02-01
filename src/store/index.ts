import { configureStore } from '@reduxjs/toolkit';
import postsReducer from './slices/postsSlice';
import appReducer from './slices/appSlice';

export const store = configureStore({
  reducer: {
    posts: postsReducer,
    app: appReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
