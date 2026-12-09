
// using createSlice (rtk)

import { createSlice } from "@reduxjs/toolkit";

// create initializeState
const initialState = {
    amount: 0
};

export const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        // include action which reducer will take
        increment: (state)=> {
            state.amount += 1;
        },
        decrement: (state)=> {
            state.amount > 0 ? state.amount-- : 0;
        },
        resetAmount: (state)=> {
            state.amount = 0;
        },
        increaseByTotalAmount: (state, action)=> {
            action.payload.total += state.amount;
        }
    }
});

export const {
    increment,
    decrement,
    increaseByTotalAmount,
    resetAmount
} = counterSlice.actions;

export default counterSlice.reducer;