import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../services/api";

export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async () => {
    const res = await API.get("/students");
    return res.data;
  }
);

export const addStudent = createAsyncThunk(
  "students/addStudent",
  async (student) => {
    const res = await API.post("/students", student);
    return res.data;
  }
);

export const updateStudent = createAsyncThunk(
  "students/updateStudent",
  async (student) => {
    const res = await API.put(`/students/${student.id}`, student);
    return res.data;
  }
);

export const deleteStudent = createAsyncThunk(
  "students/deleteStudent",
  async (id) => {
    await API.delete(`/students/${id}`);
    return id;
  }
);

const studentSlice = createSlice({
  name: "students",
  initialState: {
    students: [],
    loading: false
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.students = action.payload;
      })

      .addCase(addStudent.fulfilled, (state, action) => {
        state.students.push(action.payload);
      })

      .addCase(updateStudent.fulfilled, (state, action) => {
        const index = state.students.findIndex(
          (s) => s.id === action.payload.id
        );
        state.students[index] = action.payload;
      })

      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.students = state.students.filter(
          (s) => s.id !== action.payload
        );
      });
  }
});

export default studentSlice.reducer;