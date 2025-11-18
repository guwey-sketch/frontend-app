// types.ts

import { Action, CaseReducer, createSlice, PayloadAction, Reducer } from '@reduxjs/toolkit';

// Define types for actions
type CounterState = {
  count: number;
};

type CounterActions = {
  increment: number;
  decrement: number;
};

// Define reducer cases
const increment: CaseReducer<CounterState, PayloadAction<CounterActions['increment']>> = (state, action) => {
  state.count += action.payload;
};

const decrement: CaseReducer<CounterState, PayloadAction<CounterActions['decrement']>> = (state, action) => {
  state.count -= action.payload;
};

// Define the slice
const counterSlice = createSlice({
  name: 'counter',
  initialState: { count: 0 } as CounterState,
  reducers: {
    increment,
    decrement,
  },
});

// Define actions
export const { increment: incrementAction, decrement: decrementAction } = counterSlice.actions;

// Define reducer
export const counterReducer: Reducer<CounterState, Action> = counterSlice.reducer;