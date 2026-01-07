/**
 * This file contains MULTIPLE reducers:
 * - Counter reducer
 * - Auth reducer
 * - Global message reducer
 */

import { createSlice } from "@reduxjs/toolkit";

/* ---------------- COUNTER SLICE ---------------- */
const counterSlice = createSlice({
  name: "counter",
  initialState: {
    value: 0, // default state
  },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },

    // Task 10: Initialize state from component props
    setInitialCounter: (state, action) => {
      state.value = action.payload;
    },
  },
});

/* ---------------- AUTH SLICE ---------------- */
const authSlice = createSlice({
  name: "auth",
  initialState: {
    isLoggedIn: false,
  },
  reducers: {
    login: (state) => {
      state.isLoggedIn = true;
    },
    logout: (state) => {
      state.isLoggedIn = false;
    },
  },
});

/* ---------------- GLOBAL MESSAGE SLICE ---------------- */
const messageSlice = createSlice({
  name: "message",
  initialState: {
    text: "Hello from Redux!",
  },
  reducers: {
    updateMessage: (state, action) => {
      state.text = action.payload;
    },
  },
});

/* EXPORT ACTIONS */
export const { increment, decrement, setInitialCounter } =
  counterSlice.actions;

export const { login, logout } = authSlice.actions;
export const { updateMessage } = messageSlice.actions;

/* EXPORT REDUCERS */
export const counterReducer = counterSlice.reducer;
export const authReducer = authSlice.reducer;
export const messageReducer = messageSlice.reducer;
