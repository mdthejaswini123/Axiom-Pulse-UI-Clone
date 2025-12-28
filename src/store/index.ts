import { configureStore } from '@reduxjs/toolkit';
import tokensReducer from '@/features/tokens/tokenSlice';

export const store = configureStore({
  reducer: {
    tokens: tokensReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore Date objects in actions
        ignoredActions: ['tokens/updateToken'],
        ignoredPaths: ['tokens.tokens'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;