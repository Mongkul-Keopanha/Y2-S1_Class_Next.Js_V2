import { configureStore, createSlice } from '@reduxjs/toolkit'
import { counterSlice } from './counter/CounterSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
        // Add all reducer features here
        [counterSlice.reducerPath]: counterSlice.reducer
    }
  });
}

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']