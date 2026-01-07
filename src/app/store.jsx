/**
 * Task 9: Multiple reducers combined
 * Task 11: Redux DevTools enabled (default in RTK)
 * Task 12: Custom logger middleware
 */

import { configureStore } from "@reduxjs/toolkit";
import {
  counterReducer,
  authReducer,
  messageReducer,
} from "../features/TaskSlice";

/* Simple logger middleware */
const loggerMiddleware = (storeAPI) => (next) => (action) => {
  console.log("Dispatching:", action);
  console.log("Before:", storeAPI.getState());
  const result = next(action);
  console.log("After:", storeAPI.getState());
  return result;
};

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    auth: authReducer,
    message: messageReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
  devTools: true, // Redux DevTools enabled
});
