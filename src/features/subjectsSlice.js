import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  subjects: [
    "Data Visualization",
    "React",
    "Software Engineering",
  ],
};

const subjectsSlice = createSlice({
  name: "subjects",
  initialState,
  reducers: {
    addSubject: (state, action) => {
      const subject = action.payload.trim();

      if (
        subject &&
        !state.subjects.some(
          (item) => item.toLowerCase() === subject.toLowerCase()
        )
      ) {
        state.subjects.push(subject);
      }
    },

    deleteSubject: (state, action) => {
      state.subjects = state.subjects.filter(
        (subject) => subject !== action.payload
      );
    },
  },
});

export const { addSubject, deleteSubject } = subjectsSlice.actions;

export default subjectsSlice.reducer;