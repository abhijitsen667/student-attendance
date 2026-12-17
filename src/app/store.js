import { configureStore } from "@reduxjs/toolkit";

import studentsReducer from "../features/studentsSlice";
import attendanceReducer from "../features/attendanceSlice";
import filtersReducer from "../features/filtersSlice";
import subjectsReducer from "../features/subjectsSlice";
import loggerMiddleware from "../middleware/loggerMiddleware";

const loadData = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

export const store = configureStore({
  reducer: {
    students: studentsReducer,
    attendance: attendanceReducer,
    filters: filtersReducer,
    subjects: subjectsReducer,
  },

  preloadedState: {
    students: {
      students: loadData("attendance_students", []),
      loading: false,
      error: null,
    },
    attendance: {
      records: loadData("attendance_records", []),
      loading: false,
      error: null,
    },
    subjects: {
      items: loadData("attendance_subjects", [
        "Data Visualization",
        "React",
        "Software Engineering",
      ]),
    },
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});

store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(
    "attendance_students",
    JSON.stringify(state.students.students)
  );

  localStorage.setItem(
    "attendance_records",
    JSON.stringify(state.attendance.records)
  );

  localStorage.setItem(
    "attendance_subjects",
    JSON.stringify(state.subjects.items)
  );
});