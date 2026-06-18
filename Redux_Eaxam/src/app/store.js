import { configureStore } from "@reduxjs/toolkit";
import studentReducer from "../redux/studentSlice";
import authReducer from "../redux/authSlice";

export const store = configureStore({
  reducer: {
    students: studentReducer,
    auth: authReducer
  }
});