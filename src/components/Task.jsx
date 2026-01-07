/**
 * Task 7: useSelector
 * Task 8: useDispatch
 * Task 13: Global message shared via Redux
 */

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  increment,
  decrement,
  login,
  logout,
  updateMessage,
  setInitialCounter,
} from "../features/TaskSlice";

export default function Task({ initialCounter }) {
  const dispatch = useDispatch();

  // Task 7: Access store data
  const count = useSelector((state) => state.counter.value);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const message = useSelector((state) => state.message.text);

  // Task 10: Initialize Redux state from props
  useEffect(() => {
    dispatch(setInitialCounter(initialCounter));
  }, [dispatch, initialCounter]);

  return (
    <div style={styles.card}>
      <h1>Redux Tasks 7–13</h1>

      <h2>Counter: {count}</h2>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(increment())}>+</button>

      <hr />

      <h3>Auth Status</h3>
      <p>{isLoggedIn ? "Logged In" : "Logged Out"}</p>
      <button onClick={() => dispatch(login())}>Login</button>
      <button onClick={() => dispatch(logout())}>Logout</button>

      <hr />

      <h3>Global Message</h3>
      <p>{message}</p>
      <button
        onClick={() =>
          dispatch(updateMessage("Message updated from Redux!"))
        }
      >
        Update Message
      </button>
    </div>
  );
}

const styles = {
  card: {
    padding: 24,
    maxWidth: 500,
    margin: "40px auto",
    border: "1px solid #ccc",
    borderRadius: 12,
    fontFamily: "Arial",
    textAlign: "center",
  },
};
