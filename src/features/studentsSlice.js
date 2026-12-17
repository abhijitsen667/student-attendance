import {
  createSlice,
  createAsyncThunk,
  nanoid,
} from "@reduxjs/toolkit";

import axios from "axios";

export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );

      return response.data.map((student, index) => ({
        id: `api-${student.id}`,
        studentId: `STU${String(index + 1).padStart(3, "0")}`,
        name: student.name,
        department: "Computer Science",
        semester: "7",
        section: "A",
        email: student.email,
      }));
    } catch (error) {
      return rejectWithValue(
        error.message || "Unable to fetch students"
      );
    }
  }
);

const studentsSlice = createSlice({
  name: "students",

  initialState: {
    students: [],
    loading: false,
    error: null,
  },

  reducers: {
    addStudent: {
      reducer: (state, action) => {
        state.students.push(action.payload);
      },

      prepare: (student) => ({
        payload: {
          id: nanoid(),
          ...student,
        },
      }),
    },

    updateStudent: (state, action) => {
      const index = state.students.findIndex(
        (student) => student.id === action.payload.id
      );

      if (index !== -1) {
        state.students[index] = action.payload;
      }
    },

    deleteStudent: (state, action) => {
      state.students = state.students.filter(
        (student) => student.id !== action.payload
      );
    },

    clearStudents: (state) => {
      state.students = [];
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;

        if (state.students.length === 0) {
          state.students = action.payload;
        }
      })

      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || action.error.message;
      });
  },
});

export const {
  addStudent,
  updateStudent,
  deleteStudent,
  clearStudents,
} = studentsSlice.actions;

export default studentsSlice.reducer;